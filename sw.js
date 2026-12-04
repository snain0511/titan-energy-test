/*
 * Service worker: only shows the notifications the display sends (Web Push). It caches nothing, so the
 * page always loads fresh.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (ev) => ev.waitUntil(self.clients.claim()));

self.addEventListener("push", (ev) => {
  let d = {};
  try {
    d = ev.data ? ev.data.json() : {};
  } catch (e) {
    d = {body: ev.data ? ev.data.text() : ""};
  }
  ev.waitUntil(self.registration.showNotification(d.title || "Titan", {
    body: d.body || "",
    tag: d.tag || "titan",  // a newer alert of the same kind replaces the older one
    icon: "icon-192.png",
    badge: "icon-192.png",
  }));
});

self.addEventListener("notificationclick", (ev) => {
  ev.notification.close();
  ev.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then((wins) =>
    wins.length ? wins[0].focus() : self.clients.openWindow("./")));
});
