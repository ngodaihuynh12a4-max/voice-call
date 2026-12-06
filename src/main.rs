use std::{
    collections::HashMap,
    net::SocketAddr,
    path::Path,
    sync::Arc,
    time::Duration,
};

use axum::{
    Json, Router,
    extract::{
        State,
        ws::{Message, WebSocket, WebSocketUpgrade},
    },
    http::{HeaderValue, StatusCode, header},
    response::{IntoResponse, Response},
    routing::get,
};
use futures_util::{SinkExt, StreamExt};
use serde::{Deserialize, Serialize};
use tokio::sync::{RwLock, mpsc};
use tracing::{debug, info, warn};
use uuid::Uuid;

const EMBED_INDEX: &str = include_str!("../public/index.html");
const EMBED_STYLE: &str = include_str!("../public/ios.css");
const EMBED_APP_JS: &str = include_str!("../public/app.js");
const EMBED_MANIFEST: &str = include_str!("../public/manifest.json");

const MAX_PEERS_PER_ROOM: usize = 6;
const WS_PING_INTERVAL: Duration = Duration::from_secs(20);

#[derive(Clone, Debug, Serialize)]
struct IceServer {
    urls: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    username: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    credential: Option<String>,
}

#[derive(Clone, Debug, Serialize)]
struct PeerSummary {
    id: String,
    name: String,
    muted: bool,
}

struct PeerHandle {
    id: String,
    name: String,
    muted: bool,
    tx: mpsc::UnboundedSender<Message>,
}

struct AppState {
    rooms: RwLock<HashMap<String, HashMap<String, PeerHandle>>>,
    ice_servers: Vec<IceServer>,
    max_peers_per_room: usize,
}

impl AppState {
    fn new(ice_servers: Vec<IceServer>) -> Self {
        Self {
            rooms: RwLock::new(HashMap::new()),
            ice_servers,
            max_peers_per_room: MAX_PEERS_PER_ROOM,
        }
    }
}

#[derive(Debug, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
enum ClientMsg {
    Join {
        room: String,
        #[serde(default)]
        name: String,
        #[serde(default)]
        muted: bool,
    },
    Signal {
        to: String,
        payload: serde_json::Value,
    },
    State {
        muted: bool,
    },
    Leave,
    Ping,
}

#[derive(Debug, Serialize)]
#[serde(tag = "type", rename_all = "snake_case")]
enum ServerMsg {
    Joined {
        peer_id: String,
        room: String,
        peers: Vec<PeerSummary>,
    },
    PeerJoined {
        peer: PeerSummary,
    },
    PeerLeft {
        peer_id: String,
    },
    PeerState {
        peer_id: String,
        muted: bool,
    },
    Signal {
        from: String,
        payload: serde_json::Value,
    },
    Error {
        code: String,
        message: String,
    },
    Pong,
}

fn load_ice_servers() -> Vec<IceServer> {
    let mut servers = vec![
        IceServer {
            urls: vec![
                "stun:stun.l.google.com:19302".to_string(),
                "stun:stun1.l.google.com:19302".to_string(),
                "stun:stun.cloudflare.com:3478".to_string(),
            ],
            username: None,
            credential: None,
        },
    ];

    // Optional TURN server(s) via environment variables for strict 4G/5G carrier NATs.
    // TURN_URLS accepts comma-separated URLs, e.g. "turn:turn.example.com:3478,turns:turn.example.com:5349"
    if let Ok(raw_urls) = std::env::var("TURN_URLS").or_else(|_| std::env::var("TURN_URL")) {
        let urls: Vec<String> = raw_urls
            .split(',')
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .collect();
        if !urls.is_empty() {
            servers.push(IceServer {
                urls,
                username: std::env::var("TURN_USERNAME").ok().filter(|s| !s.is_empty()),
                credential: std::env::var("TURN_CREDENTIAL").ok().filter(|s| !s.is_empty()),
            });
        }
    }

    servers
}

fn sanitize_room(raw: &str) -> Option<String> {
    let cleaned: String = raw
        .trim()
        .to_lowercase()
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
        .take(32)
        .collect();
    if cleaned.is_empty() {
        None
    } else {
        Some(cleaned)
    }
}

fn sanitize_name(raw: &str) -> String {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        "Khách".to_string()
    } else {
        trimmed.chars().take(24).collect()
    }
}

fn send_json(tx: &mpsc::UnboundedSender<Message>, msg: &ServerMsg) {
    if let Ok(text) = serde_json::to_string(msg) {
        let _ = tx.send(Message::Text(text.into()));
    }
}

async fn serve_asset(file_name: &str, content_type: &'static str, embedded: &'static str) -> Response {
    let disk_path = Path::new("public").join(file_name);
    let body = match tokio::fs::read_to_string(&disk_path).await {
        Ok(content) => content,
        Err(_) => embedded.to_string(),
    };

    let mut res = (StatusCode::OK, body).into_response();
    res.headers_mut()
        .insert(header::CONTENT_TYPE, HeaderValue::from_static(content_type));
    res.headers_mut()
        .insert(header::CACHE_CONTROL, HeaderValue::from_static("no-cache"));
    res
}

async fn index_handler() -> Response {
    serve_asset("index.html", "text/html; charset=utf-8", EMBED_INDEX).await
}

async fn style_handler() -> Response {
    serve_asset("ios.css", "text/css; charset=utf-8", EMBED_STYLE).await
}

async fn app_js_handler() -> Response {
    serve_asset(
        "app.js",
        "application/javascript; charset=utf-8",
        EMBED_APP_JS,
    )
    .await
}

async fn manifest_handler() -> Response {
    serve_asset(
        "manifest.json",
        "application/manifest+json; charset=utf-8",
        EMBED_MANIFEST,
    )
    .await
}

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    active_rooms: usize,
    active_peers: usize,
}

async fn health_handler(State(state): State<Arc<AppState>>) -> Json<HealthResponse> {
    let rooms = state.rooms.read().await;
    let active_rooms = rooms.len();
    let active_peers = rooms.values().map(HashMap::len).sum();
    Json(HealthResponse {
        status: "ok",
        active_rooms,
        active_peers,
    })
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ClientConfigResponse {
    mode: &'static str,
    #[serde(skip_serializing_if = "Option::is_none")]
    supabase_url: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    supabase_anon_key: Option<String>,
    ice_servers: Vec<IceServer>,
    max_peers: usize,
}

async fn config_handler(State(state): State<Arc<AppState>>) -> Json<ClientConfigResponse> {
    Json(ClientConfigResponse {
        mode: "ws",
        supabase_url: None,
        supabase_anon_key: None,
        ice_servers: state.ice_servers.clone(),
        max_peers: state.max_peers_per_room,
    })
}

async fn ws_handler(ws: WebSocketUpgrade, State(state): State<Arc<AppState>>) -> impl IntoResponse {
    ws.on_upgrade(move |socket| handle_socket(socket, state))
}

async fn remove_peer_from_room(state: &AppState, room_id: &str, peer_id: &str) {
    let notify_targets: Vec<mpsc::UnboundedSender<Message>> = {
        let mut rooms = state.rooms.write().await;
        let Some(room) = rooms.get_mut(room_id) else {
            return;
        };
        if room.remove(peer_id).is_none() {
            return;
        }
        let targets: Vec<_> = room.values().map(|p| p.tx.clone()).collect();
        if room.is_empty() {
            rooms.remove(room_id);
            debug!(room = %room_id, "room empty, cleaned up");
        } else {
            debug!(
                room = %room_id,
                remaining = room.len(),
                "peer left; room stays alive for remaining participant(s)"
            );
        }
        targets
    };

    let msg = ServerMsg::PeerLeft {
        peer_id: peer_id.to_string(),
    };
    for tx in notify_targets {
        send_json(&tx, &msg);
    }
}

async fn handle_socket(socket: WebSocket, state: Arc<AppState>) {
    let peer_id = Uuid::new_v4().simple().to_string()[..12].to_string();
    let (mut ws_tx, mut ws_rx) = socket.split();
    let (tx, mut rx) = mpsc::unbounded_channel::<Message>();

    let writer_task = tokio::spawn(async move {
        let mut ping_interval = tokio::time::interval(WS_PING_INTERVAL);
        ping_interval.tick().await; // skip immediate first tick

        loop {
            tokio::select! {
                maybe_msg = rx.recv() => {
                    match maybe_msg {
                        Some(msg) => {
                            if ws_tx.send(msg).await.is_err() {
                                break;
                            }
                        }
                        None => break,
                    }
                }
                _ = ping_interval.tick() => {
                    if ws_tx.send(Message::Ping(Default::default())).await.is_err() {
                        break;
                    }
                }
            }
        }
    });

    let mut current_room: Option<String> = None;

    while let Some(Ok(raw_msg)) = ws_rx.next().await {
        match raw_msg {
            Message::Text(text) => {
                let parsed: Result<ClientMsg, _> = serde_json::from_str(text.as_str());
                let Ok(cmd) = parsed else {
                    send_json(
                        &tx,
                        &ServerMsg::Error {
                            code: "bad_request".to_string(),
                            message: "Gói tin không hợp lệ.".to_string(),
                        },
                    );
                    continue;
                };

                match cmd {
                    ClientMsg::Join { room, name, muted } => {
                        let Some(room_id) = sanitize_room(&room) else {
                            send_json(
                                &tx,
                                &ServerMsg::Error {
                                    code: "invalid_room".to_string(),
                                    message: "Mã phòng chỉ gồm chữ, số, dấu '-' hoặc '_'."
                                        .to_string(),
                                },
                            );
                            continue;
                        };

                        // Leave previous room if re-joining
                        if let Some(prev_room) = current_room.take() {
                            remove_peer_from_room(&state, &prev_room, &peer_id).await;
                        }

                        let clean_name = sanitize_name(&name);
                        let join_result: Result<(Vec<PeerSummary>, Vec<mpsc::UnboundedSender<Message>>), ()> = {
                            let mut rooms = state.rooms.write().await;
                            let entry = rooms.entry(room_id.clone()).or_default();
                            if entry.len() >= state.max_peers_per_room {
                                Err(())
                            } else {
                                let existing: Vec<PeerSummary> = entry
                                    .values()
                                    .map(|p| PeerSummary {
                                        id: p.id.clone(),
                                        name: p.name.clone(),
                                        muted: p.muted,
                                    })
                                    .collect();
                                let targets: Vec<_> =
                                    entry.values().map(|p| p.tx.clone()).collect();
                                entry.insert(
                                    peer_id.clone(),
                                    PeerHandle {
                                        id: peer_id.clone(),
                                        name: clean_name.clone(),
                                        muted,
                                        tx: tx.clone(),
                                    },
                                );
                                Ok((existing, targets))
                            }
                        };

                        match join_result {
                            Ok((existing_peers, notify_targets)) => {
                                current_room = Some(room_id.clone());
                                send_json(
                                    &tx,
                                    &ServerMsg::Joined {
                                        peer_id: peer_id.clone(),
                                        room: room_id.clone(),
                                        peers: existing_peers,
                                    },
                                );
                                let joined_notice = ServerMsg::PeerJoined {
                                    peer: PeerSummary {
                                        id: peer_id.clone(),
                                        name: clean_name,
                                        muted,
                                    },
                                };
                                for target in notify_targets {
                                    send_json(&target, &joined_notice);
                                }
                            }
                            Err(()) => {
                                send_json(
                                    &tx,
                                    &ServerMsg::Error {
                                        code: "room_full".to_string(),
                                        message: format!(
                                            "Phòng đã đầy (tối đa {} người).",
                                            state.max_peers_per_room
                                        ),
                                    },
                                );
                            }
                        }
                    }

                    ClientMsg::Signal { to, payload } => {
                        let Some(room_id) = current_room.as_deref() else {
                            continue;
                        };
                        let target_tx = {
                            let rooms = state.rooms.read().await;
                            rooms
                                .get(room_id)
                                .and_then(|room| room.get(&to))
                                .map(|p| p.tx.clone())
                        };
                        if let Some(target_tx) = target_tx {
                            send_json(
                                &target_tx,
                                &ServerMsg::Signal {
                                    from: peer_id.clone(),
                                    payload,
                                },
                            );
                        }
                    }

                    ClientMsg::State { muted } => {
                        let Some(room_id) = current_room.as_deref() else {
                            continue;
                        };
                        let targets: Vec<_> = {
                            let mut rooms = state.rooms.write().await;
                            let Some(room) = rooms.get_mut(room_id) else {
                                continue;
                            };
                            if let Some(me) = room.get_mut(&peer_id) {
                                me.muted = muted;
                            }
                            room.values()
                                .filter(|p| p.id != peer_id)
                                .map(|p| p.tx.clone())
                                .collect()
                        };
                        let notice = ServerMsg::PeerState {
                            peer_id: peer_id.clone(),
                            muted,
                        };
                        for target in targets {
                            send_json(&target, &notice);
                        }
                    }

                    ClientMsg::Leave => {
                        if let Some(room_id) = current_room.take() {
                            remove_peer_from_room(&state, &room_id, &peer_id).await;
                        }
                    }

                    ClientMsg::Ping => {
                        send_json(&tx, &ServerMsg::Pong);
                    }
                }
            }
            Message::Close(_) => break,
            Message::Ping(_) | Message::Pong(_) | Message::Binary(_) => {}
        }
    }

    if let Some(room_id) = current_room.take() {
        remove_peer_from_room(&state, &room_id, &peer_id).await;
    }
    drop(tx);
    writer_task.abort();
}

fn build_router(state: Arc<AppState>) -> Router {
    Router::new()
        .route("/", get(index_handler))
        .route("/r/{room}", get(index_handler))
        .route("/ios.css", get(style_handler))
        .route("/style.css", get(style_handler))
        .route("/app.js", get(app_js_handler))
        .route("/manifest.json", get(manifest_handler))
        .route("/api/health", get(health_handler))
        .route("/api/config", get(config_handler))
        .route("/ws", get(ws_handler))
        .with_state(state)
}

async fn shutdown_signal() {
    let ctrl_c = async {
        if let Err(err) = tokio::signal::ctrl_c().await {
            warn!(error = %err, "failed to listen for ctrl_c");
        }
    };

    #[cfg(unix)]
    let terminate = async {
        if let Ok(mut sig) =
            tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
        {
            sig.recv().await;
        }
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => {},
        _ = terminate => {},
    }
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "voice_call=info,axum=warn".into()),
        )
        .init();

    let host = std::env::var("HOST").unwrap_or_else(|_| "0.0.0.0".to_string());
    let port: u16 = std::env::var("PORT")
        .ok()
        .and_then(|v| v.parse().ok())
        .unwrap_or(3000);
    let addr: SocketAddr = format!("{host}:{port}")
        .parse()
        .expect("Invalid HOST or PORT");

    let ice_servers = load_ice_servers();
    let has_turn = ice_servers.len() > 1;
    let state = Arc::new(AppState::new(ice_servers));
    let app = build_router(state);

    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Failed to bind TCP listener");

    info!("Voice Call server đang chạy tại http://{addr}");
    info!("Mở trên máy tính: http://localhost:{port}");
    if !has_turn {
        info!("Đang dùng STUN mặc định (đặt TURN_URLS / TURN_USERNAME / TURN_CREDENTIAL nếu cần xuyên 4G/5G NAT nghiêm ngặt).");
    }

    axum::serve(listener, app)
        .with_graceful_shutdown(shutdown_signal())
        .await
        .expect("Server error");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sanitize_room_filters_invalid_chars() {
        assert_eq!(sanitize_room("  AbC-123_x!@# "), Some("abc-123_x".into()));
        assert_eq!(sanitize_room("   !!!   "), None);
    }

    #[test]
    fn sanitize_name_defaults_to_guest() {
        assert_eq!(sanitize_name("   "), "Khách");
        assert_eq!(sanitize_name("  Minh  "), "Minh");
    }

    #[tokio::test]
    async fn room_persists_when_one_peer_leaves() {
        let state = AppState::new(load_ice_servers());
        let (tx1, mut rx1) = mpsc::unbounded_channel();
        let (tx2, _rx2) = mpsc::unbounded_channel();

        {
            let mut rooms = state.rooms.write().await;
            let room = rooms.entry("room-1".to_string()).or_default();
            room.insert(
                "p1".to_string(),
                PeerHandle {
                    id: "p1".to_string(),
                    name: "A".to_string(),
                    muted: false,
                    tx: tx1,
                },
            );
            room.insert(
                "p2".to_string(),
                PeerHandle {
                    id: "p2".to_string(),
                    name: "B".to_string(),
                    muted: false,
                    tx: tx2,
                },
            );
        }

        // Peer 2 leaves -> Peer 1 must remain in room and receive peer_left
        remove_peer_from_room(&state, "room-1", "p2").await;

        {
            let rooms = state.rooms.read().await;
            let room = rooms.get("room-1").expect("room should still exist");
            assert_eq!(room.len(), 1);
            assert!(room.contains_key("p1"));
        }

        let notice = rx1.recv().await.expect("p1 should get peer_left");
        let Message::Text(text) = notice else {
            panic!("expected text message");
        };
        assert!(text.as_str().contains("\"peer_left\""));
        assert!(text.as_str().contains("\"p2\""));

        // Peer 1 leaves -> room is finally cleaned up
        remove_peer_from_room(&state, "room-1", "p1").await;
        assert!(state.rooms.read().await.is_empty());
    }
}
