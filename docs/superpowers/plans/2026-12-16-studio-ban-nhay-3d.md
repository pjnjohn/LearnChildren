# 🎬 Studio – bạn nhảy 3D: kế hoạch làm

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bạn nhảy trong Studio có thể là mô hình 3D thật (file GLB). Mô hình được vẽ vào canvas Studio nên có trong clip, và tự lui về hình 2D khi máy không chạy được.

**Architecture:** Có một file ESM duy nhất `vendor/three/three-studio.mjs`, đóng gói sẵn three.js, GLTFLoader và MeshoptDecoder, chỉ tải khi cần qua thẻ `<script type="module">` chèn động. Như vậy file thường `studio.js` không chứa cú pháp `import()`, và Safari cũ không bị lỗi cú pháp. `js/studio-3d.js` (đối tượng `Buddy3D`) vẽ nhân vật lên một canvas WebGL không gắn vào trang. `Studio.drawBuddy` chép canvas đó vào canvas Studio. Bảng khai báo `STUDIO_3D` trong `js/studio-3d-list.js` là chỗ duy nhất chủ dự án phải sửa.

**Tech Stack:** JS thuần (script thường), three.js r170 (gói sẵn bằng esbuild), WebGL2, Cache API, bộ test Chrome trong `tests/integration.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-16-studio-ban-nhay-3d-design.md`

## Global Constraints

- Mọi file GLB ≤ **5 MB**, hình dán bề mặt ≤ 1024 × 1024. Gói three ≤ **1 MB**. Mỗi máy giữ tối đa **8** nhân vật 3D.
- Lui về 2D khi: không có WebGL2; tải hoặc đọc file hỏng; trung bình **dưới 20 khung/giây trong 3 giây đầu**. Lui rồi thì giữ 2D cho tới khi bé rời Studio.
- Thư viện 3D chỉ tải khi bé chọn bạn nhảy có trong `STUDIO_3D`. Lần mở app đầu không tải thêm gì.
- Rời Studio thì giải phóng WebGL (`renderer.dispose()` và `forceContextLoss()`), xoá cảnh.
- Không thêm CSS/JS mà Safari cũ không có ở các file script thường (QUY-TAC §3: không `??`, không `:has()`). Chỉ file `.mjs` được dùng cú pháp module.
- Tên nhân vật đọc hai thứ tiếng kèm IPA (`biName`/`biSay`). Giao diện dịu mắt, không chói.
- Thay file giữ nguyên tên thì tăng `v`. Địa chỉ file là `img/studio/3d/<file>?v=<v>`.
- Test chạy một lần ở cuối đợt trên bản tách riêng (QUY-TAC §7). Chỉ `git add` file của mình.

## Review Focus

1. Bé chọn liên tục nhiều bạn nhảy trong lúc mô hình đang tải: chỉ bạn chọn sau cùng hiện ra, các lần tải cũ xong muộn thì bị bỏ qua. → test ở Task 4.
2. Rời Studio khi mô hình còn đang tải: không có lỗi JS, và sau khi đã giải phóng thì không có gì vẽ lại. → test ở Task 4.
3. Trang bị ẩn hoặc iPad mất ngữ cảnh WebGL (`webglcontextlost`): vẽ 2D thay, không màn đen, không lỗi. → test ở Task 3.
4. Không có mạng, mô hình chưa từng tải: vẫn là bạn nhảy 2D, không thông báo lỗi nào. → test ở Task 4.
5. Xoay máy hay khung đổi cỡ giữa lúc quay: canvas 3D đổi cỡ theo `buddyRect`, nhân vật không bị kéo méo. → test ở Task 3.

---

### Task 1: Đóng gói three.js và mô hình rô-bốt thử

**Files:**
- Create: `tools/build-three.mjs`, `vendor/three/three-studio.mjs`, `vendor/three/LICENSE`, `img/studio/3d/robot.glb`, `img/studio/3d/LICENSE-robot.txt`
- Modify: `tests/integration.mjs` (thêm test `studio-3d-files`, và có thể thêm cờ Chrome)

**Interfaces:**
- Produces: module `vendor/three/three-studio.mjs` export `{ THREE, GLTFLoader, MeshoptDecoder }` (THREE là namespace đầy đủ của `three`).

- [ ] **Step 1: Viết `tools/build-three.mjs`**
  - Script chạy `npx --yes esbuild@0.24` trên một file tạm. File tạm export `* as THREE` từ `three@0.170.0`, `GLTFLoader` từ `three/examples/jsm/loaders/GLTFLoader.js`, và `MeshoptDecoder` từ `three/examples/jsm/libs/meshopt_decoder.module.js`.
  - Cờ esbuild: `--bundle --minify --format=esm --target=safari15`.
  - Cài `three@0.170.0` vào thư mục tạm trong scratch, không thêm `package.json` vào dự án.
  - Chép `LICENSE` của three vào `vendor/three/`.
- [ ] **Step 2: Chạy** `node tools/build-three.mjs`. Kết quả mong đợi: có `vendor/three/three-studio.mjs`, cỡ ≤ 1 MB.
- [ ] **Step 3: Lấy mô hình rô-bốt thử**
  - Tải `https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/models/gltf/RobotExpressive/RobotExpressive.glb` về `img/studio/3d/robot.glb`.
  - Ghi `LICENSE-robot.txt`: CC0, tác giả Tomás Laulhé, nguồn three.js examples.
- [ ] **Step 4: Viết test** `studio-3d-files` (không cần mở trang):
```js
// mọi file trong STUDIO_3D tồn tại, ≤ 5 MB; gói three ≤ 1 MB; mỗi GLB có điệu nhảy khai báo (đọc chunk JSON của GLB)
for (const [id, d] of Object.entries(STUDIO_3D_FROM_FILE)) {
  const p = 'img/studio/3d/' + d.file; assert(fs.existsSync(p), id + ': thiếu ' + p);
  assert(fs.statSync(p).size <= 5 * 1024 * 1024, id + ': ' + d.file + ' quá 5 MB');
  assert(glbAnimNames(p).includes(d.clip), id + ': không có điệu "' + d.clip + '" trong ' + d.file + ' (có: ' + glbAnimNames(p) + ')');
  assert(glbMaxTexture(p) <= 1024, id + ': hình dán quá 1024 px');
}
assert(fs.statSync('vendor/three/three-studio.mjs').size <= 1024 * 1024, 'gói three quá 1 MB');
```
  - `STUDIO_3D_FROM_FILE`: đọc `js/studio-3d-list.js` bằng `vm.runInNewContext`. File này tạo ở Task 2, nên test chạy được từ Task 2.
  - `glbAnimNames` và `glbMaxTexture` là hàm trợ giúp đọc header GLB. Cỡ ảnh PNG hoặc JPEG lấy từ bufferView của ảnh.
- [ ] **Step 5: Kiểm Chrome của test có WebGL2.** Chạy thử `ev("!!document.createElement('canvas').getContext('webgl2')")` trong một test tạm. Nếu ra `false`, thêm `'--enable-unsafe-swiftshader'` vào danh sách cờ ở `tests/integration.mjs:45`.
- [ ] **Step 6: Commit** `vendor/three/*`, `tools/build-three.mjs`, `img/studio/3d/robot.glb`, `img/studio/3d/LICENSE-robot.txt`, `tests/integration.mjs`.

### Task 2: Bảng khai báo và bạn nhảy rô-bốt trong khay

**Files:**
- Create: `js/studio-3d-list.js`
- Modify: `js/studio-items.js:33-38` (thêm rô-bốt), `index.html` (script), `sw.js` (FILES), `tests/integration.mjs` (`mini-studio-items`: số món 26 → 27)

**Interfaces:**
- Produces: global `STUDIO_3D: { [itemId: string]: { file: string, clip: string, v?: number, beats?: number, scale?: number, lift?: number } }`
  - `v` mặc định 1. `beats` là số nhịp của một vòng điệu nhảy, không bắt buộc.
  - `scale` mặc định 1, nhân thêm vào chiều cao tự đo.
  - `lift` là độ nâng chân, tính theo phần của chiều cao, mặc định 0.

- [ ] **Step 1: Sửa test `mini-studio-items`**
  - Đổi kỳ vọng thành 27 món.
  - Thêm `assert(STUDIO_ITEMS.some(i=>i.id==='buddy-robot' && i.group==='buddy'))`.
  - Thêm: mọi khoá của `STUDIO_3D` là id có thật trong `STUDIO_ITEMS` nhóm `buddy`.
- [ ] **Step 2: Chạy** `node tests/parallel.mjs 1 mini-studio-items`. Kết quả mong đợi: FAIL (26 món).
- [ ] **Step 3: Thêm rô-bốt và bảng khai báo**
  - `{id:'buddy-robot', group:'buddy', vi:'rô-bốt', en:'robot', ipa:'/ˈroʊbɑːt/', ic:'🤖', c:'#b9d3e8'}`.
  - `js/studio-3d-list.js` có `const STUDIO_3D = {'buddy-robot': {file:'robot.glb', clip:'Dance', v:1}};`, kèm chú thích tiếng Việt cách thêm nhân vật.
  - Nạp file trước `studio.js` trong `index.html`, thêm vào FILES của `sw.js`.
- [ ] **Step 4: Chạy** `mini-studio-items` và `studio-3d-files`. Kết quả mong đợi: PASS cả hai.
- [ ] **Step 5: Commit.**

### Task 3: Bộ máy `Buddy3D`

**Files:**
- Create: `js/studio-3d.js`, `js/studio-3d-boot.mjs`
- Modify: `index.html`, `sw.js` (FILES: hai file mới), `tests/integration.mjs` (test `mini-studio-3d-engine`)

**Interfaces:**
- Consumes: `STUDIO_3D` (Task 2), module `vendor/three/three-studio.mjs` (Task 1).
- Produces (global `Buddy3D`):
  - `supported(): boolean`: có WebGL2 và không bật `window.STUDIO_NO_3D`.
  - `lib(): Promise<{THREE, GLTFLoader, MeshoptDecoder} | null>`: chèn `<script type="module" src="js/studio-3d-boot.mjs">` một lần. File boot import gói three, gán vào `window.__studio3d`, rồi phát sự kiện `studio3d-lib`. Hàm trả `null` nếu lỗi hoặc quá 15 giây.
  - `load(id: string): Promise<boolean>`: tải `img/studio/3d/<file>?v=<v>`, dựng cảnh, đo chiều cao bằng `Box3` và đặt chân ở y=0, chọn điệu theo `clip` (không có thì lấy điệu đầu tiên). Hàm trả `false` nếu lỗi.
  - `ready(id): boolean`.
  - `render(id: string, w: number, h: number, t: number, beat: number): HTMLCanvasElement | null`: vẽ một khung vào canvas riêng, cỡ `w×h` (cạnh dài tối đa 512 px, giữ tỉ lệ). Trả `null` nếu chưa sẵn sàng, mất ngữ cảnh, hoặc `slow`.
  - `tick(now: number): void` và `slow: boolean`: đo khung/giây trong 3 giây đầu kể từ khung 3D đầu tiên. Trung bình < 20 thì `slow=true`.
  - `dispose(): void`.
  - `speed(id, beat): number`: hệ số tốc độ điệu nhảy.

- [ ] **Step 1: Viết test `mini-studio-3d-engine`** (viewport `ipad`, `STUDIO_NO_FACE=true`, mở Studio):
```js
assert(await ev(`Buddy3D.supported()`), 'Chrome test có WebGL2');
assert(await ev(`Buddy3D.load('buddy-robot')`), 'tải rô-bốt');
const px = await ev(`(()=>{ const c=Buddy3D.render('buddy-robot',200,300,1.2,0.5); const x=document.createElement('canvas'); x.width=200; x.height=300; const g=x.getContext('2d'); g.drawImage(c,0,0,200,300); const d=g.getImageData(0,0,200,300).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>20) n++; return n; })()`);
assert(px > 2000, 'rô-bốt có hình (điểm ảnh không trong suốt: ' + px + ')');
// nhịp: có beats thì một vòng = beats × beat; không có thì 0.5/beat, kẹp [0.6, 1.6]
eq(await ev(`STUDIO_3D['buddy-robot'].beats=8; Buddy3D.speed('buddy-robot',0.5).toFixed(3)`), await ev(`(Buddy3D.clipDur('buddy-robot')/(8*0.5)).toFixed(3)`), 'beats khớp nhịp');
eq(await ev(`delete STUDIO_3D['buddy-robot'].beats; Buddy3D.speed('buddy-robot',0.25)`), 1.6, 'nhạc rất nhanh: kẹp 1.6');
// đổi cỡ: canvas theo cỡ mới, không méo (Review Focus 5)
eq(await ev(`(()=>{ const c=Buddy3D.render('buddy-robot',300,200,1,0.5); return [c.width,c.height].join('x'); })()`), '512x341', 'cạnh dài 512, giữ tỉ lệ');
// mất ngữ cảnh (Review Focus 3)
eq(await ev(`Buddy3D._lose(); Buddy3D.render('buddy-robot',200,300,1,0.5)`), null, 'mất ngữ cảnh: không vẽ');
// chậm
eq(await ev(`Buddy3D._fakeFps(12); Buddy3D.slow`), true, 'dưới 20 khung/giây: lui về 2D');
await ev(`Buddy3D.dispose()`); eq(await ev(`Buddy3D.ready('buddy-robot')`), false, 'giải phóng');
eq(pageErrors.length, 0);
```
  - `clipDur(id)`, `_lose()` (gọi `WEBGL_lose_context.loseContext()`) và `_fakeFps(n)` là móc chỉ dùng cho test, đặt tên có `_`.
- [ ] **Step 2: Chạy** `node tests/parallel.mjs 1 mini-studio-3d-engine`. Kết quả mong đợi: FAIL (`Buddy3D is not defined`).
- [ ] **Step 3: Viết `js/studio-3d.js` và `js/studio-3d-boot.mjs`.**
  - Renderer: `alpha:true`, `antialias:true`, `preserveDrawingBuffer:true` để `drawImage` đọc được khung, `pixelRatio` 1.
  - Ánh sáng mềm: `HemisphereLight` cộng một `DirectionalLight` chiếu từ trên trái.
  - Bóng dưới chân: hình tròn mờ (`CircleGeometry` + `MeshBasicMaterial` trong suốt 0.25).
  - Camera nhìn ngang ngực, đúng khung cả nhân vật.
  - Thời gian điệu nhảy: `mixer.setTime(t * speed)`. Giảm chuyển động thì nhân thêm 0.5.
  - Nghe sự kiện `webglcontextlost` trên canvas: đánh dấu mất ngữ cảnh, `render` trả `null`.
  - Mỗi lần `load` có số thứ tự riêng. Lần tải nào xong mà không còn là lần mới nhất, hoặc xong sau `dispose`, thì vứt kết quả.
- [ ] **Step 4: Chạy lại.** Kết quả mong đợi: PASS. Xem ảnh `tests/out/`.
- [ ] **Step 5: Commit.**

### Task 4: Gắn vào Studio (vẽ, khay, dọn dẹp, giữ 8 mô hình)

**Files:**
- Modify: `js/studio.js:83` (`placeholder`), `js/studio.js:224-237` (`buddyRect`/`drawBuddy`), `js/studio.js:241` (`loop`: gọi `Buddy3D.tick`), `js/studio.js:405-407` (thoát: `Buddy3D.dispose()`), chỗ chọn món (gọi `Buddy3D.load`), `css/studio.css` (nhãn 3D), `tests/integration.mjs` (test `mini-studio-3d`)

**Interfaces:**
- Consumes: `Buddy3D` (Task 3), `STUDIO_3D` (Task 2).
- Produces: `Studio.buddy3D(): boolean`, nghĩa là khung đang vẽ bằng 3D. Test và phần quay clip dùng hàm này.

- [ ] **Step 1: Viết test `mini-studio-3d`** (viewport `ipad`, `ipadPortrait`, `phone`, `phoneLand`):
  - Chọn `buddy-robot`, đợi `Studio.buddy3D()` (8 giây). Vùng `buddyRect` trên canvas Studio khác hẳn khung chụp trước khi chọn (đếm điểm ảnh khác > 5%).
  - Ô rô-bốt trong khay có `.sd-3d`. Bạn nhảy nằm trong khung, không đè nút quay.
  - Quay 2 giây ra clip có thời lượng > 0 (dùng lại cách của `mini-studio-rec`).
  - `window.STUDIO_NO_3D=true` rồi mở lại: `Studio.buddy3D()===false`, bạn nhảy vẫn vẽ (2D hoặc ảnh), không có lỗi.
  - Rời Studio: `Buddy3D.ready('buddy-robot')===false`.
  - **Review Focus 1:** chọn rô-bốt, rồi ngay sau đó chọn `buddy-teddy`. Sau 3 giây `Studio.buddy3D()===false` và đang vẽ gấu 2D.
  - **Review Focus 2:** chọn rô-bốt rồi rời Studio sau 50 ms. Sau 2 giây `pageErrors.length===0`.
  - **Review Focus 4:** đổi đường dẫn để fetch `robot.glb` trả lỗi (`Buddy3D._base='img/studio/3d-missing/'`): bạn nhảy vẫn vẽ, không có `.sd-note` báo lỗi, `pageErrors` rỗng.
  - **Giữ 8 mô hình:** giả 10 id đã dùng trong `store('studio3dUsed')` cộng 10 mục giả trong cache Studio. Sau `Buddy3D.prune()` chỉ còn 8 mục `/img/studio/3d/*.glb`, đúng 8 mục mới dùng nhất. Mục cùng file nhưng khác `?v=` thì bị xoá.
- [ ] **Step 2: Chạy.** Kết quả mong đợi: FAIL.
- [ ] **Step 3: Gắn vào Studio.**
  - `drawBuddy`: nếu `STUDIO_3D[id]` có, `Buddy3D.supported()`, chưa `slow` và đã `ready`, thì `ctx.drawImage(Buddy3D.render(...), rect)`. Trong 300 ms đầu sau khi sẵn sàng, vẽ đè dần qua `globalAlpha`, hình 2D mờ đi.
  - Còn lại thì giữ đường 2D hiện có. Bạn chỉ có 3D, không có `STUDIO_CHARS`, thì dùng ảnh tạm và kiểu nhún cũ.
  - Chọn món bạn nhảy thì gọi `Buddy3D.load(id)`, không `await` trong vòng vẽ.
  - Ô trong khay: có nhãn nhỏ `<span class="sd-3d">3D</span>`.
    - Nếu có `img/studio/3d/<id>.webp` thì dùng ảnh đó.
    - Nếu không, khi mô hình tải xong thì chụp một khung `Buddy3D.render` vào ô (`refreshThumb`), rồi lưu vào `_cache[id]` làm ảnh tạm cho đường lui 2D.
  - Thêm `Buddy3D.prune()` (thuộc `js/studio-3d.js`): ghi lần dùng vào `store('studio3dUsed')`, xoá trong `caches.open(STUDIO_CACHE)` những GLB ngoài 8 id mới dùng nhất và những `?v=` cũ. Lấy tên `STUDIO_CACHE` từ một hằng chung trong `js/core.js` nếu chưa có.
- [ ] **Step 4: Chạy** `mini-studio-3d`, `mini-studio-rec`, `mini-studio-music`, `mini-studio-items`. Kết quả mong đợi: PASS. Xem ảnh chụp từng viewport.
- [ ] **Step 5: Commit.**

### Task 5: Hướng dẫn cho chủ dự án và tăng phiên bản

**Files:**
- Create: `img/studio/3d/README.md`
- Modify: `js/core.js:41` (`APP_VERSION` → `'2026-12-16 · 163'`), `sw.js` (`CACHE`), `TAI-LIEU-DU-AN.md` (một mục ngắn về bạn nhảy 3D)

- [ ] **Step 1: Viết README tiếng Việt**, các bước:
  1. Tạo ảnh nhân vật (Gemini), nhân vật đứng thẳng, dang tay.
  2. Meshy hoặc Tripo: dựng 3D từ ảnh → Rig (gắn khung xương) → chọn một điệu Dance → xuất **GLB**, hình dán 1024.
  3. File quá 5 MB thì thu nhỏ bằng `npx @gltf-transform/cli optimize in.glb out.glb --texture-size 1024 --compress meshopt`.
  4. Chép vào `img/studio/3d/`, thêm dòng vào `js/studio-3d-list.js`. Tên điệu xem trong báo lỗi của test `studio-3d-files`. Nhân vật mới thì thêm dòng vào `STUDIO_ITEMS`.
  5. Thay file cũ thì tăng `v`.
  6. Chạy `node tests/parallel.mjs 1 studio-3d`.
  7. Giấy phép: dùng gói cho phép dùng trong sản phẩm, không làm nhân vật có bản quyền.
- [ ] **Step 2: Tăng phiên bản, chạy** `node tests/parallel.mjs 1 studio-3d`. Kết quả mong đợi: PASS.
- [ ] **Step 3: Commit.** Sau đó chạy toàn bộ test một lần trên bản tách riêng (QUY-TAC §7) rồi push.
