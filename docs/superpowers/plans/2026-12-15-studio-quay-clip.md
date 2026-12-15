# 🎬 Studio của bé – kế hoạch làm

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trò ẩn `studio`: bé quay clip 15 giây bằng camera trước, đội đồ như thật tự bám đầu, có bạn nhảy nhún theo nhạc, lưu trong iPad.

**Architecture:** `js/studio.js` dựng màn hình và vòng vẽ canvas (camera + khung + đồ + bạn nhảy). Nhận diện mặt chạy trong module Worker `js/studio-face-worker.js` dùng MediaPipe đóng gói ở `vendor/mediapipe/`. Ghi clip từ `canvas.captureStream` + Web Audio qua `MediaRecorder`, lưu vào IndexedDB riêng `behocvui-studio`. Dữ liệu đồ ở `js/studio-items.js`, hình ở `img/studio/`.

**Tech Stack:** JS thuần (không build), MediaPipe Tasks Vision `@mediapipe/tasks-vision@1.4.0` (Apache 2.0), Web Audio, MediaRecorder, IndexedDB, test tích hợp `tests/integration.mjs` trên Chrome headless.

**Spec:** `docs/superpowers/specs/2026-12-15-studio-quay-clip-design.md`

## Global Constraints

- Không gửi hình, clip hay khung hình camera ra khỏi máy. Không gọi máy chủ ngoài lúc chạy (MediaPipe và model nằm trong repo).
- Studio **ẩn**: `settings.enabled.studio` mặc định `false` (chỉ gán khi đang `undefined`); bố mẹ bật trong danh sách trò ở trang bố mẹ.
- Clip tối đa **15 giây**, khung **540×960** (máy ngang **960×540**), `videoBitsPerSecond: 1500000`.
- Giới hạn: **8 clip mỗi bé**, **24 clip cả máy**; vượt thì xoá clip cũ nhất của bé đang có nhiều clip nhất; báo trước khi bé đã có 8.
- Micro **mặc định tắt**; chỉ gọi `getUserMedia({audio})` khi bé bật 🎤.
- Công tắc bố mẹ `settings.studioCam` (mặc định bật): "Cho bé dùng camera và micro trong Studio". Tắt → chỉ chế độ phông vẽ sẵn.
- Lưu vào Ảnh / chia sẻ chỉ sau `parentGate`.
- Tối đa **2 khuôn mặt**; nhận diện ~10–15 lần/giây; dưới **6 lần/giây** trong **3 giây đầu**, lỗi, hoặc chưa tải xong → chế độ kéo tay.
- Tên đồ đọc hai thứ tiếng bằng `biSay`; không đọc gì khi đang quay.
- Bố mẹ tắt nhạc (`settings` nhạc hiện có) → xem trước và clip không có nhạc.
- Phần tải thêm (vendor, model, hình) chỉ tải khi mở Studio, không nằm trong `FILES` của `sw.js`.
- QUY-TAC: tiền tố CSS mới `sd-` (đã kiểm `css/` chưa ai dùng); nút ≥ 56 px; không `:has()`, không `??` mới trong file mới; chuyển động chỉ `transform`/`opacity`, tắt khi giảm chuyển động; emoji ≤ Unicode 12.
- Không sao, không rương, không lượt.
- Chạy test bằng `node tests/integration.mjs <tên>`; xem ảnh trong `tests/out/`.

## Review Focus

1. Bé bấm ← về nhà **giữa lúc đang quay** → bỏ clip dở, tắt camera + micro, không lưu gì. (Task 6)
2. iPad khoá màn hình / chuyển app khi đang xem trước → camera tắt, quay lại Studio thì camera bật lại. (Task 2)
3. Bộ nhớ đầy khi lưu (`QuotaExceededError`) → báo một dòng dễ hiểu, clip vẫn ở màn xem lại, không vỡ trò. (Task 6)
4. Đổi sang bé khác → thư viện chỉ hiện clip của bé đó. (Task 6)
5. Hình của một món chưa có hoặc tải lỗi → vẽ hình tạm, không hiện ảnh vỡ. (Task 3)

---

### Task 1: Đóng gói MediaPipe và cho service worker lưu khi dùng

**Files:**
- Create: `vendor/mediapipe/vision_bundle.mjs`, `vendor/mediapipe/wasm/*` (đúng các file wasm của gói), `vendor/mediapipe/face_landmarker.task`, `vendor/mediapipe/LICENSE`
- Modify: `.github/workflows/deploy.yml:25` (thêm `vendor` vào lệnh `cp -r`)
- Modify: `sw.js` (nhánh fetch cho `/vendor/` và `/img/studio/`)
- Test: `tests/integration.mjs` (`deploy:` và test mới `studio-vendor`)

**Interfaces:**
- Produces: đường dẫn `vendor/mediapipe/vision_bundle.mjs`, `vendor/mediapipe/wasm/`, `vendor/mediapipe/face_landmarker.task`; bộ đệm SW tên `STUDIO_CACHE = 'be-hoc-vui-studio-1'` (không đổi theo phiên bản app).

- [ ] **Step 1: Viết test**
  - Trong `deploy:` thêm kiểm `vendor` có trong dòng `cp -r` của `deploy.yml`.
  - Test `studio-vendor`: `fetch('vendor/mediapipe/face_landmarker.task')` trả 200, kích thước > 1 000 000 byte; `vision_bundle.mjs` 200; `sw.js` chứa `STUDIO_CACHE` và không có chuỗi `vendor/` trong mảng `FILES`.
- [ ] **Step 2: Chạy `node tests/integration.mjs studio-vendor` → FAIL (404).**
- [ ] **Step 3: Tải gói**: `npm pack @mediapipe/tasks-vision@1.4.0` vào thư mục tạm, chép `vision_bundle.mjs`, thư mục `wasm/`, `LICENSE`. Model: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`. Ghi phiên bản và nguồn vào `vendor/mediapipe/README.md`.
- [ ] **Step 4: SW**: trong fetch, đường dẫn bắt đầu `/vendor/` hoặc `/img/studio/` → cache-first trong `STUDIO_CACHE`, thiếu thì tải rồi lưu. Không xoá `STUDIO_CACHE` ở bước dọn cache khi kích hoạt bản mới.
- [ ] **Step 5: Chạy `studio-vendor` và `deploy:` → PASS.**
- [ ] **Step 6: Commit** `vendor/ .github/workflows/deploy.yml sw.js tests/integration.mjs` – "Studio 1/6: đóng gói MediaPipe Face Landmarker".

### Task 2: Khung trò Studio ẩn, camera và chế độ phông vẽ sẵn

**Files:**
- Create: `js/studio.js`, `css/studio.css`
- Modify: `index.html` (thẻ `<link>` css và `<script>` sau `js/numpaint.js`), `sw.js` (`FILES` thêm `./js/studio.js`, `./js/studio-items.js`, `./css/studio.css`; `CACHE` → `be-hoc-vui-v153`), `js/core.js` (`APP_VERSION` → `'… · 153'`; mặc định `settings.enabled.studio=false` khi `undefined`; `settings.studioCam` mặc định bật), `js/main.js` (`ORDER` thêm `'studio'` sau `'dots'`; `NEW_GAMES.studio=153`), `js/home.js` (cửa `create`, `ids` thêm `'studio'`), `js/parent.js` (công tắc `studioCam` trong nhóm công tắc cạnh `grownStyle`), `tests/integration.mjs` (Chrome thêm cờ `--use-fake-device-for-media-stream` `--use-fake-ui-for-media-stream`; số trò cửa `create` nếu test đếm)
- Test: `tests/integration.mjs` test `mini-studio-cam`

**Interfaces:**
- Produces:
  - `GAMES.studio = {ic:'🎬', vi:'Studio của bé', en:'Kid studio', bg:'#c79bd8', start:startStudio, mascot:false, bgm:false}`
  - `startStudio(stage) → cleanup()`; cleanup dừng mọi track và vòng vẽ.
  - `Studio.state = {mode:'camera'|'backdrop', video:HTMLVideoElement|null, stream:MediaStream|null, canvas, ctx, landscape:boolean}` (biến toàn cục để test đọc).
  - `Studio.camOn() → Promise<boolean>`, `Studio.camOff()`.
  - Phông vẽ sẵn: `STUDIO_BACKDROPS = [{id:'castle'},{id:'garden'},{id:'stars'},{id:'sea'}]`, vẽ bằng canvas gradient (người làm tự vẽ).

- [ ] **Step 1: Viết test `mini-studio-cam`** (iPad dọc, iPad ngang, điện thoại dọc):
  - Sau `boot()`: `!availGames().includes('studio')`.
  - Đặt `settings.enabled.studio=true` → `doorGames('create').includes('studio')`.
  - `openGame('studio')`, chờ 1,5 s: `Studio.state.mode==='camera'`, `Studio.state.video.readyState>=2`, canvas `#stage canvas.sd-canvas` chiếm ≥ 85% vùng chơi.
  - Lưu track: `goHome()` → mọi track `readyState==='ended'`.
  - Mở lại, giả lập ẩn trang (`Object.defineProperty(document,'hidden',{value:true,configurable:true})` + `dispatchEvent(new Event('visibilitychange'))`) → track ended; trả `hidden:false` + sự kiện → `Studio.state.stream` mới đang `live`.
  - `settings.studioCam=false` → mở Studio: `mode==='backdrop'`, không gọi `getUserMedia` (bọc hàm đếm số lần gọi).
  - Giả lập từ chối quyền (`navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('','NotAllowedError'))`) → `mode==='backdrop'` và có dòng giải thích `.sd-note`.
  - Không lỗi JS (`pageErrors` rỗng). Chụp ảnh `tests/out/studio-cam-<vp>.png`.
- [ ] **Step 2: Chạy → FAIL.**
- [ ] **Step 3: Làm** đăng ký 5 chỗ theo QUY-TAC §6, `startStudio` với thanh trên (← có sẵn của app, 🎞️ thư viện), canvas lật gương, video ẩn làm nguồn, cover-fit. Bong bóng bạn đồng hành lần đầu (`store` khoá `studioIntro`). `getUserMedia({video:{facingMode:'user', width:{ideal:960}, height:{ideal:960}}, audio:false})`.
- [ ] **Step 4: Chạy `mini-studio-cam`, `fill`, `new-tag`, `deploy:` → PASS; xem ảnh.**
- [ ] **Step 5: Commit** – "Studio 2/6: trò ẩn, camera trước, phông vẽ sẵn khi không có camera".

### Task 3: Dữ liệu đồ, khay chọn, hình tạm và công cụ xử lý hình AI

**Files:**
- Create: `js/studio-items.js`, `tools/studio-assets.mjs`, thư mục `img/studio/` (để trống, có `.gitkeep`)
- Modify: `js/studio.js`, `css/studio.css`
- Test: `tests/integration.mjs` test `mini-studio-items`

**Interfaces:**
- Produces:
  - `STUDIO_GROUPS = ['head','ears','face','frame','buddy']`, mỗi nhóm chọn **một** món một lúc.
  - `STUDIO_ITEMS`: mảng `{id, group, vi, en, ipa, w, dy}` đúng 32 món và tên file như `docs/studio-hinh-AI.md` (id = tên file bỏ `.png`, ví dụ `crown-gold`). `w` = bề rộng món / bề rộng mặt; `dy` = dịch dọc theo bề rộng mặt (âm là lên trên). Nhóm `frame` và `buddy` không dùng `w`, `dy`.
  - `Studio._src(id) → string` (mặc định `'img/studio/'+id+'.webp'`).
  - `Studio.img(id) → HTMLCanvasElement|HTMLImageElement` – ảnh từ `Studio._src(id)` nếu tải được, không thì canvas hình tạm (gradient + emoji gần nghĩa + tên) vẽ một lần và giữ lại.
  - `Studio.pick(id)` / `Studio.chosen → {head?:id, ears?:id, face?:id, frame?:id, buddy?:id}`; lưu theo bé ở `Mini.set('sd_pick', …)`.
  - `node tools/studio-assets.mjs` đọc `promo/studio-raw/*.png`, dùng Chrome headless (mẫu `promo/cdp.mjs`): xoá nền trắng bằng loang từ mép (ngưỡng gần trắng, viền mềm 1 px), cắt sát, thu về cạnh dài tối đa 512 px (`buddy-*`: 768 px; `frame-*`: 540×960), ghi `img/studio/<id>.webp` chất lượng 0.85; in tổng dung lượng.

- [ ] **Step 1: Viết test `mini-studio-items`**:
  - `STUDIO_ITEMS.length===32`; mỗi `group` thuộc `STUDIO_GROUPS`; id duy nhất; mọi `vi`, `en`, `ipa` khác rỗng; danh sách id khớp đúng các tên file trong `docs/studio-hinh-AI.md` (đọc file bằng `fs` trong test, lọc `([a-z-]+)\.png` ở cột tên file, bỏ các file `-body`/`-head`/`-arm`).
  - Mở Studio, chạm `crown-gold` → `Studio.chosen.head==='crown-gold'` và có lời đọc chứa `crown`; chạm `tiara-silver` → thay thế; chạm lại → bỏ.
  - Chưa có file ảnh: `Studio.img('crown-gold')` là canvas, không có `<img>` lỗi trong trang.
  - `Studio._src(id)` trả URL ảnh của món; test ghi đè để `tiara-silver` trả data URL PNG hợp lệ và `crown-gold` trả URL không tồn tại → `Studio.img('tiara-silver')` là `HTMLImageElement`, `Studio.img('crown-gold')` là canvas hình tạm.
  - Đổi bé (`profiles` sang bé thứ hai) → `Studio.chosen` riêng.
- [ ] **Step 2: Chạy → FAIL.**
- [ ] **Step 3: Làm** dữ liệu, khay (tab nhóm, nút ≥ 56 px, hiện ảnh thu nhỏ của món), `Studio.img`, `tools/studio-assets.mjs`.
- [ ] **Step 4: Chạy `mini-studio-items`, `emoji-old-ipad` → PASS; chạy thử `node tools/studio-assets.mjs` với 1 ảnh mẫu tự tạo nền trắng, xem kết quả.**
- [ ] **Step 5: Commit** – "Studio 3/6: 32 món, khay chọn, hình tạm, công cụ xử lý hình AI".

### Task 4: Nhận diện khuôn mặt và chế độ kéo tay

**Files:**
- Create: `js/studio-face-worker.js` (module worker)
- Modify: `js/studio.js`
- Test: `tests/integration.mjs` test `mini-studio-face`

**Interfaces:**
- Consumes: `vendor/mediapipe/*` (Task 1), `STUDIO_ITEMS` (Task 3).
- Produces:
  - Tin nhắn worker: vào `{type:'init', base:'vendor/mediapipe/'}` → ra `{type:'ready'}` hoặc `{type:'error', msg}`; vào `{type:'frame', bmp:ImageBitmap, t:number}` (chuyển quyền `bmp`) → ra `{type:'faces', t, faces:[{x,y,w,rot}]}` tối đa 2 mặt, toạ độ chuẩn hoá 0–1 theo khung **đã lật gương**, `x,y` = giữa hai mắt, `w` = bề rộng mặt, `rot` = góc nghiêng (radian) từ đường nối hai mắt.
  - `studioAnchor(item, face, W, H) → {x, y, s, rot}` (hàm thuần, toàn cục): `s = item.w*face.w*W` (bề rộng vẽ, pixel), tâm = `(face.x*W, face.y*H)` cộng `dy*face.w*W` theo hướng vuông góc với `rot`.
  - `Studio.face = {mode:'track'|'drag', fps:number, faces:Array}`; `Studio.dragPos[group] = {x,y,s}` (toạ độ chuẩn hoá) cho chế độ kéo.
  - Biến thử nghiệm `window.STUDIO_NO_FACE=true` → bỏ qua worker, vào thẳng `drag`.

- [ ] **Step 1: Viết test `mini-studio-face`**:
  - `studioAnchor({w:1.2,dy:-0.9}, {x:0.5,y:0.4,w:0.3,rot:0}, 540, 960)` → `s≈194.4`, `x≈270`, `y≈384-145.8`.
  - Với `rot=Math.PI/2`, phần dịch `dy` chuyển sang trục x (kiểm dấu theo quy ước: đầu nghiêng sang phải thì đồ dịch sang phải).
  - Camera giả của Chrome không có mặt: sau 4 s, worker báo `ready` hoặc `error` (không treo), và `Studio.face.mode` là `'track'` (fps ≥ 6, faces rỗng) hoặc `'drag'`; không lỗi JS.
  - `STUDIO_NO_FACE=true` → `mode==='drag'`; kéo `crown-gold` bằng pointer events trên `window` → `Studio.dragPos.head.x` đổi; kéo nút góc → `s` đổi.
  - Đo: trong lúc worker chạy, khoảng cách giữa hai khung `requestAnimationFrame` trung bình < 40 ms trên iPad giả lập (không đứng hình).
- [ ] **Step 2: Chạy → FAIL.**
- [ ] **Step 3: Làm** worker (`FaceLandmarker.createFromOptions` với `delegate:'CPU'`, `runningMode:'VIDEO'`, `numFaces:2`, đường dẫn wasm trong `vendor/mediapipe/wasm`), bơm khung: chỉ gửi khung mới khi worker trả kết quả khung trước, tối đa 15 lần/giây, `createImageBitmap(video)`; làm mượt vị trí (người làm chọn cách); đo fps 3 giây đầu → `drag` nếu < 6 hoặc lỗi; không có `Worker` module / `createImageBitmap` → `drag`. Chế độ kéo: listener trên `window` (bài học bản 142 – iOS mất `pointerup`).
- [ ] **Step 4: Chạy `mini-studio-face`, `mini-studio-cam` → PASS.**
- [ ] **Step 5: Commit** – "Studio 4/6: đồ tự bám mặt (MediaPipe trong Worker), kéo tay khi máy yếu".

### Task 5: Vẽ khung hình, bạn nhảy theo nhịp, nhạc của Studio

**Files:**
- Modify: `js/studio.js`, `css/studio.css`, `js/core.js` (`Music.make(name, level)` nhận mức to tuỳ chọn; thêm 2 giai điệu nhảy `party`, `disco` vào `Music.THEMES`)
- Test: `tests/integration.mjs` test `mini-studio-music`

**Interfaces:**
- Consumes: `Studio.img`, `Studio.chosen`, `studioAnchor`, `Studio.face`, `Studio.dragPos`.
- Produces:
  - `STUDIO_TUNES = ['bouncy','party','disco','adventure','sea','forest','snow','night']` (8 giai điệu), tên hiển thị hai thứ tiếng do người làm đặt.
  - `Studio.audio = {ctx:AudioContext, dest:MediaStreamAudioDestinationNode, gain:GainNode}`; nhạc phát bằng `AudioBufferSourceNode` lặp, nối vào loa và `dest`.
  - `Studio.tune(name)`; `Studio.beat → number` = `Music.THEMES[name].step*2` giây mỗi nhịp.
  - `Studio.buddyPose(t) → {dy, rot, sx, sy, arm}` (hàm thuần theo thời gian và nhịp): nhún theo nhịp, nghiêng nhẹ, co giãn ≤ 6%; `arm` là góc vẫy, chỉ dùng khi có đủ mảnh `-body/-head/-arm`.
  - `Studio.draw(t)` vẽ một khung: camera (hoặc phông), khung, đồ theo `studioAnchor` hoặc `dragPos`, bạn nhảy ở cạnh trái hoặc phải (kéo để đổi bên).

- [ ] **Step 1: Viết test `mini-studio-music`**:
  - `STUDIO_TUNES.length===8`, mọi tên có trong `Music.THEMES`.
  - Chọn `party` → `Studio.beat===Music.THEMES.party.step*2`; `Studio.audio.ctx.state==='running'` sau một chạm.
  - `buddyPose(0)` khác `buddyPose(Studio.beat/2)` (đang nhún); `|rot|≤0.2`, `sx,sy` trong `[0.94,1.06]`.
  - Chọn `buddy-teddy` → sau 500 ms, đọc điểm ảnh canvas ở vùng bạn nhảy khác điểm ảnh cùng chỗ khi chưa chọn.
  - Bố mẹ tắt nhạc → `Studio.audio.gain.gain.value===0`.
  - Nhạc nền chung (`Music.el`) đang tạm dừng trong Studio (`GAMES.studio.bgm===false`), về nhà thì chạy lại như cũ.
  - Chụp `tests/out/studio-music-<vp>.png` với `crown-gold`, `frame-castle`, `buddy-princess` (hình tạm).
- [ ] **Step 2: Chạy → FAIL.**
- [ ] **Step 3: Làm** `Music.make(name, level=this.level)`, hai giai điệu mới (có `kick`, `step` 0.22–0.26), Web Audio của Studio, `buddyPose`, `Studio.draw` trong `requestAnimationFrame` (dừng khi trang ẩn hoặc rời trò). Giảm chuyển động bật → bạn nhảy chỉ đổi `sx/sy` rất nhẹ.
- [ ] **Step 4: Chạy `mini-studio-music` và 3 test Studio trước → PASS; xem ảnh.**
- [ ] **Step 5: Commit** – "Studio 5/6: khung hình, bạn nhảy nhún theo nhịp, 8 giai điệu".

### Task 6: Quay, xem lại, thư viện clip, chia sẻ qua cổng bố mẹ

**Files:**
- Modify: `js/studio.js`, `css/studio.css`
- Test: `tests/integration.mjs` test `mini-studio-rec`

**Interfaces:**
- Consumes: `Studio.state.canvas`, `Studio.audio.dest`, `parentGate(onOk)` (`js/parent.js:6`), bé hiện tại (cùng cách `kidrec.js` lấy khoá bé).
- Produces:
  - `StudioLib` trên IndexedDB `behocvui-studio` v1, store `clips` (`keyPath:'id'`, index `kid`): bản ghi `{id, kid, ts, kind:'video'|'photo', mime, dur, blob, thumb}`. Hàm: `StudioLib.list(kid) → Promise<Array>` (mới nhất trước, không kèm `blob`), `StudioLib.get(id)`, `StudioLib.add(rec) → Promise<{evicted:Array<id>}>`, `StudioLib.del(id)`.
  - `studioEvict(list, kid) → Array<id>` (thuần): trả id cần xoá để sau khi thêm một clip của `kid` thì bé ≤ 8 và cả máy ≤ 24; xoá clip cũ nhất của bé (nếu bé đã 8), không thì clip cũ nhất của bé có nhiều clip nhất.
  - `Studio.rec = {state:'idle'|'count'|'rec'|'review', mime}`; `Studio.recMime() → string|''` chọn đầu tiên được hỗ trợ trong `['video/mp4','video/webm;codecs=vp8,opus','video/webm']`; `''` → chế độ chụp ảnh (nút 📸, `canvas.toBlob('image/jpeg',0.9)`).
  - Nút 🎤 (mặc định tắt) → `getUserMedia({audio:true})`, trộn vào cùng `dest`; tắt thì dừng track micro.

- [ ] **Step 1: Viết test `mini-studio-rec`**:
  - `studioEvict`: bé A 8 clip + thêm → xoá clip cũ nhất của A; cả máy 24 (A 5, B 10, C 9) + A thêm → xoá clip cũ nhất của B; dưới giới hạn → `[]`.
  - Quay thật với camera giả: bấm ⏺ → `Studio.rec.state` đi `count` → `rec`; sau 2 s bấm dừng → `review`, video xem lại có `duration>0`; bấm 💾 → `StudioLib.list(kid)` có 1 bản ghi `kind:'video'`, `blob.size>0`, có `thumb`.
  - Tự dừng ở 15 s (dùng đồng hồ giả: `Studio._maxMs=1500` trong test) → `review`.
  - Không gọi `getUserMedia` có `audio` khi chưa bật 🎤; bật → gọi một lần với `audio:true`.
  - Không có lời đọc nào trong lúc `rec` (đếm lời gọi `say`).
  - Về nhà khi đang `rec` → không có bản ghi mới, mọi track `ended`.
  - Giả lập `QuotaExceededError` khi lưu → hiện `.sd-note` có chữ "bộ nhớ", vẫn ở `review`, không lỗi JS.
  - Bé đã có 8 clip → trước khi quay hiện dòng báo "clip cũ nhất sẽ được thay".
  - Thư viện: đổi sang bé thứ hai → lưới rỗng.
  - Bấm 📤 trong thư viện → hiện cổng bố mẹ trước; chưa qua cổng thì không gọi `navigator.share` (stub đếm).
  - `delete window.MediaRecorder` trước khi mở → nút 📸, chụp lưu bản ghi `kind:'photo'`.
- [ ] **Step 2: Chạy → FAIL.**
- [ ] **Step 3: Làm** đếm 3-2-1, vòng tiến độ trên nút, `MediaRecorder(canvas.captureStream(30) + audio dest tracks, {mimeType, videoBitsPerSecond:1500000})`, canvas đổi sang 540×960/960×540 khi quay, màn xem lại (💾 Giữ lại / 🔁 Quay lại), `StudioLib`, lưới thư viện, chia sẻ: `navigator.canShare({files:[file]})` → `navigator.share`, không thì thẻ `<a download>`.
- [ ] **Step 4: Chạy cả 6 test `mini-studio-*`, `fill`, `deploy:`, `new-tag`, `emoji-old-ipad` → PASS; xem ảnh.**
- [ ] **Step 5: Commit** – "Studio 6/6: quay clip 15 giây, xem lại, thư viện từng bé, chia sẻ qua cổng bố mẹ".

### Sau khi xong 6 task

- [ ] Chạy toàn bộ test một lần trên bản tách riêng (`git worktree add --detach ../LearnChildren-ban153 HEAD`, `node tests/parallel.mjs 3`), sửa lỗi.
- [ ] Đưa lên `main` theo QUY-TAC §7 (Studio vẫn ẩn nên an toàn cho người dùng).
- [ ] Hướng dẫn chủ dự án bật Studio trên iPad (Trang bố mẹ → danh sách trò → Studio của bé) và thử với các bé; ghi lại máy nào chạy chế độ bám mặt, máy nào chuyển kéo tay.
- [ ] Khi có hình AI trong `promo/studio-raw/`: chạy `node tools/studio-assets.mjs`, xem ảnh, commit `img/studio/`.
