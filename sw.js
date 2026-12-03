// Minimal service worker: lets the app install on phones. It caches nothing,
// so the page and your budget data are always fresh from the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => new Response("You are offline. Reconnect to open HomeBudget.", { headers: { "Content-Type": "text/plain" } })));
  }
});
