// Batistuta: permite instalar o site e o painel como app no celular.
// Páginas e scripts: sempre busca a versão nova na internet; sem internet, usa a última guardada.
// Fotos e ícones: usa a guardada (mais rápido). Pedidos e login (Firebase) nunca passam por aqui.
const CACHE = 'batistuta-v1';
const BASE = ['./', 'index.html', 'painel.html', 'config.js', 'dados.js', 'manifest.webmanifest', 'painel.webmanifest', 'logo.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const imagem = /\.(png|jpe?g|webp|svg|ico)$/i.test(u.pathname);
  if (imagem) {
    e.respondWith(caches.match(r).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(r, cp)); } return res; })));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(c => c || caches.match(r.mode === 'navigate' && u.pathname.includes('painel') ? 'painel.html' : 'index.html'))));
});
