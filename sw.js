/* ================================================================
   K-Chat Service Worker — v150
   Навигация получает свежий HTML с резервной копией для офлайн-запуска.
   Версионные JS и CSS берём из кэша этой сборки.
   ================================================================ */

const CACHE_NAME = 'kchat-v150';

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css','./css/style.css?v=8.0.0',
  './js/script.js','./js/script.js?v=8.0.1',
  './js/crop.js?v=8.0.0','./js/storage.js?v=8.0.0',
  './js/signal/protocol.js?v=8.0.1','./js/signal/signal_wasm.js?v=8.0.0','./js/signal/signal_wasm_bg.wasm?v=8.0.0',
  './js/argon/argon2-bundled.min.js?v=1.18.0',
  './stickers.js',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png'
];

const CDN_ASSETS = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS)
        .then(() => Promise.allSettled(
          CDN_ASSETS.map(url => fetch(url, { mode: 'cors' })
            .then(res => { if (res.ok) return cache.put(url, res); })
            .catch(() => {}))
        )))
      .then(() => self.skipWaiting())
      .catch(err => { console.error('[SW] install failed:', err);throw err; })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('kchat-v') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isCodeRequest(req, url) {
  if (req.mode === 'navigate') return true;
  return url.origin === self.location.origin &&
    (url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.html'));
}

// Network-first с таймаутом: быстрый офлайн-фолбэк + свежий код при сети.
function networkFirst(cache, req, timeoutMs) {
  return new Promise(resolve => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cache.match(req).then(hit => resolve(hit || fetch(req))).catch(() => fetch(req));
    }, timeoutMs);

    fetch(req).then(res => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) {
        cache.put(req, res.clone());
      }
      resolve(res);
    }).catch(() => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cache.match(req).then(hit => resolve(hit || new Response('', { status: 503, statusText: 'offline' })));
    });
  });
}

async function cacheFirst(cache, req) {
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) cache.put(req, res.clone());
    return res;
  } catch (_e) {
    return new Response('', { status: 503, statusText: 'offline' });
  }
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!url.protocol.startsWith('http')) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if(url.origin===self.location.origin&&['8.0.0','8.0.1'].includes(url.searchParams.get('v'))&&/\.(css|js)$/.test(url.pathname))
      return cacheFirst(cache,req);
    if (isCodeRequest(req, url)) {
      const res = await networkFirst(cache, req, 1500);
      // Для навигации при полном офлайне отдаём index.html.
      if ((!res || res.status >= 500) && req.mode === 'navigate') {
        return (await cache.match('./index.html')) || (await cache.match('./')) || res;
      }
      return res;
    }
    return cacheFirst(cache, req);
  })());
});
