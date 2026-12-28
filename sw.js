// Links832 — service worker for notifications.
// The worker sends a bare tickle (no payload); this file fetches the text and shows it.
const API = "https://dost-links-stats.hshshhjdjdj47.workers.dev";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let n = { title: "Links832", body: "في حركة جديدة على صفحتك", url: "/links832/me/" };
    try {
      const sub = await self.registration.pushManager.getSubscription();
      const q = sub ? encodeURIComponent(sub.endpoint) : "";
      const r = await fetch(API + "/api/notify/pick?e=" + q, { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        if (j && j.title) n = { title: j.title, body: j.body || "", url: j.url || "/links832/me/" };
      }
    } catch (err) {}
    await self.registration.showNotification(n.title, {
      body: n.body,
      tag: "links832",
      renotify: false,
      dir: "rtl",
      lang: "ar",
      icon: "/links832/favicon.ico",
      badge: "/links832/favicon.ico",
      data: { url: n.url },
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/links832/me/";
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      if (c.url.indexOf("/links832/me/") !== -1) {
        await c.focus();
        if (c.navigate) await c.navigate(url);
        return;
      }
    }
    await self.clients.openWindow(url);
  })());
});
