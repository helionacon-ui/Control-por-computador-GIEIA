// Service worker: guarda la guía, las fuentes y MathJax para usarla sin conexión.
const CACHE = 'cxc-v90-est11';
const CORE = ['./', './index.html', './empezar.html', './notacion.html', './tema-1-2.html', './tema-3.html', './tema-4.html', './tema-5.html', './tema-6.html', './lecciones.html', './reels.html', './reels.js?v=9', './reels-voz.js?v=9', './reels-data.js?v=9', './lecciones-data.js?v=9', './metodos-p1.html', './metodos-p2.html', './entrenador-p2.html', './examen-p2.html', './chuleta-p2.html', './p2lab.js?v=2', './p2lab.css?v=2', './tema-7.html', './practicas.html', './laboratorio.html', './ep1-2026.html', './examen-2025-26.html', './examenes.html', './hojas.html', './simulacro-ep2.html', './demostraciones.html', './autoevaluacion.html', './complementarios.html', './simulacro.html', './formulario.html', './glosario.html', './plan.html', './estilos.html', './piel.css?v=9', './piel-temas.css?v=11', './piel.js?v=13', './indice.js?v=1', './style.css?v=20261201d', './app.js?v=40', './anim-cxc.js?v=15', './search-index.js?v=40', './manifest.webmanifest', './formulario.pdf',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, {mode: u.startsWith('http') ? 'no-cors' : 'same-origin'})).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isPage) {
    // Páginas: primero la red (siempre la última versión) y, sin conexión, la copia guardada de esa misma página.
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(h => h || caches.match('./index.html'))));
    return;
  }
  // Resto: la copia guardada y, en segundo plano, se actualiza.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
