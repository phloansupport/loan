// Minimal service worker: makes PHLEND installable on the home screen.
// It intercepts nothing, so every request still goes straight to the network.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // No respondWith: the browser handles every request normally.
});
