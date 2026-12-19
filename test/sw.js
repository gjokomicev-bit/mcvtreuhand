// No-op service worker for the /test/ mirror.
// Scoped to /test/ so it never touches the live site. Caches nothing.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
