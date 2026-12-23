// Réseau d'abord, cache en secours pour réviser hors connexion.
const CACHE = 'maths-v16';
const FICHIERS = ['./', 'index.html', 'style.css', 'content.js', 'content-premiere.js', 'content-terminale.js', 'generators.js', 'app.js', 'qgen.js', 'epreuves.js', 'blanches.js', 'concours.js', 'niveaux.js', 'manifest.webmanifest', 'icon.png', 'fonts/fraunces-600.woff2', 'fonts/inter-400.woff2', 'fonts/inter-600.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
