// Lưu game vào bộ nhớ của iPad để chơi khi không có mạng.
// Khi sửa game, tăng số phiên bản này để iPad tải bản mới (deploy bằng GitHub Actions thì tự đổi).
const CACHE = 'be-hoc-vui-v100';
const VOICE = 'be-hoc-vui-voice';   // giọng thu sẵn: giữ lại qua các lần cập nhật (tên file theo nội dung)
const AIVOICE = 'be-hoc-vui-ai';   // giọng AI (~80 MB, js/aivoice-worker.js): cũng giữ lại, không bắt tải lại sau mỗi lần cập nhật
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-180.png', './icon-maskable-512.png', './css/app.css', './css/report.css',
  './js/core.js', './js/formats.js', './js/telemetry.js', './js/aivoice.js', './js/aivoice-worker.js', './js/data.js', './js/basic.js', './js/shapes.js', './js/flags.js', './fonts/TwemojiCountryFlags.woff2', './js/memory.js', './js/compare.js',
  './js/sort.js', './js/trace.js', './js/music.js', './js/songs.js', './js/songs-vn.js', './js/songs-world.js', './js/songs-kids2.js', './js/artbook.js', './js/paint.js', './js/numpaint.js', './js/stickers.js', './js/reward.js','./js/quest.js','./js/review.js', './js/stories.js', './js/stories-vn.js', './js/stories-world.js', './js/stories-vn2.js', './js/stories-princess.js', './js/stories-world2.js', './js/stories-quiz.js', './js/pics.js', './js/pics-dino.js', './js/pics-sea-animal.js', './js/pics-vehicle-toy.js', './js/pics-food-nature.js', './js/pics-fest-princess.js', './js/pics-pr-figures.js', './js/pics-pr-portrait.js', './js/pics-castle.js', './js/pics-pr-dress.js', './js/pics-pr-jewel.js', './js/pics-pr-shoes.js', './js/pics-pr-beauty.js', './js/pics-fe-xmas-halloween.js', './js/pics-fe-tet-mid.js', './js/pics-fe-bday.js', './js/pics-remap.js', './js/grade.js', './js/math.js', './js/viet.js', './js/english.js', './js/science.js', './js/parent.js', './js/lifeskills.js', './js/clockmoney.js', './js/profiles.js', './js/mini.js', './js/cook.js', './js/clean.js', './js/dance.js', './js/design.js', './js/fetch.js', './js/dressup.js', './js/reflex.js', './js/logic-core.js', './js/logic-worker.js', './js/logic.js', './js/princess.js', './js/rhyme.js', './css/mini.css', './js/corner.js', './js/rest.js', './js/talk.js', './js/kidrec.js', './js/storyask.js', './js/cando.js', './js/chapter.js', './js/metrics.js', './js/stories-fun.js', './js/jokes.js', './js/home.js', './js/path.js', './js/main.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VOICE && k !== AIVOICE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Lấy từ bộ nhớ trước (chạy được khi offline), đồng thời cập nhật ngầm khi có mạng.
// Bộ nhớ đệm của iOS đôi khi báo "WebKit encountered an internal error": khi đó KHÔNG được làm hỏng trang (màn trắng / trang lỗi),
// mà lấy thẳng từ mạng. Lỗi ghi bộ nhớ thì bỏ qua.
const fromNet = rq => fetch(rq).catch(() => Response.error());
const safe = p => Promise.resolve().then(p).catch(() => undefined);
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;   // thống kê, link ngoài: để trình duyệt tự xử lý
  if (/\/voice\/[^/]+\/[^/]+\.mp3$/.test(url.pathname)) {   // file giọng: không đổi nội dung → lấy từ bộ nhớ, thiếu thì tải
    e.respondWith(safe(() => caches.open(VOICE).then(c => c.match(e.request))).then(hit => hit || fetch(e.request).then(res => {
      // app tự tải ngầm (cache: 'no-store') thì app tự lưu → ở đây không ghi trùng (ghi dồn dập dễ làm WebKit báo lỗi)
      if (res.ok && e.request.cache !== 'no-store') { const cp = res.clone(); safe(() => caches.open(VOICE).then(c => c.put(e.request, cp))); }
      return res;
    }).catch(() => Response.error())));
    return;
  }
  e.respondWith(safe(() => caches.match(e.request, { ignoreSearch: true })).then(cached => {
    const net = fetch(e.request).then(res => {
      if (res && res.ok) { const cp = res.clone(); safe(() => caches.open(CACHE).then(c => c.put(e.request, cp))); }
      return res;
    }).catch(() => cached || Response.error());
    return cached || net;
  }).catch(() => fromNet(e.request)));
});
