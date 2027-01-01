const crypto = require("crypto");

const TABLE = "muse_events";
const DEFAULT_COOLDOWN_SECONDS = 60;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_TARGETS = new Set(["huynh", "nhu", "both"]);

function getEnv() {
  const supabaseUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  const serviceKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    ""
  ).trim();
  const pollSecret = (process.env.MUSE_POLL_SECRET || "").trim();
  const rawCooldown = Number(process.env.MUSE_NOTIFY_COOLDOWN_SECONDS);
  const cooldownSeconds =
    Number.isFinite(rawCooldown) && rawCooldown >= 0
      ? Math.floor(rawCooldown)
      : DEFAULT_COOLDOWN_SECONDS;

  return { supabaseUrl, serviceKey, pollSecret, cooldownSeconds };
}

function getMissingEnv(env) {
  const missing = [];
  if (!env.supabaseUrl) missing.push("SUPABASE_URL");
  if (!env.serviceKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (!env.pollSecret) missing.push("MUSE_POLL_SECRET");
  return missing;
}

function safeTokenEqual(provided, expected) {
  if (typeof provided !== "string" || typeof expected !== "string" || !provided || !expected) {
    return false;
  }
  const hashA = crypto.createHash("sha256").update(provided, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function extractBearerToken(req) {
  const raw =
    (req && req.headers && (req.headers.authorization || req.headers.Authorization)) || "";
  const match = String(raw).match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

function parseBody(req) {
  if (!req || !req.body) return {};
  if (typeof req.body === "object") return req.body;
  try {
    return JSON.parse(String(req.body));
  } catch (_) {
    return {};
  }
}

function sanitizeRoom(raw) {
  const cleaned = String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 32);
  return cleaned || "main";
}

function parseTarget(raw) {
  if (raw === undefined || raw === null) return { ok: true, target: "both" };
  if (typeof raw !== "string") return { ok: false, target: "" };
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return { ok: true, target: "both" };
  if (!VALID_TARGETS.has(cleaned)) return { ok: false, target: "" };
  return { ok: true, target: cleaned };
}

function overlappingTargetsQuery(target) {
  if (target === "huynh") return "&target=in.(huynh,both)";
  if (target === "nhu") return "&target=in.(nhu,both)";
  return "";
}

async function sbFetch(env, path, options = {}) {
  const url = `${env.supabaseUrl}/rest/v1/${path}`;
  const headers = Object.assign(
    {
      apikey: env.serviceKey,
      Authorization: `Bearer ${env.serviceKey}`,
      "Content-Type": "application/json",
    },
    options.headers || {}
  );
  return fetch(url, Object.assign({}, options, { headers }));
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const env = getEnv();
  const missing = getMissingEnv(env);
  if (missing.length > 0) {
    return res.status(503).json({
      ok: false,
      error: "Muse notify chưa được cấu hình",
      missing,
    });
  }

  try {
    if (req.method === "GET") {
      const r = await sbFetch(
        env,
        `${TABLE}?status=eq.pending&order=created_at.asc&limit=10&select=id,type,room,target,created_at`,
        { method: "GET" }
      );
      if (!r.ok) {
        const detail = await r.text().catch(() => "");
        return res.status(500).json({
          ok: false,
          error: "Supabase query failed",
          detail: detail.slice(0, 200),
        });
      }
      const rows = await r.json();
      return res.status(200).json({
        ok: true,
        pending: Array.isArray(rows) ? rows : [],
      });
    }

    const body = parseBody(req);
    const action = typeof body.action === "string" ? body.action.trim().toLowerCase() : "";

    if (action === "ack") {
      const token = extractBearerToken(req);
      if (!safeTokenEqual(token, env.pollSecret)) {
        return res.status(401).json({ ok: false, error: "Unauthorized" });
      }
      const eventId = typeof body.id === "string" ? body.id.trim() : "";
      if (!UUID_RE.test(eventId)) {
        return res.status(400).json({ ok: false, error: "Invalid event id" });
      }

      const r = await sbFetch(
        env,
        `${TABLE}?id=eq.${encodeURIComponent(eventId)}&status=eq.pending&select=id,type,room,target,status,created_at,sent_at`,
        {
          method: "PATCH",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({
            status: "sent",
            sent_at: new Date().toISOString(),
          }),
        }
      );
      if (!r.ok) {
        const detail = await r.text().catch(() => "");
        return res.status(500).json({
          ok: false,
          error: "Supabase update failed",
          detail: detail.slice(0, 200),
        });
      }
      const updated = await r.json();
      if (!Array.isArray(updated) || updated.length === 0) {
        return res.status(409).json({ ok: false, error: "Event is no longer pending" });
      }
      return res.status(200).json({ ok: true, event: updated[0] });
    }

    // Default POST: enqueue room_waiting notification (with per-room + overlapping-target cooldown)
    const parsedTarget = parseTarget(body.target);
    if (!parsedTarget.ok) {
      return res.status(400).json({ ok: false, error: "target không hợp lệ" });
    }
    const target = parsedTarget.target;
    const room = sanitizeRoom(body.room);

    if (env.cooldownSeconds > 0) {
      const targetFilter = overlappingTargetsQuery(target);
      const checkRes = await sbFetch(
        env,
        `${TABLE}?room=eq.${encodeURIComponent(room)}${targetFilter}&order=created_at.desc&limit=1&select=id,target,created_at,status`,
        { method: "GET" }
      );
      if (!checkRes.ok) {
        const detail = await checkRes.text().catch(() => "");
        return res.status(500).json({
          ok: false,
          error: "Supabase cooldown check failed",
          detail: detail.slice(0, 200),
        });
      }
      const latestRows = await checkRes.json();
      if (Array.isArray(latestRows) && latestRows.length > 0 && latestRows[0].created_at) {
        const latestMs = Date.parse(latestRows[0].created_at);
        if (Number.isFinite(latestMs)) {
          const elapsedMs = Date.now() - latestMs;
          const cooldownMs = env.cooldownSeconds * 1000;
          if (elapsedMs >= 0 && elapsedMs < cooldownMs) {
            const retryAfterSeconds = Math.max(1, Math.ceil((cooldownMs - elapsedMs) / 1000));
            return res.status(200).json({
              ok: true,
              duplicate: true,
              retryAfterSeconds,
            });
          }
        }
      }
    }

    const insertRes = await sbFetch(
      env,
      `${TABLE}?select=id,type,room,target,status,created_at,sent_at`,
      {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          type: "room_waiting",
          room,
          target,
          status: "pending",
        }),
      }
    );
    if (!insertRes.ok) {
      const detail = await insertRes.text().catch(() => "");
      return res.status(500).json({
        ok: false,
        error: "Supabase insert failed",
        detail: detail.slice(0, 200),
      });
    }
    const inserted = await insertRes.json();
    const event = Array.isArray(inserted) ? inserted[0] : inserted;
    return res.status(201).json({
      ok: true,
      duplicate: false,
      cooldownSeconds: env.cooldownSeconds,
      event,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err && err.message ? err.message : "Server error",
    });
  }
};
