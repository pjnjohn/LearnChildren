// Lưu game vào bộ nhớ của iPad để chơi khi không có mạng.
// Khi sửa game, tăng số phiên bản này để iPad tải bản mới (deploy bằng GitHub Actions thì tự đổi).
const CACHE = 'be-hoc-vui-v54';
const VOICE = 'be-hoc-vui-voice';   // giọng thu sẵn: giữ lại qua các lần cập nhật (tên file theo nội dung)
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './css/app.css', './css/report.css',
  './js/core.js', './js/formats.js', './js/telemetry.js', './js/data.js', './js/basic.js', './js/shapes.js', './js/memory.js', './js/compare.js',
  './js/sort.js', './js/trace.js', './js/music.js', './js/songs.js', './js/songs-vn.js', './js/songs-world.js', './js/songs-kids2.js', './js/artbook.js', './js/paint.js', './js/numpaint.js', './js/stickers.js', './js/reward.js','./js/quest.js','./js/review.js', './js/stories.js', './js/stories-vn.js', './js/stories-world.js', './js/stories-vn2.js', './js/stories-princess.js', './js/stories-world2.js', './js/stories-quiz.js', './js/pics.js', './js/pics-dino.js', './js/pics-sea-animal.js', './js/pics-vehicle-toy.js', './js/pics-food-nature.js', './js/pics-fest-princess.js', './js/pics-pr-figures.js', './js/pics-pr-dress.js', './js/pics-pr-jewel.js', './js/pics-pr-shoes.js', './js/pics-pr-beauty.js', './js/pics-fe-xmas-halloween.js', './js/pics-fe-tet-mid.js', './js/pics-fe-bday.js', './js/pics-remap.js', './js/grade.js', './js/math.js', './js/viet.js', './js/english.js', './js/science.js', './js/parent.js', './js/lifeskills.js', './js/clockmoney.js', './js/profiles.js', './js/main.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VOICE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Lấy từ bộ nhớ trước (chạy được khi offline), đồng thời cập nhật ngầm khi có mạng.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // thống kê, link ngoài: để trình duyệt tự xử lý
  if (/\/voice\/[^/]+\/[^/]+\.mp3$/.test(new URL(e.request.url).pathname)) {   // file giọng: không đổi nội dung → lấy từ bộ nhớ, thiếu thì tải và lưu
    e.respondWith(caches.open(VOICE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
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
