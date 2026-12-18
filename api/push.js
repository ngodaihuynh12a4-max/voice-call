const webpush = require("web-push");

const TABLE = "push_subscriptions";

function normalizeVapidSubject(raw, req) {
  let s = String(raw || "").trim();
  const isBadLocal = !s || /(@localhost|\blocalhost\b|\.local\b)/i.test(s);
  if (isBadLocal) {
    const host = req && req.headers && req.headers["x-forwarded-host"] || (req && req.headers && req.headers.host) || "";
    const cleanHost = String(host).split(",")[0].trim();
    if (cleanHost && !/localhost|\.local|^127\.|^192\.168\./i.test(cleanHost)) {
      return `https://${cleanHost}`;
    }
    return "https://voice-call-five.vercel.app";
  }
  if (!/^mailto:|^https:\/\//i.test(s)) {
    if (s.includes("@")) return `mailto:${s}`;
    return `https://${s}`;
  }
  return s;
}

function getEnv(req) {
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
  const vapidPublicKey = (process.env.VAPID_PUBLIC_KEY || "").trim();
  const vapidPrivateKey = (process.env.VAPID_PRIVATE_KEY || "").trim();
  const vapidSubject = normalizeVapidSubject(process.env.VAPID_SUBJECT, req);
  return { supabaseUrl, serviceKey, vapidPublicKey, vapidPrivateKey, vapidSubject };
}

function getMissingEnv(env) {
  const missing = [];
  if (!env.supabaseUrl) missing.push("SUPABASE_URL");
  if (!env.serviceKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (!env.vapidPublicKey) missing.push("VAPID_PUBLIC_KEY");
  if (!env.vapidPrivateKey) missing.push("VAPID_PRIVATE_KEY");
  return missing;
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

async function deleteEndpoint(env, endpoint) {
  try {
    await sbFetch(env, `${TABLE}?endpoint=eq.${encodeURIComponent(endpoint)}`, {
      method: "DELETE",
    });
  } catch (_) {}
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "object") return req.body;
  try {
    return JSON.parse(String(req.body));
  } catch (_) {
    return {};
  }
}

function cleanStr(val, maxLen) {
  return String(val || "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const env = getEnv(req);
  const missing = getMissingEnv(env);
  if (missing.length > 0) {
    return res.status(503).json({
      ok: false,
      error: "Web Push chưa được cấu hình",
      missing,
    });
  }

  const body = parseBody(req);
  const action = cleanStr(body.action, 32);

  try {
    if (action === "subscribe") {
      const sub = body.subscription || {};
      const endpoint = typeof sub.endpoint === "string" ? sub.endpoint.trim() : "";
      const p256dh = sub.keys && typeof sub.keys.p256dh === "string" ? sub.keys.p256dh.trim() : "";
      const auth = sub.keys && typeof sub.keys.auth === "string" ? sub.keys.auth.trim() : "";
      const deviceId = cleanStr(body.deviceId, 120);
      const room = cleanStr(body.room || "main", 64) || "main";
      const hideContent = Boolean(body.hideContent);

      if (!endpoint.startsWith("https://") || endpoint.length > 2048 || !p256dh || !auth || !deviceId) {
        return res.status(400).json({ ok: false, error: "Invalid subscription payload" });
      }

      const r = await sbFetch(env, `${TABLE}?on_conflict=endpoint`, {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          endpoint,
          device_id: deviceId,
          room,
          p256dh,
          auth,
          hide_content: hideContent,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!r.ok) {
        const errText = await r.text().catch(() => "");
        return res.status(500).json({ ok: false, error: "Supabase upsert failed", detail: errText.slice(0, 200) });
      }
      return res.status(200).json({ ok: true });
    }

    if (action === "update_prefs") {
      const endpoint = typeof body.endpoint === "string" ? body.endpoint.trim() : "";
      const deviceId = cleanStr(body.deviceId, 120);
      const hideContent = Boolean(body.hideContent);
      if (!endpoint && !deviceId) {
        return res.status(400).json({ ok: false, error: "Missing endpoint or deviceId" });
      }
      const filter = endpoint
        ? `endpoint=eq.${encodeURIComponent(endpoint)}`
        : `device_id=eq.${encodeURIComponent(deviceId)}`;
      const r = await sbFetch(env, `${TABLE}?${filter}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          hide_content: hideContent,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!r.ok) {
        return res.status(500).json({ ok: false, error: "Supabase update failed" });
      }
      return res.status(200).json({ ok: true });
    }

    if (action === "unsubscribe") {
      const endpoint = typeof body.endpoint === "string" ? body.endpoint.trim() : "";
      const deviceId = cleanStr(body.deviceId, 120);
      if (!endpoint && !deviceId) {
        return res.status(400).json({ ok: false, error: "Missing endpoint or deviceId" });
      }
      const filter = endpoint
        ? `endpoint=eq.${encodeURIComponent(endpoint)}`
        : `device_id=eq.${encodeURIComponent(deviceId)}`;
      await sbFetch(env, `${TABLE}?${filter}`, { method: "DELETE" });
      return res.status(200).json({ ok: true });
    }

    if (action === "send") {
      const room = cleanStr(body.room || "main", 64) || "main";
      const senderDeviceId = cleanStr(body.senderDeviceId, 120);
      const senderName = cleanStr(body.senderName || "Thành viên", 40) || "Thành viên";
      const msgBody = cleanStr(body.body || "Bạn có tin nhắn mới", 180) || "Bạn có tin nhắn mới";

      if (!senderDeviceId) {
        return res.status(400).json({ ok: false, error: "Missing senderDeviceId" });
      }

      const r = await sbFetch(
        env,
        `${TABLE}?room=eq.${encodeURIComponent(room)}&device_id=neq.${encodeURIComponent(senderDeviceId)}&select=endpoint,p256dh,auth,hide_content`,
        { method: "GET" }
      );
      if (!r.ok) {
        return res.status(500).json({ ok: false, error: "Supabase query failed" });
      }
      const rows = await r.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        return res.status(200).json({ ok: true, sent: 0, failed: 0, removed: 0 });
      }

      webpush.setVapidDetails(env.vapidSubject, env.vapidPublicKey, env.vapidPrivateKey);

      let sent = 0;
      let failed = 0;
      let removed = 0;

      const errors = [];

      await Promise.all(
        rows.map(async (row) => {
          if (typeof row.endpoint === "string" && row.endpoint.includes("push.apple.com")) {
            return;
          }
          const payload = row.hide_content
            ? {
                title: "Workspace",
                body: "Có cập nhật mới",
                tag: "workspace-msg",
                url: "/",
              }
            : {
                title: senderName,
                body: msgBody,
                tag: "workspace-msg",
                url: "/",
              };
          try {
            await webpush.sendNotification(
              {
                endpoint: row.endpoint,
                keys: { p256dh: row.p256dh, auth: row.auth },
              },
              JSON.stringify(payload),
              { TTL: 86400, urgency: "high" }
            );
            sent += 1;
          } catch (err) {
            const code = err && (err.statusCode || err.status);
            if (code === 404 || code === 410) {
              removed += 1;
              await deleteEndpoint(env, row.endpoint);
            } else {
              failed += 1;
              let host = "";
              try { host = new URL(row.endpoint).host; } catch (_) {}
              errors.push({
                host,
                status: code || 0,
                body: cleanStr((err && (err.body || err.message)) || "unknown", 140),
              });
            }
          }
        })
      );

      return res.status(200).json({ ok: true, sent, failed, removed, errors: errors.length ? errors : undefined });
    }

    if (action === "test") {
      const endpoint = typeof body.endpoint === "string" ? body.endpoint.trim() : "";
      const p256dh = body.keys && typeof body.keys.p256dh === "string" ? body.keys.p256dh.trim() : "";
      const auth = body.keys && typeof body.keys.auth === "string" ? body.keys.auth.trim() : "";
      if (!endpoint.startsWith("https://") || !p256dh || !auth) {
        return res.status(400).json({ ok: false, error: "Chưa có mã đăng ký Push trên máy này" });
      }
      webpush.setVapidDetails(env.vapidSubject, env.vapidPublicKey, env.vapidPrivateKey);
      const payload = {
        title: "Workspace",
        body: "Thông báo thử thành công!",
        tag: "workspace-test",
        url: "/",
      };
      try {
        await webpush.sendNotification(
          { endpoint, keys: { p256dh, auth } },
          JSON.stringify(payload),
          { TTL: 60, urgency: "high" }
        );
        return res.status(200).json({ ok: true, subject: env.vapidSubject });
      } catch (err) {
        const code = err && (err.statusCode || err.status);
        return res.status(502).json({
          ok: false,
          status: code || 0,
          error: cleanStr((err && (err.body || err.message)) || "Push failed", 180),
          subject: env.vapidSubject,
        });
      }
    }

    return res.status(400).json({ ok: false, error: "Unknown action" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err && err.message ? err.message : "Server error" });
  }
};
