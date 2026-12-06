(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // UI elements
  const systemBanner = $("system-banner");
  const lobbyView = $("lobby-view");
  const callView = $("call-view");
  const nameInput = $("name-input");
  const roomInput = $("room-input");
  const randomRoomBtn = $("random-room-btn");
  const joinBtn = $("join-btn");
  const backendBadge = $("backend-badge");

  const roomCodeDisplay = $("room-code-display");
  const shareBtn = $("share-btn");
  const callStatusDot = $("call-status-dot");
  const callStatusText = $("call-status-text");
  const latencyBadge = $("latency-badge");
  const callTimerEl = $("call-timer");
  const unlockAudioBtn = $("unlock-audio-btn");
  const resumeMicBtn = $("resume-mic-btn");
  const waitingCard = $("waiting-card");
  const waitingCopyBtn = $("waiting-copy-btn");
  const peersGrid = $("peers-grid");
  const muteBtn = $("mute-btn");
  const muteIcon = $("mute-icon");
  const muteLabel = $("mute-label");
  const speakerModeBtn = $("speaker-mode-btn");
  const speakerModeIcon = $("speaker-mode-icon");
  const speakerModeLabel = $("speaker-mode-label");
  const audioPanelBtn = $("audio-panel-btn");
  const audioPanel = $("audio-panel");
  const closeAudioPanelBtn = $("close-audio-panel-btn");
  const volumeLabelRow = $("volume-label-row");
  const volumeSlider = $("volume-slider");
  const volumeValue = $("volume-value");
  const deafenBtn = $("deafen-btn");
  const iosVolumeNote = $("ios-volume-note");
  const outputDeviceSelect = $("output-device-select");
  const outputDeviceNote = $("output-device-note");
  const inputDeviceSelect = $("input-device-select");
  const toggleNs = $("toggle-ns");
  const toggleEc = $("toggle-ec");
  const toggleAgc = $("toggle-agc");
  const leaveBtn = $("leave-btn");
  const speakerConfirmModal = $("speaker-confirm-modal");
  const speakerModalTitle = $("speaker-modal-title");
  const speakerModalDesc = $("speaker-modal-desc");
  const cancelSpeakerBtn = $("cancel-speaker-btn");
  const confirmSpeakerBtn = $("confirm-speaker-btn");
  const toastEl = $("toast");
  const remoteAudiosEl = $("remote-audios");

  // Runtime state
  let appConfig = {
    mode: "ws",
    iceServers: [
      {
        urls: [
          "stun:stun.l.google.com:19302",
          "stun:stun1.l.google.com:19302",
          "stun:stun.cloudflare.com:3478",
        ],
      },
    ],
    maxPeers: 6,
  };

  let inCall = false;
  let isJoining = false;
  let roomId = "";
  let myName = "";
  let myPeerId = "";

  // Mic & soft-mute WebAudio pipeline state (keeps raw track live to avoid iOS speaker jumps)
  let localStream = null;
  let micAudioCtx = null;
  let micSourceNode = null;
  let micGainNode = null;
  let micAnalyser = null;
  let micDestStream = null;
  let micTimeBuf = null;
  let userMuted = false;
  let micNeedsGesture = false;
  let micAcquiring = null;
  let lastBroadcastMuted = null;
  let selfSpeaking = false;

  // Audio processing, speaker volume & device preferences
  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMobile =
    isIOS || /Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const supportsSinkId =
    typeof HTMLMediaElement !== "undefined" &&
    typeof HTMLMediaElement.prototype.setSinkId === "function";

  let speakerVolume = 1.0;
  let deafened = false;
  let speakerLoud = false;
  let selectedInputDeviceId = "";
  let selectedOutputDeviceId = "";
  let audioPrefs = {
    noiseSuppression: true,
    echoCancellation: true,
    autoGainControl: true,
  };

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

  let activeAudioSessionType = "auto";

  // Only set 'play-and-record' when user explicitly confirms Loudspeaker on iOS;
  // leave 'auto' in default Loa trong mode to avoid WebKit Bug #282939 speaker flip.
  function applyIOSAudioRoute(loudspeaker) {
    if (!isIOS) return;
    const desired = loudspeaker ? "play-and-record" : "auto";
    if (activeAudioSessionType === desired) return;
    if (typeof navigator !== "undefined" && "audioSession" in navigator && navigator.audioSession) {
      try {
        navigator.audioSession.type = desired;
        activeAudioSessionType = desired;
      } catch (_) {}
    }
  }

  function unlockAudioPlayback() {
    if (micAudioCtx && micAudioCtx.state === "suspended") {
      micAudioCtx.resume().catch(() => {});
    }
    for (const peer of peers.values()) {
      if (peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
        peer.audioEl.play().catch(() => {});
      }
    }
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
      ["usedtx", "0"],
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
      updated.splice(fmtpIdx + 1, 0, "a=ptime:20", "a=maxptime:20");
    }

    return updated.join("\r\n");
  }

  function applyLowLatencyReceiver(receiver) {
    if (!receiver) return;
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
      if (active && micAudioCtx.state === "suspended" && !document.hidden) {
        micAudioCtx.resume().catch(() => {});
      }
      micGainNode.gain.value = active ? 1 : 0;
    } else {
      const raw = getRawAudioTrack();
      if (raw) raw.enabled = active;
    }
    if (!active) selfSpeaking = false;
  }

  function attachStreamToMicPipeline(stream) {
    localStream = stream;
    const rawTrack = stream.getAudioTracks()[0];
    if (rawTrack) rawTrack.enabled = true; // Keep raw hardware track live to prevent iOS route flips

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      updateMicGain();
      return getLocalAudioTrack();
    }

    try {
      if (!micAudioCtx || micAudioCtx.state === "closed") {
        micAudioCtx = new AudioCtx();
        micGainNode = micAudioCtx.createGain();
        micAnalyser = micAudioCtx.createAnalyser();
        micAnalyser.fftSize = 32;
        micTimeBuf = new Uint8Array(micAnalyser.fftSize);
        const dest = micAudioCtx.createMediaStreamDestination();
        micDestStream = dest.stream;
        micGainNode.connect(micAnalyser);
        micGainNode.connect(dest);
      }
      if (micAudioCtx.state === "suspended") {
        micAudioCtx.resume().catch(() => {});
      }
      if (micSourceNode) {
        try { micSourceNode.disconnect(); } catch (_) {}
      }
      micSourceNode = micAudioCtx.createMediaStreamSource(stream);
      micSourceNode.connect(micGainNode);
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
    const constraints = {
      echoCancellation: audioPrefs.echoCancellation,
      noiseSuppression: audioPrefs.noiseSuppression,
      autoGainControl: audioPrefs.autoGainControl,
      channelCount: 1,
      latency: 0.01,
    };
    if (selectedInputDeviceId) {
      constraints.deviceId = { ideal: selectedInputDeviceId };
    }
    return constraints;
  }

  function applySpeakerSettingsToElement(audioEl) {
    if (!audioEl) return;
    audioEl.muted = deafened;
    if (!isIOS) {
      const modeFactor = isMobile ? (speakerLoud ? 1.0 : 0.35) : 1.0;
      audioEl.volume = Math.max(0, Math.min(1, speakerVolume * modeFactor));
    }
    if (supportsSinkId && selectedOutputDeviceId) {
      audioEl.setSinkId(selectedOutputDeviceId).catch(() => {});
    }
  }

  function applySpeakerSettingsAllPeers() {
    for (const peer of peers.values()) {
      applySpeakerSettingsToElement(peer.audioEl);
      if (!deafened && peer.audioEl && peer.audioEl.paused && peer.audioEl.srcObject) {
        peer.audioEl.play().catch(() => {});
      }
    }
    if (isMobile) {
      speakerModeBtn.setAttribute("aria-pressed", String(speakerLoud && !deafened));
      speakerModeBtn.classList.toggle("active-ok", speakerLoud && !deafened);
      speakerModeBtn.classList.toggle("active-warn", deafened);
      speakerModeIcon.textContent = deafened ? "🔇" : speakerLoud ? "🔊" : "🔈";
      speakerModeLabel.textContent = deafened ? "Tắt tiếng" : speakerLoud ? "Loa ngoài" : "Loa trong";
    } else {
      speakerModeBtn.setAttribute("aria-pressed", String(!deafened));
      speakerModeBtn.classList.toggle("active-ok", !deafened);
      speakerModeBtn.classList.toggle("active-warn", deafened);
      speakerModeIcon.textContent = deafened ? "🔇" : "🔊";
      speakerModeLabel.textContent = deafened ? "Loa: Tắt" : "Loa: Bật";
    }

    deafenBtn.setAttribute("aria-pressed", String(deafened));
    deafenBtn.classList.toggle("active-warn", deafened);
    deafenBtn.textContent = deafened ? "🔇 Đã tắt tiếng nghe" : "🎧 Đang nghe";
    volumeValue.textContent = `${Math.round(speakerVolume * 100)}%`;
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
        outputDeviceNote.textContent = "Chọn trực tiếp loa ngoài, loa trong hoặc tai nghe đang kết nối.";
      } else {
        outputDeviceSelect.classList.add("hidden");
        outputDeviceNote.innerHTML = isIOS
          ? "Trình duyệt Safari trên iPhone không cho web ép chuyển Loa trong/Loa ngoài. Để đổi nhanh: vuốt <strong>Trung tâm điều khiển</strong> → bấm biểu tượng <strong>AirPlay</strong> chọn <strong>iPhone / Loa ngoài / Tai nghe</strong>."
          : "Trình duyệt hiện tại không cho web đổi trực tiếp đầu ra loa; hãy chọn loa/tai nghe trong cài đặt âm thanh của máy.";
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

    // Smooth re-acquire & swap source into GainNode (preserves mute gain & avoids WebRTC replaceTrack!)
    try {
      const freshStream = await navigator.mediaDevices.getUserMedia({
        video: false,
        audio: buildAudioConstraints(),
      });
      const freshRaw = freshStream.getAudioTracks()[0];
      if (!freshRaw) return;
      const oldStream = localStream;
      const outTrack = attachStreamToMicPipeline(freshStream);
      freshRaw.onended = () => {
        if (inCall && localStream === freshStream) {
          micNeedsGesture = true;
          resumeMicBtn.classList.remove("hidden");
          syncMicControlsUI();
        }
      };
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
        if (rawTrack) {
          rawTrack.onended = () => {
            if (inCall && localStream === stream) {
              micNeedsGesture = true;
              resumeMicBtn.classList.remove("hidden");
              syncMicControlsUI();
            }
          };
        }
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
    if (!inCall) return;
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

  function syncMicControlsUI() {
    const hasMic = Boolean(getRawAudioTrack());
    const waitingAlone = peers.size === 0;

    muteBtn.setAttribute("aria-pressed", String(userMuted));
    if (userMuted) {
      muteBtn.classList.remove("active-ok");
      muteBtn.classList.add("active-warn");
      muteIcon.textContent = "🔇";
      muteLabel.textContent = "Đã tắt mic";
    } else if (!hasMic) {
      muteBtn.classList.remove("active-ok");
      muteBtn.classList.add("active-warn");
      muteIcon.textContent = "🎙️";
      muteLabel.textContent = "Chạm mở mic";
    } else if (waitingAlone) {
      muteBtn.classList.remove("active-ok", "active-warn");
      muteIcon.textContent = "🎙️";
      muteLabel.textContent = "Mic sẵn sàng";
    } else {
      muteBtn.classList.remove("active-warn");
      muteBtn.classList.add("active-ok");
      muteIcon.textContent = "🎙️";
      muteLabel.textContent = "Đang mở mic";
    }
  }

  // Call status & timer
  function updateCallStatusUI() {
    const count = peers.size;
    waitingCard.classList.toggle("hidden", count > 0);

    if (count === 0) {
      callStatusDot.className = "dot dot-wait";
      callStatusText.textContent = "Đang chờ người kia vào phòng...";
      stopCallTimer();
      return;
    }

    let connectedCount = 0;
    for (const p of peers.values()) {
      if (p.connState === "connected") connectedCount++;
    }

    if (connectedCount > 0) {
      callStatusDot.className = "dot dot-ok";
      callStatusText.textContent = `Đã kết nối (${count + 1} người)`;
      startCallTimer();
    } else {
      callStatusDot.className = "dot dot-wait";
      callStatusText.textContent = "Đang thiết lập âm thanh...";
    }
  }

  function startCallTimer() {
    if (callStartedAt) return;
    callStartedAt = Date.now();
    callTimerEl.textContent = "00:00";
    callTimerEl.classList.remove("hidden");
    callTimerInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - callStartedAt) / 1000);
      callTimerEl.textContent = formatDuration(sec);
    }, 1000);
  }

  function stopCallTimer() {
    callStartedAt = null;
    clearInterval(callTimerInterval);
    callTimerInterval = null;
    callTimerEl.classList.add("hidden");
    latencyBadge.classList.add("hidden");
  }

  // Render participant cards
  function renderPeers() {
    const cards = [];
    const hasMic = Boolean(getRawAudioTrack());
    const myActive = hasMic && !userMuted;
    const myStatusText = userMuted
      ? "Đã tắt mic"
      : !hasMic
      ? "Chạm mở mic"
      : peers.size === 0
      ? "Mic sẵn sàng"
      : "Đang mở mic";

    cards.push({
      id: myPeerId || "me",
      name: `${myName} (Bạn)`,
      initials: initialsOf(myName),
      speaking: selfSpeaking && myActive && peers.size > 0,
      statusText: myStatusText,
      statusClass: myActive ? "connected" : "muted",
    });

    for (const peer of peers.values()) {
      let statusText = "Đang kết nối...";
      let statusClass = "";
      if (peer.connState === "connected") {
        statusText = peer.muted ? "Đã tắt mic" : "Đang nghe / nói";
        statusClass = peer.muted ? "muted" : "connected";
      } else if (peer.connState === "failed" || peer.connState === "disconnected") {
        statusText = "Đang nối lại...";
      }

      cards.push({
        id: peer.id,
        name: peer.name,
        initials: initialsOf(peer.name),
        speaking: peer.speaking && !peer.muted,
        statusText,
        statusClass,
      });
    }

    peersGrid.innerHTML = "";
    for (const item of cards) {
      const card = document.createElement("div");
      card.className = `peer-card${item.speaking ? " speaking" : ""}`;

      const avatar = document.createElement("div");
      avatar.className = "peer-avatar";
      avatar.textContent = item.initials;

      const name = document.createElement("div");
      name.className = "peer-name";
      name.textContent = item.name;

      const state = document.createElement("div");
      state.className = `peer-state ${item.statusClass}`;
      state.textContent = item.statusText;

      card.append(avatar, name, state);
      peersGrid.appendChild(card);
    }
  }

  // Low-battery speaking detection (polls getStats at 450ms ONLY when screen is visible)
  function startStatsPolling() {
    if (statsTimer) return;
    statsTimer = setInterval(async () => {
      if (!inCall || peers.size === 0 || document.visibilityState !== "visible") {
        return;
      }

      let changed = false;
      let checkedSelf = false;
      let bestRttMs = null;
      let bestJbMs = null;

      // Cross-browser self speaking meter via lightweight 32-sample WebAudio analyser
      if (micAnalyser && micTimeBuf && shouldMicTransmit()) {
        micAnalyser.getByteTimeDomainData(micTimeBuf);
        let maxDev = 0;
        for (let i = 0; i < micTimeBuf.length; i++) {
          const dev = Math.abs(micTimeBuf[i] - 128);
          if (dev > maxDev) maxDev = dev;
        }
        const speakingNow = maxDev > 5;
        if (speakingNow !== selfSpeaking) {
          selfSpeaking = speakingNow;
          changed = true;
        }
        checkedSelf = true;
      } else if (!shouldMicTransmit() && selfSpeaking) {
        selfSpeaking = false;
        changed = true;
        checkedSelf = true;
      }

      for (const peer of peers.values()) {
        if (!peer.pc || peer.pc.connectionState !== "connected") continue;
        try {
          const stats = await peer.pc.getStats();
          let remoteLevel = 0;
          stats.forEach((report) => {
            if (report.type === "inbound-rtp" && report.kind === "audio") {
              if (typeof report.audioLevel === "number") {
                remoteLevel = Math.max(remoteLevel, report.audioLevel);
              }
              if (
                typeof report.jitterBufferDelay === "number" &&
                typeof report.jitterBufferEmittedCount === "number"
              ) {
                const dDelay = report.jitterBufferDelay - (peer.prevJbDelay || 0);
                const dCount = report.jitterBufferEmittedCount - (peer.prevJbCount || 0);
                peer.prevJbDelay = report.jitterBufferDelay;
                peer.prevJbCount = report.jitterBufferEmittedCount;
                if (dCount > 0 && dDelay >= 0) {
                  const jb = Math.round((dDelay / dCount) * 1000);
                  bestJbMs = bestJbMs === null ? jb : Math.max(bestJbMs, jb);
                }
              }
            } else if (
              report.type === "candidate-pair" &&
              report.state === "succeeded" &&
              (report.nominated || report.selected) &&
              typeof report.currentRoundTripTime === "number"
            ) {
              const rtt = Math.round(report.currentRoundTripTime * 1000);
              bestRttMs = bestRttMs === null ? rtt : Math.max(bestRttMs, rtt);
            } else if (!checkedSelf && report.type === "media-source" && report.kind === "audio") {
              const speakingNow = (report.audioLevel || 0) > 0.03;
              if (speakingNow !== selfSpeaking) {
                selfSpeaking = speakingNow;
                changed = true;
              }
              checkedSelf = true;
            }
          });
          const peerSpeakingNow = remoteLevel > 0.03;
          if (peerSpeakingNow !== peer.speaking) {
            peer.speaking = peerSpeakingNow;
            changed = true;
          }
        } catch (_) {}
      }

      if (bestRttMs !== null || bestJbMs !== null) {
        const parts = [];
        if (bestRttMs !== null) parts.push(`Ping ${bestRttMs}ms`);
        if (bestJbMs !== null) parts.push(`Đệm ${bestJbMs}ms`);
        latencyBadge.textContent = parts.join(" · ");
        latencyBadge.classList.remove("hidden");
      }

      if (changed) renderPeers();
    }, 450);
  }

  function stopStatsPolling() {
    clearInterval(statsTimer);
    statsTimer = null;
  }

  // WebRTC Peer Management (Perfect Negotiation)
  function ensurePeer(peerId, name = "Người tham gia", muted = false) {
    let entry = peers.get(peerId);
    if (entry && entry.pc && entry.pc.signalingState === "closed") {
      removePeer(peerId);
      entry = null;
    }
    if (entry) {
      if (name && name !== "Người tham gia") entry.name = name;
      return entry;
    }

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

    const polite = myPeerId < peerId;

    entry = {
      id: peerId,
      name,
      muted,
      pc,
      audioTransceiver: null,
      audioEl,
      polite,
      makingOffer: false,
      ignoreOffer: false,
      isSettingRemoteAnswerPending: false,
      pendingCandidates: [],
      iceRestartTimer: null,
      connState: "connecting",
      speaking: false,
    };

    peers.set(peerId, entry);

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
      if (ev.candidate && signaling) {
        signaling.sendSignal(peerId, { candidate: ev.candidate.toJSON() });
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
            unlockAudioBtn.classList.remove("hidden");
          });
      };
      tryPlay();
      ev.track.addEventListener(
        "unmute",
        () => {
          if (entry.audioEl.paused) tryPlay();
        },
        { once: true }
      );
    };

    pc.onnegotiationneeded = async () => {
      if (!inCall || !signaling) return;
      // Avoid duplicate initial glare: let the impolite peer kick off initial offer
      // while still allowing renegotiation after connection is established.
      if (entry.polite && !pc.currentRemoteDescription) return;
      await sendOffer(entry, false);
    };

    const handleConnChange = () => {
      const st = pc.connectionState || pc.iceConnectionState;
      if (st === "connected" || st === "completed") {
        entry.connState = "connected";
        clearTimeout(entry.iceRestartTimer);
        entry.iceRestartTimer = null;
        applyLowLatencyReceiver(entry.audioTransceiver && entry.audioTransceiver.receiver);
        applyLowLatencySender(entry.audioTransceiver && entry.audioTransceiver.sender);
      } else if (st === "disconnected") {
        entry.connState = "disconnected";
        if (!entry.iceRestartTimer) {
          entry.iceRestartTimer = setTimeout(() => {
            if (peers.has(peerId) && pc.iceConnectionState !== "connected") {
              sendOffer(entry, true);
            }
          }, 3500);
        }
      } else if (st === "failed") {
        entry.connState = "failed";
        sendOffer(entry, true);
      } else {
        entry.connState = "connecting";
      }
      updateCallStatusUI();
      renderPeers();
    };

    pc.onconnectionstatechange = handleConnChange;
    pc.oniceconnectionstatechange = handleConnChange;

    updateCallStatusUI();
    renderPeers();
    startStatsPolling();
    return entry;
  }

  async function sendOffer(entry, iceRestart) {
    if (!inCall || !signaling || !peers.has(entry.id)) return;
    if (entry.makingOffer) return;
    const { pc } = entry;
    if (pc.signalingState === "closed") return;

    try {
      entry.makingOffer = true;
      const rawOffer = await pc.createOffer(iceRestart ? { iceRestart: true } : undefined);
      const offer = {
        type: rawOffer.type,
        sdp: optimizeVoiceSdp(rawOffer.sdp),
      };
      if (pc.signalingState !== "stable") return;
      try {
        await pc.setLocalDescription(offer);
      } catch (_) {
        await pc.setLocalDescription(rawOffer);
      }
      signaling.sendSignal(entry.id, { description: pc.localDescription.toJSON() });
    } catch (err) {
      console.warn("sendOffer error:", err);
    } finally {
      entry.makingOffer = false;
    }
  }

  async function handleIncomingSignal(fromPeerId, payload) {
    if (!inCall || !payload) return;
    const entry = ensurePeer(fromPeerId);
    const { pc } = entry;
    if (pc.signalingState === "closed") return;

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

        entry.isSettingRemoteAnswerPending = desc.type === "answer";
        await pc.setRemoteDescription(new RTCSessionDescription(desc));
        entry.isSettingRemoteAnswerPending = false;

        // Flush queued ICE candidates
        while (entry.pendingCandidates.length > 0) {
          const cand = entry.pendingCandidates.shift();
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
          signaling.sendSignal(fromPeerId, { description: pc.localDescription.toJSON() });
        }
      } else if (payload.candidate) {
        if (entry.ignoreOffer) return;
        if (pc.remoteDescription && pc.remoteDescription.type) {
          await pc.addIceCandidate(new RTCIceCandidate(payload.candidate)).catch(() => {});
        } else {
          entry.pendingCandidates.push(payload.candidate);
        }
      }
    } catch (err) {
      console.warn("handleIncomingSignal error:", err);
    }
  }

  function removePeer(peerId) {
    const entry = peers.get(peerId);
    if (!entry) return;
    clearTimeout(entry.iceRestartTimer);
    try {
      entry.pc.onicecandidate = null;
      entry.pc.ontrack = null;
      entry.pc.onnegotiationneeded = null;
      entry.pc.onconnectionstatechange = null;
      entry.pc.oniceconnectionstatechange = null;
      entry.pc.close();
    } catch (_) {}
    if (entry.audioEl) {
      entry.audioEl.srcObject = null;
      entry.audioEl.remove();
    }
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
    let closedByUser = false;
    let hasJoinedOnce = false;
    let knownPeerIds = new Set();
    let localPeerId = "";
    let reconnectTimer = null;

    function syncPresence() {
      if (!channel) return;
      const state = channel.presenceState();
      const currentIds = new Set();
      const peerList = [];

      for (const [key, presences] of Object.entries(state)) {
        if (key === localPeerId || !Array.isArray(presences) || presences.length === 0) {
          continue;
        }
        const latest = presences[presences.length - 1];
        currentIds.add(key);
        peerList.push({
          id: key,
          name: latest.name || "Khách",
          muted: Boolean(latest.muted),
        });
      }

      if (!hasJoinedOnce) {
        if (peerList.length >= appConfig.maxPeers) {
          handlers.onError(`Phòng đã đầy (tối đa ${appConfig.maxPeers} người).`);
          return;
        }
        hasJoinedOnce = true;
        knownPeerIds = currentIds;
        handlers.onJoined(localPeerId, peerList);
        return;
      }

      for (const peer of peerList) {
        if (!knownPeerIds.has(peer.id)) {
          knownPeerIds.add(peer.id);
          handlers.onPeerJoined(peer);
        }
      }

      for (const oldId of Array.from(knownPeerIds)) {
        if (!currentIds.has(oldId)) {
          knownPeerIds.delete(oldId);
          handlers.onPeerLeft(oldId);
        }
      }
    }

    async function subscribeChannel(room, name, muted) {
      try {
        const sb = await loadSupabaseLibrary();
        if (closedByUser) return;

        if (!client) {
          client = sb.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
            realtime: { params: { eventsPerSecond: 20 } },
          });
        }

        if (channel) {
          try {
            await client.removeChannel(channel);
          } catch (_) {}
          channel = null;
        }

        channel = client.channel(`voice-room:${room}`, {
          config: {
            broadcast: { self: false },
            presence: { key: localPeerId },
          },
        });

        channel
          .on("presence", { event: "sync" }, syncPresence)
          .on("broadcast", { event: "signal" }, ({ payload }) => {
            if (!payload || payload.to !== localPeerId) return;
            handlers.onSignal(payload.from, payload.payload);
          })
          .on("broadcast", { event: "state" }, ({ payload }) => {
            if (!payload || !payload.from || payload.from === localPeerId) return;
            handlers.onPeerState(payload.from, Boolean(payload.muted));
          });

        channel.subscribe(async (status) => {
          if (closedByUser) return;
          if (status === "SUBSCRIBED") {
            await channel.track({
              id: localPeerId,
              name,
              muted,
              joinedAt: Date.now(),
            });
            // Ensure joined state triggers even if room is empty and sync arrives immediately
            setTimeout(() => {
              if (!closedByUser && !hasJoinedOnce) syncPresence();
            }, 350);
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
            handlers.onReconnecting();
            clearTimeout(reconnectTimer);
            reconnectTimer = setTimeout(() => {
              if (!closedByUser) subscribeChannel(room, name, muted);
            }, 2500);
          }
        });
      } catch (err) {
        handlers.onError(err.message || "Không kết nối được Supabase Realtime.");
      }
    }

    return {
      connect(room, name, muted) {
        closedByUser = false;
        hasJoinedOnce = false;
        knownPeerIds = new Set();
        localPeerId = generatePeerId();
        subscribeChannel(room, name, muted);
      },
      sendSignal(to, payload) {
        if (!channel) return;
        channel.send({
          type: "broadcast",
          event: "signal",
          payload: { from: localPeerId, to, payload },
        });
      },
      sendState(muted) {
        if (!channel) return;
        channel.send({
          type: "broadcast",
          event: "state",
          payload: { from: localPeerId, muted },
        });
      },
      disconnect() {
        closedByUser = true;
        clearTimeout(reconnectTimer);
        if (channel && client) {
          try {
            channel.untrack();
            client.removeChannel(channel);
          } catch (_) {}
        }
        channel = null;
      },
    };
  }

  // Join & Leave Room Flow
  async function joinRoom() {
    if (isJoining || inCall) return;
    if (appConfig.mode === "unconfigured") {
      showToast("Chưa cấu hình SUPABASE_URL & SUPABASE_ANON_KEY trên Vercel.");
      return;
    }

    isJoining = true;
    try {
      if (signaling) {
        signaling.disconnect();
        signaling = null;
      }

      let code = sanitizeRoom(roomInput.value);
      if (!code) {
        code = generateRoomCode();
        roomInput.value = code;
      }

      const enteredName = nameInput.value.trim() || "Khách";
      localStorage.setItem("voicelite_name", enteredName);

      roomId = code;
      myName = enteredName;
      userMuted = false;
      deafened = false;
      speakerLoud = false;
      lastBroadcastMuted = null;
      inCall = true;

      // Update URL so refreshing or sharing keeps the same room
      const targetPath = `/r/${encodeURIComponent(roomId)}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
      }

      // Keep iOS in default 'auto' session so getUserMedia locks onto Loa trong (Earpiece)
      applyIOSAudioRoute(false);
      unlockAudioPlayback();
      joinBtn.disabled = true;
      await acquireLocalMic();
      joinBtn.disabled = false;

    lobbyView.classList.add("hidden");
    callView.classList.remove("hidden");
    roomCodeDisplay.textContent = roomId;
    callStatusDot.className = "dot dot-wait";
    callStatusText.textContent = "Đang vào phòng...";
    waitingCard.classList.add("hidden");
    applySpeakerSettingsAllPeers();
    renderPeers();
    syncMicControlsUI();

    const handlers = {
      onJoined(peerId, existingPeers) {
        myPeerId = peerId;
        removeAllPeers();
        for (const p of existingPeers) {
          ensurePeer(p.id, p.name, Boolean(p.muted));
        }
        updateCallStatusUI();
        renderPeers();
        syncMicHardware(false);
      },
      onPeerJoined(peer) {
        if (!peer || peer.id === myPeerId) return;
        ensurePeer(peer.id, peer.name, Boolean(peer.muted));
        showToast(`${peer.name || "Ai đó"} đã vào phòng`);
        syncMicHardware(false);
        setTimeout(() => {
          if (inCall && signaling) {
            signaling.sendState(userMuted || !getRawAudioTrack());
          }
        }, 180);
      },
      onPeerLeft(peerId) {
        const peer = peers.get(peerId);
        const leftName = peer ? peer.name : "Người kia";
        removePeer(peerId);
        showToast(`${leftName} đã rời phòng · Bạn vẫn đang chờ`);
        if (peers.size === 0) {
          syncMicHardware(false);
        }
      },
      onPeerState(peerId, muted) {
        const peer = peers.get(peerId);
        if (peer) {
          peer.muted = muted;
          if (muted) peer.speaking = false;
          renderPeers();
        }
      },
      onSignal(fromId, payload) {
        handleIncomingSignal(fromId, payload);
      },
      onReconnecting() {
        if (!inCall) return;
        callStatusDot.className = "dot dot-wait";
        callStatusText.textContent = "Mạng chập chờn · Đang kết nối lại...";
      },
      onError(message) {
        showToast(message);
        leaveRoom();
      },
    };

      signaling =
        appConfig.mode === "supabase"
          ? createSupabaseSignaling(handlers)
          : createWsSignaling(handlers);

      signaling.connect(roomId, myName, userMuted);
    } finally {
      isJoining = false;
      joinBtn.disabled = false;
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
    applyIOSAudioRoute(false);
    stopCallTimer();

    if (window.location.pathname !== "/") {
      window.history.replaceState(null, "", "/");
    }
    updateJoinBtnText();

    speakerConfirmModal.classList.add("hidden");
    unlockAudioBtn.classList.add("hidden");
    resumeMicBtn.classList.add("hidden");
    audioPanel.classList.add("hidden");
    audioPanelBtn.classList.remove("active-ok");
    audioPanelBtn.setAttribute("aria-pressed", "false");
    callView.classList.add("hidden");
    lobbyView.classList.remove("hidden");
  }

  // Share room link
  async function shareRoomLink() {
    const url = buildShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Vào phòng gọi ${roomId}`,
          text: `Bấm link để gọi thoại phòng ${roomId}:`,
          url,
        });
        return;
      } catch (_) {
        // User cancelled or unsupported -> fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Đã sao chép link phòng!");
    } catch (_) {
      window.prompt("Sao chép link phòng này:", url);
    }
  }

  // Event bindings
  randomRoomBtn.addEventListener("click", () => {
    roomInput.value = generateRoomCode();
    updateJoinBtnText();
  });

  function updateJoinBtnText() {
    joinBtn.textContent = sanitizeRoom(roomInput.value)
      ? "Vào phòng gọi"
      : "Tạo phòng & Vào gọi";
  }

  roomInput.addEventListener("input", updateJoinBtnText);
  roomInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") joinRoom();
  });
  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") joinRoom();
  });

  joinBtn.addEventListener("click", joinRoom);
  shareBtn.addEventListener("click", shareRoomLink);
  waitingCopyBtn.addEventListener("click", shareRoomLink);
  leaveBtn.addEventListener("click", leaveRoom);

  unlockAudioBtn.addEventListener("click", unlockAudioPlayback);
  resumeMicBtn.addEventListener("click", () => {
    unlockAudioPlayback();
    syncMicHardware(true);
  });

  muteBtn.addEventListener("click", async () => {
    unlockAudioPlayback();
    userMuted = !userMuted;
    await syncMicHardware(true);
    showToast(userMuted ? "Đã tắt mic của bạn (vẫn nghe bên kia)" : "Đã mở lại mic");
  });

  // Speaker toggle:
  // - Mobile: defaults to Loa trong; turning ON Loa ngoài requires 1-step confirmation.
  // - PC: plays 100% on headset/speakers; turning speaker ON from muted also confirms once.
  speakerModeBtn.addEventListener("click", () => {
    unlockAudioPlayback();
    if (isMobile) {
      if (deafened || !speakerLoud) {
        speakerModalTitle.textContent = "Bật loa ngoài?";
        speakerModalDesc.textContent =
          "Âm thanh cuộc gọi sẽ phát lớn ra loa ngoài. Bạn có chắc chắn muốn bật không?";
        speakerConfirmModal.classList.remove("hidden");
      } else {
        speakerLoud = false;
        applyIOSAudioRoute(false);
        applySpeakerSettingsAllPeers();
        showToast("Đã chuyển về Loa trong");
      }
    } else {
      if (!deafened) {
        deafened = true;
        applySpeakerSettingsAllPeers();
        showToast("Đã tắt loa nghe trên máy tính");
      } else {
        speakerModalTitle.textContent = "Bật loa nghe?";
        speakerModalDesc.textContent =
          "Âm thanh cuộc gọi sẽ phát lại ra loa / tai nghe máy tính. Xác nhận bật?";
        speakerConfirmModal.classList.remove("hidden");
      }
    }
  });

  cancelSpeakerBtn.addEventListener("click", () => {
    speakerConfirmModal.classList.add("hidden");
  });

  speakerConfirmModal.addEventListener("click", (e) => {
    if (e.target === speakerConfirmModal) {
      speakerConfirmModal.classList.add("hidden");
    }
  });

  confirmSpeakerBtn.addEventListener("click", () => {
    speakerConfirmModal.classList.add("hidden");
    deafened = false;
    if (isMobile) {
      speakerLoud = true;
      applyIOSAudioRoute(true);
    }
    applySpeakerSettingsAllPeers();
    unlockAudioPlayback();
    showToast(
      isIOS
        ? "Đã bật Loa · Trên iPhone nếu vẫn ở loa trên, chọn AirPlay ở Trung tâm điều khiển"
        : isMobile
        ? "Đã bật Loa ngoài"
        : "Đã bật lại loa nghe"
    );
  });

  // Audio settings panel (volume, deafen, speaker/mic devices, noise suppression)
  function toggleAudioPanel(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : audioPanel.classList.contains("hidden");
    audioPanel.classList.toggle("hidden", !willOpen);
    audioPanelBtn.classList.toggle("active-ok", willOpen);
    audioPanelBtn.setAttribute("aria-pressed", String(willOpen));
    if (willOpen) {
      refreshAudioDevices();
    }
  }

  audioPanelBtn.addEventListener("click", () => toggleAudioPanel());
  closeAudioPanelBtn.addEventListener("click", () => toggleAudioPanel(false));

  deafenBtn.addEventListener("click", () => {
    unlockAudioPlayback();
    deafened = !deafened;
    applySpeakerSettingsAllPeers();
    showToast(deafened ? "Đã tắt tiếng nghe từ phòng" : "Đã mở lại tiếng nghe");
  });

  volumeSlider.addEventListener("input", () => {
    speakerVolume = Math.max(0, Math.min(1, Number(volumeSlider.value) / 100));
    if (speakerVolume > 0 && deafened) deafened = false;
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
    audioPrefs.echoCancellation = toggleEc.checked;
    audioPrefs.autoGainControl = toggleAgc.checked;
    await applyAudioConstraintsLive(false);
    showToast("Đã cập nhật bộ lọc âm thanh");
  };

  toggleNs.addEventListener("change", handleAudioFilterChange);
  toggleEc.addEventListener("change", handleAudioFilterChange);
  toggleAgc.addEventListener("change", handleAudioFilterChange);

  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
    navigator.mediaDevices.addEventListener("devicechange", refreshAudioDevices);
  }

  // Discord-style battery saver: pause UI timers while screen locked / backgrounded
  document.addEventListener("visibilitychange", () => {
    if (!inCall) return;
    if (document.hidden) {
      stopStatsPolling();
      clearInterval(callTimerInterval);
      callTimerInterval = null;
    } else {
      if (micAudioCtx && micAudioCtx.state === "suspended") {
        micAudioCtx.resume().catch(() => {});
      }
      updateMicGain();
      if (peers.size > 0) startStatsPolling();
      if (callStartedAt && !callTimerInterval) {
        const sec = Math.floor((Date.now() - callStartedAt) / 1000);
        callTimerEl.textContent = formatDuration(sec);
        callTimerInterval = setInterval(() => {
          const s = Math.floor((Date.now() - callStartedAt) / 1000);
          callTimerEl.textContent = formatDuration(s);
        }, 1000);
      }
      renderPeers();
    }
  });

  // Clean disconnect on mobile tab close (pagehide works reliably on iOS Safari)
  window.addEventListener("pagehide", () => {
    if (signaling) signaling.disconnect();
  });

  // Init
  async function init() {
    const savedName = localStorage.getItem("voicelite_name");
    if (savedName) nameInput.value = savedName;

    const initialRoom = parseInitialRoom();
    if (initialRoom) roomInput.value = initialRoom;
    updateJoinBtnText();

    if (isIOS) {
      iosVolumeNote.classList.remove("hidden");
      volumeSlider.classList.add("hidden");
      if (volumeLabelRow) volumeLabelRow.classList.add("hidden");
    }
    applySpeakerSettingsAllPeers();
    refreshAudioDevices();

    if (!window.isSecureContext) {
      showSystemBanner(
        "Cảnh báo: Bạn đang mở bằng HTTP thường. Trên iOS & Android cần mở bằng HTTPS (như link Vercel) mới bật được micro."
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
      backendBadge.className = "pill pill-ok";
      backendBadge.textContent = "Sẵn sàng · Vercel + Supabase Realtime";
    } else if (appConfig.mode === "unconfigured") {
      backendBadge.className = "pill pill-warn";
      backendBadge.textContent = "Thiếu cấu hình Supabase";
      const missing = (appConfig.missing || ["SUPABASE_URL", "SUPABASE_ANON_KEY"]).join(", ");
      showSystemBanner(
        `Chưa có biến môi trường trên Vercel: ${missing}. Hãy thêm trong Vercel Project Settings -> Environment Variables rồi Redeploy.`
      );
      joinBtn.disabled = true;
    } else {
      backendBadge.className = "pill pill-ok";
      backendBadge.textContent = "Sẵn sàng · Rust Axum WebSocket";
    }
  }

  init();
})();
