// Fait fonctionner la page hors ligne une fois installée.
// La page elle-même : réseau d'abord (les mises à jour arrivent dès qu'on est connecté), copie gardée sinon.
// Icônes, bibliothèque .zip et polices : copie gardée d'abord. Les appels à Spotify ne passent jamais par ici.
// La bibliothèque .zip est gardée dès l'installation : l'import marche hors ligne même si la page n'a été ouverte qu'une fois.
const VERSION = 'v0.10';
const CACHE = 'historique-' + VERSION;
const SHELL = ['./', 'manifest.webmanifest', 'jszip-3.10.1.min.js', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
const CDN = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com)\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('historique-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), same = url.origin === self.location.origin;
  if (req.mode === 'navigate' && same) {
    // Le retour de connexion Spotify (?code=…) arrive ici aussi : il est toujours servi par le réseau quand c'est possible
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  if (same || CDN.test(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
