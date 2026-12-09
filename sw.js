// Lưu game vào bộ nhớ của iPad để chơi khi không có mạng.
// Khi sửa game, tăng số phiên bản này để iPad tải bản mới (deploy bằng GitHub Actions thì tự đổi).
const CACHE = 'be-hoc-vui-v10';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './css/app.css',
  './js/core.js', './js/data.js', './js/basic.js', './js/shapes.js', './js/memory.js', './js/compare.js',
  './js/sort.js', './js/trace.js', './js/music.js', './js/paint.js', './js/grade.js', './js/math.js', './js/viet.js', './js/english.js', './js/science.js', './js/parent.js', './js/main.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Lấy từ bộ nhớ trước (chạy được khi offline), đồng thời cập nhật ngầm khi có mạng.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(cached => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
