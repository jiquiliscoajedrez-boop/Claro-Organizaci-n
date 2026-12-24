/* =====================================================================
 * ClaroExpress 360° — Service Worker (claro360-v3.1)
 * IMPORTANTE: cada vez que subas cambios a index.html, data.js o íconos,
 * cambia el valor de CACHE_NAME (ej. claro360-v3.2) para que la app
 * muestre automáticamente el aviso «Nueva versión lista → Actualizar».
 * ===================================================================== */
const CACHE_NAME = 'claro360-v3.1';
const ASSETS = [
  './',
  './index.html',
  './data.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })))
    )
  );
  // No forzamos skipWaiting() aquí para respetar el aviso visual de actualización.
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

  // 1) Navegación HTML: Network-first, respaldo seguro a ./index.html (ignoreSearch para shortcuts)
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match('./index.html', { ignoreSearch: true }).then(cached =>
            cached || offlineFallback(
              'text/html; charset=utf-8',
              '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sin conexión</title><body style="font-family:system-ui;padding:24px;text-align:center"><h2>Sin conexión</h2><p>Abre la app una vez con internet para guardarla offline.</p></body></html>'
            )
          )
        )
    );
    return;
  }

  // 2) data.js: Network-first para que cambios de precios lleguen de inmediato con internet
  if (url.pathname.endsWith('/data.js')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('./data.js', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match('./data.js', { ignoreSearch: true }).then(cached =>
            cached || offlineFallback('text/javascript; charset=utf-8', '/* offline */')
          )
        )
    );
    return;
  }

  // 3) Resto de recursos locales (PNG, manifest.json, etc.): Cache-first + actualización en segundo plano
  // Nunca devuelve index.html ante un fallo para evitar romper imágenes o JSON.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const netPromise = fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(netPromise);
        return cached;
      }
      return netPromise.then(res => res || offlineFallback('text/plain; charset=utf-8', 'Offline'));
    })
  );
});
