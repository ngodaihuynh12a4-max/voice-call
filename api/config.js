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
    maxPeers: 6,
  });
};
