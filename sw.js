// Offline režim: aplikácia, 3D knižnica a ikony sa uložia do telefónu.
const VER = 'tnc640-v2';
const CORE = ['./', './index.html', './lib/three.min.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
const RUNTIME = 'tnc640-ext';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// stránka: najprv sieť (aby prišli aktualizácie), pri slabom signále po 4 s uložená verzia
function networkFirst(req) {
  return new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html'));
    const t = setTimeout(() => fallback().then(r => { if (r && !done) { done = true; resolve(r); } }), 4000);
    // obísť HTTP cache prehliadača (GitHub Pages posiela max-age=600), aby sa aktualizácia ukázala hneď
    fetch(new Request(req.url, {cache: 'no-cache', credentials: 'same-origin'})).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put('./index.html', cp)); }
      clearTimeout(t); if (!done) { done = true; resolve(res); }
    }).catch(() => { clearTimeout(t); fallback().then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) { e.respondWith(networkFirst(req)); return; }
  if (url.origin === location.origin) { e.respondWith(caches.match(req).then(r => r || fetch(req))); return; }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(url.hostname)) {
    e.respondWith(caches.open(RUNTIME).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
