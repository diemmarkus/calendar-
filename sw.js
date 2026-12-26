// Phones that opened Fensterl at its old address still have its service worker. The browser looks for a newer
// one here, gets this, and it removes itself and sends open pages to the new address. The caches stay: the
// new address shares them and tidies them up itself.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  await self.clients.claim();
  const pages = await self.clients.matchAll({ type: "window" });
  await self.registration.unregister();
  await Promise.all(pages.filter(p => new URL(p.url).pathname.startsWith("/calendar-/")).map(p => p.navigate(p.url.replace("/calendar-/", "/fensterl/")).catch(() => {})));
})()));
