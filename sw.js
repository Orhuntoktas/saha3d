/* Saha 3D: internetsiz açılış. Sayfanın kendi dosyaları cihazda saklanır, önce oradan açılır; internet varsa yenisi arkada alınır, bir sonraki açılışta gelir.
   Seçilen proje dosyaları buradan geçmez, onlar sayfanın kendi deposunda durur. */
const AD = 'saha3d-2c7ca644aa', DOSYA = ['./', 'index.html', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png', 'simge-512.png', 'simge-maske-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('saha3d-') && k !== AD).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(AD), k = q.mode === 'navigate' ? './' : q, v = await c.match(k, { ignoreSearch: true }); const yeni = fetch(q).then(r => { if (r && r.ok && r.type === 'basic') c.put(k, r.clone()); return r; }); if (v) { e.waitUntil(yeni.catch(() => 0)); return v; } return yeni; })()); });
