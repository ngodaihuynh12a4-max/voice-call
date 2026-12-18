module.exports = async function handler(_req, res) {
  const supabaseUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    ""
  ).trim();
  const supabaseAnonKey = (
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ""
  ).trim();

  const iceServers = [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" },
  ];
  let hasTurn = false;

  const rawTurn = (process.env.TURN_URLS || process.env.TURN_URL || "").trim();
  if (rawTurn) {
    const urls = rawTurn
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (urls.length > 0) {
      const turnEntry = { urls };
      if (process.env.TURN_USERNAME) turnEntry.username = process.env.TURN_USERNAME.trim();
      if (process.env.TURN_CREDENTIAL) turnEntry.credential = process.env.TURN_CREDENTIAL.trim();
      iceServers.push(turnEntry);
      hasTurn = true;
    }
  }

  // Optional: Cloudflare Realtime TURN (1,000 GB/month free)
  const cfTurnId = (process.env.CF_TURN_TOKEN_ID || "").trim();
  const cfTurnToken = (process.env.CF_TURN_API_TOKEN || "").trim();
  if (cfTurnId && cfTurnToken && !hasTurn && typeof fetch === "function") {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const r = await fetch(
        `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(cfTurnId)}/credentials/generate-ice-servers`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cfTurnToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ttl: 86400 }),
          signal: controller.signal,
        }
      );
      clearTimeout(timer);
      if (r.ok) {
        const data = await r.json();
        const cfServers = Array.isArray(data && data.iceServers)
          ? data.iceServers
          : data && data.iceServers
          ? [data.iceServers]
          : [];
        for (const srv of cfServers) {
          if (srv && srv.urls) {
            iceServers.push(srv);
            hasTurn = true;
          }
        }
      }
    } catch (_) {
      // Fall back to other TURN or STUN
    }
  }

  // Optional: Metered.ca / external dynamic TURN credential URL (returns JSON array of RTCIceServer)
  const meteredUrl = (process.env.METERED_TURN_URL || "").trim();
  if (meteredUrl && !hasTurn && typeof fetch === "function") {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const r = await fetch(meteredUrl, { signal: controller.signal });
      clearTimeout(timer);
      if (r.ok) {
        const dynamicServers = await r.json();
        if (Array.isArray(dynamicServers) && dynamicServers.length > 0) {
          for (const srv of dynamicServers) {
            if (srv && srv.urls) {
              iceServers.push(srv);
              const joined = Array.isArray(srv.urls) ? srv.urls.join(",") : String(srv.urls);
              if (/^turns?:/i.test(joined) || /,turns?:/i.test(joined)) {
                hasTurn = true;
              }
            }
          }
        }
      }
    } catch (_) {
      // Fall back silently to STUN if dynamic TURN fetch fails
    }
  }

  const vapidPublicKey = (process.env.VAPID_PUBLIC_KEY || "").trim();
  const vapidPrivateKey = (process.env.VAPID_PRIVATE_KEY || "").trim();
  const supabaseServiceKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    ""
  ).trim();
  const hasWebPush = Boolean(vapidPublicKey && vapidPrivateKey && supabaseServiceKey && supabaseUrl);

  const missing = [];
  if (!supabaseUrl) missing.push("SUPABASE_URL");
  if (!supabaseAnonKey) missing.push("SUPABASE_ANON_KEY");

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    mode: missing.length === 0 ? "supabase" : "unconfigured",
    missing: missing.length > 0 ? missing : undefined,
    supabaseUrl: supabaseUrl || undefined,
    supabaseAnonKey: supabaseAnonKey || undefined,
    iceServers,
    hasTurn,
    hasWebPush,
    vapidPublicKey: hasWebPush ? vapidPublicKey : undefined,
    maxPeers: 6,
  });
};
