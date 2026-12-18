// Service Worker for Web Push (iOS 16.4+ PWA, Android Chrome, Desktop) — zero fetch caching
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = { title: "Workspace", body: "Có cập nhật mới", tag: "workspace-msg", url: "/" };
  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === "object") {
        data = {
          title: typeof parsed.title === "string" && parsed.title.trim() ? parsed.title.trim() : "Workspace",
          body: typeof parsed.body === "string" && parsed.body.trim() ? parsed.body.trim() : "Có cập nhật mới",
          tag: typeof parsed.tag === "string" && parsed.tag.trim() ? parsed.tag.trim() : "workspace-msg",
          url: typeof parsed.url === "string" && parsed.url.startsWith("/") ? parsed.url : "/",
        };
      }
    } catch (_) {
      const txt = event.data.text ? event.data.text().trim() : "";
      if (txt) data.body = txt;
    }
  }

  const ua = (self.navigator && self.navigator.userAgent) || "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      // On non-iOS browsers, skip OS banner when user is actively looking at the app.
      // On iOS Safari PWA, Apple requires calling showNotification() on every push or revokes the subscription.
      if (!isIOS) {
        const hasFocused = clientList.some(
          (c) => c.visibilityState === "visible" && c.focused === true
        );
        if (hasFocused) return;
      }

      return self.registration.showNotification(data.title, {
        body: data.body,
        icon: "/icon-192.png",
        badge: "/badge-72.png",
        tag: data.tag,
        renotify: true,
        vibrate: [120, 60, 120],
        data: { url: data.url },
      });
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl =
    (event.notification && event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
