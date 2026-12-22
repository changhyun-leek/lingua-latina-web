const CACHE = 'lingua-latina-shell-e020ccbb2558';
const ROOT = new URL('./', self.location.href);
const PRECACHE = ["./app-icon-512.png","./app-icon.png","./assets/CourseHome-D5lojLnB.js","./assets/CourseReader-ZU3epQnu.js","./assets/Library-DJwppMPo.js","./assets/QuizRunner-D26s8Ucc.js","./assets/Review-BApT93zs.js","./assets/Settings-DxiJYIXK.js","./assets/audio-BIVxLNEb.js","./assets/dbWorker-idLX42y1.js","./assets/gentium-plus-latin-ext-400-normal-BID1L8QP.woff2","./assets/gentium-plus-latin-ext-700-normal-3Uomgn00.woff2","./assets/index-BV2VS3uR.css","./assets/index-C0nZlIHf.js","./assets/noto-sans-kr-korean-400-normal-CmjJz_gz.woff2","./assets/noto-sans-kr-korean-600-normal-DaMZfL7Z.woff2","./assets/noto-serif-kr-korean-400-normal-Vo1gosft.woff2","./assets/noto-serif-kr-korean-600-normal-BzrM9Tn9.woff2","./assets/sqlite3-BVKGSWc-.wasm","./assets/sqlite3-opfs-async-proxy-D_xnb1D8.js","./assets/sqlite3-worker1-d88FnpHp.js","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(PRECACHE.map((path) => new URL(path, ROOT).href))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('lingua-latina-shell-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/content/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(new URL('index.html', ROOT), copy));
      return response;
    }).catch(() => caches.match(new URL('index.html', ROOT))));
    return;
  }
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    // 본문이 페이지로 넘어가기 전에 복제해야 한다. 나중에 복제하면 이미 읽혀 저장에 실패한다.
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
    }
    return response;
  })));
});
