/* =====================================================================
 * RedPulso — Service Worker (redpulso-v4.1)
 * Todos los archivos viven planos en la raíz del repositorio.
 * IMPORTANTE: cada vez que subas cambios, sube CACHE_NAME (ej. redpulso-v4.2).
 * ===================================================================== */
const CACHE_NAME = 'redpulso-v4.1';

const ASSETS = [
  './',
  './index.html',
  './firma.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './css-tokens.css',
  './css-base.css',
  './css-components.css',
  './css-views.css',
  './config.js',
  './data-combos.js',
  './data-hogar.js',
  './data-movil.js',
  './data-reglas.js',
  './data-listas.js',
  './app.js',
  './core-utils.js',
  './core-state.js',
  './ui-icons.js',
  './ui-modal.js',
  './ui-feedback.js',
  './ui-firma.js',
  './view-combos.js',
  './view-hogar.js',
  './view-movil.js',
  './view-reglas.js',
  './campo-rapido.js',
  './campo-clientes.js',
  './campo-form.js',
  './campo-whatsapp.js',
  './campo-cierre.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function offlineFallback(contentType, body) {
  return new Response(body, {
    status: 503,
    statusText: 'Offline',
    headers: { 'Content-Type': contentType }
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navegación HTML: mantener firma.html separado de index.html
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    const isFirma = url.pathname.endsWith('/firma.html');
    const cacheKey = isFirma ? './firma.html' : './index.html';
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(cacheKey, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(cacheKey).then(r =>
            r || offlineFallback('text/html; charset=utf-8', '<h1>Sin conexión</h1><p>Abre la app cuando recuperes señal para completar la caché inicial.</p>')
          )
        )
    );
    return;
  }

  // Recursos estáticos (CSS, JS, JSON, PNG): cache-first con refresco silencioso
  event.respondWith(
    caches.match(req).then(cached => {
      const net = fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || net || offlineFallback('text/plain; charset=utf-8', 'Offline');
    })
  );
});
