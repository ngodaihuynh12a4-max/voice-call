(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // UI elements
  const systemBanner = $("system-banner");
  const nameInput = $("name-input");
  const backendDot = $("backend-dot");
  const backendBadge = $("backend-badge");

  // Clean SF-style SVG icons (zero emojis)
  const SVG_MIC_ON =
    '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>';
  const SVG_MIC_OFF =
    '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="2" x2="22" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" y1="19" x2="12" y2="22"/></svg>';
  const SVG_SPEAKER_ON =
    '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const SVG_SPEAKER_OFF =
    '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const SVG_MUTE_BADGE =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="2" x2="22" y2="22"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><path d="M5 10v2a7 7 0 0 0 12 5"/></svg>';
  const SVG_PHONE_SM =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  const SVG_GEMINI_SPARKLE =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/></svg>';

  const wsPeerTitle = $("ws-peer-title");
  const callStatusDot = $("call-status-dot");
  const callStatusText = $("call-status-text");
  const unlockAudioBtn = $("unlock-audio-btn");
  const resumeMicBtn = $("resume-mic-btn");
  const museNotifyHuynhBtn = $("muse-notify-huynh-btn");
  const museNotifyNhuBtn = $("muse-notify-nhu-btn");
  const museConfirmModal = $("muse-confirm-modal");
  const museModalTitle = $("muse-modal-title");
  const museModalDesc = $("muse-modal-desc");
  const cancelMuseBtn = $("cancel-muse-btn");
  const confirmMuseBtn = $("confirm-muse-btn");
  const scrollBottomBtn = $("scroll-bottom-btn");
  const muteBtn = $("mute-btn");
  const muteIcon = $("mute-icon");
  const speakerModeBtn = $("speaker-mode-btn");
  const speakerModeIcon = $("speaker-mode-icon");
  const audioPanelBtn = $("audio-panel-btn");
  const audioPanel = $("audio-panel");
  const closeAudioPanelBtn = $("close-audio-panel-btn");
  const volumeLabelRow = $("volume-label-row");
  const volumeSliderRow = $("volume-slider-row");
  const volumeSlider = $("volume-slider");
  const volumeValue = $("volume-value");
  const iosVolumeNote = $("ios-volume-note");
  const outputDeviceSelect = $("output-device-select");
  const outputDeviceNote = $("output-device-note");
  const inputDeviceSelect = $("input-device-select");
  const toggleEc = $("toggle-ec");
  const toggleNs = $("toggle-ns");
  const toggleHpf = $("toggle-hpf");
  const leaveBtn = $("leave-btn");
  const optVoiceConnected = $("opt-voice-connected");
  const optAndroidNotifRow = $("opt-android-notif-row");
  const optAndroidNotif = $("opt-android-notif");
  const optNotifHideRow = $("opt-notif-hide-row");
  const optNotifHideContent = $("opt-notif-hide-content");
  const testNotifRow = $("test-notif-row");
  const testNotifBtn = $("test-notif-btn");
  const notifStatusNote = $("notif-status-note");
  const notifPromptModal = $("notif-prompt-modal");
  const cancelNotifBtn = $("cancel-notif-btn");
  const confirmNotifBtn = $("confirm-notif-btn");
  const chatView = $("chat-view");
  const chatHeaderNormal = $("chat-header-normal");
  const chatHeaderAi = $("chat-header-ai");
  const chatMaskBtn = $("chat-mask-btn");
  const geminiMenuBtn = $("gemini-menu-btn");
  const geminiPanicBtn = $("gemini-panic-btn");
  const geminiNudgeBtn = $("gemini-nudge-btn");
  const geminiModelText = $("gemini-model-text");
  const geminiBackBtn = $("gemini-back-btn");
  const geminiMoreBtn = $("gemini-more-btn");
  const chatPhotoBtn = $("chat-photo-btn");
  const camPopup = $("cam-popup");
  const camPreviewVideo = $("cam-preview-video");
  const camFlipBtn = $("cam-flip-btn");
  const camGalleryBtn = $("cam-gallery-btn");
  const camCloseBtn = $("cam-close-btn");
  const chatFileInput = $("chat-file-input");
  const chatSendBtn = $("chat-send-btn");
  const chatSendSvg = $("chat-send-svg");
  const chatHeartSvg = $("chat-heart-svg");
  const geminiMicSvg = $("gemini-mic-svg");
  const chatStreamEl = $("chat-stream");
  const chatListEl = $("chat-list") || chatStreamEl;
  const replyBarEl = $("reply-bar");
  const replyBarTitle = $("reply-bar-title");
  const replyBarPreview = $("reply-bar-preview");
  const replyBarClose = $("reply-bar-close");
  const msgActionModal = $("msg-action-modal");
  const msgReactBar = $("msg-react-bar");
  const msgActReply = $("msg-act-reply");
  const msgActEdit = $("msg-act-edit");
  const msgActCopy = $("msg-act-copy");
  const msgActRecall = $("msg-act-recall");
  const chatComposer = $("chat-composer");
  const chatInput = $("chat-input");
  const speakerConfirmModal = $("speaker-confirm-modal");
  const speakerModalTitle = $("speaker-modal-title");
  const speakerModalDesc = $("speaker-modal-desc");
  const cancelSpeakerBtn = $("cancel-speaker-btn");
  const confirmSpeakerBtn = $("confirm-speaker-btn");
  const maskToggleBtn = $("mask-toggle-btn");
  const privacyMask = $("privacy-mask");
  const maskSettingsSheet = $("mask-settings-sheet");
  const closeMaskSettingsBtn = $("close-mask-settings-btn");
  const optAutoRemask = $("opt-auto-remask");
  const optAutoRemaskMain = $("opt-auto-remask-main");
  const optPinkTheme = $("opt-pink-theme");
  const optMaskSeen = $("opt-mask-seen");
  const optTempUnmask10s = $("opt-temp-unmask-10s");
  const optHoldPeekBg = $("opt-hold-peek-bg");
  const imgLightbox = $("img-lightbox");
  const imgLightboxImg = $("img-lightbox-img");
  const toastEl = $("toast");
  const remoteAudiosEl = $("remote-audios");

  // Runtime state
  let appConfig = {
    mode: "ws",
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" },
    ],
    hasTurn: false,
    hasWebPush: false,
    vapidPublicKey: "",
    maxPeers: 6,
  };

  const DEFAULT_ROOM_ID = "main";
  let inCall = false;
  let isJoining = false;
  let roomId = DEFAULT_ROOM_ID;
  let myName = "Thành viên";
  let myPeerId = "";

  // Mic & soft-mute WebAudio pipeline state (keeps raw track live to avoid iOS speaker jumps)
  let localStream = null;
  let micAudioCtx = null;
  let micSourceNode = null;
  let micHpfNode = null;
  let micGainNode = null;
  let micAnalyser = null;
  let micDestStream = null;
  let micTimeBuf = null;
  let userMuted = false;
  let voiceConnected = true;
  let micNeedsGesture = false;
  let micAcquiring = null;
  let lastBroadcastMuted = null;
  let selfSpeaking = false;

  // Audio processing, speaker volume & device preferences
  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isStandalonePWA = Boolean(
    window.navigator.standalone ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
  );
  const isMobile =
    isIOS || /Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const supportsSinkId =
    typeof HTMLMediaElement !== "undefined" &&
    typeof HTMLMediaElement.prototype.setSinkId === "function";

  let speakerVolume = isAndroid ? 0.75 : 1.0;
  let speakerOn = false;
  let selectedInputDeviceId = "";
  let selectedOutputDeviceId = "";
  let audioPrefs = {
    noiseSuppression: true,
    echoCancellation: true,
    autoGainControl: true,
    windFilter: true,
  };

  // In-call Chat + Gemini AI Mask state
  let chatOpen = false;
  let chatMaskOn = false;
  let chatHistory = []; // { id, isMe, senderName, realText, fakeText, timeStr, revealed, hideTimer }
  let chatSeq = 0;
  let maskOpts = {
    autoRemask: false,
    maskSeen: false,
    tempUnmask10s: false,
    holdPeekBg: true,
  };

  const SVG_GEMINI_ACTIONS =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>' +
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>' +
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

  const FALLBACK_QA_PAIRS = [
    {
      q: "Kiểm tra lại dữ liệu giúp tôi, bổ sung dữ liệu tốt hơn.",
      a: {
        lead: "Tóm tắt:",
        body: "AI đã đọc dữ liệu của bạn và kiểm tra sơ bộ cấu trúc bảng, chưa phát hiện xung đột bản ghi.",
        bullets: [
          ["Trường cần bổ sung:", "Mã phân loại chính và thời gian đồng bộ gần nhất."],
        ],
      },
    },
  ];

  function getMaskQaPairs() {
    return Array.isArray(window.MASK_QA_PAIRS) && window.MASK_QA_PAIRS.length > 0
      ? window.MASK_QA_PAIRS
      : FALLBACK_QA_PAIRS;
  }

  // Signaling & WebRTC state
  let signaling = null;
  const peers = new Map(); // peerId -> PeerEntry
  let statsTimer = null;
  let callStartedAt = null;
  let callTimerInterval = null;
  let toastTimeout = null;
  let supabaseLibPromise = null;

  // Helpers
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function showSystemBanner(msg) {
    systemBanner.textContent = msg;
    systemBanner.classList.remove("hidden");
  }

  function sanitizeRoom(raw) {
    return (raw || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "")
      .slice(0, 32);
  }

  function generateRoomCode() {
    const num = () => Math.floor(100 + Math.random() * 900);
    return `${num()}-${num()}`;
  }

  function generatePeerId() {
    if (window.crypto && crypto.randomUUID) {
      return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    }
    return Math.random().toString(36).slice(2, 14);
  }

  function getStableDeviceId() {
    try {
      let id = localStorage.getItem("voicelite_device_id");
      if (!id) {
        id = generatePeerId();
        localStorage.setItem("voicelite_device_id", id);
      }
      return id;
    } catch (_) {
      return generatePeerId();
    }
  }

  function getStableTabPeerId() {
    try {
      let id = sessionStorage.getItem("voicelite_tab_peer_id");
      if (!id) {
        id = generatePeerId();
        sessionStorage.setItem("voicelite_tab_peer_id", id);
      }
      return id;
    } catch (_) {
      return generatePeerId();
    }
  }

  const localDeviceId = getStableDeviceId();

  function initialsOf(name) {
    const clean = (name || "K").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function parseInitialRoom() {
    const pathMatch = window.location.pathname.match(/^\/r\/([^/?#]+)/i);
    if (pathMatch) return sanitizeRoom(decodeURIComponent(pathMatch[1]));
    const params = new URLSearchParams(window.location.search);
    return sanitizeRoom(params.get("room") || "");
  }

  function buildShareUrl() {
    return `${window.location.origin}/r/${encodeURIComponent(roomId)}`;
  }

  function formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // Pure PCM WAV discreet ~0.2s single "ting" chime (zero AudioContext -> never breaks hardware AEC)
  let nudgeAudioEl = null;
  let nudgeAudioUrl = "";
  let nudgeAudioUnlocked = false;
  let lastNudgeSentAt = 0;
  let nudgeFlashTimer = null;

  function buildDiscreetTingWavUrl() {
    const sampleRate = 22050;
    const durationSec = 0.21;
    const numSamples = Math.floor(sampleRate * durationSec);
    const dataSize = numSamples * 2;
    const buf = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buf);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const attack = Math.min(1, t / 0.006);
      const env1 = Math.exp(-t * 19);
      const env2 = Math.exp(-t * 34);
      const sample =
        attack *
        (0.46 * env1 * Math.sin(2 * Math.PI * 1046.5 * t) +
          0.11 * env2 * Math.sin(2 * Math.PI * 2093.0 * t));
      const clamped = Math.max(-1, Math.min(1, sample));
      view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
    }
    return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
  }

  function ensureNudgeAudioEl() {
    if (nudgeAudioEl) return nudgeAudioEl;
    try {
      if (!nudgeAudioUrl) nudgeAudioUrl = buildDiscreetTingWavUrl();
      const el = document.createElement("audio");
      el.src = nudgeAudioUrl;
      el.preload = "auto";
      el.playsInline = true;
      el.setAttribute("playsinline", "");
      if (remoteAudiosEl) remoteAudiosEl.appendChild(el);
      nudgeAudioEl = el;
    } catch (_) {}
    return nudgeAudioEl;
  }

  function primeNudgeAudioFromGesture() {
    if (!speakerOn) return;
    const el = ensureNudgeAudioEl();
    if (!el || nudgeAudioUnlocked) return;
    try {
      el.muted = true;
      const p = el.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          nudgeAudioUnlocked = true;
          el.pause();
          el.currentTime = 0;
          el.muted = !speakerOn;
        }).catch(() => {
          el.muted = !speakerOn;
        });
      }
    } catch (_) {
      el.muted = !speakerOn;
    }
  }

  function playDiscreetNudgeChime() {
    if (!speakerOn) return;
    const el = ensureNudgeAudioEl();
    if (!el) return;
    try {
      el.muted = false;
      if (!isIOS) {
        el.volume = Math.max(0.25, Math.min(1, speakerVolume));
      }
      if (supportsSinkId && selectedOutputDeviceId) {
        el.setSinkId(selectedOutputDeviceId).catch(() => {});
      }
      el.pause();
      el.currentTime = 0;
      el.play().catch(() => {});
    } catch (_) {}
  }

  function triggerAiMaskNudge() {
    if (!inCall || !chatOpen || !chatMaskOn) return;
    const now = Date.now();
    if (now - lastNudgeSentAt < 3000) return;
    if (!signaling || typeof signaling.sendChatNudge !== "function") return;
    const ok = signaling.sendChatNudge(myName);
    if (!ok) return;
    lastNudgeSentAt = now;
    triggerWebPushNotification(myName, "Bạn có tin nhắn mới", "nudge");
    if (geminiNudgeBtn) {
      geminiNudgeBtn.classList.add("is-nudged");
      clearTimeout(nudgeFlashTimer);
      nudgeFlashTimer = setTimeout(() => {
        if (geminiNudgeBtn) geminiNudgeBtn.classList.remove("is-nudged");
      }, 280);
    }
    if (isAndroid && typeof navigator.vibrate === "function") {
      try { navigator.vibrate(20); } catch (_) {}
    }
  }

  function handleIncomingChatNudge(fromId, senderName) {
    if (!inCall) return;
    // Strict silence when receiver has any Mask enabled (Privacy Mask or AI Mask)
    if (maskActive || (chatOpen && chatMaskOn)) return;
    const peer = peers.get(fromId);
    const displayName = (peer && peer.name) || senderName || "Thành viên";
    // Only alert when receiver is on Home screen / background OR not currently viewing chat, AND speaker is ON
    const isAwayFromChat = document.hidden || !chatOpen;
    if (!isAwayFromChat || !speakerOn) return;

    playDiscreetNudgeChime();
    if (document.hidden) {
      showAndroidBackgroundNotification(displayName, "Bạn có tin nhắn mới");
    }
  }

  let audioInterrupted = false;

  function unlockAudioPlayback() {
    if (speakerOn) {
      primeNudgeAudioFromGesture();
    }
    if (micAudioCtx && micAudioCtx.state !== "running" && micAudioCtx.state !== "closed") {
      micAudioCtx.resume().catch(() => {});
    }
    for (const peer of peers.values()) {
      applySpeakerSettingsToElement(peer.audioEl);
      if (peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
        peer.audioEl.play().catch(() => {});
      }
    }
    audioInterrupted = false;
    unlockAudioBtn.classList.add("hidden");
  }

  // Opus SDP optimization for ultra-low-latency voice (disables DTX/FEC lookahead bloat)
  function optimizeVoiceSdp(sdp) {
    if (!sdp) return sdp;
    const lines = sdp.split("\r\n").filter(
      (line) => !/^a=(ptime|maxptime):/i.test(line)
    );
    let opusPt = null;

    for (const line of lines) {
      const m = line.match(/^a=rtpmap:(\d+)\s+opus\/48000/i);
      if (m) {
        opusPt = m[1];
        break;
      }
    }
    if (!opusPt) return sdp;

    const desiredParams = [
      ["minptime", "10"],
      ["usedtx", "1"],
      ["useinbandfec", "0"],
      ["stereo", "0"],
      ["sprop-stereo", "0"],
      ["maxaveragebitrate", "36000"],
    ];

    const fmtpPrefix = `a=fmtp:${opusPt} `;
    let fmtpIdx = -1;

    const updated = lines.map((line, idx) => {
      if (!line.startsWith(fmtpPrefix)) return line;
      fmtpIdx = idx;
      const parts = line
        .slice(fmtpPrefix.length)
        .split(";")
        .map((p) => p.trim())
        .filter(Boolean);
      const paramMap = new Map();
      for (const p of parts) {
        const eq = p.indexOf("=");
        if (eq !== -1) {
          paramMap.set(p.slice(0, eq).trim().toLowerCase(), p.slice(eq + 1).trim());
        }
      }
      for (const [k, v] of desiredParams) {
        paramMap.set(k, v);
      }
      const rebuilt = Array.from(paramMap.entries())
        .map(([k, v]) => `${k}=${v}`)
        .join(";");
      return fmtpPrefix + rebuilt;
    });

    if (fmtpIdx === -1) {
      const rtpmapIdx = updated.findIndex((l) => l.startsWith(`a=rtpmap:${opusPt} `));
      if (rtpmapIdx !== -1) {
        const paramStr = desiredParams.map(([k, v]) => `${k}=${v}`).join(";");
        updated.splice(rtpmapIdx + 1, 0, `${fmtpPrefix}${paramStr}`);
        fmtpIdx = rtpmapIdx + 1;
      }
    }

    if (fmtpIdx !== -1) {
      updated.splice(fmtpIdx + 1, 0, "a=ptime:20");
    }

    return updated.join("\r\n");
  }

  function applyLowLatencyReceiver(receiver) {
    if (!receiver || audioPrefs.echoCancellation) return;
    try {
      if ("jitterBufferTarget" in receiver) {
        receiver.jitterBufferTarget = 10; // ms (W3C standard)
      }
    } catch (_) {}
    try {
      if ("playoutDelayHint" in receiver) {
        receiver.playoutDelayHint = 0.01; // seconds (Chrome/Safari)
      }
    } catch (_) {}
  }

  function applyLowLatencySender(sender) {
    if (!sender || typeof sender.getParameters !== "function") return;
    try {
      const params = sender.getParameters();
      if (!params.encodings || params.encodings.length === 0) {
        params.encodings = [{}];
      }
      params.encodings[0].priority = "high";
      params.encodings[0].networkPriority = "high";
      params.encodings[0].maxBitrate = 40000;
      sender.setParameters(params).catch(() => {});
    } catch (_) {}
  }

  // Hardware microphone lifecycle (Discord style):
  // Never call track.stop() mid-call so iOS AVAudioSession stays active for incoming audio.
  // Muting only sets track.enabled = false (remote peer audio keeps playing normally).
  function getRawAudioTrack() {
    if (!localStream) return null;
    const track = localStream.getAudioTracks()[0];
    return track && track.readyState === "live" ? track : null;
  }

  function getLocalAudioTrack() {
    if (micDestStream) {
      const destTrack = micDestStream.getAudioTracks()[0];
      if (destTrack && destTrack.readyState === "live") return destTrack;
    }
    return getRawAudioTrack();
  }

  function shouldMicTransmit() {
    return inCall && peers.size > 0 && !userMuted;
  }

  function updateMicGain() {
    const active = shouldMicTransmit();
    if (micGainNode && micAudioCtx) {
      if (active && micAudioCtx.state !== "running" && micAudioCtx.state !== "closed" && !document.hidden) {
        micAudioCtx.resume().catch(() => {});
      }
      micGainNode.gain.value = active ? 1 : 0;
    } else {
      const raw = getRawAudioTrack();
      if (raw) raw.enabled = active;
    }
    if (!active) selfSpeaking = false;
  }

  function applyWindFilterNode() {
    if (!micHpfNode) return;
    try {
      if (audioPrefs.windFilter) {
        micHpfNode.type = "highpass";
        micHpfNode.frequency.value = 85;
        micHpfNode.Q.value = 0.707;
      } else {
        micHpfNode.type = "allpass";
      }
    } catch (_) {}
  }

  function shouldBypassWebAudioMic() {
    // Opening AudioContext + createMediaStreamSource(mic) breaks hardware AEC
    // on BOTH iOS Safari (VoiceProcessingIO) and Android Chrome (AcousticEchoCanceler /
    // MODE_IN_COMMUNICATION), causing severe speakerphone echo on both ends.
    return Boolean(audioPrefs.echoCancellation);
  }

  function teardownMicAudioCtx() {
    if (micSourceNode) {
      try { micSourceNode.disconnect(); } catch (_) {}
      micSourceNode = null;
    }
    if (micHpfNode) {
      try { micHpfNode.disconnect(); } catch (_) {}
      micHpfNode = null;
    }
    if (micGainNode) {
      try { micGainNode.disconnect(); } catch (_) {}
      micGainNode = null;
    }
    if (micAudioCtx) {
      try { micAudioCtx.close().catch(() => {}); } catch (_) {}
      micAudioCtx = null;
    }
    micAnalyser = null;
    micDestStream = null;
    micTimeBuf = null;
  }

  function attachStreamToMicPipeline(stream) {
    localStream = stream;
    const rawTrack = stream.getAudioTracks()[0];

    if (shouldBypassWebAudioMic()) {
      teardownMicAudioCtx();
      updateMicGain();
      return getRawAudioTrack();
    }

    if (rawTrack) rawTrack.enabled = true; // Keep raw hardware track live to prevent iOS route flips

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      updateMicGain();
      return getLocalAudioTrack();
    }

    try {
      if (!micAudioCtx || micAudioCtx.state === "closed") {
        micAudioCtx = new AudioCtx();
        micHpfNode = micAudioCtx.createBiquadFilter();
        applyWindFilterNode();
        micGainNode = micAudioCtx.createGain();
        const dest = micAudioCtx.createMediaStreamDestination();
        micDestStream = dest.stream;
        micHpfNode.connect(micGainNode);
        micGainNode.connect(dest);
        micAudioCtx.onstatechange = () => {
          if (inCall && micAudioCtx && micAudioCtx.state === "running") {
            updateMicGain();
          }
        };
      }
      if (micAudioCtx.state !== "running") {
        micAudioCtx.resume().catch(() => {});
      }
      if (micSourceNode) {
        try { micSourceNode.disconnect(); } catch (_) {}
      }
      micSourceNode = micAudioCtx.createMediaStreamSource(stream);
      micSourceNode.connect(micHpfNode || micGainNode);
    } catch (err) {
      console.warn("WebAudio pipeline fallback to raw track:", err);
    }

    updateMicGain();
    return getLocalAudioTrack();
  }

  async function replaceTrackAllPeers(track) {
    const tasks = [];
    for (const peer of peers.values()) {
      const sender = peer.audioTransceiver && peer.audioTransceiver.sender;
      if (!sender || sender.track === track) continue;
      tasks.push(sender.replaceTrack(track).catch(() => {}));
    }
    await Promise.all(tasks);
  }

  async function stopLocalMic() {
    await replaceTrackAllPeers(null);
    if (micSourceNode) {
      try { micSourceNode.disconnect(); } catch (_) {}
      micSourceNode = null;
    }
    if (micHpfNode) {
      try { micHpfNode.disconnect(); } catch (_) {}
      micHpfNode = null;
    }
    if (micGainNode) {
      try { micGainNode.disconnect(); } catch (_) {}
      micGainNode = null;
    }
    if (micAudioCtx) {
      try { await micAudioCtx.close(); } catch (_) {}
      micAudioCtx = null;
    }
    micAnalyser = null;
    micDestStream = null;
    micTimeBuf = null;
    if (localStream) {
      for (const t of localStream.getTracks()) {
        try {
          t.stop();
        } catch (_) {}
      }
      localStream = null;
    }
    selfSpeaking = false;
  }

  function buildAudioConstraints() {
    const ec = Boolean(audioPrefs.echoCancellation);
    const constraints = {
      echoCancellation: ec,
      noiseSuppression: Boolean(audioPrefs.noiseSuppression),
      autoGainControl: ec ? true : Boolean(audioPrefs.autoGainControl),
      channelCount: 1,
    };
    if (!ec) {
      // Only request ultra-low capture latency when hardware AEC is off
      // so Android Chrome / iOS Safari always engage full hardware VoiceProcessing AEC when ON.
      constraints.latency = 0.01;
    }
    if (selectedInputDeviceId) {
      constraints.deviceId = { ideal: selectedInputDeviceId };
    }
    return constraints;
  }

  function applySpeakerSettingsToElement(audioEl) {
    if (!audioEl) return;
    audioEl.muted = !speakerOn;
    if (!isIOS) {
      audioEl.volume = Math.max(0, Math.min(1, speakerVolume));
    }
    if (supportsSinkId && selectedOutputDeviceId) {
      audioEl.setSinkId(selectedOutputDeviceId).catch(() => {});
    }
  }

  function applySpeakerSettingsAllPeers() {
    for (const peer of peers.values()) {
      applySpeakerSettingsToElement(peer.audioEl);
      if (speakerOn && peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
        peer.audioEl.play().catch(() => {});
      }
    }
    if (!speakerOn && nudgeAudioEl) {
      try {
        nudgeAudioEl.pause();
        nudgeAudioEl.currentTime = 0;
        nudgeAudioEl.muted = true;
      } catch (_) {}
    }
    if (speakerModeBtn) {
      speakerModeBtn.setAttribute("aria-pressed", String(speakerOn));
      speakerModeBtn.classList.toggle("is-inverted", speakerOn);
      speakerModeBtn.classList.toggle("is-voice-off", inCall && !voiceConnected);
    }
    if (speakerModeIcon) {
      speakerModeIcon.innerHTML = speakerOn ? SVG_SPEAKER_ON : SVG_SPEAKER_OFF;
    }
    if (volumeValue) {
      volumeValue.textContent = `${Math.round(speakerVolume * 100)}%`;
    }
  }

  async function refreshAudioDevices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices.filter((d) => d.kind === "audioinput");
      const outputs = devices.filter((d) => d.kind === "audiooutput");

      inputDeviceSelect.innerHTML = '<option value="">Mặc định của máy</option>';
      inputs.forEach((dev, i) => {
        const opt = document.createElement("option");
        opt.value = dev.deviceId;
        opt.textContent = dev.label || `Micro ${i + 1}`;
        if (dev.deviceId === selectedInputDeviceId) opt.selected = true;
        inputDeviceSelect.appendChild(opt);
      });

      if (supportsSinkId && outputs.length > 0) {
        outputDeviceSelect.innerHTML = '<option value="">Mặc định của máy</option>';
        outputs.forEach((dev, i) => {
          const opt = document.createElement("option");
          opt.value = dev.deviceId;
          opt.textContent = dev.label || `Loa / Tai nghe ${i + 1}`;
          if (dev.deviceId === selectedOutputDeviceId) opt.selected = true;
          outputDeviceSelect.appendChild(opt);
        });
        outputDeviceSelect.classList.remove("hidden");
        outputDeviceNote.textContent = "Chọn trực tiếp loa hoặc tai nghe đang kết nối với máy.";
      } else {
        outputDeviceSelect.classList.add("hidden");
        outputDeviceNote.textContent =
          "Trên điện thoại: âm thanh phát ra loa máy hoặc tự chuyển sang tai nghe / AirPods khi bạn kết nối.";
      }
    } catch (_) {}
  }

  async function applyAudioConstraintsLive(forceReacquire = false) {
    const rawTrack = getRawAudioTrack();
    if (!rawTrack) return;

    if (!forceReacquire && typeof rawTrack.applyConstraints === "function") {
      try {
        await rawTrack.applyConstraints(buildAudioConstraints());
        return;
      } catch (_) {
        // Fallback to clean re-acquire
      }
    }

    // Smooth re-acquire & swap source cleanly
    try {
      if (shouldBypassWebAudioMic()) {
        teardownMicAudioCtx();
      }
      const freshStream = await navigator.mediaDevices.getUserMedia({
        video: false,
        audio: buildAudioConstraints(),
      });
      const freshRaw = freshStream.getAudioTracks()[0];
      if (!freshRaw) return;
      const oldStream = localStream;
      const outTrack = attachStreamToMicPipeline(freshStream);
      attachRawTrackLifecycle(freshRaw, freshStream);
      if (outTrack) {
        await replaceTrackAllPeers(outTrack);
      }
      if (oldStream) {
        for (const t of oldStream.getTracks()) {
          try { t.stop(); } catch (_) {}
        }
      }
      refreshAudioDevices();
    } catch (err) {
      console.warn("Re-acquire mic failed:", err);
      showToast("Không đổi được cài đặt micro lúc này.");
    }
  }

  function attachRawTrackLifecycle(rawTrack, stream) {
    if (!rawTrack) return;
    rawTrack.onended = () => {
      if (inCall && localStream === stream) {
        micNeedsGesture = true;
        resumeMicBtn.classList.remove("hidden");
        if (signaling && lastBroadcastMuted !== true) {
          lastBroadcastMuted = true;
          signaling.sendState(true);
        }
        syncMicControlsUI();
        renderPeers();
      }
    };
    rawTrack.onmute = () => {
      if (inCall && localStream === stream) {
        audioInterrupted = true;
        selfSpeaking = false;
        renderPeers();
      }
    };
    rawTrack.onunmute = () => {
      if (inCall && localStream === stream) {
        micNeedsGesture = false;
        resumeMicBtn.classList.add("hidden");
        updateMicGain();
        if (signaling && lastBroadcastMuted !== userMuted) {
          lastBroadcastMuted = userMuted;
          signaling.sendState(userMuted);
        }
        for (const peer of peers.values()) {
          applySpeakerSettingsToElement(peer.audioEl);
          if (peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
            peer.audioEl.play().catch(() => {});
          }
        }
        syncMicControlsUI();
        renderPeers();
      }
    };
  }

  async function acquireLocalMic() {
    const existingRaw = getRawAudioTrack();
    if (existingRaw) return getLocalAudioTrack();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showSystemBanner("Trình duyệt không hỗ trợ micro (cần truy cập bằng HTTPS trên iOS/Android).");
      return null;
    }

    if (micAcquiring) return micAcquiring;

    micAcquiring = navigator.mediaDevices
      .getUserMedia({
        video: false,
        audio: buildAudioConstraints(),
      })
      .then((stream) => {
        micNeedsGesture = false;
        resumeMicBtn.classList.add("hidden");
        const outTrack = attachStreamToMicPipeline(stream);
        refreshAudioDevices();
        const rawTrack = stream.getAudioTracks()[0] || null;
        attachRawTrackLifecycle(rawTrack, stream);
        return outTrack;
      })
      .catch((err) => {
        console.warn("getUserMedia failed:", err);
        micNeedsGesture = true;
        if (inCall && peers.size > 0) {
          resumeMicBtn.classList.remove("hidden");
        }
        return null;
      })
      .finally(() => {
        micAcquiring = null;
      });

    return micAcquiring;
  }

  async function syncMicHardware(fromUserGesture = false) {
    if (!inCall || !voiceConnected) return;
    let rawTrack = getRawAudioTrack();

    if (!rawTrack && (!micNeedsGesture || fromUserGesture)) {
      await acquireLocalMic();
      rawTrack = getRawAudioTrack();
    }

    const outTrack = getLocalAudioTrack();
    if (rawTrack && outTrack) {
      updateMicGain();
      await replaceTrackAllPeers(outTrack);
      resumeMicBtn.classList.add("hidden");
    } else {
      selfSpeaking = false;
      if (shouldMicTransmit()) {
        resumeMicBtn.classList.remove("hidden");
      }
    }

    const reportedMuted = userMuted || !rawTrack;
    if (signaling && reportedMuted !== lastBroadcastMuted) {
      lastBroadcastMuted = reportedMuted;
      signaling.sendState(reportedMuted);
    }

    syncMicControlsUI();
    renderPeers();
  }

  function syncVoiceToggleUI() {
    if (optVoiceConnected) {
      optVoiceConnected.checked = Boolean(voiceConnected);
    }
  }

  function syncMicControlsUI() {
    const hasMic = Boolean(getRawAudioTrack());
    const off = !voiceConnected || userMuted || !hasMic;
    if (muteBtn) {
      muteBtn.setAttribute("aria-pressed", String(off));
      muteBtn.classList.toggle("is-muted-mic", off);
      muteBtn.classList.toggle("is-voice-off", inCall && !voiceConnected);
      muteBtn.classList.toggle("is-inverted", false);
    }
    if (muteIcon) {
      muteIcon.innerHTML = off ? SVG_MIC_OFF : SVG_MIC_ON;
    }
  }

  function setGeminiModelStatus(level) {
    const label = level === "ok" ? "Carbon" : level === "warn" ? "Neon" : "Helium";
    if (geminiModelText && geminiModelText.textContent !== label) {
      geminiModelText.textContent = label;
    }
    if (geminiNudgeBtn && geminiNudgeBtn.title !== label) {
      geminiNudgeBtn.title = label;
    }
  }

  // Unified luxury dark iOS header status (zero phone/call wording)
  function updateCallStatusUI() {
    if (leaveBtn) {
      leaveBtn.textContent = inCall ? "Ngắt kết nối" : "Kết nối lại";
      leaveBtn.classList.toggle("is-disconnected", !inCall);
    }
    if (!inCall) {
      if (callStatusDot) callStatusDot.className = "ws-dot";
      if (wsPeerTitle) wsPeerTitle.textContent = "Workspace";
      if (callStatusText) callStatusText.textContent = "Đã ngắt kết nối";
      setGeminiModelStatus("idle");
      return;
    }

    const count = peers.size;
    if (count === 0) {
      if (callStatusDot) callStatusDot.className = "ws-dot";
      if (wsPeerTitle) wsPeerTitle.textContent = "Workspace";
      if (callStatusText) {
        callStatusText.textContent = voiceConnected
          ? "Đang chờ kết nối..."
          : "Chỉ nhắn tin · Đang chờ...";
      }
      setGeminiModelStatus("idle");
      return;
    }

    let connectedCount = 0;
    let anyNatBlocked = false;
    let anyWaitingSdp = false;
    let anyVoiceOff = !voiceConnected;
    const peerList = Array.from(peers.values());
    for (const p of peerList) {
      if (p.voiceEnabled === false) {
        anyVoiceOff = true;
        continue;
      }
      if (p.connState === "connected") connectedCount++;
      if (p.natBlocked) anyNatBlocked = true;
      if (p.pc && !p.pc.currentRemoteDescription) anyWaitingSdp = true;
    }

    if (wsPeerTitle) {
      wsPeerTitle.textContent =
        count === 1 ? (peerList[0].name || "Thành viên") : `Workspace · ${count + 1}`;
    }

    if (!voiceConnected || (count === 1 && peerList[0].voiceEnabled === false)) {
      if (callStatusDot) callStatusDot.className = "ws-dot ok";
      if (callStatusText) callStatusText.textContent = "Đang hoạt động · Chỉ nhắn tin";
      setGeminiModelStatus("ok");
    } else if (connectedCount > 0) {
      if (callStatusDot) callStatusDot.className = "ws-dot ok";
      const single = count === 1 ? peerList[0] : null;
      if (callStatusText) {
        callStatusText.textContent =
          single && single.muted ? "Đang hoạt động · Đang tắt mic" : "Đang hoạt động";
      }
      setGeminiModelStatus("ok");
    } else if (anyVoiceOff && !anyWaitingSdp && !anyNatBlocked) {
      if (callStatusDot) callStatusDot.className = "ws-dot ok";
      if (callStatusText) callStatusText.textContent = "Đang hoạt động · Chỉ nhắn tin";
      setGeminiModelStatus("ok");
    } else if (anyNatBlocked) {
      if (callStatusDot) callStatusDot.className = "ws-dot warn";
      if (callStatusText) callStatusText.textContent = "Mạng hạn chế (cần TURN)";
      setGeminiModelStatus("warn");
    } else if (anyWaitingSdp) {
      if (callStatusDot) callStatusDot.className = "ws-dot warn";
      if (callStatusText) callStatusText.textContent = "Đang đồng bộ...";
      setGeminiModelStatus("warn");
    } else {
      if (callStatusDot) callStatusDot.className = "ws-dot warn";
      if (callStatusText) callStatusText.textContent = "Đang kết nối...";
      setGeminiModelStatus("warn");
    }
  }

  function stopCallTimer() {}

  function renderPeers() {
    updateCallStatusUI();
  }

  // Zero-effect battery mode: disable periodic getStats / speaking-ring polling completely
  function startStatsPolling() {
    // Intentionally disabled for minimum battery consumption
  }

  function stopStatsPolling() {
    clearInterval(statsTimer);
    statsTimer = null;
  }

  function closePeerVoice(entry) {
    if (!entry) return;
    clearTimeout(entry.iceRestartTimer);
    clearTimeout(entry.iceRetryTimer);
    clearTimeout(entry.handshakeTimer);
    clearTimeout(entry.handshakeFallbackTimer);
    clearTimeout(entry.natHintTimer);
    entry.iceRestartTimer = null;
    entry.iceRetryTimer = null;
    entry.handshakeTimer = null;
    entry.handshakeFallbackTimer = null;
    entry.natHintTimer = null;
    if (entry.pc) {
      try {
        entry.pc.onicecandidate = null;
        entry.pc.ontrack = null;
        entry.pc.onnegotiationneeded = null;
        entry.pc.onconnectionstatechange = null;
        entry.pc.oniceconnectionstatechange = null;
        entry.pc.close();
      } catch (_) {}
      entry.pc = null;
    }
    entry.audioTransceiver = null;
    if (entry.audioEl) {
      entry.audioEl.srcObject = null;
      entry.audioEl.remove();
      entry.audioEl = null;
    }
    entry.makingOffer = false;
    entry.ignoreOffer = false;
    entry.isSettingRemoteAnswerPending = false;
    entry.pendingCandidates = [];
    entry.natBlocked = false;
    entry.speaking = false;
    entry.connState = "voice-off";
  }

  // WebRTC Peer Management (Perfect Negotiation)
  function ensurePeer(peerId, name = "Người tham gia", muted = false, voiceEnabled = true) {
    let entry = peers.get(peerId);
    if (entry) {
      if (name && name !== "Người tham gia") entry.name = name;
      if (typeof voiceEnabled === "boolean") entry.voiceEnabled = voiceEnabled;
      if (voiceConnected && entry.voiceEnabled !== false) {
        if (!entry.pc || entry.pc.signalingState === "closed") {
          closePeerVoice(entry);
          attachPeerVoice(entry);
        }
      } else if (entry.pc) {
        closePeerVoice(entry);
      }
      return entry;
    }

    const polite = myPeerId < peerId;
    entry = {
      id: peerId,
      name,
      muted,
      voiceEnabled: voiceEnabled !== false,
      pc: null,
      audioTransceiver: null,
      audioEl: null,
      polite,
      makingOffer: false,
      ignoreOffer: false,
      isSettingRemoteAnswerPending: false,
      pendingCandidates: [],
      iceRestartTimer: null,
      iceRetryTimer: null,
      handshakeTimer: null,
      handshakeFallbackTimer: null,
      natHintTimer: null,
      natBlocked: false,
      createdAt: Date.now(),
      lastIceRestartAt: 0,
      connState: "voice-off",
      speaking: false,
      localSid: "",
      remoteSid: "",
      lastHardResetAt: 0,
      stuckSince: 0,
    };

    peers.set(peerId, entry);
    if (voiceConnected && entry.voiceEnabled !== false) {
      attachPeerVoice(entry);
    } else {
      updateCallStatusUI();
      renderPeers();
    }
    return entry;
  }

  function attachPeerVoice(entry) {
    if (!entry || !inCall || !voiceConnected || entry.voiceEnabled === false) return;
    if (entry.pc && entry.pc.signalingState !== "closed") return;
    const peerId = entry.id;
    closePeerVoice(entry);

    const pc = new RTCPeerConnection({
      iceServers: appConfig.iceServers,
      iceCandidatePoolSize: 0,
    });

    const audioEl = document.createElement("audio");
    audioEl.autoplay = true;
    audioEl.playsInline = true;
    audioEl.setAttribute("playsinline", "");
    applySpeakerSettingsToElement(audioEl);
    remoteAudiosEl.appendChild(audioEl);

    entry.pc = pc;
    entry.audioEl = audioEl;
    entry.createdAt = Date.now();
    entry.connState = "connecting";
    // Unique id for this RTCPeerConnection session so both sides can detect when the other rebuilt its connection
    entry.localSid = generatePeerId();
    entry.remoteSid = "";
    entry.stuckSince = Date.now();

    // Always add sendrecv audio transceiver so remote audio works immediately
    // even if local mic is muted, and replaceTrack needs zero renegotiation.
    const currentTrack = getLocalAudioTrack();
    const outStream = micDestStream || localStream;
    const transceiver = currentTrack
      ? pc.addTransceiver(currentTrack, {
          direction: "sendrecv",
          streams: outStream ? [outStream] : [],
        })
      : pc.addTransceiver("audio", { direction: "sendrecv" });
    entry.audioTransceiver = transceiver;
    applyLowLatencyReceiver(transceiver.receiver);
    applyLowLatencySender(transceiver.sender);

    pc.onicecandidate = (ev) => {
      if (ev.candidate && signaling && entry.pc === pc) {
        sendPeerSignal(entry, { candidate: ev.candidate.toJSON() });
      }
    };

    pc.ontrack = (ev) => {
      applyLowLatencyReceiver(ev.receiver);
      const stream = (ev.streams && ev.streams[0]) || new MediaStream([ev.track]);
      if (entry.audioEl.srcObject !== stream) {
        entry.audioEl.srcObject = stream;
      }
      applySpeakerSettingsToElement(entry.audioEl);
      const tryPlay = () => {
        if (!inCall || !peers.has(peerId)) return;
        applySpeakerSettingsToElement(entry.audioEl);
        if (!entry.audioEl.paused) {
          unlockAudioBtn.classList.add("hidden");
          return;
        }
        entry.audioEl
          .play()
          .then(() => {
            unlockAudioBtn.classList.add("hidden");
          })
          .catch(() => {
            if (speakerOn) unlockAudioBtn.classList.remove("hidden");
          });
      };
      if (!entry.audioEl._pauseBound) {
        entry.audioEl._pauseBound = true;
        entry.audioEl.addEventListener("pause", () => {
          if (inCall && peers.has(peerId) && entry.audioEl.srcObject) {
            audioInterrupted = true;
          }
        });
      }
      tryPlay();
      ev.track.addEventListener("unmute", () => {
        if (entry.audioEl.paused) tryPlay();
      });
    };

    pc.onnegotiationneeded = async () => {
      if (!inCall || !voiceConnected || !signaling || entry.pc !== pc) return;
      // Avoid duplicate initial glare: let the impolite peer kick off initial offer
      // while still allowing renegotiation after connection is established.
      if (entry.polite && !pc.currentRemoteDescription) return;
      await sendOffer(entry, false);
    };

    const triggerIceRestart = (entryRef) => {
      if (!inCall || !voiceConnected || !peers.has(peerId) || entryRef.pc !== pc) return;
      const now = Date.now();
      if (now - entryRef.lastIceRestartAt < 4500) return;
      entryRef.lastIceRestartAt = now;
      sendOffer(entryRef, true);
    };

    const clearConnectWatchdogs = () => {
      clearTimeout(entry.handshakeTimer);
      entry.handshakeTimer = null;
      clearTimeout(entry.handshakeFallbackTimer);
      entry.handshakeFallbackTimer = null;
      clearTimeout(entry.natHintTimer);
      entry.natHintTimer = null;
    };

    const handleConnChange = () => {
      if (entry.pc !== pc) return;
      const st = pc.connectionState || pc.iceConnectionState;
      const ice = pc.iceConnectionState;
      if (st === "connected" || st === "completed" || ice === "connected" || ice === "completed") {
        entry.connState = "connected";
        entry.natBlocked = false;
        clearConnectWatchdogs();
        clearTimeout(entry.iceRestartTimer);
        entry.iceRestartTimer = null;
        clearTimeout(entry.iceRetryTimer);
        entry.iceRetryTimer = null;
        applyLowLatencyReceiver(entry.audioTransceiver && entry.audioTransceiver.receiver);
        applyLowLatencySender(entry.audioTransceiver && entry.audioTransceiver.sender);
      } else if (st === "disconnected" || ice === "disconnected") {
        entry.connState = "disconnected";
        if (!entry.iceRestartTimer) {
          entry.iceRestartTimer = setTimeout(() => {
            entry.iceRestartTimer = null;
            if (
              peers.has(peerId) &&
              pc.iceConnectionState !== "connected" &&
              pc.iceConnectionState !== "completed"
            ) {
              triggerIceRestart(entry);
            }
          }, 3500);
        }
      } else if (st === "failed" || ice === "failed") {
        entry.connState = "failed";
        triggerIceRestart(entry);
        if (!entry.iceRetryTimer) {
          entry.iceRetryTimer = setTimeout(() => {
            entry.iceRetryTimer = null;
            if (
              inCall &&
              peers.has(peerId) &&
              pc.connectionState !== "connected" &&
              pc.iceConnectionState !== "connected" &&
              pc.iceConnectionState !== "completed"
            ) {
              triggerIceRestart(entry);
            }
          }, 6000);
        }
      } else {
        entry.connState = "connecting";
      }
      updateCallStatusUI();
      renderPeers();
    };

    pc.onconnectionstatechange = handleConnChange;
    pc.oniceconnectionstatechange = handleConnChange;

    // One-shot handshake watchdogs (cleared as soon as connected -> 0 battery overhead)
    entry.handshakeTimer = setTimeout(() => {
      entry.handshakeTimer = null;
      if (!inCall || !peers.has(peerId) || entry.connState === "connected") return;
      if (!pc.currentRemoteDescription && !entry.polite) {
        sendOffer(entry, false);
      }
    }, 1500);

    entry.handshakeFallbackTimer = setTimeout(() => {
      entry.handshakeFallbackTimer = null;
      if (!inCall || !peers.has(peerId) || entry.connState === "connected") return;
      if (!pc.currentRemoteDescription) {
        sendOffer(entry, false);
      }
    }, 3200);

    entry.natHintTimer = setTimeout(() => {
      entry.natHintTimer = null;
      if (!inCall || !peers.has(peerId) || entry.connState === "connected") return;
      if (pc.currentRemoteDescription) {
        triggerIceRestart(entry);
        if (!appConfig.hasTurn) {
          entry.natBlocked = true;
          updateCallStatusUI();
          renderPeers();
        }
      } else {
        sendOffer(entry, false);
      }
    }, 12000);

    updateCallStatusUI();
    renderPeers();
    startStatsPolling();
    return entry;
  }

  async function sendOffer(entry, iceRestart) {
    if (!inCall || !voiceConnected || !signaling || !entry || !entry.pc || entry.voiceEnabled === false || !peers.has(entry.id)) return;
    if (entry.makingOffer) return;
    const { pc } = entry;
    if (pc.signalingState === "closed") return;

    try {
      entry.makingOffer = true;
      if (iceRestart && pc.signalingState !== "stable") {
        try {
          await pc.setLocalDescription({ type: "rollback" });
        } catch (_) {}
      }
      const rawOffer = await pc.createOffer(iceRestart ? { iceRestart: true } : undefined);
      const offer = {
        type: rawOffer.type,
        sdp: optimizeVoiceSdp(rawOffer.sdp),
      };
      if (pc.signalingState !== "stable" || entry.pc !== pc) return;
      try {
        await pc.setLocalDescription(offer);
      } catch (_) {
        await pc.setLocalDescription(rawOffer);
      }
      if (entry.pc !== pc) return;
      sendPeerSignal(entry, { description: pc.localDescription.toJSON() });
    } catch (err) {
      console.warn("sendOffer error:", err);
    } finally {
      entry.makingOffer = false;
    }
  }

  function sendPeerSignal(entry, payload) {
    if (!signaling || !entry) return;
    signaling.sendSignal(
      entry.id,
      Object.assign({}, payload, { sid: entry.localSid || "", rsid: entry.remoteSid || "" })
    );
  }

  // Tear down & rebuild the RTCPeerConnection for one peer (fresh DTLS/ICE session)
  function hardResetPeerVoice(entry) {
    if (!entry || !inCall || !voiceConnected || entry.voiceEnabled === false) return false;
    entry.lastHardResetAt = Date.now();
    closePeerVoice(entry);
    attachPeerVoice(entry);
    updateCallStatusUI();
    return Boolean(entry.pc);
  }

  function requestPeerVoiceRebuild(entry) {
    if (!entry || !inCall || !voiceConnected || entry.voiceEnabled === false) return;
    const now = Date.now();
    if (now - (entry.lastHardResetAt || 0) <= 3000) return;
    if (!entry.polite) {
      hardResetPeerVoice(entry);
      sendOffer(entry, false);
    } else {
      entry.lastHardResetAt = now;
      sendPeerSignal(entry, { resetReq: true });
    }
  }

  async function handleIncomingSignal(fromPeerId, payload, isRetry = false) {
    if (!inCall || !voiceConnected || !payload) return;
    const entry = ensurePeer(
      fromPeerId,
      "Người tham gia",
      false,
      payload.description || payload.resetReq || payload.syncCheck ? true : undefined
    );
    if (!entry.pc || entry.pc.signalingState === "closed") return;

    const hasSid = typeof payload.sid === "string" && payload.sid.length > 0;
    const isOffer = Boolean(payload.description && payload.description.type === "offer");
    const isAnswer = Boolean(payload.description && payload.description.type === "answer");

    // Remote (polite side) asks the impolite side to rebuild the stuck connection
    if (payload.resetReq) {
      if (!entry.polite && Date.now() - (entry.lastHardResetAt || 0) > 3000) {
        hardResetPeerVoice(entry);
        sendOffer(entry, false);
      }
      return;
    }

    // Remote just returned from background/video: verify both sides still share the same live session
    if (payload.syncCheck) {
      const sidMismatch =
        (hasSid && entry.remoteSid && payload.sid !== entry.remoteSid) ||
        (payload.rsid && entry.localSid && payload.rsid !== entry.localSid);
      const st = entry.pc.connectionState || entry.pc.iceConnectionState;
      const notConnected = entry.connState !== "connected" || (st !== "connected" && st !== "completed");
      if (sidMismatch || notConnected) {
        requestPeerVoiceRebuild(entry);
      }
      return;
    }

    if (hasSid) {
      // Answer/candidate addressed to one of our OLD connections -> stale, drop it
      if (!isOffer && payload.rsid && entry.localSid && payload.rsid !== entry.localSid) return;

      if (entry.remoteSid && payload.sid !== entry.remoteSid) {
        if (isOffer) {
          // Remote rebuilt its RTCPeerConnection (reload / background / watchdog):
          // rebuild ours too, otherwise DTLS fingerprint mismatch leaves one side stuck yellow forever
          hardResetPeerVoice(entry);
          if (!entry.pc) return;
        } else if (isAnswer) {
          // Remote answered from a NEW RTCPeerConnection -> trigger immediate clean rebuild instead of failing DTLS
          requestPeerVoiceRebuild(entry);
          return;
        } else if (payload.candidate) {
          if (!entry.pc.remoteDescription || !entry.pc.remoteDescription.type) {
            entry.pendingCandidates.push({ c: payload.candidate, sid: payload.sid });
          }
          return;
        }
      }
    }

    const pc = entry.pc;

    try {
      if (payload.description) {
        const desc = payload.description;
        const readyForOffer =
          !entry.makingOffer &&
          (pc.signalingState === "stable" || entry.isSettingRemoteAnswerPending);
        const offerCollision = desc.type === "offer" && !readyForOffer;

        entry.ignoreOffer = !entry.polite && offerCollision;
        if (entry.ignoreOffer) return;

        if (offerCollision && pc.signalingState !== "stable") {
          await pc.setLocalDescription({ type: "rollback" });
        }

        if (hasSid) entry.remoteSid = payload.sid;
        entry.isSettingRemoteAnswerPending = desc.type === "answer";
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(desc));
        } finally {
          entry.isSettingRemoteAnswerPending = false;
        }
        if (entry.pc !== pc) return;
        updateCallStatusUI();

        // Flush queued ICE candidates (skip ones belonging to another remote session)
        const queued = entry.pendingCandidates;
        entry.pendingCandidates = [];
        for (const item of queued) {
          const cand = item && item.c ? item.c : item;
          const candSid = item && item.c ? item.sid : "";
          if (candSid && entry.remoteSid && candSid !== entry.remoteSid) continue;
          await pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
        }

        if (desc.type === "offer") {
          const rawAnswer = await pc.createAnswer();
          const answer = {
            type: rawAnswer.type,
            sdp: optimizeVoiceSdp(rawAnswer.sdp),
          };
          try {
            await pc.setLocalDescription(answer);
          } catch (_) {
            await pc.setLocalDescription(rawAnswer);
          }
          if (entry.pc !== pc) return;
          sendPeerSignal(entry, { description: pc.localDescription.toJSON() });
        }
      } else if (payload.candidate) {
        if (entry.ignoreOffer) return;
        if (pc.remoteDescription && pc.remoteDescription.type) {
          await pc.addIceCandidate(new RTCIceCandidate(payload.candidate)).catch(() => {});
        } else {
          entry.pendingCandidates.push({ c: payload.candidate, sid: hasSid ? payload.sid : "" });
        }
      }
    } catch (err) {
      console.warn("handleIncomingSignal error:", err);
      // A fresh offer/answer that cannot be applied (e.g. remote rebuilt its connection) -> recover immediately
      if (!isRetry && inCall && voiceConnected && peers.has(fromPeerId)) {
        if (isOffer) {
          hardResetPeerVoice(entry);
          handleIncomingSignal(fromPeerId, payload, true);
        } else if (isAnswer) {
          requestPeerVoiceRebuild(entry);
        }
      }
    }
  }

  function removePeer(peerId) {
    const entry = peers.get(peerId);
    if (!entry) return;
    closePeerVoice(entry);
    peers.delete(peerId);
    updateCallStatusUI();
    renderPeers();
  }

  function removeAllPeers() {
    for (const peerId of Array.from(peers.keys())) {
      removePeer(peerId);
    }
    stopStatsPolling();
  }

  // Signaling Transport 1: Rust Axum WebSocket (/ws)
  function createWsSignaling(handlers) {
    let ws = null;
    let closedByUser = false;
    let reconnectAttempt = 0;
    let reconnectTimer = null;
    let pingTimer = null;
    let joinParams = null;

    function openSocket() {
      const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
      ws = new WebSocket(`${proto}//${window.location.host}/ws`);

      ws.onopen = () => {
        reconnectAttempt = 0;
        if (joinParams) {
          ws.send(JSON.stringify({ type: "join", ...joinParams }));
        }
        clearInterval(pingTimer);
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: "ping" }));
          }
        }, 20000);
      };

      ws.onmessage = (ev) => {
        let msg;
        try {
          msg = JSON.parse(ev.data);
        } catch (_) {
          return;
        }
        switch (msg.type) {
          case "joined":
            handlers.onJoined(msg.peer_id, msg.peers || []);
            break;
          case "peer_joined":
            handlers.onPeerJoined(msg.peer);
            break;
          case "peer_left":
            handlers.onPeerLeft(msg.peer_id);
            break;
          case "peer_state":
            handlers.onPeerState(msg.peer_id, msg.muted);
            break;
          case "signal":
            handlers.onSignal(msg.from, msg.payload);
            break;
          case "error":
            handlers.onError(msg.message || "Lỗi kết nối phòng.");
            break;
          default:
            break;
        }
      };

      ws.onclose = () => {
        clearInterval(pingTimer);
        if (closedByUser) return;
        handlers.onReconnecting();
        const delay = Math.min(1000 * Math.pow(2, reconnectAttempt++), 8000);
        reconnectTimer = setTimeout(openSocket, delay);
      };
    }

    return {
      connect(room, name, muted) {
        closedByUser = false;
        joinParams = { room, name, muted };
        openSocket();
      },
      sendSignal(to, payload) {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "signal", to, payload }));
        }
      },
      sendState(muted) {
        if (joinParams) joinParams.muted = muted;
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "state", muted }));
        }
      },
      disconnect() {
        closedByUser = true;
        clearTimeout(reconnectTimer);
        clearInterval(pingTimer);
        if (ws) {
          try {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ type: "leave" }));
            }
            ws.close();
          } catch (_) {}
          ws = null;
        }
      },
    };
  }

  // Dynamic loader for @supabase/supabase-js v2 (only fetched when in Supabase mode)
  function loadSupabaseLibrary() {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      return Promise.resolve(window.supabase);
    }
    if (supabaseLibPromise) return supabaseLibPromise;

    const urls = [
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js",
      "https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.min.js",
    ];

    supabaseLibPromise = new Promise((resolve, reject) => {
      let idx = 0;
      const tryNext = () => {
        if (idx >= urls.length) {
          supabaseLibPromise = null;
          reject(new Error("Không tải được thư viện Supabase Realtime."));
          return;
        }
        const script = document.createElement("script");
        script.src = urls[idx++];
        script.async = true;
        script.onload = () => {
          if (window.supabase && typeof window.supabase.createClient === "function") {
            resolve(window.supabase);
          } else {
            tryNext();
          }
        };
        script.onerror = tryNext;
        document.head.appendChild(script);
      };
      tryNext();
    });

    return supabaseLibPromise;
  }

  // Signaling Transport 2: Supabase Realtime (Presence + Broadcast) for Vercel deployment
  function createSupabaseSignaling(handlers) {
    let client = null;
    let channel = null;
    let channelGen = 0;
    let isSubscribing = false;
    let closedByUser = false;
    let hasJoinedOnce = false;
    let isSubscribed = false;
    let pendingSignals = [];
    let knownPeerIds = new Set();
    const peerDeviceById = new Map();
    const peerLeaveTimers = new Map();
    let localPeerId = "";
    let currentRoom = "";
    let currentName = "";
    let currentMuted = false;
    let currentVoiceEnabled = true;
    let currentJoinedAt = 0;
    let reconnectTimer = null;
    let reconnectAttempt = 0;

    function clearAllPeerLeaveTimers() {
      for (const t of peerLeaveTimers.values()) clearTimeout(t);
      peerLeaveTimers.clear();
    }

    function flushPendingSignals() {
      if (!channel || !isSubscribed || pendingSignals.length === 0) return;
      const queued = pendingSignals;
      pendingSignals = [];
      for (const msg of queued) {
        channel.send({
          type: "broadcast",
          event: "signal",
          payload: { from: localPeerId, to: msg.to, payload: msg.payload },
        });
      }
    }

    function syncPresence(expectedGen) {
      if (!channel || closedByUser) return;
      if (typeof expectedGen === "number" && expectedGen !== channelGen) return;
      const state = channel.presenceState();
      const rawPeers = [];

      for (const [key, presences] of Object.entries(state)) {
        if (key === localPeerId || !Array.isArray(presences) || presences.length === 0) {
          continue;
        }
        const latest = presences[presences.length - 1];
        if (latest.deviceId && latest.deviceId === localDeviceId) {
          continue;
        }
        rawPeers.push({
          id: key,
          deviceId: latest.deviceId || "",
          name: latest.name || "Khách",
          muted: Boolean(latest.muted),
          voiceEnabled: latest.voiceEnabled !== false,
          joinedAt: Number(latest.joinedAt) || 0,
        });
      }

      // Deduplicate ghost sessions from the same device (keep newest joinedAt)
      const byDevice = new Map();
      const peerList = [];
      for (const p of rawPeers) {
        if (!p.deviceId) {
          peerList.push(p);
          continue;
        }
        const prev = byDevice.get(p.deviceId);
        if (!prev || p.joinedAt >= prev.joinedAt) {
          byDevice.set(p.deviceId, p);
        }
      }
      for (const p of byDevice.values()) {
        peerList.push(p);
      }

      const currentIds = new Set(peerList.map((p) => p.id));
      const currentDevices = new Set(peerList.map((p) => p.deviceId).filter(Boolean));

      if (!hasJoinedOnce) {
        if (peerList.length >= appConfig.maxPeers) {
          handlers.onError(`Phòng đã đầy (tối đa ${appConfig.maxPeers} người).`);
          return;
        }
        hasJoinedOnce = true;
        knownPeerIds = currentIds;
        peerDeviceById.clear();
        for (const p of peerList) {
          if (p.deviceId) peerDeviceById.set(p.id, p.deviceId);
        }
        handlers.onJoined(localPeerId, peerList);
        return;
      }

      // First tear down any old peerId that was immediately replaced by the same device (e.g. after F5 reload)
      const replacedDevices = new Set();
      for (const oldId of Array.from(knownPeerIds)) {
        if (currentIds.has(oldId)) continue;
        const oldDev = peerDeviceById.get(oldId);
        if (oldDev && currentDevices.has(oldDev)) {
          replacedDevices.add(oldDev);
          if (peerLeaveTimers.has(oldId)) {
            clearTimeout(peerLeaveTimers.get(oldId));
            peerLeaveTimers.delete(oldId);
          }
          knownPeerIds.delete(oldId);
          peerDeviceById.delete(oldId);
          handlers.onPeerLeft(oldId, true);
        }
      }

      for (const peer of peerList) {
        if (peer.deviceId) peerDeviceById.set(peer.id, peer.deviceId);
        if (peerLeaveTimers.has(peer.id)) {
          clearTimeout(peerLeaveTimers.get(peer.id));
          peerLeaveTimers.delete(peer.id);
        }
        if (!knownPeerIds.has(peer.id)) {
          knownPeerIds.add(peer.id);
          handlers.onPeerJoined(peer, Boolean(peer.deviceId && replacedDevices.has(peer.deviceId)));
        }
      }

      for (const oldId of Array.from(knownPeerIds)) {
        if (currentIds.has(oldId)) continue;
        // Grace period (4.5s) absorbs brief presence flickers during video/music or Wi-Fi/4G handoff
        if (!peerLeaveTimers.has(oldId)) {
          const timer = setTimeout(() => {
            peerLeaveTimers.delete(oldId);
            if (closedByUser || !knownPeerIds.has(oldId)) return;
            knownPeerIds.delete(oldId);
            peerDeviceById.delete(oldId);
            handlers.onPeerLeft(oldId, false);
          }, 4500);
          peerLeaveTimers.set(oldId, timer);
        }
      }
    }

    async function subscribeChannel(room, name, muted) {
      const gen = ++channelGen;
      isSubscribing = true;
      isSubscribed = false;
      clearTimeout(reconnectTimer);
      reconnectTimer = null;

      try {
        const sb = await loadSupabaseLibrary();
        if (closedByUser || gen !== channelGen) return;

        if (!client) {
          client = sb.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
            realtime: { params: { eventsPerSecond: 40 } },
          });
        }

        // Detach old channel BEFORE removeChannel so its async CLOSED callback is strictly ignored
        const prevChannel = channel;
        channel = null;
        if (prevChannel) {
          try {
            await client.removeChannel(prevChannel);
          } catch (_) {}
        }
        if (closedByUser || gen !== channelGen) return;

        const nextChannel = client.channel(`voice-room:${room}`, {
          config: {
            broadcast: { self: false },
            presence: { key: localPeerId },
          },
        });
        channel = nextChannel;

        nextChannel
          .on("presence", { event: "sync" }, () => syncPresence(gen))
          .on("broadcast", { event: "signal" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || payload.to !== localPeerId) return;
            handlers.onSignal(payload.from, payload.payload);
          })
          .on("broadcast", { event: "state" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            handlers.onPeerState(
              payload.from,
              Boolean(payload.muted),
              typeof payload.voiceEnabled === "boolean" ? payload.voiceEnabled : undefined
            );
          })
          .on("broadcast", { event: "chat" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId || !payload.text) return;
            if (typeof handlers.onChat === "function") {
              handlers.onChat(
                payload.from,
                payload.name || "Thành viên",
                String(payload.text),
                payload.msgId || "",
                payload.deviceId || "",
                payload.replyTo || null,
                Number(payload.createdAt) || 0
              );
            }
          })
          .on("broadcast", { event: "chat_react" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId || !payload.msgId) return;
            if (typeof handlers.onChatReact === "function") {
              handlers.onChatReact(payload.msgId, payload.deviceId || payload.from, String(payload.emoji || ""));
            }
          })
          .on("broadcast", { event: "chat_recall" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId || !payload.msgId) return;
            if (typeof handlers.onChatRecall === "function") {
              handlers.onChatRecall(payload.msgId, payload.deviceId || "");
            }
          })
          .on("broadcast", { event: "chat_edit" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId || !payload.msgId || !payload.text) return;
            if (typeof handlers.onChatEdit === "function") {
              handlers.onChatEdit(
                payload.msgId,
                payload.deviceId || "",
                String(payload.text),
                Number(payload.editedAt) || Date.now()
              );
            }
          })
          .on("broadcast", { event: "chat_img" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (typeof handlers.onChatImageChunk === "function") {
              handlers.onChatImageChunk(payload);
            }
          })
          .on("broadcast", { event: "chat_sync_req" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (payload.to && payload.to !== localPeerId) return;
            if (typeof handlers.onChatSyncReq === "function") {
              handlers.onChatSyncReq(
                payload.from,
                Array.isArray(payload.knownIds) ? payload.knownIds : [],
                Number(payload.sinceTs) || 0
              );
            }
          })
          .on("broadcast", { event: "chat_sync_res" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (payload.to !== localPeerId || !Array.isArray(payload.items)) return;
            if (typeof handlers.onChatSyncRes === "function") {
              handlers.onChatSyncRes(payload.items);
            }
          })
          .on("broadcast", { event: "chat_sync_img" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (payload.to !== localPeerId) return;
            if (typeof handlers.onChatSyncImgChunk === "function") {
              handlers.onChatSyncImgChunk(payload);
            }
          })
          .on("broadcast", { event: "chat_typing" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (typeof handlers.onChatTyping === "function") {
              handlers.onChatTyping(payload.from, payload.name || "Người kia", Boolean(payload.typing));
            }
          })
          .on("broadcast", { event: "chat_seen" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId || !Array.isArray(payload.msgIds)) return;
            if (typeof handlers.onChatSeen === "function") {
              handlers.onChatSeen(payload.msgIds);
            }
          })
          .on("broadcast", { event: "chat_nudge" }, ({ payload }) => {
            if (closedByUser || gen !== channelGen) return;
            if (!payload || !payload.from || payload.from === localPeerId) return;
            if (typeof handlers.onChatNudge === "function") {
              handlers.onChatNudge(payload.from, payload.name || "Người kia");
            }
          });

        nextChannel.subscribe(async (status) => {
          if (closedByUser || gen !== channelGen || nextChannel !== channel) return;
          if (status === "SUBSCRIBED") {
            isSubscribing = false;
            isSubscribed = true;
            reconnectAttempt = 0;
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
            await nextChannel.track({
              id: localPeerId,
              deviceId: localDeviceId,
              name,
              muted: currentMuted,
              voiceEnabled: currentVoiceEnabled,
              joinedAt: currentJoinedAt || Date.now(),
            });
            if (closedByUser || gen !== channelGen) return;
            flushPendingSignals();
            if (hasJoinedOnce && typeof handlers.onReconnected === "function") {
              handlers.onReconnected();
            }
            // Ensure joined state triggers even if room is empty and sync arrives immediately
            setTimeout(() => {
              if (!closedByUser && gen === channelGen && !hasJoinedOnce) syncPresence(gen);
            }, 350);
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
            isSubscribing = false;
            isSubscribed = false;
            handlers.onReconnecting();
            if (!reconnectTimer) {
              const delay = Math.min(2000 + reconnectAttempt * 1500, 6000);
              reconnectAttempt++;
              reconnectTimer = setTimeout(() => {
                reconnectTimer = null;
                if (!closedByUser && gen === channelGen) {
                  subscribeChannel(room, name, currentMuted);
                }
              }, delay);
            }
          }
        });
      } catch (err) {
        if (gen === channelGen) {
          isSubscribing = false;
          handlers.onError(err.message || "Không kết nối được Supabase Realtime.");
        }
      }
    }

    return {
      connect(room, name, muted, presetPeerId) {
        closedByUser = false;
        hasJoinedOnce = false;
        isSubscribed = false;
        isSubscribing = false;
        reconnectAttempt = 0;
        pendingSignals = [];
        knownPeerIds = new Set();
        peerDeviceById.clear();
        clearAllPeerLeaveTimers();
        localPeerId = presetPeerId || generatePeerId();
        currentRoom = room;
        currentName = name;
        currentMuted = Boolean(muted);
        currentVoiceEnabled = true;
        currentJoinedAt = Date.now();
        subscribeChannel(room, name, currentMuted);
      },
      ensureConnected() {
        if (closedByUser || !currentRoom || isSubscribed || isSubscribing) return;
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
        subscribeChannel(currentRoom, currentName, currentMuted);
      },
      sendSignal(to, payload) {
        if (!channel || !isSubscribed) {
          if (pendingSignals.length < 40) {
            pendingSignals.push({ to, payload });
          }
          return;
        }
        channel.send({
          type: "broadcast",
          event: "signal",
          payload: { from: localPeerId, to, payload },
        });
      },
      sendState(muted, voiceEnabled) {
        currentMuted = Boolean(muted);
        const voiceChanged = typeof voiceEnabled === "boolean" && currentVoiceEnabled !== voiceEnabled;
        if (typeof voiceEnabled === "boolean") {
          currentVoiceEnabled = voiceEnabled;
        }
        if (!channel || !isSubscribed) return;
        channel.send({
          type: "broadcast",
          event: "state",
          payload: { from: localPeerId, muted: currentMuted, voiceEnabled: currentVoiceEnabled },
        });
        if (voiceChanged) {
          channel
            .track({
              id: localPeerId,
              deviceId: localDeviceId,
              name: currentName,
              muted: currentMuted,
              voiceEnabled: currentVoiceEnabled,
              joinedAt: currentJoinedAt || Date.now(),
            })
            .catch(() => {});
        }
      },
      sendChat(text, senderName, msgId, replyTo = null, createdAt = 0) {
        if (!channel || !isSubscribed) return false;
        channel.send({
          type: "broadcast",
          event: "chat",
          payload: {
            from: localPeerId,
            deviceId: localDeviceId,
            name: senderName || "Thành viên",
            text,
            msgId: msgId || "",
            replyTo: replyTo || null,
            createdAt: Number(createdAt) || Date.now(),
          },
        });
        return true;
      },
      sendChatReact(msgId, emoji) {
        if (!channel || !isSubscribed || !msgId) return false;
        channel.send({
          type: "broadcast",
          event: "chat_react",
          payload: {
            from: localPeerId,
            deviceId: localDeviceId,
            msgId,
            emoji: emoji || "",
          },
        });
        return true;
      },
      sendChatRecall(msgId) {
        if (!channel || !isSubscribed || !msgId) return false;
        channel.send({
          type: "broadcast",
          event: "chat_recall",
          payload: {
            from: localPeerId,
            deviceId: localDeviceId,
            msgId,
          },
        });
        return true;
      },
      sendChatEdit(msgId, text, editedAt) {
        if (!channel || !isSubscribed || !msgId || !text) return false;
        channel.send({
          type: "broadcast",
          event: "chat_edit",
          payload: {
            from: localPeerId,
            deviceId: localDeviceId,
            msgId,
            text,
            editedAt: Number(editedAt) || Date.now(),
          },
        });
        return true;
      },
      sendChatTyping(typing, senderName) {
        if (!channel || !isSubscribed) return;
        channel.send({
          type: "broadcast",
          event: "chat_typing",
          payload: { from: localPeerId, name: senderName || "Khách", typing: Boolean(typing) },
        });
      },
      sendChatSeen(msgIds) {
        if (!channel || !isSubscribed || !Array.isArray(msgIds) || msgIds.length === 0) return;
        channel.send({
          type: "broadcast",
          event: "chat_seen",
          payload: { from: localPeerId, msgIds },
        });
      },
      sendChatNudge(senderName) {
        if (!channel || !isSubscribed) return false;
        channel.send({
          type: "broadcast",
          event: "chat_nudge",
          payload: { from: localPeerId, name: senderName || "Khách" },
        });
        return true;
      },
      sendChatImage(dataUrl, senderName, msgId) {
        if (!channel || !isSubscribed || !dataUrl) return false;
        const CHUNK_SIZE = 18000;
        const total = Math.ceil(dataUrl.length / CHUNK_SIZE);
        if (total <= 0 || total > 45) return false;
        const imgId = msgId || generatePeerId();
        for (let idx = 0; idx < total; idx++) {
          const chunk = dataUrl.slice(idx * CHUNK_SIZE, (idx + 1) * CHUNK_SIZE);
          setTimeout(() => {
            if (!channel || !isSubscribed || closedByUser) return;
            channel.send({
              type: "broadcast",
              event: "chat_img",
              payload: {
                from: localPeerId,
                deviceId: localDeviceId,
                name: senderName || "Khách",
                imgId,
                idx,
                total,
                chunk,
              },
            });
          }, idx * 28);
        }
        return true;
      },
      sendChatSyncReq(to, knownIds, sinceTs = 0) {
        if (!channel || !isSubscribed || !to) return false;
        channel.send({
          type: "broadcast",
          event: "chat_sync_req",
          payload: {
            from: localPeerId,
            to,
            knownIds: Array.isArray(knownIds) ? knownIds.slice(-MAX_CHAT_HISTORY) : [],
            sinceTs: Number(sinceTs) || 0,
          },
        });
        return true;
      },
      sendChatSyncRes(to, items) {
        if (!channel || !isSubscribed || !to || !Array.isArray(items) || items.length === 0) return false;
        const BATCH = 30;
        for (let i = 0; i < items.length; i += BATCH) {
          const slice = items.slice(i, i + BATCH);
          const delay = Math.floor(i / BATCH) * 40;
          setTimeout(() => {
            if (!channel || !isSubscribed || closedByUser) return;
            channel.send({
              type: "broadcast",
              event: "chat_sync_res",
              payload: { from: localPeerId, to, items: slice },
            });
          }, delay);
        }
        return true;
      },
      sendChatSyncImages(to, images) {
        if (!channel || !isSubscribed || !to || !Array.isArray(images) || images.length === 0) return false;
        const CHUNK_SIZE = 18000;
        let step = 0;
        for (const item of images) {
          if (!item || !item.imageUrl || !item.remoteId) continue;
          const total = Math.ceil(item.imageUrl.length / CHUNK_SIZE);
          if (total <= 0 || total > 45) continue;
          for (let idx = 0; idx < total; idx++) {
            const chunk = item.imageUrl.slice(idx * CHUNK_SIZE, (idx + 1) * CHUNK_SIZE);
            const delay = 120 + step * 35;
            step++;
            setTimeout(() => {
              if (!channel || !isSubscribed || closedByUser) return;
              channel.send({
                type: "broadcast",
                event: "chat_sync_img",
                payload: {
                  from: localPeerId,
                  to,
                  imgId: item.remoteId,
                  name: item.senderName || "Người kia",
                  deviceId: item.senderDeviceId || "",
                  timeStr: item.timeStr || "",
                  createdAt: item.createdAt || 0,
                  idx,
                  total,
                  chunk,
                },
              });
            }, delay);
          }
        }
        return true;
      },
      disconnect() {
        closedByUser = true;
        channelGen++;
        isSubscribed = false;
        isSubscribing = false;
        pendingSignals = [];
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
        clearAllPeerLeaveTimers();
        peerDeviceById.clear();
        const oldCh = channel;
        channel = null;
        if (oldCh && client) {
          try {
            oldCh.untrack();
            client.removeChannel(oldCh);
          } catch (_) {}
        }
      },
    };
  }

  // Direct Auto-Connect Session Flow (no lobby, no room code prompt)
  async function joinRoom() {
    if (isJoining || inCall) return;
    if (appConfig.mode === "unconfigured") {
      showToast("Chưa cấu hình máy chủ.");
      return;
    }

    isJoining = true;
    try {
      if (signaling) {
        signaling.disconnect();
        signaling = null;
      }

      const code = DEFAULT_ROOM_ID;
      if (window.location.pathname !== "/" || window.location.search) {
        try {
          window.history.replaceState(null, "", "/");
        } catch (_) {}
      }
      const enteredName = (nameInput && nameInput.value.trim()) || "Thành viên";
      try {
        localStorage.setItem("voicelite_name", enteredName);
      } catch (_) {}

      roomId = code;
      myName = enteredName;
      userMuted = false;
      voiceConnected = true;
      speakerOn = false;
      lastBroadcastMuted = null;
      inCall = true;
      chatOpen = true;
      syncVoiceToggleUI();

      unlockAudioPlayback();
      syncMediaSession(true);
      requestAndroidNotificationPermission();

      if (chatView) chatView.classList.remove("hidden");
      if (callStatusDot) callStatusDot.className = "ws-dot warn";
      if (callStatusText) callStatusText.textContent = "Đang kết nối...";
      setGeminiModelStatus("warn");
      applySpeakerSettingsAllPeers();
      syncMicControlsUI();
      setChatMask(chatMaskOn);

      // Acquire mic in parallel so signaling & chat connect immediately even if iOS requires a tap for mic
      acquireLocalMic().then((outTrack) => {
        if (!inCall || !voiceConnected) {
          stopLocalMic();
          return;
        }
        if (outTrack) {
          updateMicGain();
          replaceTrackAllPeers(outTrack);
        }
        syncMicControlsUI();
        updateCallStatusUI();
      });

    const handlers = {
      onJoined(peerId, existingPeers) {
        if (myPeerId && myPeerId !== peerId) {
          removeAllPeers();
        }
        myPeerId = peerId;
        joinedRoomAt = Date.now();
        for (const p of existingPeers) {
          const entry = ensurePeer(p.id, p.name, Boolean(p.muted), p.voiceEnabled !== false);
          entry.muted = Boolean(p.muted);
        }
        updateCallStatusUI();
        if (voiceConnected) syncMicHardware(false);
        if (existingPeers.length > 0) {
          requestRoomChatSync(existingPeers[0].id);
        }
      },
      onPeerJoined(peer, silent = false) {
        if (!peer || peer.id === myPeerId) return;
        ensurePeer(peer.id, peer.name, Boolean(peer.muted), peer.voiceEnabled !== false);
        if (!silent && !chatMaskOn && !maskActive) {
          showToast(`${peer.name || "Thành viên"} đã trực tuyến`);
        }
        if (voiceConnected) syncMicHardware(false);
        if (Date.now() - joinedRoomAt < 5000) {
          requestRoomChatSync(peer.id);
        }
        setTimeout(() => {
          if (inCall && signaling) {
            signaling.sendState(!voiceConnected || userMuted || !getRawAudioTrack(), voiceConnected);
          }
        }, 180);
      },
      onPeerLeft(peerId, silent = false) {
        const peer = peers.get(peerId);
        const leftName = peer ? peer.name : "Thành viên";
        removePeer(peerId);
        if (!silent && !chatMaskOn && !maskActive) {
          showToast(`${leftName} đã ngoại tuyến`);
        }
        if (peers.size === 0) {
          syncMicHardware(false);
        }
      },
      onPeerState(peerId, muted, voiceEnabled) {
        const peer = peers.get(peerId);
        if (peer) {
          peer.muted = muted;
          if (muted) peer.speaking = false;
          if (typeof voiceEnabled === "boolean" && peer.voiceEnabled !== voiceEnabled) {
            peer.voiceEnabled = voiceEnabled;
            if (!voiceEnabled) {
              closePeerVoice(peer);
            } else if (voiceConnected) {
              attachPeerVoice(peer);
              if (!peer.polite) sendOffer(peer, false);
            }
          }
          updateCallStatusUI();
        }
      },
      onSignal(fromId, payload) {
        handleIncomingSignal(fromId, payload);
      },
      onChat(fromId, senderName, text, remoteId, senderDeviceId, replyTo, senderCreatedAt = 0) {
        const peer = peers.get(fromId);
        const displayName = (peer && peer.name) || senderName || "Thành viên";
        clearRemoteTyping();
        const msg = addChatMessage(displayName, text, false, "", remoteId, {
          senderDeviceId: senderDeviceId || "",
          replyTo: replyTo || null,
          createdAt: nextMonotonicTimestamp(senderCreatedAt),
        });
        if (chatOpen && !chatMaskOn && !document.hidden) {
          markRemoteMessageSeen(msg);
        }
        if (document.hidden || (typeof document.hasFocus === "function" && !document.hasFocus())) {
          showAndroidBackgroundNotification(displayName, text);
        }
      },
      onChatReact(msgId, actorDeviceId, emoji) {
        handleRemoteReaction(msgId, actorDeviceId, emoji);
      },
      onChatRecall(msgId, actorDeviceId) {
        handleRemoteRecall(msgId, actorDeviceId);
      },
      onChatEdit(msgId, actorDeviceId, text, editedAt) {
        handleRemoteEdit(msgId, actorDeviceId, text, editedAt);
      },
      onChatImageChunk(payload) {
        handleIncomingChatImageChunk(payload);
      },
      onChatSyncReq(fromId, knownIds, sinceTs) {
        handleChatSyncReq(fromId, knownIds, sinceTs);
      },
      onChatSyncRes(items) {
        handleChatSyncRes(items);
      },
      onChatSyncImgChunk(payload) {
        handleIncomingChatSyncImageChunk(payload);
      },
      onChatTyping(fromId, senderName, isTyping) {
        const peer = peers.get(fromId);
        const displayName = (peer && peer.name) || senderName || "Thành viên";
        handleRemoteTyping(displayName, isTyping);
      },
      onChatSeen(msgIds) {
        handleRemoteSeen(msgIds);
      },
      onChatNudge(fromId, senderName) {
        handleIncomingChatNudge(fromId, senderName);
      },
      onReconnecting() {
        if (!inCall) return;
        if (callStatusDot) callStatusDot.className = "ws-dot warn";
        if (callStatusText) callStatusText.textContent = "Đang kết nối lại...";
        setGeminiModelStatus("warn");
      },
      onReconnected() {
        if (!inCall) return;
        recoverConnections(false);
        const firstPeerId = peers.keys().next().value;
        if (firstPeerId) {
          requestRoomChatSync(firstPeerId);
        }
      },
      onError(message) {
        showToast(message);
        leaveRoom();
      },
    };

      // Fresh peerId per page load so F5 reloads immediately tear down stale RTCPeerConnections
      // while localDeviceId (localStorage) preserves chat ownership & device deduplication.
      myPeerId = appConfig.mode === "supabase" ? generatePeerId() : "";
      signaling =
        appConfig.mode === "supabase"
          ? createSupabaseSignaling(handlers)
          : createWsSignaling(handlers);

      signaling.connect(roomId, myName, userMuted, myPeerId);
    } finally {
      isJoining = false;
    }
  }

  async function leaveRoom() {
    inCall = false;
    if (signaling) {
      signaling.disconnect();
      signaling = null;
    }
    removeAllPeers();
    await stopLocalMic();
    stopCallTimer();
    syncMediaSession(false);
    if (nudgeAudioEl) {
      try { nudgeAudioEl.pause(); nudgeAudioEl.currentTime = 0; nudgeAudioEl.muted = true; } catch (_) {}
    }
    speakerOn = false;
    voiceConnected = true;
    syncVoiceToggleUI();
    applySpeakerSettingsAllPeers();
    resetInCallChat();

    if (speakerConfirmModal) speakerConfirmModal.classList.add("hidden");
    if (unlockAudioBtn) unlockAudioBtn.classList.add("hidden");
    if (resumeMicBtn) resumeMicBtn.classList.add("hidden");
    if (audioPanel) audioPanel.classList.add("hidden");
    if (audioPanelBtn) {
      audioPanelBtn.classList.remove("is-inverted");
      audioPanelBtn.setAttribute("aria-pressed", "false");
    }
    syncMicControlsUI();
    updateCallStatusUI();
  }

  // Event bindings (unified workspace controls, zero lobby/phone controls)
  if (nameInput) {
    nameInput.addEventListener("change", () => {
      const clean = nameInput.value.trim() || "Thành viên";
      myName = clean;
      try {
        localStorage.setItem("voicelite_name", clean);
      } catch (_) {}
      showToast("Đã cập nhật tên hiển thị");
    });
  }

  const MUSE_TARGETS = {
    huynh: { btn: museNotifyHuynhBtn, label: "Báo Huynh", name: "Huynh", sending: false },
    nhu: { btn: museNotifyNhuBtn, label: "Báo Như", name: "Như", sending: false },
  };
  let pendingMuseTarget = null;
  let museCooldownTimer = null;

  function getMuseCooldownKey(target) {
    const cleanRoom = (roomId || DEFAULT_ROOM_ID).trim().toLowerCase() || "main";
    return `voicelite_muse_cooldown_${cleanRoom}_${target}`;
  }

  function getMuseCooldownRemainSec(target) {
    try {
      const until = Number(localStorage.getItem(getMuseCooldownKey(target)) || "0");
      if (!Number.isFinite(until) || until <= Date.now()) return 0;
      return Math.ceil((until - Date.now()) / 1000);
    } catch (_) {
      return 0;
    }
  }

  function syncMuseNotifyBtnsUI() {
    let anyActive = false;
    for (const [key, cfg] of Object.entries(MUSE_TARGETS)) {
      const btn = cfg.btn;
      if (!btn) continue;
      if (cfg.sending) {
        btn.disabled = true;
        btn.textContent = "Đang báo...";
        continue;
      }
      const remain = getMuseCooldownRemainSec(key);
      if (remain > 0) {
        anyActive = true;
        btn.disabled = true;
        btn.textContent = `${cfg.label} (${remain}s)`;
      } else {
        btn.disabled = false;
        btn.textContent = cfg.label;
        try {
          localStorage.removeItem(getMuseCooldownKey(key));
        } catch (_) {}
      }
    }
    if (!anyActive && museCooldownTimer) {
      clearInterval(museCooldownTimer);
      museCooldownTimer = null;
    }
  }

  function startMuseCooldown(target, seconds) {
    const sec = Math.max(1, Math.min(600, Math.ceil(Number(seconds) || 60)));
    try {
      localStorage.setItem(getMuseCooldownKey(target), String(Date.now() + sec * 1000));
    } catch (_) {}
    syncMuseNotifyBtnsUI();
    if (!museCooldownTimer) {
      museCooldownTimer = setInterval(syncMuseNotifyBtnsUI, 1000);
    }
  }

  if (getMuseCooldownRemainSec("huynh") > 0 || getMuseCooldownRemainSec("nhu") > 0) {
    syncMuseNotifyBtnsUI();
    museCooldownTimer = setInterval(syncMuseNotifyBtnsUI, 1000);
  }

  async function sendMuseWaitingNotify(target) {
    const cfg = MUSE_TARGETS[target];
    if (!cfg || !cfg.btn || cfg.sending || getMuseCooldownRemainSec(target) > 0) return;
    cfg.sending = true;
    syncMuseNotifyBtnsUI();
    let nextCooldownSec = 0;
    try {
      const res = await fetch("/api/muse-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ room: roomId || DEFAULT_ROOM_ID, target }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) {
        if (data.duplicate) {
          nextCooldownSec = Number(data.retryAfterSeconds) || 60;
          showToast(`Đã báo cho ${cfg.name} rồi, thử lại sau ${nextCooldownSec}s`);
        } else {
          nextCooldownSec = Number(data.cooldownSeconds) || 60;
          showToast(`Đã báo phòng đang chờ cho ${cfg.name}`);
        }
      } else {
        showToast("Chưa báo được, thử lại sau nhé");
      }
    } catch (_) {
      showToast("Chưa báo được, thử lại sau nhé");
    } finally {
      cfg.sending = false;
      if (nextCooldownSec > 0) {
        startMuseCooldown(target, nextCooldownSec);
      } else {
        syncMuseNotifyBtnsUI();
      }
    }
  }

  function openMuseConfirmFor(target) {
    const cfg = MUSE_TARGETS[target];
    if (!cfg || !cfg.btn || cfg.sending || cfg.btn.disabled || getMuseCooldownRemainSec(target) > 0) {
      return;
    }
    pendingMuseTarget = target;
    if (museModalTitle) museModalTitle.textContent = `Báo cho ${cfg.name} qua Mes?`;
    if (museModalDesc) {
      museModalDesc.textContent = `Gửi tín hiệu báo phòng đang chờ tới Messenger của ${cfg.name}?`;
    }
    if (museConfirmModal) {
      museConfirmModal.classList.remove("hidden");
    } else {
      sendMuseWaitingNotify(target);
    }
  }

  function closeMuseConfirmModal() {
    pendingMuseTarget = null;
    if (museConfirmModal) museConfirmModal.classList.add("hidden");
  }

  if (museNotifyHuynhBtn) {
    museNotifyHuynhBtn.addEventListener("click", () => openMuseConfirmFor("huynh"));
  }
  if (museNotifyNhuBtn) {
    museNotifyNhuBtn.addEventListener("click", () => openMuseConfirmFor("nhu"));
  }
  if (cancelMuseBtn) {
    cancelMuseBtn.addEventListener("click", closeMuseConfirmModal);
  }
  if (museConfirmModal) {
    museConfirmModal.addEventListener("click", (e) => {
      if (e.target === museConfirmModal) closeMuseConfirmModal();
    });
  }
  if (confirmMuseBtn) {
    confirmMuseBtn.addEventListener("click", () => {
      const target = pendingMuseTarget;
      closeMuseConfirmModal();
      if (target) sendMuseWaitingNotify(target);
    });
  }

  if (leaveBtn) {
    leaveBtn.addEventListener("click", async () => {
      if (inCall) {
        await leaveRoom();
        showToast("Đã ngắt kết nối");
      } else {
        toggleAudioPanel(false);
        await joinRoom();
      }
    });
  }

  if (unlockAudioBtn) unlockAudioBtn.addEventListener("click", unlockAudioPlayback);
  if (resumeMicBtn) {
    resumeMicBtn.addEventListener("click", () => {
      unlockAudioPlayback();
      syncMicHardware(true);
    });
  }

  async function setVoiceConnected(enabled) {
    const next = Boolean(enabled);
    if (voiceConnected === next) {
      syncVoiceToggleUI();
      return;
    }
    if (!next) {
      voiceConnected = false;
      syncVoiceToggleUI();
      speakerOn = false;
      audioInterrupted = false;
      if (speakerConfirmModal) speakerConfirmModal.classList.add("hidden");
      if (unlockAudioBtn) unlockAudioBtn.classList.add("hidden");
      if (resumeMicBtn) resumeMicBtn.classList.add("hidden");
      for (const entry of peers.values()) {
        closePeerVoice(entry);
      }
      await stopLocalMic();
      syncMediaSession(false);
      applySpeakerSettingsAllPeers();
      syncMicControlsUI();
      if (inCall && signaling) {
        lastBroadcastMuted = true;
        signaling.sendState(true, false);
      }
      updateCallStatusUI();
      showToast("Đã tắt kênh âm thanh · Chỉ nhắn tin");
      return;
    }

    voiceConnected = true;
    userMuted = false;
    speakerOn = false;
    lastBroadcastMuted = null;
    syncVoiceToggleUI();
    if (!inCall) {
      applySpeakerSettingsAllPeers();
      syncMicControlsUI();
      updateCallStatusUI();
      return;
    }
    syncMediaSession(true);
    await syncMicHardware(true);
    if (!inCall || !voiceConnected) return;
    if (signaling) {
      signaling.sendState(userMuted || !getRawAudioTrack(), true);
    }
    for (const entry of peers.values()) {
      if (entry.voiceEnabled !== false) {
        attachPeerVoice(entry);
        if (!entry.polite) sendOffer(entry, false);
      }
    }
    applySpeakerSettingsAllPeers();
    syncMicControlsUI();
    updateCallStatusUI();
    showToast("Đã bật lại kênh âm thanh");
  }

  if (optVoiceConnected) {
    optVoiceConnected.addEventListener("change", () => {
      setVoiceConnected(optVoiceConnected.checked);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", async () => {
      unlockAudioPlayback();
      if (!inCall) return;
      if (!voiceConnected) {
        showToast("Đang chỉ nhắn tin — bật lại trong Tùy chỉnh");
        return;
      }
      if (!getRawAudioTrack() && !userMuted) {
        await syncMicHardware(true);
        if (getRawAudioTrack()) showToast("Đã kích hoạt micro");
        return;
      }
      userMuted = !userMuted;
      await syncMicHardware(true);
      showToast(userMuted ? "Đã tắt micro" : "Đã bật micro");
    });
  }

  // Speaker toggle:
  // Starts OFF (muted) so sound never blasts unexpectedly;
  // turning speaker ON always asks for 1 confirmation, turning OFF is instant.
  function openSpeakerConfirm() {
    if (speakerModalTitle) speakerModalTitle.textContent = "Bật âm thanh?";
    if (speakerModalDesc) {
      speakerModalDesc.textContent =
        "Âm thanh từ phiên này sẽ phát ra loa hoặc tai nghe của thiết bị.";
    }
    if (speakerConfirmModal) speakerConfirmModal.classList.remove("hidden");
  }

  if (speakerModeBtn) {
    speakerModeBtn.addEventListener("click", () => {
      if (inCall && !voiceConnected) {
        showToast("Đang chỉ nhắn tin — bật lại trong Tùy chỉnh");
        return;
      }
      unlockAudioPlayback();
      if (!speakerOn) {
        openSpeakerConfirm();
      } else {
        speakerOn = false;
        applySpeakerSettingsAllPeers();
        showToast("Đã tắt âm thanh");
      }
    });
  }

  if (cancelSpeakerBtn) {
    cancelSpeakerBtn.addEventListener("click", () => {
      if (speakerConfirmModal) speakerConfirmModal.classList.add("hidden");
    });
  }

  if (speakerConfirmModal) {
    speakerConfirmModal.addEventListener("click", (e) => {
      if (e.target === speakerConfirmModal) {
        speakerConfirmModal.classList.add("hidden");
      }
    });
  }

  if (confirmSpeakerBtn) {
    confirmSpeakerBtn.addEventListener("click", () => {
      if (speakerConfirmModal) speakerConfirmModal.classList.add("hidden");
      speakerOn = true;
      applySpeakerSettingsAllPeers();
      unlockAudioPlayback();
      showToast("Đã bật âm thanh");
      if (inCall && isIOS && audioPrefs.echoCancellation && peers.size > 0 && getRawAudioTrack()) {
        setTimeout(() => {
          if (inCall && speakerOn && audioPrefs.echoCancellation && getRawAudioTrack()) {
            applyAudioConstraintsLive(true);
          }
        }, 150);
      }
    });
  }

  // Audio settings bottom sheet (volume, speaker/mic devices, noise suppression)
  function toggleAudioPanel(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : audioPanel.classList.contains("hidden");
    audioPanel.classList.toggle("hidden", !willOpen);
    audioPanelBtn.classList.toggle("is-inverted", willOpen);
    audioPanelBtn.setAttribute("aria-pressed", String(willOpen));
    if (willOpen) {
      refreshAudioDevices();
    }
  }

  audioPanelBtn.addEventListener("click", () => toggleAudioPanel());
  closeAudioPanelBtn.addEventListener("click", () => toggleAudioPanel(false));
  audioPanel.addEventListener("click", (e) => {
    if (e.target === audioPanel) toggleAudioPanel(false);
  });

  volumeSlider.addEventListener("input", () => {
    speakerVolume = Math.max(0, Math.min(1, Number(volumeSlider.value) / 100));
    applySpeakerSettingsAllPeers();
  });

  outputDeviceSelect.addEventListener("change", () => {
    selectedOutputDeviceId = outputDeviceSelect.value;
    applySpeakerSettingsAllPeers();
    showToast("Đã chuyển đầu ra âm thanh");
  });

  inputDeviceSelect.addEventListener("change", async () => {
    selectedInputDeviceId = inputDeviceSelect.value;
    await applyAudioConstraintsLive(true);
    showToast("Đã chuyển micro thu âm");
  });

  const handleAudioFilterChange = async () => {
    audioPrefs.noiseSuppression = toggleNs.checked;
    await applyAudioConstraintsLive(false);
    showToast("Đã cập nhật lọc tiếng ồn");
  };

  toggleNs.addEventListener("change", handleAudioFilterChange);

  if (toggleEc) {
    toggleEc.addEventListener("change", async () => {
      audioPrefs.echoCancellation = toggleEc.checked;
      try {
        localStorage.setItem("voicelite_ec", audioPrefs.echoCancellation ? "1" : "0");
      } catch (_) {}
      // Re-acquire mic cleanly so iOS VoiceProcessingIO / Android hardware AEC toggles reliably
      await applyAudioConstraintsLive(true);
      showToast(audioPrefs.echoCancellation ? "Đã bật khử tiếng vọng loa" : "Đã tắt khử tiếng vọng loa");
    });
  }

  if (toggleHpf) {
    toggleHpf.addEventListener("change", () => {
      audioPrefs.windFilter = toggleHpf.checked;
      try {
        localStorage.setItem("voicelite_hpf", audioPrefs.windFilter ? "1" : "0");
      } catch (_) {}
      applyWindFilterNode();
      if (shouldBypassWebAudioMic()) {
        showToast("Đang ưu tiên khử vọng phần cứng (lọc gió 85Hz dùng khi tắt khử vọng)");
      } else {
        showToast(audioPrefs.windFilter ? "Đã bật lọc gió & ù quạt 85Hz" : "Đã tắt lọc gió & ù quạt");
      }
    });
  }

  // ==================== IN-CALL CHAT + GEMINI AI MASK ====================
  let qaCursor = -1;
  let pendingReplyPair = null;
  let tempUnmaskTimer = null;

  function ensureQaCursorInit() {
    const pairs = getMaskQaPairs();
    if (qaCursor < 0 || qaCursor >= pairs.length) {
      qaCursor = Math.floor(Math.random() * pairs.length);
    }
    return pairs;
  }

  function pickFakeText(isMe) {
    const pairs = ensureQaCursorInit();
    if (isMe) {
      const pair = pairs[qaCursor];
      qaCursor = (qaCursor + 1) % pairs.length;
      pendingReplyPair = pair;
      return pair.q;
    }
    if (pendingReplyPair) {
      const ans = pendingReplyPair.a;
      pendingReplyPair = null;
      return ans;
    }
    const pair = pairs[qaCursor];
    qaCursor = (qaCursor + 1) % pairs.length;
    return pair.a;
  }

  function clearTempUnmaskTimer() {
    if (tempUnmaskTimer) {
      clearTimeout(tempUnmaskTimer);
      tempUnmaskTimer = null;
    }
    if (chatMaskBtn) chatMaskBtn.textContent = "Mask AI";
  }

  function temporarilyDisableChatMask(seconds = 10) {
    clearTempUnmaskTimer();
    setChatMask(false);
    if (chatMaskBtn) chatMaskBtn.textContent = `Mask AI (${seconds}s)`;
    tempUnmaskTimer = setTimeout(() => {
      tempUnmaskTimer = null;
      if (chatMaskBtn) chatMaskBtn.textContent = "Mask AI";
      if (inCall && chatOpen && !chatMaskOn) {
        setChatMask(true);
      }
    }, seconds * 1000);
  }

  function clearAllChatTimers() {
    for (const msg of chatHistory) {
      if (msg.hideTimer) {
        clearTimeout(msg.hideTimer);
        msg.hideTimer = null;
      }
      msg.revealed = false;
    }
  }

  // ==================== 24-HOUR INDEXEDDB CHAT PERSISTENCE & AUTO-EXPIRE ====================
  const CHAT_DB_NAME = "voicelite_chat_db";
  const CHAT_DB_STORE = "messages";
  const CHAT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
  const MAX_CHAT_HISTORY = 300;
  let chatDbPromise = null;

  function openChatDb() {
    if (chatDbPromise) return chatDbPromise;
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    chatDbPromise = new Promise((resolve) => {
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        resolve(val);
      };
      const timer = setTimeout(() => done(null), 1500);
      try {
        const req = indexedDB.open(CHAT_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(CHAT_DB_STORE)) {
            db.createObjectStore(CHAT_DB_STORE, { keyPath: "remoteId" });
          }
        };
        req.onsuccess = () => { clearTimeout(timer); done(req.result); };
        req.onerror = () => { clearTimeout(timer); done(null); };
        req.onblocked = () => { clearTimeout(timer); done(null); };
      } catch (_) {
        clearTimeout(timer);
        done(null);
      }
    });
    return chatDbPromise;
  }

  function isMessageExpired24h(createdAt, now = Date.now()) {
    const ts = Number(createdAt) || 0;
    if (ts <= 0) return true;
    return now - ts >= CHAT_TTL_MS;
  }

  // Hybrid logical clock: keeps live message order strictly consistent across phones even when clocks drift
  function nextMonotonicTimestamp(incomingTs = 0) {
    const now = Date.now();
    const lastTs =
      chatHistory.length > 0 ? Number(chatHistory[chatHistory.length - 1].createdAt) || 0 : 0;
    let base = now;
    if (incomingTs > 0 && Math.abs(incomingTs - now) < 10 * 60 * 1000) {
      base = incomingTs;
    }
    return Math.max(base, lastTs + 1);
  }

  function persistChatMessage(msg) {
    if (!msg || !msg.remoteId || isMessageExpired24h(msg.createdAt)) return;
    const record = {
      remoteId: msg.remoteId,
      roomId: roomId || DEFAULT_ROOM_ID,
      senderName: msg.senderName || "Thành viên",
      senderDeviceId: msg.senderDeviceId || "",
      realText: msg.recalled ? "" : (msg.realText || ""),
      imageUrl: msg.recalled ? "" : (msg.imageUrl || ""),
      timeStr: msg.timeStr || "",
      createdAt: Number(msg.createdAt) || Date.now(),
      replyTo: msg.replyTo || null,
      reactions: msg.reactions && typeof msg.reactions === "object" ? { ...msg.reactions } : {},
      recalled: Boolean(msg.recalled),
      edited: Boolean(msg.edited),
      editedAt: Number(msg.editedAt) || 0,
      seen: Boolean(msg.seen),
      sentSeen: Boolean(msg.sentSeen),
    };
    openChatDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(CHAT_DB_STORE, "readwrite");
        tx.objectStore(CHAT_DB_STORE).put(record);
      } catch (_) {}
    });
  }

  function deletePersistedMessages(remoteIds) {
    if (!Array.isArray(remoteIds) || remoteIds.length === 0) return;
    openChatDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(CHAT_DB_STORE, "readwrite");
        const store = tx.objectStore(CHAT_DB_STORE);
        for (const id of remoteIds) {
          if (id) store.delete(id);
        }
      } catch (_) {}
    });
  }

  async function loadPersistedChat24h(targetRoom) {
    const db = await openChatDb();
    if (!db) return;
    const now = Date.now();
    const roomKey = targetRoom || DEFAULT_ROOM_ID;
    const allRecords = await new Promise((resolve) => {
      try {
        const tx = db.transaction(CHAT_DB_STORE, "readonly");
        const req = tx.objectStore(CHAT_DB_STORE).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });

    const expiredIds = [];
    const valid = [];
    for (const rec of allRecords) {
      if (!rec || !rec.remoteId || isMessageExpired24h(rec.createdAt, now)) {
        if (rec && rec.remoteId) expiredIds.push(rec.remoteId);
        continue;
      }
      valid.push(rec);
    }
    if (expiredIds.length > 0) {
      deletePersistedMessages(expiredIds);
    }

    valid.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    const trimmed = valid.slice(-MAX_CHAT_HISTORY);
    for (const rec of trimmed) {
      const isMe = Boolean(rec.senderDeviceId && rec.senderDeviceId === localDeviceId);
      addChatMessage(
        isMe ? myName : (rec.senderName || "Thành viên"),
        rec.recalled ? "" : (rec.realText || ""),
        isMe,
        rec.recalled ? "" : (rec.imageUrl || ""),
        rec.remoteId,
        {
          senderDeviceId: rec.senderDeviceId || "",
          timeStr: rec.timeStr || "",
          createdAt: rec.createdAt || now,
          replyTo: rec.replyTo || null,
          reactions: rec.reactions || {},
          recalled: Boolean(rec.recalled),
          edited: Boolean(rec.edited),
          editedAt: Number(rec.editedAt) || 0,
          seen: Boolean(rec.seen),
          sentSeen: Boolean(rec.sentSeen || !isMe),
          skipRender: true,
          fromDb: true,
        }
      );
    }
    renderChatStream(true);
  }

  function pruneExpiredMessages24h() {
    const now = Date.now();
    const expiredIds = [];
    let removedAny = false;
    for (let i = chatHistory.length - 1; i >= 0; i--) {
      const m = chatHistory[i];
      if (isMessageExpired24h(m.createdAt, now)) {
        chatHistory.splice(i, 1);
        if (m.hideTimer) clearTimeout(m.hideTimer);
        const node = chatNodeMap.get(m.id);
        if (node && node.parentNode) node.parentNode.removeChild(node);
        chatNodeMap.delete(m.id);
        if (m.remoteId) expiredIds.push(m.remoteId);
        removedAny = true;
      }
    }
    if (expiredIds.length > 0) {
      deletePersistedMessages(expiredIds);
    }
    if (removedAny && chatHistory.length === 0) {
      ensureEmptyStateNode();
    }
  }

  setInterval(pruneExpiredMessages24h, 5 * 60 * 1000);

  // ==================== 60FPS INCREMENTAL CHAT DOM ENGINE ====================
  const chatNodeMap = new Map(); // msg.id -> HTMLElement
  let typingNodeEl = null;
  let emptyStateEl = null;

  function isChatNearBottom() {
    if (!chatStreamEl) return true;
    if (!chatMaskOn) {
      // Normal mode uses flex-direction: column-reverse -> bottom is scrollTop === 0
      return Math.abs(chatStreamEl.scrollTop) < 96;
    }
    return chatStreamEl.scrollHeight - chatStreamEl.scrollTop - chatStreamEl.clientHeight < 96;
  }

  function hideScrollBottomPill() {
    if (scrollBottomBtn) scrollBottomBtn.classList.add("hidden");
  }

  function scrollChatToBottom(smooth = false) {
    if (!chatStreamEl) return;
    hideScrollBottomPill();
    const targetTop = !chatMaskOn
      ? 0
      : Math.max(0, chatStreamEl.scrollHeight - chatStreamEl.clientHeight);
    if (smooth && typeof chatStreamEl.scrollTo === "function") {
      chatStreamEl.scrollTo({ top: targetTop, behavior: "smooth" });
    } else {
      chatStreamEl.scrollTop = targetTop;
    }
  }

  let maskScrollToken = 0;
  let maskScrollFallbackTimer = null;
  let maskPinTimers = [];

  function cancelMaskPinTimers() {
    for (const t of maskPinTimers) clearTimeout(t);
    maskPinTimers = [];
  }

  function cancelMaskSwitchScroll() {
    maskScrollToken += 1;
    cancelMaskPinTimers();
    if (maskScrollFallbackTimer) {
      clearTimeout(maskScrollFallbackTimer);
      maskScrollFallbackTimer = null;
    }
  }

  function isMaskNearBottom(msg = null) {
    if (!chatStreamEl) return true;
    if (msg && chatHistory.length > 0 && chatHistory[chatHistory.length - 1].id === msg.id) {
      return true;
    }
    const dist = chatStreamEl.scrollHeight - chatStreamEl.scrollTop - chatStreamEl.clientHeight;
    return dist <= Math.max(260, Math.round(chatStreamEl.clientHeight * 0.85));
  }

  function pinMaskToBottomReliable() {
    if (!chatStreamEl || !chatMaskOn) return;
    cancelMaskSwitchScroll();
    const token = maskScrollToken;
    pinChatToBottom = true;
    hideScrollBottomPill();
    const snap = () => {
      if (token !== maskScrollToken || !chatStreamEl || !chatMaskOn) return;
      void chatStreamEl.offsetHeight;
      const maxScroll = Math.max(0, chatStreamEl.scrollHeight - chatStreamEl.clientHeight);
      chatStreamEl.scrollTop = maxScroll;
      if (maxScroll > 4 && maxScroll - chatStreamEl.scrollTop > 4) {
        const lastEl = chatListEl && chatListEl.lastElementChild;
        if (lastEl && typeof lastEl.scrollIntoView === "function") {
          try {
            lastEl.scrollIntoView({ block: "end", behavior: "auto" });
          } catch (_) {}
        }
      }
    };
    snap();
    requestAnimationFrame(() => {
      snap();
      requestAnimationFrame(snap);
    });
    maskPinTimers.push(setTimeout(snap, 60), setTimeout(snap, 180));
  }

  function scheduleMaskSwitchScrollToBottom(smooth = true) {
    if (!chatStreamEl) return;
    cancelMaskSwitchScroll();
    const token = maskScrollToken;
    pinChatToBottom = true;
    hideScrollBottomPill();

    const run = () => {
      if (token !== maskScrollToken || !chatStreamEl) return;
      const maxScroll = Math.max(0, chatStreamEl.scrollHeight - chatStreamEl.clientHeight);
      if (maxScroll <= 2) {
        chatStreamEl.scrollTop = 0;
        return;
      }
      const targetTop = !chatMaskOn ? 0 : maxScroll;
      const curTop = chatStreamEl.scrollTop;
      const maxGlide = Math.max(Math.round(chatStreamEl.clientHeight * 1.15), 380);

      if (smooth && typeof chatStreamEl.scrollTo === "function") {
        if (!chatMaskOn) {
          if (curTop < -maxGlide) {
            chatStreamEl.scrollTop = -maxGlide;
          } else if (curTop === 0 && maxScroll > 40) {
            chatStreamEl.scrollTop = -Math.min(maxScroll, Math.round(chatStreamEl.clientHeight * 0.28));
          }
        } else if (Math.abs(targetTop - curTop) > maxGlide) {
          chatStreamEl.scrollTop = Math.max(0, maxScroll - maxGlide);
        }
        requestAnimationFrame(() => {
          if (token !== maskScrollToken || !chatStreamEl) return;
          const finalMax = Math.max(0, chatStreamEl.scrollHeight - chatStreamEl.clientHeight);
          chatStreamEl.scrollTo({
            top: !chatMaskOn ? 0 : finalMax,
            behavior: "smooth",
          });
        });
      } else {
        chatStreamEl.scrollTop = !chatMaskOn ? 0 : maxScroll;
      }
    };

    requestAnimationFrame(() => requestAnimationFrame(run));
    maskScrollFallbackTimer = setTimeout(() => {
      maskScrollFallbackTimer = null;
      if (token !== maskScrollToken || !chatStreamEl) return;
      if (!isChatNearBottom()) {
        scrollChatToBottom(false);
        const lastEl = chatListEl && chatListEl.lastElementChild;
        if (lastEl && typeof lastEl.scrollIntoView === "function") {
          try {
            lastEl.scrollIntoView({ block: "end", behavior: "auto" });
          } catch (_) {}
        }
      }
    }, 560);
  }

  const MASK_HOLD_HARD_IGNORE_SEL =
    "button, a, input, textarea, select, label, .g-ai-actions, img.chat-img-thumb";
  const MASK_HOLD_MSG_TARGET_SEL =
    ".g-prompt-pill, .g-ai-p, .g-ai-li, .g-turn.is-revealed .g-ai-block, .chat-img-pending";
  const MASK_HOLD_DELAY_MS = 200;
  let maskHoldTimer = null;
  let maskHoldMode = null; // null | "single" | "all"
  let maskHoldMsgId = null;
  let maskHoldPointerId = null;
  let maskHoldStartX = 0;
  let maskHoldStartY = 0;
  let maskHoldAllWasNear = true;
  let lastMaskHoldEndAt = 0;

  function cancelPendingMaskHold() {
    if (maskHoldTimer) {
      clearTimeout(maskHoldTimer);
      maskHoldTimer = null;
    }
    if (!maskHoldMode) {
      maskHoldPointerId = null;
    }
  }

  function revealAllMessagesForPeek() {
    if (!chatMaskOn) return;
    const stream = chatStreamEl;
    maskHoldAllWasNear = isMaskNearBottom();

    let anchorId = null;
    if (stream && !maskHoldAllWasNear) {
      const sRect = stream.getBoundingClientRect();
      for (const msg of chatHistory) {
        const el = chatNodeMap.get(msg.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.bottom > sRect.top && r.top < sRect.bottom) {
          anchorId = msg.id;
          break;
        }
      }
    }

    let changed = false;
    for (const msg of chatHistory) {
      if (msg.hideTimer) {
        clearTimeout(msg.hideTimer);
        msg.hideTimer = null;
      }
      if (!msg.revealed) {
        msg.revealed = true;
        if (!msg.isMe) markRemoteMessageSeen(msg);
        changed = true;
      }
    }
    if (!changed || !stream) return;
    // Rebuild DOM in one atomic fragment pass and flush layout so iOS/Android never overscrolls into black space
    renderChatStream(false);
    void stream.offsetHeight;
    const maxScroll = Math.max(0, stream.scrollHeight - stream.clientHeight);
    if (maskHoldAllWasNear || maxScroll <= 2) {
      pinMaskToBottomReliable();
    } else if (anchorId !== null) {
      const newAnchor = chatNodeMap.get(anchorId);
      if (newAnchor && typeof newAnchor.scrollIntoView === "function") {
        try {
          newAnchor.scrollIntoView({ block: "center", behavior: "auto" });
        } catch (_) {
          stream.scrollTop = Math.min(stream.scrollTop, maxScroll);
        }
      } else {
        stream.scrollTop = Math.min(stream.scrollTop, maxScroll);
      }
    }
  }

  function endMaskHoldPeek() {
    cancelPendingMaskHold();
    maskHoldPointerId = null;
    if (!maskHoldMode) return;
    maskHoldMode = null;
    maskHoldMsgId = null;
    lastMaskHoldEndAt = Date.now();
    if (!chatMaskOn) return;
    hideAllRevealedMessages(true);
  }

  function startMaskHoldAll(e, delayMs, requireBgOpt) {
    if (e.pointerType === "mouse" && e.button !== 0) return false;
    if (maskHoldMode || maskHoldTimer) return false;
    if (
      (maskSettingsSheet && !maskSettingsSheet.classList.contains("hidden")) ||
      (imgLightbox && !imgLightbox.classList.contains("hidden")) ||
      (audioPanel && !audioPanel.classList.contains("hidden"))
    ) {
      return false;
    }
    maskHoldPointerId = e.pointerId;
    maskHoldStartX = typeof e.clientX === "number" ? e.clientX : 0;
    maskHoldStartY = typeof e.clientY === "number" ? e.clientY : 0;
    maskHoldTimer = setTimeout(() => {
      maskHoldTimer = null;
      if (!chatMaskOn || !chatOpen || (requireBgOpt && !maskOpts.holdPeekBg)) {
        maskHoldPointerId = null;
        return;
      }
      maskHoldMode = "all";
      maskHoldMsgId = null;
      revealAllMessagesForPeek();
    }, delayMs);
    return true;
  }

  if (chatStreamEl) {
    chatStreamEl.addEventListener("touchstart", cancelMaskSwitchScroll, { passive: true });
    chatStreamEl.addEventListener("wheel", cancelMaskSwitchScroll, { passive: true });
    chatStreamEl.addEventListener(
      "scroll",
      () => {
        cancelPendingMaskHold();
        if (isChatNearBottom()) hideScrollBottomPill();
      },
      { passive: true }
    );
    chatStreamEl.addEventListener("contextmenu", (e) => {
      if (chatMaskOn && (maskHoldTimer || maskHoldMode)) {
        e.preventDefault();
      }
    });
    chatStreamEl.addEventListener("click", (e) => {
      if (!chatMaskOn || !chatOpen) return;
      if (Date.now() - lastMaskHoldEndAt < 300) return;
      const targetEl = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
      if (!targetEl || targetEl.closest(MASK_HOLD_HARD_IGNORE_SEL)) return;
      const msgHit = targetEl.closest(MASK_HOLD_MSG_TARGET_SEL);
      if (!msgHit) return;
      const turnEl = msgHit.closest(".g-turn");
      const parsedId = turnEl ? Number(turnEl.dataset.msgId) : NaN;
      if (Number.isFinite(parsedId)) {
        toggleChatMessageReveal(parsedId);
      }
    });
    chatStreamEl.addEventListener("pointerdown", (e) => {
      if (!chatMaskOn || !chatOpen || !maskOpts.holdPeekBg) return;
      const targetEl = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
      if (targetEl && (targetEl.closest(MASK_HOLD_HARD_IGNORE_SEL) || targetEl.closest(MASK_HOLD_MSG_TARGET_SEL))) {
        return;
      }
      startMaskHoldAll(e, MASK_HOLD_DELAY_MS, true);
    });
  }

  if (chatSendBtn) {
    const isGeminiMicActive = () =>
      Boolean(chatMaskOn && chatOpen && (!chatInput || !chatInput.value.trim()));
    chatSendBtn.addEventListener("contextmenu", (e) => {
      if (isGeminiMicActive()) e.preventDefault();
    });
    chatSendBtn.addEventListener("pointerdown", (e) => {
      if (!isGeminiMicActive()) return;
      if (startMaskHoldAll(e, 150, false)) {
        e.preventDefault();
      }
    });
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!maskHoldTimer || maskHoldMode) return;
      if (maskHoldPointerId !== null && e.pointerId !== maskHoldPointerId) return;
      const dx = (typeof e.clientX === "number" ? e.clientX : 0) - maskHoldStartX;
      const dy = (typeof e.clientY === "number" ? e.clientY : 0) - maskHoldStartY;
      if (Math.hypot(dx, dy) > 10) {
        cancelPendingMaskHold();
      }
    },
    { passive: true }
  );
  window.addEventListener(
    "pointerup",
    (e) => {
      if (maskHoldPointerId !== null && e.pointerId !== maskHoldPointerId && !maskHoldMode) return;
      endMaskHoldPeek();
    },
    { passive: true }
  );
  window.addEventListener("pointercancel", () => endMaskHoldPeek(), { passive: true });
  window.addEventListener(
    "touchend",
    (e) => {
      if (!e.touches || e.touches.length === 0) endMaskHoldPeek();
    },
    { passive: true }
  );
  window.addEventListener("touchcancel", () => endMaskHoldPeek(), { passive: true });
  window.addEventListener("blur", () => endMaskHoldPeek());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) endMaskHoldPeek();
  });
  if (scrollBottomBtn) {
    scrollBottomBtn.addEventListener("click", () => scrollChatToBottom(true));
  }

  function removeEmptyStateNode() {
    if (emptyStateEl && emptyStateEl.parentNode) {
      emptyStateEl.parentNode.removeChild(emptyStateEl);
    }
    emptyStateEl = null;
  }

  function ensureEmptyStateNode() {
    if (!chatListEl) return;
    if (chatHistory.length > 0 || (!chatMaskOn && remoteTypingName)) {
      removeEmptyStateNode();
      return;
    }
    removeEmptyStateNode();
    if (chatMaskOn) {
      const welcome = document.createElement("div");
      welcome.className = "gemini-welcome";
      welcome.innerHTML =
        '<h2 class="gemini-welcome-title">Xin chào</h2><p class="gemini-welcome-sub">Tôi có thể giúp gì cho dữ liệu của bạn hôm nay?</p>';
      emptyStateEl = welcome;
    } else {
      const empty = document.createElement("div");
      empty.className = "chat-empty-state";
      empty.textContent = "Chưa có tin nhắn nào";
      emptyStateEl = empty;
    }
    chatListEl.appendChild(emptyStateEl);
  }

  // Safe clickable URL renderer (zero innerHTML -> 100% XSS safe)
  const URL_TOKEN_RE = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+\.[^\s<>"']+)/gi;

  function appendRichText(container, text) {
    const str = String(text || "");
    if (!str) return;
    let lastIdx = 0;
    URL_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = URL_TOKEN_RE.exec(str)) !== null) {
      if (m.index > lastIdx) {
        container.appendChild(document.createTextNode(str.slice(lastIdx, m.index)));
      }
      let rawUrl = m[0];
      let trailing = "";
      while (/[.,!?;:)\]]$/.test(rawUrl)) {
        trailing = rawUrl.slice(-1) + trailing;
        rawUrl = rawUrl.slice(0, -1);
      }
      if (rawUrl) {
        const href = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
        const a = document.createElement("a");
        a.className = "c-msg-link";
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = rawUrl;
        a.addEventListener("click", (e) => e.stopPropagation());
        container.appendChild(a);
      }
      if (trailing) {
        container.appendChild(document.createTextNode(trailing));
      }
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < str.length) {
      container.appendChild(document.createTextNode(str.slice(lastIdx)));
    }
  }

  // Messenger / iMessage interactions: Reply, Reactions, Copy, 2-way Recall (Normal Mode ONLY)
  let replyTarget = null; // { remoteId, senderName, preview }
  let actionModalMsg = null;
  let editTarget = null;

  function clearEditTarget(clearInputText = false) {
    const wasEditing = Boolean(editTarget);
    editTarget = null;
    if (replyBarEl) {
      replyBarEl.classList.remove("is-editing");
      if (!replyTarget) replyBarEl.classList.add("hidden");
    }
    if (wasEditing && clearInputText && chatInput) {
      chatInput.value = "";
      syncComposerIcons();
    }
  }

  function setEditTarget(msg) {
    if (!msg || !msg.isMe || msg.recalled || !msg.realText) return;
    replyTarget = null;
    editTarget = msg;
    if (replyBarEl) {
      replyBarEl.classList.add("is-editing");
      replyBarEl.classList.remove("hidden");
    }
    if (replyBarTitle) replyBarTitle.textContent = "Đang chỉnh sửa tin nhắn";
    if (replyBarPreview) replyBarPreview.textContent = msg.realText.slice(0, 80);
    if (chatInput && !chatMaskOn) {
      chatInput.value = msg.realText;
      syncComposerIcons();
      try {
        chatInput.focus();
        chatInput.setSelectionRange(chatInput.value.length, chatInput.value.length);
      } catch (_) {}
    }
  }

  function setReplyTarget(msg) {
    if (!msg || msg.recalled) return;
    clearEditTarget(false);
    const preview = msg.realText
      ? msg.realText.slice(0, 80)
      : msg.imageUrl || msg.pendingImage
      ? "Hình ảnh"
      : "";
    replyTarget = {
      remoteId: msg.remoteId,
      senderName: msg.isMe ? "Bạn" : (msg.senderName || "Thành viên"),
      preview,
    };
    if (replyBarTitle) replyBarTitle.textContent = `Đang trả lời ${replyTarget.senderName}`;
    if (replyBarPreview) replyBarPreview.textContent = replyTarget.preview || "Tin nhắn";
    if (replyBarEl) {
      replyBarEl.classList.remove("is-editing");
      replyBarEl.classList.remove("hidden");
    }
    if (chatInput && !chatMaskOn) {
      try { chatInput.focus(); } catch (_) {}
    }
  }

  function clearReplyTarget() {
    replyTarget = null;
    if (replyBarEl && !editTarget) replyBarEl.classList.add("hidden");
  }

  if (replyBarClose) {
    replyBarClose.addEventListener("click", () => {
      if (editTarget) {
        clearEditTarget(true);
      } else {
        clearReplyTarget();
      }
    });
  }

  function closeMsgActionModal() {
    actionModalMsg = null;
    if (msgActionModal) msgActionModal.classList.add("hidden");
  }

  function openMsgActionModal(msg) {
    if (!msg || msg.recalled || chatMaskOn || !msgActionModal) return;
    actionModalMsg = msg;
    const myCurrentEmoji = (msg.reactions && msg.reactions[localDeviceId]) || "";
    if (msgReactBar) {
      for (const btn of msgReactBar.querySelectorAll(".msg-react-opt")) {
        btn.classList.toggle("is-picked", btn.dataset.emoji === myCurrentEmoji);
      }
    }
    if (msgActEdit) msgActEdit.classList.toggle("hidden", !(msg.isMe && Boolean(msg.realText)));
    if (msgActCopy) msgActCopy.classList.toggle("hidden", !msg.realText);
    if (msgActRecall) msgActRecall.classList.toggle("hidden", !msg.isMe);
    msgActionModal.classList.remove("hidden");
    if (isAndroid && typeof navigator.vibrate === "function") {
      try { navigator.vibrate(18); } catch (_) {}
    }
  }

  function toggleMessageReaction(msg, emoji) {
    if (!msg || msg.recalled || !emoji) return;
    if (!msg.reactions || typeof msg.reactions !== "object") msg.reactions = {};
    const nextEmoji = msg.reactions[localDeviceId] === emoji ? "" : emoji;
    if (nextEmoji) {
      msg.reactions[localDeviceId] = nextEmoji;
    } else {
      delete msg.reactions[localDeviceId];
    }
    updateChatMessageNode(msg);
    persistChatMessage(msg);
    if (signaling && typeof signaling.sendChatReact === "function") {
      signaling.sendChatReact(msg.remoteId, nextEmoji);
    }
  }

  function handleRemoteReaction(msgId, actorDeviceId, emoji) {
    const msg = chatHistory.find((m) => m.remoteId === msgId);
    if (!msg || msg.recalled) return;
    if (!msg.reactions || typeof msg.reactions !== "object") msg.reactions = {};
    if (emoji) {
      msg.reactions[actorDeviceId] = emoji;
    } else {
      delete msg.reactions[actorDeviceId];
    }
    updateChatMessageNode(msg);
    persistChatMessage(msg);
  }

  function recallLocalMessage(msg) {
    if (!msg || !msg.isMe || msg.recalled) return;
    msg.recalled = true;
    msg.realText = "";
    msg.imageUrl = "";
    msg.pendingImage = false;
    msg.reactions = {};
    if (replyTarget && replyTarget.remoteId === msg.remoteId) clearReplyTarget();
    if (editTarget && editTarget.remoteId === msg.remoteId) clearEditTarget(true);
    updateChatMessageNode(msg);
    persistChatMessage(msg);
    if (signaling && typeof signaling.sendChatRecall === "function") {
      signaling.sendChatRecall(msg.remoteId);
    }
  }

  function editLocalMessage(msg, newText) {
    if (!msg || !msg.isMe || msg.recalled) return;
    const clean = String(newText || "").trim().slice(0, 500);
    if (!clean) {
      showToast("Nội dung không được để trống");
      return;
    }
    if (clean === msg.realText) {
      clearEditTarget(true);
      return;
    }
    const editedAt = Date.now();
    msg.realText = clean;
    msg.edited = true;
    msg.editedAt = editedAt;
    updateChatMessageNode(msg);
    persistChatMessage(msg);
    if (signaling && typeof signaling.sendChatEdit === "function") {
      signaling.sendChatEdit(msg.remoteId, clean, editedAt);
    }
    clearEditTarget(true);
    showToast("Đã chỉnh sửa");
  }

  function handleRemoteEdit(msgId, actorDeviceId, newText, editedAt) {
    const msg = chatHistory.find((m) => m.remoteId === msgId);
    if (!msg || msg.recalled) return;
    if (msg.senderDeviceId && actorDeviceId && msg.senderDeviceId !== actorDeviceId) return;
    const clean = String(newText || "").trim().slice(0, 500);
    if (!clean) return;
    const ts = Number(editedAt) || Date.now();
    if (msg.editedAt && ts < msg.editedAt) return;
    msg.realText = clean;
    msg.edited = true;
    msg.editedAt = ts;
    updateChatMessageNode(msg);
    persistChatMessage(msg);
  }

  function handleRemoteRecall(msgId, actorDeviceId) {
    const msg = chatHistory.find((m) => m.remoteId === msgId);
    if (!msg || msg.recalled) return;
    if (msg.senderDeviceId && actorDeviceId && msg.senderDeviceId !== actorDeviceId) return;
    msg.recalled = true;
    msg.realText = "";
    msg.imageUrl = "";
    msg.pendingImage = false;
    msg.reactions = {};
    if (replyTarget && replyTarget.remoteId === msg.remoteId) clearReplyTarget();
    if (editTarget && editTarget.remoteId === msg.remoteId) clearEditTarget(true);
    updateChatMessageNode(msg);
    persistChatMessage(msg);
  }

  function jumpToQuotedMessage(remoteId) {
    if (!remoteId) return;
    const target = chatHistory.find((m) => m.remoteId === remoteId);
    if (!target) return;
    const el = chatNodeMap.get(target.id);
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (_) {}
    el.classList.add("is-highlight");
    setTimeout(() => el.classList.remove("is-highlight"), 900);
  }

  function attachNormalBubbleGestures(bubble, msg, swipeIcon) {
    if (msg.recalled) return;
    const SWIPE_THRESHOLD = 52;
    const SWIPE_MAX = 74;
    let pressTimer = null;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let longPressed = false;
    let swipeAxis = ""; // "" | "h" | "v"
    let swipeOffset = 0;
    let swipeReady = false;
    let lastTapAt = 0;

    const cancelPress = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      bubble.classList.remove("is-pressing");
    };

    const resetSwipeVisual = () => {
      bubble.classList.remove("is-swiping");
      bubble.style.transform = "";
      if (swipeIcon) {
        swipeIcon.style.opacity = "0";
        swipeIcon.style.transform = "scale(0.6)";
        swipeIcon.classList.remove("is-ready");
      }
    };

    bubble.addEventListener("pointerdown", (e) => {
      if (e.button === 2) return;
      if (e.target && e.target.closest("a, img, .c-reply-quote")) return;
      longPressed = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      swipeAxis = "";
      swipeOffset = 0;
      swipeReady = false;
      cancelPress();
      bubble.classList.add("is-pressing");
      pressTimer = setTimeout(() => {
        pressTimer = null;
        longPressed = true;
        bubble.classList.remove("is-pressing");
        openMsgActionModal(msg);
      }, 380);
    });

    bubble.addEventListener("pointermove", (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 10) {
        cancelPress();
      }
      if (longPressed) return;

      if (!swipeAxis) {
        if (Math.abs(dy) > 9 && Math.abs(dy) >= Math.abs(dx)) {
          swipeAxis = "v";
          return;
        }
        const validDir = msg.isMe ? dx < -10 : dx > 10;
        if (validDir && Math.abs(dx) > Math.abs(dy) * 1.2) {
          swipeAxis = "h";
          bubble.classList.add("is-swiping");
          try { bubble.setPointerCapture(e.pointerId); } catch (_) {}
        } else {
          return;
        }
      }
      if (swipeAxis !== "h") return;

      const raw = msg.isMe ? Math.max(0, -dx) : Math.max(0, dx);
      // Rubber-band damping past threshold for native Messenger feel
      const damped =
        raw <= SWIPE_THRESHOLD
          ? raw
          : SWIPE_THRESHOLD + Math.min(SWIPE_MAX - SWIPE_THRESHOLD, (raw - SWIPE_THRESHOLD) * 0.35);
      swipeOffset = msg.isMe ? -damped : damped;
      bubble.style.transform = `translate3d(${swipeOffset.toFixed(1)}px, 0, 0)`;

      const progress = Math.min(1, damped / SWIPE_THRESHOLD);
      const nowReady = damped >= SWIPE_THRESHOLD;
      if (nowReady && !swipeReady && isAndroid && typeof navigator.vibrate === "function") {
        try { navigator.vibrate(14); } catch (_) {}
      }
      swipeReady = nowReady;
      if (swipeIcon) {
        swipeIcon.style.opacity = String(progress.toFixed(2));
        swipeIcon.style.transform = `scale(${(0.6 + progress * (nowReady ? 0.56 : 0.4)).toFixed(2)})`;
        swipeIcon.classList.toggle("is-ready", nowReady);
      }
    });

    const finishGesture = (e, cancelled) => {
      cancelPress();
      const wasSwiping = swipeAxis === "h";
      const triggeredReply = !cancelled && wasSwiping && swipeReady;
      if (pointerId !== null) {
        try { bubble.releasePointerCapture(pointerId); } catch (_) {}
      }
      pointerId = null;
      swipeAxis = "";
      swipeOffset = 0;
      swipeReady = false;
      if (wasSwiping) {
        resetSwipeVisual();
        if (triggeredReply) {
          setReplyTarget(msg);
        }
        return;
      }
      if (cancelled) return;
      if (e.target && e.target.closest("a, img, .c-reply-quote")) return;
      if (longPressed) return;
      const now = Date.now();
      if (now - lastTapAt < 290) {
        lastTapAt = 0;
        toggleMessageReaction(msg, "❤️");
      } else {
        lastTapAt = now;
      }
    };

    bubble.addEventListener("pointerup", (e) => finishGesture(e, false));
    bubble.addEventListener("pointercancel", (e) => finishGesture(e, true));
    bubble.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      cancelPress();
      openMsgActionModal(msg);
    });
  }

  if (msgActionModal) {
    msgActionModal.addEventListener("click", (e) => {
      if (e.target === msgActionModal) closeMsgActionModal();
    });
  }
  if (msgReactBar) {
    msgReactBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".msg-react-opt");
      if (!btn || !actionModalMsg) return;
      const target = actionModalMsg;
      const emoji = btn.dataset.emoji || "";
      closeMsgActionModal();
      toggleMessageReaction(target, emoji);
    });
  }
  if (msgActReply) {
    msgActReply.addEventListener("click", () => {
      const target = actionModalMsg;
      closeMsgActionModal();
      if (target) setReplyTarget(target);
    });
  }
  if (msgActEdit) {
    msgActEdit.addEventListener("click", () => {
      const target = actionModalMsg;
      closeMsgActionModal();
      if (target) setEditTarget(target);
    });
  }
  if (msgActCopy) {
    msgActCopy.addEventListener("click", async () => {
      const target = actionModalMsg;
      closeMsgActionModal();
      if (!target || !target.realText) return;
      try {
        await navigator.clipboard.writeText(target.realText);
        showToast("Đã sao chép");
      } catch (_) {
        showToast("Không sao chép được");
      }
    });
  }
  if (msgActRecall) {
    msgActRecall.addEventListener("click", () => {
      const target = actionModalMsg;
      closeMsgActionModal();
      if (target) recallLocalMessage(target);
    });
  }

  function appendMaskRevealedDetails(container, msg) {
    if (msg.recalled) {
      const recEl = document.createElement(msg.isMe ? "div" : "p");
      if (!msg.isMe) recEl.className = "g-ai-p";
      recEl.textContent = "Tin nhắn đã được thu hồi";
      recEl.style.opacity = "0.6";
      container.appendChild(recEl);
      return;
    }
    if (msg.replyTo && (msg.replyTo.preview || msg.replyTo.senderName)) {
      const quote = document.createElement("div");
      quote.className = "g-reply-quote";
      const qName = document.createElement("div");
      qName.className = "g-reply-quote-name";
      qName.textContent = `↩ ${msg.replyTo.senderName || "Thành viên"}`;
      const qText = document.createElement("div");
      qText.className = "g-reply-quote-text";
      qText.textContent = msg.replyTo.preview || "Tin nhắn";
      quote.append(qName, qText);
      container.appendChild(quote);
    }
    if (msg.realText) {
      const textEl = document.createElement(msg.isMe ? "div" : "p");
      if (!msg.isMe) textEl.className = "g-ai-p";
      appendRichText(textEl, msg.realText);
      container.appendChild(textEl);
    }
    if (msg.imageUrl) {
      const img = document.createElement("img");
      img.className = "chat-img-thumb";
      img.decoding = "async";
      img.src = msg.imageUrl;
      img.alt = msg.isMe ? "Ảnh đã gửi" : "Ảnh nhận được";
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        openImageLightbox(msg.imageUrl);
      });
      container.appendChild(img);
    } else if (msg.pendingImage) {
      const pending = document.createElement("div");
      pending.className = "chat-img-pending";
      pending.textContent = "Đang tải lại ảnh...";
      container.appendChild(pending);
    }

    const metaParts = [];
    if (msg.timeStr) metaParts.push(msg.timeStr);
    if (msg.edited) metaParts.push("Đã chỉnh sửa");
    if (msg.isMe && msg.seen) metaParts.push("Đã xem");
    const reactValues = msg.reactions ? Object.values(msg.reactions).filter(Boolean) : [];
    if (metaParts.length > 0 || reactValues.length > 0) {
      const foot = document.createElement("div");
      foot.className = "g-revealed-foot";
      const metaEl = document.createElement("span");
      metaEl.className = "g-revealed-meta";
      metaEl.textContent = metaParts.join(" · ");
      foot.appendChild(metaEl);
      if (reactValues.length > 0) {
        const unique = Array.from(new Set(reactValues));
        const reactEl = document.createElement("span");
        reactEl.className = "g-revealed-react";
        reactEl.textContent =
          reactValues.length > 1 && unique.length === 1
            ? `${unique[0]} ${reactValues.length}`
            : unique.join("");
        foot.appendChild(reactEl);
      }
      container.appendChild(foot);
    }
  }

  function buildChatMessageNode(msg, animate = false) {
    if (chatMaskOn) {
      const turn = document.createElement("div");
      turn.className = `g-turn${msg.isMe ? " is-me" : ""}${msg.revealed ? " is-revealed" : ""}${animate ? " is-entering" : ""}`;
      turn.dataset.msgId = String(msg.id);

      if (msg.isMe) {
        const pill = document.createElement("div");
        pill.className = "g-prompt-pill";
        if (msg.revealed) {
          appendMaskRevealedDetails(pill, msg);
        } else {
          pill.textContent = msg.fakeText;
        }
        if (maskOpts.maskSeen) {
          const seenDot = document.createElement("span");
          seenDot.className = `g-seen-dot${msg.seen ? " is-seen" : ""}`;
          pill.appendChild(seenDot);
        }
        turn.appendChild(pill);
      } else {
        const block = document.createElement("div");
        block.className = "g-ai-block";
        if (msg.revealed) {
          appendMaskRevealedDetails(block, msg);
        } else {
          const tpl = msg.fakeText;
          if (tpl && typeof tpl === "object") {
            const p1 = document.createElement("p");
            p1.className = "g-ai-p";
            const strong = document.createElement("strong");
            strong.textContent = `${tpl.lead} `;
            p1.append(strong, document.createTextNode(tpl.body));
            block.appendChild(p1);

            if (tpl.intro) {
              const p2 = document.createElement("p");
              p2.className = "g-ai-p";
              p2.textContent = tpl.intro;
              block.appendChild(p2);
            }
            if (Array.isArray(tpl.bullets) && tpl.bullets.length > 0) {
              const ul = document.createElement("ul");
              ul.className = "g-ai-list";
              for (const [bTitle, bText] of tpl.bullets) {
                const li = document.createElement("li");
                li.className = "g-ai-li";
                const bStrong = document.createElement("strong");
                bStrong.textContent = `${bTitle} `;
                li.append(bStrong, document.createTextNode(bText));
                ul.appendChild(li);
              }
              block.appendChild(ul);
            }
          } else {
            const p = document.createElement("p");
            p.className = "g-ai-p";
            p.textContent = String(tpl || "");
            block.appendChild(p);
          }
          const actions = document.createElement("div");
          actions.className = "g-ai-actions";
          actions.innerHTML = SVG_GEMINI_ACTIONS;
          block.appendChild(actions);
        }
        turn.appendChild(block);
      }

      return turn;
    }

    const wrap = document.createElement("div");
    wrap.className = `c-msg-wrap${msg.isMe ? " is-me-wrap" : ""}${animate ? " is-entering" : ""}`;
    let swipeIcon = null;
    if (!msg.recalled) {
      swipeIcon = document.createElement("div");
      swipeIcon.className = "c-swipe-reply-icon";
      swipeIcon.setAttribute("aria-hidden", "true");
      swipeIcon.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>';
      wrap.appendChild(swipeIcon);
    }
    const bubble = document.createElement("div");
    bubble.className = `c-msg${msg.isMe ? " is-me" : ""}${msg.recalled ? " is-recalled" : ""}`;
    const meta = document.createElement("div");
    meta.className = "c-msg-meta";
    meta.textContent = `${msg.isMe ? "Bạn" : msg.senderName} · ${msg.timeStr}${msg.edited && !msg.recalled ? " · Đã chỉnh sửa" : ""}`;
    bubble.appendChild(meta);

    if (msg.recalled) {
      const body = document.createElement("div");
      body.textContent = "Tin nhắn đã được thu hồi";
      bubble.appendChild(body);
    } else {
      if (msg.replyTo && (msg.replyTo.preview || msg.replyTo.senderName)) {
        const quote = document.createElement("div");
        quote.className = "c-reply-quote";
        const qName = document.createElement("div");
        qName.className = "c-reply-quote-name";
        qName.textContent = msg.replyTo.senderName || "Thành viên";
        const qText = document.createElement("div");
        qText.className = "c-reply-quote-text";
        qText.textContent = msg.replyTo.preview || "Tin nhắn";
        quote.append(qName, qText);
        quote.addEventListener("click", (e) => {
          e.stopPropagation();
          jumpToQuotedMessage(msg.replyTo.remoteId);
        });
        bubble.appendChild(quote);
      }
      if (msg.realText) {
        const body = document.createElement("div");
        appendRichText(body, msg.realText);
        bubble.appendChild(body);
      }
      if (msg.imageUrl) {
        const img = document.createElement("img");
        img.className = "chat-img-thumb";
        img.decoding = "async";
        img.src = msg.imageUrl;
        img.alt = "Ảnh";
        img.addEventListener("click", (e) => {
          e.stopPropagation();
          openImageLightbox(msg.imageUrl);
        });
        bubble.appendChild(img);
      } else if (msg.pendingImage) {
        const pending = document.createElement("div");
        pending.className = "chat-img-pending";
        pending.textContent = "Đang tải lại ảnh...";
        bubble.appendChild(pending);
      }
      attachNormalBubbleGestures(bubble, msg, swipeIcon);
    }

    wrap.appendChild(bubble);

    const reactValues = !msg.recalled && msg.reactions ? Object.values(msg.reactions).filter(Boolean) : [];
    if (reactValues.length > 0) {
      const unique = Array.from(new Set(reactValues));
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "c-react-pill";
      pill.textContent =
        reactValues.length > 1 && unique.length === 1
          ? `${unique[0]} ${reactValues.length}`
          : unique.join("");
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        openMsgActionModal(msg);
      });
      wrap.appendChild(pill);
    }

    if (msg.isMe && msg.seen && !msg.recalled) {
      const seenBelow = document.createElement("div");
      seenBelow.className = "c-seen-below";
      seenBelow.textContent = "Đã xem";
      wrap.appendChild(seenBelow);
    }
    return wrap;
  }

  function syncTypingBubbleNode() {
    if (!chatListEl) return;
    const shouldShow = Boolean(!chatMaskOn && remoteTypingName);
    if (shouldShow) {
      removeEmptyStateNode();
      const wasNear = isChatNearBottom();
      if (!typingNodeEl) {
        const tb = document.createElement("div");
        tb.className = "typing-bubble";
        tb.setAttribute("aria-label", "Đang nhập");
        tb.innerHTML =
          '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        typingNodeEl = tb;
      }
      if (typingNodeEl.parentNode !== chatListEl) {
        chatListEl.appendChild(typingNodeEl);
      } else if (chatListEl.lastElementChild !== typingNodeEl) {
        chatListEl.appendChild(typingNodeEl);
      }
      if (wasNear) scrollChatToBottom(false);
    } else {
      if (typingNodeEl && typingNodeEl.parentNode) {
        typingNodeEl.parentNode.removeChild(typingNodeEl);
      }
      if (chatHistory.length === 0) ensureEmptyStateNode();
    }
  }

  function updateChatMessageNode(msg) {
    const oldEl = chatNodeMap.get(msg.id);
    if (!oldEl || !oldEl.parentNode) return;
    const newEl = buildChatMessageNode(msg, false);
    oldEl.replaceWith(newEl);
    chatNodeMap.set(msg.id, newEl);
  }

  function appendChatMessageNode(msg) {
    if (!chatListEl) return;
    removeEmptyStateNode();
    const wasNear = isChatNearBottom();
    const el = buildChatMessageNode(msg, true);
    chatNodeMap.set(msg.id, el);
    if (typingNodeEl && typingNodeEl.parentNode === chatListEl) {
      chatListEl.insertBefore(el, typingNodeEl);
    } else {
      chatListEl.appendChild(el);
    }
    if (msg.isMe || wasNear) {
      scrollChatToBottom(true);
    } else if (!chatMaskOn && scrollBottomBtn) {
      scrollBottomBtn.classList.remove("hidden");
    }
  }

  function hideAllRevealedMessages(forceBottom = false) {
    const shouldPin = forceBottom === true || isMaskNearBottom();
    let changed = false;
    for (const msg of chatHistory) {
      if (msg.hideTimer) {
        clearTimeout(msg.hideTimer);
        msg.hideTimer = null;
      }
      if (msg.revealed) {
        msg.revealed = false;
        changed = true;
      }
    }
    if (changed && chatMaskOn) {
      renderChatStream(false);
    }
    if (chatMaskOn && (changed || forceBottom === true) && shouldPin && chatStreamEl) {
      pinMaskToBottomReliable();
    }
  }

  function applyRevealChangeWithScrollAnchor(msg, nextRevealed, fromUserTap = false) {
    const stream = chatStreamEl;
    const wasNear = isMaskNearBottom(msg);
    const oldEl = chatNodeMap.get(msg.id);
    const streamRect = stream ? stream.getBoundingClientRect() : null;
    const oldRect = oldEl ? oldEl.getBoundingClientRect() : null;
    const prevScrollTop = stream ? stream.scrollTop : 0;

    msg.revealed = nextRevealed;
    if (nextRevealed && !msg.isMe) markRemoteMessageSeen(msg);
    updateChatMessageNode(msg);

    if (!stream || !chatMaskOn) return;
    const newEl = chatNodeMap.get(msg.id);
    const shouldPinBottom = wasNear || (fromUserTap && !nextRevealed);

    if (shouldPinBottom) {
      pinMaskToBottomReliable();
    } else if (oldRect && streamRect && newEl && newEl.isConnected) {
      const newRect = newEl.getBoundingClientRect();
      const deltaH = newRect.height - oldRect.height;
      const oldTop = oldRect.top - streamRect.top;
      const oldBottom = oldRect.bottom - streamRect.top;
      if (oldBottom < 0 || oldTop < 0) {
        stream.scrollTop = Math.max(0, prevScrollTop + deltaH);
      } else {
        stream.scrollTop = prevScrollTop;
      }
      if (fromUserTap) {
        const curStream = stream.getBoundingClientRect();
        const curNew = newEl.getBoundingClientRect();
        const viewBottom = curStream.top + curStream.height;
        if (curNew.bottom > viewBottom) {
          stream.scrollTop += curNew.bottom - viewBottom + 12;
        } else if (curNew.top < curStream.top) {
          stream.scrollTop -= curStream.top - curNew.top + 12;
        }
      }
    }

    if (nextRevealed && newEl) {
      const imgs = newEl.querySelectorAll("img.chat-img-thumb");
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener(
            "load",
            () => {
              if (chatStreamEl && chatMaskOn && (wasNear || isMaskNearBottom(msg))) {
                pinMaskToBottomReliable();
              }
            },
            { once: true }
          );
        }
      });
    }
  }

  function toggleChatMessageReveal(msgId) {
    if (!chatMaskOn) return;
    const msg = chatHistory.find((m) => m.id === msgId);
    if (!msg) return;
    if (msg.hideTimer) {
      clearTimeout(msg.hideTimer);
      msg.hideTimer = null;
    }
    if (msg.revealed) {
      applyRevealChangeWithScrollAnchor(msg, false, true);
      return;
    }
    applyRevealChangeWithScrollAnchor(msg, true, true);
    // Auto-hide revealed message after 2 seconds (single one-shot timer -> 0 background polling)
    msg.hideTimer = setTimeout(() => {
      msg.hideTimer = null;
      if (msg.revealed) {
        applyRevealChangeWithScrollAnchor(msg, false, false);
      }
    }, 2000);
  }

  function renderChatStream(scrollToBottom = true) {
    if (!chatListEl) return;
    chatListEl.innerHTML = "";
    chatNodeMap.clear();
    emptyStateEl = null;

    if (chatHistory.length === 0 && (chatMaskOn || !remoteTypingName)) {
      ensureEmptyStateNode();
      return;
    }

    const frag = document.createDocumentFragment();
    for (const msg of chatHistory) {
      const node = buildChatMessageNode(msg, false);
      chatNodeMap.set(msg.id, node);
      frag.appendChild(node);
    }
    chatListEl.appendChild(frag);
    syncTypingBubbleNode();

    if (scrollToBottom) {
      scrollChatToBottom(false);
    }
  }

  function addChatMessage(senderName, realText, isMe, imageUrl = "", remoteId = "", opts = {}) {
    const rid = remoteId || generatePeerId();
    const existing = chatHistory.find((m) => m.remoteId === rid);
    if (existing) {
      if (imageUrl && !existing.imageUrl && !existing.recalled) {
        existing.imageUrl = imageUrl;
        existing.pendingImage = false;
        updateChatMessageNode(existing);
        persistChatMessage(existing);
        if (opts.scroll !== false && isChatNearBottom()) scrollChatToBottom(false);
      }
      return existing;
    }
    const createdAt = Number(opts.createdAt) || Date.now();
    if (isMessageExpired24h(createdAt)) return null;
    const now = new Date(createdAt);
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const entry = {
      id: ++chatSeq,
      remoteId: rid,
      isMe,
      senderName,
      senderDeviceId: isMe ? localDeviceId : (opts.senderDeviceId || ""),
      realText: realText || "",
      imageUrl: imageUrl || "",
      pendingImage: Boolean(opts.pendingImage && !imageUrl),
      replyTo: opts.replyTo || null,
      reactions: opts.reactions && typeof opts.reactions === "object" ? { ...opts.reactions } : {},
      recalled: Boolean(opts.recalled),
      edited: Boolean(opts.edited),
      editedAt: Number(opts.editedAt) || 0,
      fakeText: pickFakeText(isMe),
      timeStr: opts.timeStr || `${hh}:${mm}`,
      createdAt,
      revealed: false,
      seen: Boolean(opts.seen),
      sentSeen: Boolean(opts.sentSeen),
      hideTimer: null,
    };
    chatHistory.push(entry);
    if (chatHistory.length > MAX_CHAT_HISTORY) {
      const removed = chatHistory.shift();
      if (removed) {
        if (removed.hideTimer) clearTimeout(removed.hideTimer);
        const oldNode = chatNodeMap.get(removed.id);
        if (oldNode && oldNode.parentNode) oldNode.parentNode.removeChild(oldNode);
        chatNodeMap.delete(removed.id);
        if (removed.remoteId) deletePersistedMessages([removed.remoteId]);
      }
    }
    if (!opts.fromDb) {
      persistChatMessage(entry);
    }
    if (!opts.skipRender) {
      appendChatMessageNode(entry);
    }
    return entry;
  }

  // Discreet Seen receipt helpers
  function markRemoteMessageSeen(msg) {
    if (!msg || msg.isMe || msg.sentSeen || !msg.remoteId) return;
    msg.sentSeen = true;
    persistChatMessage(msg);
    if (signaling && typeof signaling.sendChatSeen === "function") {
      signaling.sendChatSeen([msg.remoteId]);
    }
  }

  function markAllNormalVisibleSeen() {
    if (!inCall || !chatOpen || chatMaskOn || document.hidden) return;
    const ids = [];
    for (const m of chatHistory) {
      if (!m.isMe && !m.sentSeen && m.remoteId) {
        m.sentSeen = true;
        persistChatMessage(m);
        ids.push(m.remoteId);
      }
    }
    if (ids.length > 0 && signaling && typeof signaling.sendChatSeen === "function") {
      signaling.sendChatSeen(ids);
    }
  }

  function handleRemoteSeen(msgIds) {
    const set = new Set(msgIds);
    for (const m of chatHistory) {
      if (m.isMe && !m.seen && set.has(m.remoteId)) {
        m.seen = true;
        updateChatMessageNode(m);
        persistChatMessage(m);
      }
    }
  }

  // Typing indicator: iMessage-style 3-dot bouncing bubble in Normal Chat ONLY (zero re-render of messages)
  let remoteTypingName = "";
  let remoteTypingTimer = null;
  let lastTypingSentAt = 0;

  function renderTypingBar() {
    syncTypingBubbleNode();
  }

  function clearRemoteTyping() {
    clearTimeout(remoteTypingTimer);
    remoteTypingTimer = null;
    remoteTypingName = "";
    renderTypingBar();
  }

  function handleRemoteTyping(name, isTyping) {
    clearTimeout(remoteTypingTimer);
    remoteTypingTimer = null;
    if (!isTyping) {
      remoteTypingName = "";
      renderTypingBar();
      return;
    }
    remoteTypingName = name || "Người kia";
    renderTypingBar();
    remoteTypingTimer = setTimeout(() => {
      remoteTypingTimer = null;
      remoteTypingName = "";
      renderTypingBar();
    }, 4500);
  }

  function notifyLocalTyping() {
    if (!inCall || !chatOpen || !signaling || typeof signaling.sendChatTyping !== "function") return;
    const hasText = Boolean(chatInput && chatInput.value.trim());
    if (!hasText) {
      lastTypingSentAt = 0;
      signaling.sendChatTyping(false, myName);
      return;
    }
    const now = Date.now();
    if (now - lastTypingSentAt >= 2400) {
      lastTypingSentAt = now;
      signaling.sendChatTyping(true, myName);
    }
  }

  // Incoming chunked image assembler (memory-only, auto-expires incomplete chunks)
  const incomingImages = new Map();
  const incomingSyncImages = new Map();
  const recentSyncReplies = new Map();
  let joinedRoomAt = 0;
  let chatSyncRetryTimer = null;

  let chatSyncRenderTimer = null;

  function requestRoomChatSync(targetPeerId) {
    if (!inCall || !targetPeerId || !signaling || typeof signaling.sendChatSyncReq !== "function") {
      return;
    }
    pruneExpiredMessages24h();
    const knownIds = chatHistory.map((m) => m.remoteId).filter(Boolean);
    const sinceTs =
      chatHistory.length >= MAX_CHAT_HISTORY ? Number(chatHistory[0].createdAt) || 0 : 0;
    signaling.sendChatSyncReq(targetPeerId, knownIds, sinceTs);
    clearTimeout(chatSyncRetryTimer);
    if (chatHistory.length === 0) {
      chatSyncRetryTimer = setTimeout(() => {
        if (!inCall || chatHistory.length > 0 || peers.size === 0) return;
        const fallbackId = peers.keys().next().value;
        if (fallbackId && signaling && typeof signaling.sendChatSyncReq === "function") {
          signaling.sendChatSyncReq(fallbackId, [], 0);
        }
      }, 1800);
    }
  }

  function handleChatSyncReq(fromPeerId, knownIds, sinceTs = 0) {
    pruneExpiredMessages24h();
    if (!inCall || !fromPeerId || chatHistory.length === 0 || !signaling) return;
    const lastSent = recentSyncReplies.get(fromPeerId) || 0;
    if (Date.now() - lastSent < 2500) return;
    recentSyncReplies.set(fromPeerId, Date.now());

    const knownSet = new Set(Array.isArray(knownIds) ? knownIds : []);
    const minTs = Number(sinceTs) || 0;
    const recentPool = chatHistory
      .slice(-MAX_CHAT_HISTORY)
      .filter((m) => m.remoteId && !isMessageExpired24h(m.createdAt));
    const missing = recentPool.filter(
      (m) => !knownSet.has(m.remoteId) && !(minTs > 0 && (Number(m.createdAt) || 0) < minTs)
    );
    // Also include recall/edit/reaction state updates for messages the peer already holds in 24h storage
    const metaUpdates = recentPool
      .filter((m) => knownSet.has(m.remoteId) && (m.recalled || m.edited || (m.reactions && Object.keys(m.reactions).length > 0)))
      .map((m) => ({
        remoteId: m.remoteId,
        updateOnly: true,
        recalled: Boolean(m.recalled),
        edited: Boolean(m.edited),
        editedAt: Number(m.editedAt) || 0,
        realText: m.recalled ? "" : (m.realText || ""),
        reactions: m.reactions && typeof m.reactions === "object" ? m.reactions : {},
      }));
    if (missing.length === 0 && metaUpdates.length === 0) return;

    // Limit synced full images to the 15 most recent missing image messages within 24h
    const imageMsgs = missing.filter((m) => Boolean(!m.recalled && m.imageUrl));
    const recentImages = imageMsgs.slice(-15);
    const recentImageIds = new Set(recentImages.map((m) => m.remoteId));

    const payloadItems = [
      ...missing.map((m) => ({
        remoteId: m.remoteId,
        senderName: m.senderName || "Thành viên",
        senderDeviceId: m.senderDeviceId || "",
        realText: m.recalled ? "" : (m.realText || ""),
        timeStr: m.timeStr || "",
        createdAt: m.createdAt || 0,
        hasImage: Boolean(!m.recalled && m.imageUrl && recentImageIds.has(m.remoteId)),
        staleImage: Boolean(!m.recalled && m.imageUrl && !recentImageIds.has(m.remoteId)),
        replyTo: m.replyTo || null,
        reactions: m.reactions && typeof m.reactions === "object" ? m.reactions : {},
        recalled: Boolean(m.recalled),
        edited: Boolean(m.edited),
        editedAt: Number(m.editedAt) || 0,
        seen: Boolean(m.seen),
      })),
      ...metaUpdates,
    ];

    if (typeof signaling.sendChatSyncRes === "function") {
      signaling.sendChatSyncRes(fromPeerId, payloadItems);
    }
    if (recentImages.length > 0 && typeof signaling.sendChatSyncImages === "function") {
      signaling.sendChatSyncImages(fromPeerId, recentImages);
    }
  }

  function handleChatSyncRes(items) {
    if (!inCall || !Array.isArray(items) || items.length === 0) return;
    clearTimeout(chatSyncRetryTimer);
    const wasEmpty = chatHistory.length === 0;
    const wasNear = isChatNearBottom();
    const now = Date.now();
    let added = 0;

    for (const item of items) {
      if (!item || !item.remoteId) continue;
      if (item.updateOnly) {
        const existing = chatHistory.find((m) => m.remoteId === item.remoteId);
        if (!existing) continue;
        let changed = false;
        if (item.recalled && !existing.recalled) {
          existing.recalled = true;
          existing.realText = "";
          existing.imageUrl = "";
          existing.pendingImage = false;
          existing.reactions = {};
          changed = true;
        } else if (!existing.recalled) {
          if (item.edited && item.realText && (!existing.editedAt || (Number(item.editedAt) || 0) >= existing.editedAt)) {
            if (existing.realText !== item.realText || !existing.edited) {
              existing.realText = String(item.realText).slice(0, 500);
              existing.edited = true;
              existing.editedAt = Number(item.editedAt) || Date.now();
              changed = true;
            }
          }
          if (item.reactions && typeof item.reactions === "object") {
            existing.reactions = { ...(existing.reactions || {}), ...item.reactions };
            changed = true;
          }
        }
        if (changed) {
          updateChatMessageNode(existing);
          persistChatMessage(existing);
        }
        continue;
      }
      const rawTs = Number(item.createdAt) || 0;
      if (rawTs <= 0 || isMessageExpired24h(rawTs, now)) continue;
      if (chatHistory.some((m) => m.remoteId === item.remoteId)) continue;
      const safeTs = rawTs > now + 60000 ? now : rawTs;
      const isMe = Boolean(item.senderDeviceId && item.senderDeviceId === localDeviceId);
      const text = item.staleImage && !item.realText ? "[Ảnh cũ trong 24h]" : (item.realText || "");
      addChatMessage(
        isMe ? myName : (item.senderName || "Thành viên"),
        text,
        isMe,
        "",
        item.remoteId,
        {
          senderDeviceId: item.senderDeviceId || "",
          timeStr: item.timeStr || "",
          createdAt: safeTs,
          pendingImage: Boolean(item.hasImage),
          replyTo: item.replyTo || null,
          reactions: item.reactions && typeof item.reactions === "object" ? item.reactions : {},
          recalled: Boolean(item.recalled),
          edited: Boolean(item.edited),
          editedAt: Number(item.editedAt) || 0,
          seen: Boolean(item.seen),
          sentSeen: !isMe,
          skipRender: true,
        }
      );
      added++;
    }

    if (added > 0) {
      clearTimeout(chatSyncRenderTimer);
      chatSyncRenderTimer = setTimeout(() => {
        chatSyncRenderTimer = null;
        chatHistory.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0) || (a.id || 0) - (b.id || 0));
        while (chatHistory.length > MAX_CHAT_HISTORY) {
          const removed = chatHistory.shift();
          if (removed) {
            if (removed.hideTimer) clearTimeout(removed.hideTimer);
            if (removed.remoteId) deletePersistedMessages([removed.remoteId]);
          }
        }
        renderChatStream(wasEmpty || wasNear);
      }, 120);
    }
  }

  function handleIncomingChatSyncImageChunk(payload) {
    const { name, deviceId, imgId, timeStr, createdAt, idx, total, chunk } = payload || {};
    if (!inCall || !imgId || typeof idx !== "number" || typeof total !== "number" || total <= 0 || total > 45 || !chunk) {
      return;
    }
    let bucket = incomingSyncImages.get(imgId);
    if (!bucket) {
      bucket = {
        name: name || "Thành viên",
        deviceId: deviceId || "",
        timeStr: timeStr || "",
        createdAt: Number(createdAt) || Date.now(),
        total,
        parts: new Array(total),
        received: 0,
        timer: null,
      };
      incomingSyncImages.set(imgId, bucket);
    }
    clearTimeout(bucket.timer);
    bucket.timer = setTimeout(() => {
      incomingSyncImages.delete(imgId);
      const stale = chatHistory.find((m) => m.remoteId === imgId && m.pendingImage && !m.imageUrl);
      if (stale) {
        stale.pendingImage = false;
        if (!stale.realText) stale.realText = "[Ảnh không tải được]";
        updateChatMessageNode(stale);
      }
    }, 45000);
    if (bucket.parts[idx] === undefined) {
      bucket.parts[idx] = String(chunk);
      bucket.received++;
    }
    if (bucket.received === bucket.total) {
      clearTimeout(bucket.timer);
      incomingSyncImages.delete(imgId);
      const dataUrl = bucket.parts.join("");
      if (!dataUrl.startsWith("data:image/")) return;
      const existing = chatHistory.find((m) => m.remoteId === imgId);
      if (existing) {
        if (!existing.recalled) {
          existing.imageUrl = dataUrl;
          existing.pendingImage = false;
          updateChatMessageNode(existing);
          persistChatMessage(existing);
          if (isChatNearBottom()) scrollChatToBottom(false);
        }
      } else {
        const isMe = Boolean(bucket.deviceId && bucket.deviceId === localDeviceId);
        addChatMessage(
          isMe ? myName : bucket.name,
          "",
          isMe,
          dataUrl,
          imgId,
          {
            senderDeviceId: bucket.deviceId,
            timeStr: bucket.timeStr,
            createdAt: bucket.createdAt,
            sentSeen: !isMe,
          }
        );
      }
    }
  }

  function handleIncomingChatImageChunk(payload) {
    const { from, name, deviceId, imgId, idx, total, chunk } = payload || {};
    if (!imgId || typeof idx !== "number" || typeof total !== "number" || total <= 0 || total > 45 || !chunk) {
      return;
    }
    let bucket = incomingImages.get(imgId);
    if (!bucket) {
      bucket = {
        from,
        name,
        deviceId: deviceId || "",
        total,
        parts: new Array(total),
        received: 0,
        timer: setTimeout(() => incomingImages.delete(imgId), 20000),
      };
      incomingImages.set(imgId, bucket);
    }
    if (bucket.parts[idx] === undefined) {
      bucket.parts[idx] = String(chunk);
      bucket.received++;
    }
    if (bucket.received === bucket.total) {
      clearTimeout(bucket.timer);
      incomingImages.delete(imgId);
      const dataUrl = bucket.parts.join("");
      if (!dataUrl.startsWith("data:image/")) return;
      const peer = peers.get(from);
      const displayName = (peer && peer.name) || name || "Người kia";
      clearRemoteTyping();
      const msg = addChatMessage(displayName, "", false, dataUrl, imgId, {
        senderDeviceId: bucket.deviceId || "",
      });
      if (chatOpen && !chatMaskOn && !document.hidden) {
        markRemoteMessageSeen(msg);
      }
      if (document.hidden) {
        showAndroidBackgroundNotification(displayName, "Đã gửi một hình ảnh");
      }
    }
  }

  // Fullscreen image viewer (tap photo to zoom, tap anywhere to close)
  let lightboxTimer = null;

  function closeImageLightbox() {
    clearTimeout(lightboxTimer);
    lightboxTimer = null;
    if (imgLightbox) imgLightbox.classList.add("hidden");
    if (imgLightboxImg) imgLightboxImg.src = "";
    if (chatMaskOn) hideAllRevealedMessages();
  }

  function openImageLightbox(url) {
    if (!imgLightbox || !imgLightboxImg || !url) return;
    clearTimeout(lightboxTimer);
    imgLightboxImg.src = url;
    imgLightbox.classList.remove("hidden");
    if (chatMaskOn) {
      lightboxTimer = setTimeout(() => {
        lightboxTimer = null;
        closeImageLightbox();
      }, 8000);
    }
  }

  if (imgLightbox) imgLightbox.addEventListener("click", closeImageLightbox);

  // Compact floating camera preview popup (+ button -> tap preview to snap & send)
  let camStream = null;
  let camFacing = "environment";
  let camBusy = false;

  function closeCamPopup() {
    if (camStream) {
      for (const t of camStream.getTracks()) {
        try { t.stop(); } catch (_) {}
      }
      camStream = null;
    }
    if (camPreviewVideo) camPreviewVideo.srcObject = null;
    if (camPopup) camPopup.classList.add("hidden");
    camBusy = false;
  }

  async function openCamPopup() {
    if (!inCall || !chatOpen || !camPopup || !camPreviewVideo) return;
    if (camStream) {
      closeCamPopup();
      return;
    }
    if (camBusy) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Trình duyệt không hỗ trợ mở camera.");
      return;
    }
    camBusy = true;
    try {
      let stream = null;
      const isPortraitScreen = window.innerHeight > window.innerWidth;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: camFacing },
            width: { ideal: isPortraitScreen ? 1080 : 1920 },
            height: { ideal: isPortraitScreen ? 1920 : 1080 },
            aspectRatio: { ideal: isPortraitScreen ? 9 / 16 : 16 / 9 },
          },
          audio: false, // Never touch active call microphone!
        });
      } catch (_) {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      if (!inCall || !chatOpen) {
        for (const t of stream.getTracks()) { try { t.stop(); } catch (_) {} }
        return;
      }
      camStream = stream;
      camPreviewVideo.srcObject = stream;
      camPopup.classList.remove("hidden");
      camPreviewVideo.play().catch(() => {});
    } catch (_) {
      showToast("Không mở được camera (cần cấp quyền Camera).");
      closeCamPopup();
    } finally {
      camBusy = false;
    }
  }

  async function flipCameraFacing() {
    camFacing = camFacing === "environment" ? "user" : "environment";
    if (!camStream) return;
    closeCamPopup();
    await openCamPopup();
  }

  function captureAndSendPhoto() {
    if (!camStream || !camPreviewVideo || !inCall) return;
    const vw = camPreviewVideo.videoWidth;
    const vh = camPreviewVideo.videoHeight;
    if (!vw || !vh) return;

    // Match standard phone 9:16 portrait (or 16:9 landscape on desktop/landscape)
    const wantPortrait = window.innerHeight > window.innerWidth || vh > vw;
    const targetRatio = wantPortrait ? 9 / 16 : 16 / 9;
    const srcRatio = vw / vh;

    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;
    if (srcRatio > targetRatio) {
      sw = Math.round(vh * targetRatio);
      sx = Math.round((vw - sw) / 2);
    } else if (srcRatio < targetRatio) {
      sh = Math.round(vw / targetRatio);
      sy = Math.round((vh - sh) / 2);
    }

    const maxEdge = 1600;
    const scale = Math.min(1, maxEdge / Math.max(sw, sh));
    const cw = Math.max(1, Math.round(sw * scale));
    const ch = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      closeCamPopup();
      return;
    }
    ctx.drawImage(camPreviewVideo, sx, sy, sw, sh, 0, 0, cw, ch);
    let dataUrl = canvas.toDataURL("image/jpeg", 0.88);
    if (dataUrl.length > 760000) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.78);
    }
    closeCamPopup();

    const msgId = generatePeerId();
    if (signaling && typeof signaling.sendChatImage === "function") {
      const ok = signaling.sendChatImage(dataUrl, myName, msgId);
      if (!ok) {
        if (!chatMaskOn) showToast("Đang kết nối lại, thử chụp lại sau vài giây");
        return;
      }
    }
    triggerWebPushNotification(myName, "Đã gửi một hình ảnh", "image");
    addChatMessage(myName, "", true, dataUrl, msgId);
  }

  // Pick existing photo from Gallery (preserves natural aspect ratio, HD compressed)
  let pickingGalleryFile = false;
  let galleryGuardTimer = null;

  function openGalleryPicker() {
    if (!chatFileInput || !inCall) return;
    closeCamPopup();
    pickingGalleryFile = true;
    clearTimeout(galleryGuardTimer);
    galleryGuardTimer = setTimeout(() => {
      pickingGalleryFile = false;
    }, 20000);
    chatFileInput.value = "";
    chatFileInput.click();
  }

  function handleGalleryFileSelected(ev) {
    pickingGalleryFile = false;
    clearTimeout(galleryGuardTimer);
    const file = ev.target && ev.target.files && ev.target.files[0];
    if (!file || !inCall) return;

    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        if (!iw || !ih) return;
        const maxEdge = 1440;
        const scale = Math.min(1, maxEdge / Math.max(iw, ih));
        const cw = Math.max(1, Math.round(iw * scale));
        const ch = Math.max(1, Math.round(ih * scale));
        const canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, cw, ch);
        let dataUrl = canvas.toDataURL("image/jpeg", 0.88);
        if (dataUrl.length > 760000) dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        if (dataUrl.length > 760000) dataUrl = canvas.toDataURL("image/jpeg", 0.65);

        const msgId = generatePeerId();
        if (signaling && typeof signaling.sendChatImage === "function") {
          const ok = signaling.sendChatImage(dataUrl, myName, msgId);
          if (!ok) {
            if (!chatMaskOn) showToast("Đang kết nối lại, thử gửi ảnh lại sau");
            return;
          }
        }
        triggerWebPushNotification(myName, "Đã gửi một hình ảnh", "image");
        addChatMessage(myName, "", true, dataUrl, msgId);
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    };
    img.onerror = () => URL.revokeObjectURL(objUrl);
    img.src = objUrl;
  }

  if (chatPhotoBtn) chatPhotoBtn.addEventListener("click", openCamPopup);
  if (camCloseBtn) camCloseBtn.addEventListener("click", (e) => { e.stopPropagation(); closeCamPopup(); });
  if (camFlipBtn) camFlipBtn.addEventListener("click", (e) => { e.stopPropagation(); flipCameraFacing(); });
  if (camGalleryBtn) camGalleryBtn.addEventListener("click", (e) => { e.stopPropagation(); openGalleryPicker(); });
  if (chatFileInput) chatFileInput.addEventListener("change", handleGalleryFileSelected);
  if (camPreviewVideo) camPreviewVideo.addEventListener("click", captureAndSendPhoto);

  function syncComposerIcons() {
    if (!chatSendSvg || !geminiMicSvg) return;
    const hasText = Boolean(chatInput && chatInput.value.trim());
    const showMic = chatMaskOn && !hasText;
    const showHeart = !chatMaskOn && !hasText;
    geminiMicSvg.classList.toggle("hidden", !showMic);
    if (chatHeartSvg) chatHeartSvg.classList.toggle("hidden", !showHeart);
    chatSendSvg.classList.toggle("hidden", showMic || showHeart);
    if (chatSendBtn) {
      chatSendBtn.classList.toggle("has-text", hasText && !chatMaskOn);
      chatSendBtn.classList.toggle("is-heart", showHeart);
      chatSendBtn.setAttribute("aria-label", showHeart ? "Gửi tin nhắn nhanh" : "Gửi");
    }
  }

  // Mobile (iOS Safari + Android Chrome) Normal Chat Messenger-style viewport sync (AI Mask stays untouched)
  let lastMobileVvh = 0;
  let lastChatClientH = 0;
  let pinChatToBottom = true;
  let kbFocusTimers = [];

  function clearKbFocusTimers() {
    for (const t of kbFocusTimers) clearTimeout(t);
    kbFocusTimers = [];
  }

  function forcePinChatBottom(smooth = false) {
    if (!chatStreamEl || chatMaskOn) return;
    if (smooth && typeof chatStreamEl.scrollTo === "function") {
      chatStreamEl.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      chatStreamEl.scrollTop = 0;
    }
    const lastEl = chatListEl && chatListEl.lastElementChild;
    if (lastEl && typeof lastEl.scrollIntoView === "function") {
      try {
        lastEl.scrollIntoView({ block: "end", behavior: smooth ? "smooth" : "auto" });
      } catch (_) {}
    }
    hideScrollBottomPill();
  }

  if (chatStreamEl) {
    chatStreamEl.addEventListener("touchstart", cancelMaskSwitchScroll, { passive: true });
    chatStreamEl.addEventListener("wheel", cancelMaskSwitchScroll, { passive: true });
    chatStreamEl.addEventListener(
      "scroll",
      () => {
        pinChatToBottom = isChatNearBottom();
      },
      { passive: true }
    );
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => {
        if (!chatStreamEl || chatMaskOn) return;
        const ch = chatStreamEl.clientHeight;
        const shrunk = lastChatClientH > 0 && ch < lastChatClientH;
        lastChatClientH = ch;
        if (shrunk && (pinChatToBottom || document.activeElement === chatInput)) {
          forcePinChatBottom();
          requestAnimationFrame(forcePinChatBottom);
        }
      });
      ro.observe(chatStreamEl);
    }
  }

  function syncAndroidNormalChatViewport(scrollBottom = false) {
    if (!isMobile) return;
    const active = Boolean(chatOpen && !chatMaskOn);
    if (!active) {
      lastMobileVvh = 0;
      document.body.classList.remove("mobile-chat-normal", "kb-open");
      document.documentElement.style.removeProperty("--vvh");
      document.documentElement.style.removeProperty("--vvt");
      return;
    }
    const vv = window.visualViewport;
    const h = Math.max(200, Math.round(vv ? vv.height : window.innerHeight));
    const top = Math.max(0, Math.round(vv ? vv.offsetTop : 0));
    const kbOpen = Boolean(vv && window.innerHeight - vv.height > 120);
    const heightShrunk = lastMobileVvh > 0 && h < lastMobileVvh;
    lastMobileVvh = h;

    document.documentElement.style.setProperty("--vvh", `${h}px`);
    document.documentElement.style.setProperty("--vvt", `${top}px`);
    document.body.classList.add("mobile-chat-normal");
    document.body.classList.toggle("kb-open", kbOpen);
    if (isAndroid && window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
    const shouldPin =
      scrollBottom ||
      heightShrunk ||
      (kbOpen && (pinChatToBottom || document.activeElement === chatInput));
    if (shouldPin && chatStreamEl) {
      forcePinChatBottom();
      requestAnimationFrame(() => {
        forcePinChatBottom();
        requestAnimationFrame(forcePinChatBottom);
      });
    }
  }

  if (isMobile) {
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", () => syncAndroidNormalChatViewport(true));
      window.visualViewport.addEventListener("scroll", () =>
        syncAndroidNormalChatViewport(pinChatToBottom || document.activeElement === chatInput)
      );
    }
    window.addEventListener("resize", () => syncAndroidNormalChatViewport(true));
  }

  function setChatMask(on) {
    const nextOn = Boolean(on);
    const modeChanged = chatMaskOn !== nextOn;
    cancelPendingMaskHold();
    maskHoldMode = null;
    maskHoldMsgId = null;
    maskHoldPointerId = null;
    chatMaskOn = nextOn;
    if (chatMaskOn) {
      clearTempUnmaskTimer();
      closeMsgActionModal();
      clearReplyTarget();
      clearEditTarget(true);
      closeMuseConfirmModal();
    }
    clearAllChatTimers();
    if (chatView) chatView.classList.toggle("is-ai-mask", chatMaskOn);
    document.body.classList.toggle("is-chat-ai", chatOpen && chatMaskOn);
    if (chatHeaderNormal) chatHeaderNormal.classList.toggle("hidden", chatMaskOn);
    if (chatHeaderAi) chatHeaderAi.classList.toggle("hidden", !chatMaskOn);
    if (chatMaskBtn) chatMaskBtn.setAttribute("aria-pressed", String(chatMaskOn));
    if (maskToggleBtn && chatOpen) maskToggleBtn.setAttribute("aria-pressed", String(chatMaskOn));
    if (chatInput) chatInput.placeholder = chatMaskOn ? "Hỏi Gemini" : "Tin nhắn...";
    syncComposerIcons();
    if (chatOpen) {
      document.title = chatMaskOn ? "Gemini" : "Workspace";
      if (!chatMaskOn) markAllNormalVisibleSeen();
    }
    syncAndroidNormalChatViewport(false);
    renderChatStream(false);
    scheduleMaskSwitchScrollToBottom(modeChanged && chatOpen);
  }

  const PINK_THEME_STORAGE_KEY = "voicelite_pink_theme";
  let pinkThemeEnabled = true;

  function applyPinkTheme(on) {
    pinkThemeEnabled = Boolean(on);
    document.body.classList.toggle("theme-pink", pinkThemeEnabled);
    if (optPinkTheme) optPinkTheme.checked = pinkThemeEnabled;
  }

  if (optPinkTheme) {
    optPinkTheme.addEventListener("change", () => {
      applyPinkTheme(optPinkTheme.checked);
      try {
        localStorage.setItem(PINK_THEME_STORAGE_KEY, pinkThemeEnabled ? "1" : "0");
      } catch (_) {}
    });
  }

  const MASK_OPTS_STORAGE_KEY = "voicelite_mask_opts_v2";

  function saveMaskOpts() {
    try {
      localStorage.setItem(MASK_OPTS_STORAGE_KEY, JSON.stringify(maskOpts));
    } catch (_) {}
  }

  function syncMaskOptsUI() {
    if (optAutoRemask) optAutoRemask.checked = Boolean(maskOpts.autoRemask);
    if (optAutoRemaskMain) optAutoRemaskMain.checked = Boolean(maskOpts.autoRemask);
    if (optMaskSeen) optMaskSeen.checked = Boolean(maskOpts.maskSeen);
    if (optTempUnmask10s) optTempUnmask10s.checked = Boolean(maskOpts.tempUnmask10s);
    if (optHoldPeekBg) optHoldPeekBg.checked = Boolean(maskOpts.holdPeekBg);
  }

  function toggleMaskSettingsSheet(forceOpen) {
    if (!maskSettingsSheet) return;
    const willOpen =
      typeof forceOpen === "boolean" ? forceOpen : maskSettingsSheet.classList.contains("hidden");
    maskSettingsSheet.classList.toggle("hidden", !willOpen);
    if (willOpen) syncMaskOptsUI();
  }

  if (closeMaskSettingsBtn) {
    closeMaskSettingsBtn.addEventListener("click", () => toggleMaskSettingsSheet(false));
  }
  if (maskSettingsSheet) {
    maskSettingsSheet.addEventListener("click", (e) => {
      if (e.target === maskSettingsSheet) toggleMaskSettingsSheet(false);
    });
  }
  const handleAutoRemaskToggle = (checked) => {
    maskOpts.autoRemask = Boolean(checked);
    syncMaskOptsUI();
    saveMaskOpts();
  };
  if (optAutoRemask) {
    optAutoRemask.addEventListener("change", () => handleAutoRemaskToggle(optAutoRemask.checked));
  }
  if (optAutoRemaskMain) {
    optAutoRemaskMain.addEventListener("change", () => handleAutoRemaskToggle(optAutoRemaskMain.checked));
  }
  if (optMaskSeen) {
    optMaskSeen.addEventListener("change", () => {
      maskOpts.maskSeen = optMaskSeen.checked;
      saveMaskOpts();
      renderChatStream(false);
    });
  }
  if (optTempUnmask10s) {
    optTempUnmask10s.addEventListener("change", () => {
      maskOpts.tempUnmask10s = optTempUnmask10s.checked;
      saveMaskOpts();
    });
  }
  if (optHoldPeekBg) {
    optHoldPeekBg.addEventListener("change", () => {
      maskOpts.holdPeekBg = Boolean(optHoldPeekBg.checked);
      if (!maskOpts.holdPeekBg && maskHoldMode === "all") endMaskHoldPeek();
      saveMaskOpts();
    });
  }

  function closeInCallChat() {
    // Unified single-screen workspace: exiting AI Mask returns cleanly to the sleek dark iOS workspace
    if (chatMaskOn) {
      setChatMask(false);
    }
  }

  function resetInCallChat() {
    // 24h persistence mode: disconnecting does NOT wipe messages; only messages older than 24h auto-expire
    chatOpen = true;
    chatMaskOn = false;
    toggleMaskSettingsSheet(false);
    closeMsgActionModal();
    clearReplyTarget();
    clearEditTarget(true);
    closeImageLightbox();
    closeCamPopup();
    clearTempUnmaskTimer();
    clearAllChatTimers();
    clearRemoteTyping();
    clearTimeout(chatSyncRetryTimer);
    for (const b of incomingImages.values()) clearTimeout(b.timer);
    incomingImages.clear();
    for (const b of incomingSyncImages.values()) clearTimeout(b.timer);
    incomingSyncImages.clear();
    recentSyncReplies.clear();
    pruneExpiredMessages24h();
    document.body.classList.remove("is-chat-ai");
    syncAndroidNormalChatViewport(false);
    if (chatView) {
      chatView.classList.remove("is-ai-mask");
      chatView.classList.remove("hidden");
    }
    if (chatHeaderNormal) chatHeaderNormal.classList.remove("hidden");
    if (chatHeaderAi) chatHeaderAi.classList.add("hidden");
    if (chatInput) {
      chatInput.value = "";
      chatInput.placeholder = "Tin nhắn...";
    }
    syncComposerIcons();
    renderChatStream(false);
  }

  if (chatMaskBtn) chatMaskBtn.addEventListener("click", () => setChatMask(!chatMaskOn));
  if (geminiMenuBtn) geminiMenuBtn.addEventListener("click", () => toggleMaskSettingsSheet());
  if (geminiPanicBtn) geminiPanicBtn.addEventListener("click", hideAllRevealedMessages);
  if (geminiNudgeBtn) geminiNudgeBtn.addEventListener("click", triggerAiMaskNudge);
  if (geminiBackBtn) geminiBackBtn.addEventListener("click", closeInCallChat);
  if (geminiMoreBtn) {
    geminiMoreBtn.addEventListener("click", () => {
      if (!maskOpts.tempUnmask10s) return;
      temporarilyDisableChatMask(10);
    });
  }
  if (chatInput) {
    chatInput.addEventListener("input", () => {
      syncComposerIcons();
      notifyLocalTyping();
    });
    if (isMobile) {
      chatInput.addEventListener("focus", () => {
        if (!chatOpen || chatMaskOn) return;
        pinChatToBottom = true;
        clearKbFocusTimers();
        syncAndroidNormalChatViewport(true);
        kbFocusTimers.push(
          setTimeout(() => syncAndroidNormalChatViewport(true), 150),
          setTimeout(() => syncAndroidNormalChatViewport(true), 450),
          setTimeout(() => {
            if (!chatOpen || chatMaskOn) return;
            syncAndroidNormalChatViewport(true);
            forcePinChatBottom(true);
          }, 1000)
        );
      });
      chatInput.addEventListener("blur", () => {
        clearKbFocusTimers();
        if (!chatOpen || chatMaskOn) return;
        setTimeout(() => syncAndroidNormalChatViewport(false), 120);
        setTimeout(() => syncAndroidNormalChatViewport(false), 300);
      });
    }
  }

  let lastQuickHeartAt = 0;

  if (chatComposer) {
    chatComposer.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!inCall || !chatInput) return;
      let text = chatInput.value.trim().slice(0, 500);
      if (editTarget && !chatMaskOn) {
        editLocalMessage(editTarget, text);
        return;
      }
      if (!text) {
        if (chatMaskOn) return;
        const now = Date.now();
        if (now - lastQuickHeartAt < 1200) return;
        lastQuickHeartAt = now;
        const senderLabel = (myName || "mình").trim();
        text = `thúi ơi đợi ${senderLabel} xíu nha thúi , có gì thúi nghe qua loa nha.`;
      }
      const msgId = generatePeerId();
      const sentAt = nextMonotonicTimestamp();
      const activeReply = !chatMaskOn && replyTarget ? { ...replyTarget } : null;
      if (signaling && typeof signaling.sendChat === "function") {
        const ok = signaling.sendChat(text, myName, msgId, activeReply, sentAt);
        if (!ok) {
          if (!chatMaskOn) showToast("Đang kết nối lại, thử gửi sau vài giây");
          return;
        }
        if (typeof signaling.sendChatTyping === "function") {
          lastTypingSentAt = 0;
          signaling.sendChatTyping(false, myName);
        }
      }
      chatInput.value = "";
      clearReplyTarget();
      syncComposerIcons();
      triggerWebPushNotification(myName, text, "chat");
      addChatMessage(myName, text, true, "", msgId, { replyTo: activeReply, createdAt: sentAt });
    });
  }

  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
    navigator.mediaDevices.addEventListener("devicechange", refreshAudioDevices);
  }

  // Static zero-animation privacy mask + battery saver (pauses UI timers while masked or screen locked)
  let maskActive = false;

  // Web Push VAPID notifications — Android-only receive (iOS & desktop still send pushes to Android)
  const ANDROID_NOTIF_PROMPTED_KEY = "voicelite_notif_prompted";
  const ANDROID_NOTIF_ENABLED_KEY = "voicelite_notif_enabled";
  const NOTIF_HIDE_CONTENT_KEY = "voicelite_notif_hide_content";
  const isIosSafariBrowser = false;
  const isPushApiSupported =
    isAndroid &&
    !isIOS &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    typeof Notification !== "undefined";
  const canUseLocalAndroidFallback = isAndroid && !isIOS && typeof Notification !== "undefined";
  const supportsNotifFeature = isPushApiSupported || canUseLocalAndroidFallback;
  let androidNotifEnabled = false;
  let notifHideContent = false;
  let webPushActive = false;
  let lastWebPushError = "";
  let androidNotifPromptTimer = null;
  let swRegPromise = null;

  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const raw = window.atob(base64);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }

  function loadAndroidNotifPref() {
    if (!supportsNotifFeature) return false;
    if (Notification.permission !== "granted") return false;
    try {
      return localStorage.getItem(ANDROID_NOTIF_ENABLED_KEY) !== "0";
    } catch (_) {
      return true;
    }
  }

  function loadNotifHideContentPref() {
    try {
      return localStorage.getItem(NOTIF_HIDE_CONTENT_KEY) === "1";
    } catch (_) {
      return false;
    }
  }
  notifHideContent = loadNotifHideContentPref();

  function saveAndroidNotifPref(enabled) {
    androidNotifEnabled = Boolean(enabled);
    try {
      localStorage.setItem(ANDROID_NOTIF_ENABLED_KEY, androidNotifEnabled ? "1" : "0");
    } catch (_) {}
  }

  function saveNotifHideContentPref(hide) {
    notifHideContent = Boolean(hide);
    try {
      localStorage.setItem(NOTIF_HIDE_CONTENT_KEY, notifHideContent ? "1" : "0");
    } catch (_) {}
  }

  function markAndroidNotifPrompted() {
    try {
      localStorage.setItem(ANDROID_NOTIF_PROMPTED_KEY, "1");
    } catch (_) {}
  }

  function syncAndroidNotifUI() {
    if (isIosSafariBrowser) {
      if (optAndroidNotifRow) optAndroidNotifRow.classList.add("hidden");
      if (optNotifHideRow) optNotifHideRow.classList.add("hidden");
      if (testNotifRow) testNotifRow.classList.add("hidden");
      if (notifStatusNote) {
        notifStatusNote.textContent =
          "Trên iPhone: bấm Chia sẻ → Thêm vào Màn hình chính rồi mở từ biểu tượng mới để bật thông báo.";
        notifStatusNote.classList.remove("hidden");
      }
      return;
    }
    if (!supportsNotifFeature) {
      if (optAndroidNotifRow) optAndroidNotifRow.classList.add("hidden");
      if (optNotifHideRow) optNotifHideRow.classList.add("hidden");
      if (testNotifRow) testNotifRow.classList.add("hidden");
      if (notifStatusNote) notifStatusNote.classList.add("hidden");
      return;
    }
    const isOn = Notification.permission === "granted" && androidNotifEnabled;
    if (optAndroidNotifRow) optAndroidNotifRow.classList.remove("hidden");
    if (optAndroidNotif) optAndroidNotif.checked = isOn;
    if (optNotifHideRow) optNotifHideRow.classList.toggle("hidden", !isOn);
    if (testNotifRow) testNotifRow.classList.toggle("hidden", !(isOn && appConfig.hasWebPush));
    if (optNotifHideContent) optNotifHideContent.checked = Boolean(notifHideContent);

    if (notifStatusNote) {
      let note = "";
      if (Notification.permission === "denied") {
        note = "Trình duyệt đang chặn thông báo. Hãy bật lại trong Cài đặt trình duyệt.";
      } else if (isOn && isPushApiSupported && appConfig.mode === "supabase" && !appConfig.hasWebPush) {
        note = "Chưa cấu hình khóa Web Push trên Vercel (tạm thời chỉ báo khi còn mở tab).";
      } else if (isOn && lastWebPushError) {
        note = `Lỗi đăng ký Push: ${lastWebPushError}`;
      } else if (isOn && notifHideContent) {
        note = 'Đang ẩn nội dung: chỉ hiện "Workspace · Có cập nhật mới".';
      } else if (isOn && webPushActive) {
        note = "Web Push đã sẵn sàng (nhận được cả khi đóng app).";
      }
      notifStatusNote.textContent = note;
      notifStatusNote.classList.toggle("hidden", !note);
    }
  }

  function closeAndroidNotifPrompt() {
    if (androidNotifPromptTimer) {
      clearTimeout(androidNotifPromptTimer);
      androidNotifPromptTimer = null;
    }
    if (notifPromptModal) notifPromptModal.classList.add("hidden");
  }

  async function ensureNotificationSw() {
    if (!supportsNotifFeature || !("serviceWorker" in navigator)) return null;
    if (!swRegPromise) {
      swRegPromise = navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then(() => navigator.serviceWorker.ready)
        .catch(() => null);
    }
    const reg = await swRegPromise;
    if (reg && reg.active) return reg;
    try {
      return await navigator.serviceWorker.ready;
    } catch (_) {
      return reg || null;
    }
  }

  async function subscribeWebPush() {
    lastWebPushError = "";
    if (!isPushApiSupported || !appConfig.hasWebPush || !appConfig.vapidPublicKey) {
      webPushActive = false;
      return false;
    }
    try {
      const reg = await ensureNotificationSw();
      if (!reg || !reg.pushManager) {
        lastWebPushError = "Service Worker chưa hỗ trợ PushManager";
        return false;
      }
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(appConfig.vapidPublicKey),
        });
      }
      const res = await fetch("/api/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "subscribe",
          room: DEFAULT_ROOM_ID,
          deviceId: localDeviceId,
          subscription: sub.toJSON(),
          hideContent: notifHideContent,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        lastWebPushError = errData.error || `HTTP ${res.status}`;
        webPushActive = false;
        return false;
      }
      webPushActive = true;
      return true;
    } catch (err) {
      console.warn("Web Push subscribe error:", err);
      lastWebPushError = (err && err.message) || "Không đăng ký được Push";
      webPushActive = false;
      return false;
    }
  }

  async function unsubscribeWebPush() {
    webPushActive = false;
    let endpoint = "";
    try {
      if (isPushApiSupported && "serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration("/");
        const sub = reg && reg.pushManager ? await reg.pushManager.getSubscription() : null;
        if (sub) {
          endpoint = sub.endpoint || "";
          await sub.unsubscribe().catch(() => {});
        }
      }
    } catch (_) {}
    if (appConfig.hasWebPush) {
      fetch("/api/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "unsubscribe",
          endpoint,
          deviceId: localDeviceId,
        }),
      }).catch(() => {});
    }
  }

  async function updateWebPushPrefs() {
    if (!appConfig.hasWebPush || !webPushActive) return;
    let endpoint = "";
    try {
      const reg = await navigator.serviceWorker.getRegistration("/");
      const sub = reg && reg.pushManager ? await reg.pushManager.getSubscription() : null;
      if (sub) endpoint = sub.endpoint || "";
    } catch (_) {}
    fetch("/api/push", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_prefs",
        endpoint,
        deviceId: localDeviceId,
        hideContent: notifHideContent,
      }),
    }).catch(() => {});
  }

  function triggerWebPushNotification(senderName, bodyText, kind = "chat") {
    if (!appConfig.hasWebPush || appConfig.mode !== "supabase") return;
    fetch("/api/push", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        action: "send",
        room: DEFAULT_ROOM_ID,
        senderDeviceId: localDeviceId,
        senderName: (senderName || "Thành viên").trim(),
        body: (bodyText || "Bạn có tin nhắn mới").trim(),
        kind,
      }),
    }).catch(() => {});
  }

  async function enableAndroidNotifFromGesture() {
    if (!supportsNotifFeature) return false;
    markAndroidNotifPrompted();
    if (Notification.permission === "denied") {
      saveAndroidNotifPref(false);
      syncAndroidNotifUI();
      showToast("Hãy bật Thông báo trong Cài đặt trình duyệt");
      return false;
    }
    try {
      const result =
        Notification.permission === "granted"
          ? "granted"
          : await Notification.requestPermission();
      if (result === "granted") {
        saveAndroidNotifPref(true);
        if (isPushApiSupported && appConfig.hasWebPush) {
          await subscribeWebPush();
        } else {
          ensureNotificationSw();
        }
        syncAndroidNotifUI();
        showToast("Đã bật thông báo tin nhắn");
        return true;
      }
      saveAndroidNotifPref(false);
      syncAndroidNotifUI();
      if (result === "denied") {
        showToast("Trình duyệt đã từ chối thông báo");
      }
    } catch (_) {
      syncAndroidNotifUI();
    }
    return false;
  }

  function requestAndroidNotificationPermission() {
    notifHideContent = loadNotifHideContentPref();
    if (!supportsNotifFeature) {
      syncAndroidNotifUI();
      return;
    }
    // Pre-register Service Worker immediately so iOS Safari PWA does not lose user-gesture when tapping "Cho phép"
    ensureNotificationSw();
    androidNotifEnabled = loadAndroidNotifPref();
    syncAndroidNotifUI();
    if (Notification.permission === "granted") {
      markAndroidNotifPrompted();
      if (androidNotifEnabled) {
        if (isPushApiSupported && appConfig.hasWebPush) {
          subscribeWebPush().then(() => syncAndroidNotifUI());
        } else {
          ensureNotificationSw();
        }
      }
      return;
    }
    if (Notification.permission !== "default") return;
    let alreadyPrompted = false;
    try {
      alreadyPrompted = localStorage.getItem(ANDROID_NOTIF_PROMPTED_KEY) === "1";
    } catch (_) {}
    if (alreadyPrompted) return;
    // Show an in-app prompt on first visit so clicking "Cho phép" provides a real user gesture (required by Chrome & iOS PWA)
    if (androidNotifPromptTimer) clearTimeout(androidNotifPromptTimer);
    androidNotifPromptTimer = setTimeout(() => {
      androidNotifPromptTimer = null;
      if (!supportsNotifFeature || Notification.permission !== "default") return;
      if (chatMaskOn || maskActive) return;
      if (speakerConfirmModal && !speakerConfirmModal.classList.contains("hidden")) return;
      if (notifPromptModal) notifPromptModal.classList.remove("hidden");
    }, 600);
  }

  if (cancelNotifBtn) {
    cancelNotifBtn.addEventListener("click", () => {
      markAndroidNotifPrompted();
      closeAndroidNotifPrompt();
      syncAndroidNotifUI();
    });
  }
  if (confirmNotifBtn) {
    confirmNotifBtn.addEventListener("click", async () => {
      closeAndroidNotifPrompt();
      await enableAndroidNotifFromGesture();
    });
  }
  if (notifPromptModal) {
    notifPromptModal.addEventListener("click", (e) => {
      if (e.target === notifPromptModal) {
        markAndroidNotifPrompted();
        closeAndroidNotifPrompt();
      }
    });
  }
  if (optAndroidNotif) {
    optAndroidNotif.addEventListener("change", async () => {
      if (!supportsNotifFeature) {
        optAndroidNotif.checked = false;
        return;
      }
      if (optAndroidNotif.checked) {
        const ok = await enableAndroidNotifFromGesture();
        if (!ok) optAndroidNotif.checked = false;
      } else {
        saveAndroidNotifPref(false);
        await unsubscribeWebPush();
        syncAndroidNotifUI();
        showToast("Đã tắt thông báo tin nhắn");
      }
    });
  }
  if (optNotifHideContent) {
    optNotifHideContent.addEventListener("change", () => {
      saveNotifHideContentPref(optNotifHideContent.checked);
      updateWebPushPrefs();
      syncAndroidNotifUI();
      showToast(notifHideContent ? "Đã bật ẩn nội dung thông báo" : "Đã tắt ẩn nội dung thông báo");
    });
  }
  if (testNotifBtn) {
    testNotifBtn.addEventListener("click", async () => {
      if (!appConfig.hasWebPush) {
        showToast("Chưa cấu hình khóa Web Push trên Vercel");
        return;
      }
      testNotifBtn.disabled = true;
      testNotifBtn.textContent = "Đang gửi...";
      try {
        if (!webPushActive) await subscribeWebPush();
        const reg = await ensureNotificationSw();
        const sub = reg && reg.pushManager ? await reg.pushManager.getSubscription() : null;
        if (!sub) {
          showToast(lastWebPushError || "Chưa có mã đăng ký Push");
          syncAndroidNotifUI();
          return;
        }
        const subJson = sub.toJSON();
        const res = await fetch("/api/push", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "test",
            endpoint: subJson.endpoint,
            keys: subJson.keys,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          lastWebPushError = "";
          showToast("Đã gửi thử — kiểm tra thông báo!");
        } else {
          lastWebPushError = `${data.status || res.status}: ${data.error || "Thất bại"}`;
          showToast(`Lỗi gửi: ${lastWebPushError}`);
        }
      } catch (err) {
        lastWebPushError = (err && err.message) || "Lỗi mạng";
        showToast(`Lỗi gửi: ${lastWebPushError}`);
      } finally {
        testNotifBtn.disabled = false;
        testNotifBtn.textContent = "Gửi thử";
        syncAndroidNotifUI();
      }
    });
  }
  syncAndroidNotifUI();

  async function showAndroidBackgroundNotification(senderName, messageText) {
    // Skip local fallback when Web Push is active (SW push event delivers it without duplicates)
    if (webPushActive || !canUseLocalAndroidFallback) return;
    if (!document.hidden && (typeof document.hasFocus !== "function" || document.hasFocus())) return;
    if (maskActive || (chatOpen && chatMaskOn)) return;
    if (Notification.permission !== "granted" || !androidNotifEnabled) return;

    const title = notifHideContent ? "Workspace" : (senderName || "Người kia").trim();
    const cleanBody = notifHideContent ? "Có cập nhật mới" : (messageText || "Bạn có tin nhắn mới").trim();
    const opts = {
      body: cleanBody,
      icon: "/icon-192.png",
      badge: "/badge-72.png",
      tag: "workspace-msg",
      renotify: true,
      silent: false,
      vibrate: [120, 60, 120],
    };

    try {
      const reg = await ensureNotificationSw();
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, opts);
        return;
      }
    } catch (_) {}

    try {
      new Notification(`${title}: ${cleanBody}`, { tag: "workspace-msg", icon: "/icon-192.png" });
    } catch (_) {}
  }

  function syncMediaSession(active) {
    // Do not claim Media Playback session on iOS/Android: it interferes with
    // hardware VoiceChat / MODE_IN_COMMUNICATION AEC and routes audio to loud media speaker.
    if (isMobile || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.playbackState = active ? "playing" : "none";
      if (active) {
        navigator.mediaSession.setActionHandler("play", () => unlockAudioPlayback());
        navigator.mediaSession.setActionHandler("pause", () => {});
      } else {
        navigator.mediaSession.setActionHandler("play", null);
        navigator.mediaSession.setActionHandler("pause", null);
      }
    } catch (_) {}
  }

  function recoverConnections(tryMic = false) {
    if (!inCall) return;
    if (signaling && typeof signaling.ensureConnected === "function") {
      signaling.ensureConnected();
    }
    if (!voiceConnected) {
      updateCallStatusUI();
      renderPeers();
      return;
    }
    if (micAudioCtx && micAudioCtx.state !== "running" && micAudioCtx.state !== "closed") {
      micAudioCtx.resume().catch(() => {});
    }
    if (tryMic && !getRawAudioTrack() && !userMuted) {
      syncMicHardware(true);
    } else {
      updateMicGain();
    }
    for (const peer of peers.values()) {
      if (peer.voiceEnabled === false) continue;
      if (!peer.pc) {
        attachPeerVoice(peer);
        continue;
      }
      applySpeakerSettingsToElement(peer.audioEl);
      if (peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
        peer.audioEl
          .play()
          .then(() => {
            audioInterrupted = false;
            unlockAudioBtn.classList.add("hidden");
          })
          .catch(() => {
            if (speakerOn) unlockAudioBtn.classList.remove("hidden");
          });
      }
      const st = peer.pc.connectionState || peer.pc.iceConnectionState;
      const ice = peer.pc.iceConnectionState;
      if (st === "disconnected" || st === "failed" || ice === "disconnected" || ice === "failed") {
        const now = Date.now();
        if (now - peer.lastIceRestartAt >= 4500) {
          peer.lastIceRestartAt = now;
          sendOffer(peer, true);
        }
      } else if (
        peer.connState !== "connected" &&
        !peer.pc.currentRemoteDescription &&
        Date.now() - (peer.createdAt || 0) >= 3500
      ) {
        sendOffer(peer, false);
      }
    }
    updateCallStatusUI();
    renderPeers();
  }

  let lastHiddenAt = 0;

  // Watchdog: if one peer stays not-connected (yellow) too long while the app is visible,
  // rebuild the connection. Only the impolite side rebuilds+offers; the polite side asks it to,
  // so both sides never reset at the same time and ping-pong.
  const PEER_STUCK_MS = 7000;
  setInterval(() => {
    if (!inCall || !voiceConnected || !signaling || document.hidden) return;
    const now = Date.now();
    for (const entry of peers.values()) {
      if (entry.voiceEnabled === false || !entry.pc) continue;
      if (entry.connState === "connected") {
        entry.stuckSince = 0;
        continue;
      }
      if (!entry.stuckSince) {
        entry.stuckSince = now;
        continue;
      }
      if (now - entry.stuckSince < PEER_STUCK_MS) continue;
      if (now - (entry.lastHardResetAt || 0) < PEER_STUCK_MS) continue;
      entry.stuckSince = now;
      requestPeerVoiceRebuild(entry);
    }
  }, 2000);

  function syncUiTimers() {
    if (document.hidden) {
      lastHiddenAt = Date.now();
      if (inCall && chatOpen && !pickingGalleryFile) {
        closeCamPopup();
        if (maskOpts.autoRemask) {
          closeImageLightbox();
          clearTempUnmaskTimer();
          setChatMask(true);
        }
      }
      return;
    }
    if (pickingGalleryFile) {
      setTimeout(() => { pickingGalleryFile = false; }, 1200);
    }
    pruneExpiredMessages24h();
    if (maskActive || !inCall) return;
    if (chatOpen && !chatMaskOn) markAllNormalVisibleSeen();
    const awayMs = lastHiddenAt ? Date.now() - lastHiddenAt : 0;
    recoverConnections(true);
    if (awayMs > 3000 && voiceConnected && signaling) {
      for (const peer of peers.values()) {
        if (peer.voiceEnabled !== false && peer.pc) {
          sendPeerSignal(peer, { syncCheck: true });
        }
      }
    }
    if (awayMs > 5000) {
      const firstPeerId = peers.keys().next().value;
      if (firstPeerId) requestRoomChatSync(firstPeerId);
    }
  }

  function setPrivacyMask(on) {
    maskActive = Boolean(on);
    if (privacyMask) privacyMask.classList.toggle("hidden", !maskActive);
    if (maskToggleBtn) maskToggleBtn.setAttribute("aria-pressed", String(maskActive));
    document.title = maskActive ? "AI Acoustic Training" : (chatMaskOn ? "Gemini" : "Workspace");
    syncUiTimers();
  }

  if (maskToggleBtn) {
    maskToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setChatMask(!chatMaskOn);
    });
  }

  document.addEventListener("visibilitychange", syncUiTimers);
  window.addEventListener("online", () => recoverConnections(true));
  window.addEventListener("focus", () => {
    if (inCall && !document.hidden) recoverConnections(true);
  });
  window.addEventListener("pageshow", () => {
    if (inCall) recoverConnections(true);
  });
  document.addEventListener(
    "click",
    () => {
      if (!inCall || !voiceConnected) return;
      if (audioInterrupted) {
        unlockAudioPlayback();
      }
      if (micNeedsGesture && !userMuted && !getRawAudioTrack()) {
        syncMicHardware(true);
      }
    },
    { passive: true }
  );

  // In iOS Home Screen PWA (standalone), swiping home fires pagehide;
  // do NOT tear down the live session on persisted/PWA pagehide so background audio can stay alive.
  window.addEventListener("pagehide", (ev) => {
    closeCamPopup();
    if (ev.persisted || (isIOS && isStandalonePWA)) return;
    if (signaling) signaling.disconnect();
    removeAllPeers();
  });

  // Init (auto-connects directly into the shared workspace on load, speaker strictly OFF)
  async function init() {
    let savedName = "";
    try {
      savedName = localStorage.getItem("voicelite_name") || "";
    } catch (_) {}
    myName = savedName.trim() || "Thành viên";
    if (nameInput) nameInput.value = savedName;

    try {
      const savedEc = localStorage.getItem("voicelite_ec");
      if (savedEc === "0") audioPrefs.echoCancellation = false;
      if (toggleEc) toggleEc.checked = audioPrefs.echoCancellation;
    } catch (_) {}

    try {
      const savedHpf = localStorage.getItem("voicelite_hpf");
      if (savedHpf === "0") audioPrefs.windFilter = false;
      if (toggleHpf) toggleHpf.checked = audioPrefs.windFilter;
    } catch (_) {}

    try {
      const savedPink = localStorage.getItem(PINK_THEME_STORAGE_KEY);
      applyPinkTheme(savedPink !== "0");
    } catch (_) {
      applyPinkTheme(true);
    }

    try {
      const savedMask = JSON.parse(localStorage.getItem(MASK_OPTS_STORAGE_KEY) || "null");
      if (savedMask && typeof savedMask === "object") {
        maskOpts.autoRemask = Boolean(savedMask.autoRemask);
        maskOpts.maskSeen = Boolean(savedMask.maskSeen);
        maskOpts.tempUnmask10s = Boolean(savedMask.tempUnmask10s);
        maskOpts.holdPeekBg = typeof savedMask.holdPeekBg === "boolean" ? savedMask.holdPeekBg : true;
      } else {
        maskOpts.autoRemask = false;
        maskOpts.tempUnmask10s = false;
        maskOpts.holdPeekBg = true;
      }
    } catch (_) {}
    syncMaskOptsUI();

    if (isIOS) {
      if (iosVolumeNote) iosVolumeNote.classList.remove("hidden");
      if (volumeSliderRow) volumeSliderRow.classList.add("hidden");
      if (volumeLabelRow) volumeLabelRow.classList.add("hidden");
    } else if (volumeSlider) {
      volumeSlider.value = String(Math.round(speakerVolume * 100));
    }
    applySpeakerSettingsAllPeers();
    syncMicControlsUI();
    syncComposerIcons();
    await loadPersistedChat24h(DEFAULT_ROOM_ID);
    refreshAudioDevices();

    if (!window.isSecureContext) {
      showSystemBanner(
        "Cảnh báo: Bạn đang mở bằng HTTP thường. Trên iOS & Android cần mở bằng HTTPS để dùng micro."
      );
    }

    try {
      const res = await fetch("/api/config", { cache: "no-store" });
      if (res.ok) {
        appConfig = await res.json();
      }
    } catch (_) {
      // Fallback to default WS mode
    }

    if (appConfig.mode === "supabase") {
      if (backendDot) backendDot.className = "status-dot-sm ok";
      if (backendBadge) {
        backendBadge.textContent = appConfig.hasTurn
          ? "Sẵn sàng · v80 · TURN"
          : "Sẵn sàng · v80 · STUN";
      }
      joinRoom();
    } else if (appConfig.mode === "unconfigured") {
      if (backendDot) backendDot.className = "status-dot-sm warn";
      if (backendBadge) backendBadge.textContent = "Chưa cấu hình máy chủ";
      const missing = (appConfig.missing || ["SUPABASE_URL", "SUPABASE_ANON_KEY"]).join(", ");
      showSystemBanner(
        `Chưa có biến môi trường trên Vercel: ${missing}. Hãy thêm trong Vercel Project Settings -> Environment Variables rồi Redeploy.`
      );
      if (callStatusText) callStatusText.textContent = "Chưa cấu hình máy chủ";
    } else {
      if (backendDot) backendDot.className = "status-dot-sm ok";
      if (backendBadge) backendBadge.textContent = "Máy chủ cục bộ sẵn sàng";
      joinRoom();
    }
  }

  init();
})();
