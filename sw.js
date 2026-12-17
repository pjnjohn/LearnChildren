// Lưu game vào bộ nhớ của iPad để chơi khi không có mạng.
// Khi sửa game, tăng số phiên bản này để iPad tải bản mới (deploy bằng GitHub Actions thì tự đổi).
const CACHE = 'be-hoc-vui-v190';
const VOICE = 'be-hoc-vui-voice';   // giọng thu sẵn: giữ lại qua các lần cập nhật (tên file theo nội dung)
const STUDIO_CACHE = 'be-hoc-vui-studio-1';   // 🎬 Studio: MediaPipe (vendor/) + hình đồ (img/studio/) – chỉ tải khi mở Studio, giữ qua các bản
const MAP_CACHE = 'be-hoc-vui-map';   // 🗺️ tranh bản đồ màn chính (img/map/): giữ qua các bản, dùng bản đã lưu rồi tải bản mới ở nền (chủ dự án thay tranh không cần sửa sw.js)
const AIVOICE = 'be-hoc-vui-ai';   // giọng AI (~80 MB, js/aivoice-worker.js): cũng giữ lại, không bắt tải lại sau mỗi lần cập nhật
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-180.png', './icon-maskable-512.png', './css/app.css', './css/report.css',
  './js/core.js', './js/formats.js', './js/telemetry.js', './js/aivoice.js', './js/aivoice-worker.js', './js/data.js', './js/basic.js', './js/shapes.js', './js/flags.js', './js/woodpuz.js', './fonts/TwemojiCountryFlags.woff2', './js/memory.js', './js/compare.js',
  './js/sort.js', './js/strokes.js', './js/trace.js', './js/music.js', './js/songs.js', './js/songs-vn.js', './js/songs-world.js', './js/songs-kids2.js', './js/artbook.js', './js/paint.js', './js/numpaint.js', './js/studio-items.js', './js/studio-3d-list.js', './js/studio-3d.js', './js/studio-3d-boot.mjs', './js/studio-chars.js', './js/studio-face-calc.js', './js/studio-fx.js', './js/studio-drawn.js','./js/studio-mask.js', './js/studio-bg.js', './js/studio.js', './js/studio-art.js','./js/studio-cards.js','./js/studio-plan.js','./js/studio-dance.js','./js/studio-voice.js','./js/studio-move-worker.js', './js/studio-face-worker.js', './css/studio.css', './js/stickers.js', './js/reward.js','./js/quest.js','./js/review.js', './js/stories.js', './js/stories-vn.js', './js/stories-world.js', './js/stories-vn2.js', './js/stories-princess.js', './js/stories-world2.js', './js/stories-quiz.js', './js/pics.js', './js/pics-dino.js', './js/pics-sea-animal.js', './js/pics-vehicle-toy.js', './js/pics-food-nature.js', './js/pics-fest-princess.js', './js/pics-pr-figures.js', './js/pics-pr-portrait.js', './js/pics-castle.js', './js/pics-pr-dress.js', './js/pics-pr-jewel.js', './js/pics-pr-shoes.js', './js/pics-pr-beauty.js', './js/pics-fe-xmas-halloween.js', './js/pics-fe-tet-mid.js', './js/pics-fe-bday.js', './js/pics-remap.js', './js/grade.js', './js/math.js', './js/viet.js', './js/english-ipa-us.js', './js/english.js', './js/english-world.js', './js/english-scene.js', './img/map/globe.svg', './js/science.js', './js/parent.js', './js/lifeskills.js', './js/clockmoney.js', './js/profiles.js', './js/mini.js', './js/cook.js', './js/clean.js', './js/dance.js', './js/design.js', './js/fetch.js', './js/stack.js', './js/hide.js', './js/garden.js', './js/treasure.js', './js/race.js', './js/rescue.js', './js/clinic.js', './js/post.js', './js/pizza.js', './js/balance.js', './js/train.js', './js/float.js', './js/band.js', './js/tiles.js', './js/village.js', './js/aquarium.js', './js/magic.js', './js/robot.js', './js/lantern.js', './js/pipes.js', './js/shadow.js', './js/numline.js', './js/nonogram.js', './js/fence.js', './js/creek.js', './js/circuit.js', './js/wordday.js', './js/jar.js', './js/dressup.js', './js/reflex.js', './js/logic-core.js', './js/logic-worker.js', './js/music-worker.js', './js/logic.js', './js/princess.js', './js/rhyme.js', './css/mini.css', './js/corner.js', './js/rest.js', './js/talk.js', './js/kidrec.js', './js/storyask.js', './js/cando.js', './js/chapter.js', './js/metrics.js', './js/stories-fun.js', './js/stories-en.js', './js/jokes.js', './js/home.js', './js/map.js','./js/map-world.js', './js/path.js', './img/map/bg.svg', './img/map/school.svg', './img/map/zoo.svg', './img/map/theater.svg', './img/map/playground.svg', './img/map/street.svg', './img/map/board.svg', './img/map/signpost.svg', './img/map/home.svg', './js/main.js'];

// hình Twemoji cho Ghép hình gỗ (js/woodpuz.js)
const TW_FILES = ['./img/tw/1f308.svg', './img/tw/1f30a.svg', './img/tw/1f30b.svg', './img/tw/1f319.svg', './img/tw/1f324.svg', './img/tw/1f330.svg', './img/tw/1f332.svg', './img/tw/1f333.svg', './img/tw/1f334.svg', './img/tw/1f335.svg', './img/tw/1f337.svg', './img/tw/1f338.svg', './img/tw/1f339.svg', './img/tw/1f33b.svg', './img/tw/1f33c.svg', './img/tw/1f33d.svg', './img/tw/1f33e.svg', './img/tw/1f33f.svg', './img/tw/1f340.svg', './img/tw/1f342.svg', './img/tw/1f343.svg', './img/tw/1f344.svg', './img/tw/1f349.svg', './img/tw/1f34c.svg', './img/tw/1f34e.svg', './img/tw/1f353.svg', './img/tw/1f36f.svg', './img/tw/1f370.svg', './img/tw/1f374.svg', './img/tw/1f380.svg', './img/tw/1f381.svg', './img/tw/1f382.svg', './img/tw/1f384.svg', './img/tw/1f388.svg', './img/tw/1f38b.svg', './img/tw/1f3a0.svg', './img/tw/1f3e0.svg', './img/tw/1f3f0.svg', './img/tw/1f404.svg', './img/tw/1f405.svg', './img/tw/1f40a.svg', './img/tw/1f40c.svg', './img/tw/1f40e.svg', './img/tw/1f410.svg', './img/tw/1f411.svg', './img/tw/1f412.svg', './img/tw/1f413.svg', './img/tw/1f414.svg', './img/tw/1f416.svg', './img/tw/1f418.svg', './img/tw/1f419.svg', './img/tw/1f41a.svg', './img/tw/1f41d.svg', './img/tw/1f41e.svg', './img/tw/1f41f.svg', './img/tw/1f420.svg', './img/tw/1f422.svg', './img/tw/1f423.svg', './img/tw/1f426.svg', './img/tw/1f427.svg', './img/tw/1f428.svg', './img/tw/1f42a.svg', './img/tw/1f42c.svg', './img/tw/1f42d.svg', './img/tw/1f42f.svg', './img/tw/1f430.svg', './img/tw/1f431.svg', './img/tw/1f433.svg', './img/tw/1f436.svg', './img/tw/1f438.svg', './img/tw/1f43a.svg', './img/tw/1f43b.svg', './img/tw/1f43c.svg', './img/tw/1f43f.svg', './img/tw/1f451.svg', './img/tw/1f457.svg', './img/tw/1f460.svg', './img/tw/1f478.svg', './img/tw/1f48d.svg', './img/tw/1f48e.svg', './img/tw/1f490.svg', './img/tw/1f4a7.svg', './img/tw/1f680.svg', './img/tw/1f682.svg', './img/tw/1f692.svg', './img/tw/1f697.svg', './img/tw/1f6a2.svg', './img/tw/1f934.svg', './img/tw/1f955.svg', './img/tw/1f95a.svg', './img/tw/1f95b.svg', './img/tw/1f964.svg', './img/tw/1f980.svg', './img/tw/1f981.svg', './img/tw/1f984.svg', './img/tw/1f985.svg', './img/tw/1f986.svg', './img/tw/1f988.svg', './img/tw/1f989.svg', './img/tw/1f98a.svg', './img/tw/1f98b.svg', './img/tw/1f98d.svg', './img/tw/1f98f.svg', './img/tw/1f992.svg', './img/tw/1f993.svg', './img/tw/1f994.svg', './img/tw/1f996.svg', './img/tw/1f998.svg', './img/tw/1f99a.svg', './img/tw/1f99b.svg', './img/tw/1f99c.svg', './img/tw/1f99f.svg', './img/tw/1f9a2.svg', './img/tw/1f9b4.svg', './img/tw/1f9c0.svg', './img/tw/1f9da.svg', './img/tw/1f9dc-200d-2640-fe0f.svg', './img/tw/1f9f6.svg', './img/tw/2600.svg', './img/tw/2601.svg', './img/tw/26c4.svg', './img/tw/2708.svg', './img/tw/2728.svg', './img/tw/2744.svg', './img/tw/2b50.svg'];
FILES.push(...TW_FILES);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VOICE && k !== AIVOICE && k !== STUDIO_CACHE && k !== MAP_CACHE).map(k => caches.delete(k)))));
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
  if (/\/(vendor\/|img\/studio\/)/.test(url.pathname)) {   // Studio: lấy từ bộ nhớ riêng, thiếu thì tải rồi lưu
    e.respondWith(safe(() => caches.open(STUDIO_CACHE).then(c => c.match(e.request))).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const cp = res.clone(); safe(() => caches.open(STUDIO_CACHE).then(c => c.put(e.request, cp))); }
      return res;
    }).catch(() => Response.error())));
    return;
  }
  if (/\/img\/map\//.test(url.pathname)) {   // tranh bản đồ: có sẵn thì dùng ngay, đồng thời tải bản mới về cho lần mở sau
    e.respondWith(safe(() => caches.open(MAP_CACHE).then(c => c.match(e.request, { ignoreSearch: true }))).then(hit => {
      const net = fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); safe(() => caches.open(MAP_CACHE).then(c => c.put(e.request, cp))); } return res; });
      if (hit) { net.catch(() => {}); return hit; }
      return net.catch(() => caches.match(e.request, { ignoreSearch: true }).then(c => c || Response.error()));
    }));
    return;
  }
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
