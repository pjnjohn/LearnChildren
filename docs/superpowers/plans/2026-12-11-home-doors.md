# Màn hình chính dạng "cửa" lớn – kế hoạch thực hiện

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Màn chính chỉ còn 🎯 Nhiệm vụ hôm nay (3 ô) và 5 cửa lớn. Bấm cửa thì mở trang nhóm, tối đa 6 ô to. Bố mẹ sắp xếp được cửa và trò trong trang bố mẹ.

**Architecture:** File mới `js/home.js` giữ cách chia mặc định (`DOORS`) và cách xếp riêng của từng bé (`store 'homeLayout'`). File này chỉ đưa ra hàm thuần: `homeLayout()`, `doorOf(id)`, `doorGames(doorId)`. `main.js` vẽ màn chính và trang nhóm từ các hàm này. `parent.js` vẽ phần bật/tắt và sắp xếp. Quest chọn trò theo `quest` slot của cửa.

**Tech Stack:** HTML/CSS/JS thuần (PWA chạy trên iPad Safari, offline). Kiểm thử bằng `node tests/integration.mjs <lọc>` (Chrome headless).

**Spec:** `docs/superpowers/specs/2026-12-11-home-doors-design.md`

## Global Constraints
- Không đổi nội dung hay cách chơi của trò nào. Không bỏ trò nào. `settings.enabled` vẫn dùng như cũ.
- Màn chính không phải cuộn trên iPad 1024×768.
- Emoji chỉ dùng Unicode ≤ 11 (test `emoji-old-ipad`).
- File JS/CSS mới phải có trong `index.html` và `FILES` của `sw.js`; tăng `CACHE` trong `sw.js` và `APP_VERSION` trong `js/core.js` (bản 57).
- Khoá lưu mới của từng bé (`homeLayout`, `lastPlayed`) thêm vào `KID_KEYS` trong `js/core.js`.

## Review Focus
1. Cách xếp đã lưu nhắc tới id trò không còn tồn tại, hoặc thiếu trò mới → bỏ id lạ, trò mới vào cửa mặc định (Task 1 test).
2. Bố mẹ tắt hết trò của 1 cửa / bé ở lớp không có trò nào trong cửa → cửa ẩn; còn đúng 1 trò → bấm cửa mở thẳng trò (Task 2 test).
3. Đổi lớp, đổi bé, đổi ngôn ngữ khi đang ở trang nhóm → vẽ lại trang nhóm đúng, không lỗi (Task 2 test).
4. Thoát trò bằng nút 🏠 hoặc nút "Về" trong rương (`goHome`) → về trang nhóm vừa mở; ⬅️ ở trang nhóm → màn chính (Task 2 test).
5. Điện thoại nhỏ (375×667) trang bố mẹ phần sắp xếp không tràn ngang (Task 4: chạy `popup-ui`).

---

### Task 1: Cách chia cửa và cách xếp của từng bé (`js/home.js`)

**Files:**
- Create: `js/home.js` (nạp ngay trước `js/main.js` trong `index.html`; thêm vào `FILES` của `sw.js`)
- Modify: `js/core.js` (`KID_KEYS` thêm `'homeLayout','lastPlayed'`)
- Test: `tests/integration.mjs` (test mới `home-layout:`)

**Interfaces:**
- Produces:
  - `DOORS`: mảng `{id, ic, vi, en, c, quest, ids}`, theo đúng thứ tự sau:
    - `words` 🔤 "Chữ và số" / "Letters & numbers", quest `'learn'`, ids `['math','viet','count','letters','trace','clock']`
    - `explore` 🌍 "Khám phá" / "Discover", quest `'learn'`, ids `['english','science','animals','life']`
    - `create` 🎨 "Vẽ và truyện" / "Art & stories", quest `'create'`, ids `['color','numpaint','dots','music','stories','bedtime']`
    - `play` 🧩 "Trò chơi" / "Games", quest `'play'`, ids `['memory','puzzle','sort','shapes','compare']`
    - `mini` 🎪 "Đóng vai" / "Pretend play", quest `null`, ids `['place','cook','clean','dance','design']`
    - Màu `c` giữ tông dịu: `#5c9bd5`, `#5aa17a`, `#a77bc0`, `#d9925b`, `#b48fb4`.
  - `homeLayout() -> [{...door, ids:[...], custom:boolean}]`: theo thứ tự cửa của bé. `ids` là mọi trò có trong `GAMES`, kể cả trò đang tắt và trò ngoài lớp của bé. `custom` = bố mẹ đã tự xếp thứ tự trò trong cửa này.
  - `saveHomeLayout(L | null)`: lưu `{doors:[doorId...], ids:{doorId:[gameId...]}, custom:[doorId...]}` vào `store 'homeLayout'`; `null` = về mặc định.
  - `doorOf(gameId) -> doorId`
  - `doorGames(doorId) -> gameId[]`: trò hiện cho bé, đã lọc qua `availGames()`.
    - Nếu cửa không `custom`: trò trong `lastPlayed` xếp đầu (gần nhất trước), còn lại giữ thứ tự của cửa.
  - `markPlayed(gameId)`: ghi `store 'lastPlayed'[id]=Date.now()`.
- Bỏ `HOME_GROUPS` và `groupOf` trong `main.js`. Mọi chỗ đang dùng hai tên này chuyển sang `DOORS` / `doorOf`, gồm cả tips trong `js/parent.js` (khoảng dòng 334: trò "học" = các cửa có `quest==='learn'`).

- [ ] **Step 1: Viết test `home-layout: cửa mặc định, cách xếp lưu riêng, bỏ id lạ, trò mới vào cửa mặc định`**

Các khẳng định (chạy trong trang bằng `ev`):

```js
eq(DOORS.map(d=>d.id).join(), 'words,explore,create,play,mini');
// mọi trò trong ORDER nằm đúng 1 cửa
eq(ORDER.filter(id=>GAMES[id]).every(id=>homeLayout().filter(d=>d.ids.includes(id)).length===1), true);
saveHomeLayout({doors:['mini','play','words','explore','create'], ids:{play:['puzzle','memory','zz']}, custom:['play']});
eq(homeLayout()[0].id, 'mini');
eq(homeLayout().find(d=>d.id==='play').ids.slice(0,2).join(), 'puzzle,memory');   // giữ thứ tự bố mẹ
eq(homeLayout().find(d=>d.id==='play').ids.includes('zz'), false);                // bỏ id lạ
eq(homeLayout().find(d=>d.id==='play').ids.includes('sort'), true);               // trò thiếu → cửa mặc định
// chuyển trò sang cửa khác
saveHomeLayout({ids:{mini:['place','cook','clean','dance','design','memory']}, custom:['mini']}); eq(doorOf('memory'), 'mini');
// bé khác có cách xếp riêng
switchKid(otherKid); eq(homeLayout()[0].id, 'words');
saveHomeLayout(null); eq(homeLayout().map(d=>d.id).join(), 'words,explore,create,play,mini');
```

- [ ] **Step 2: Chạy `node tests/integration.mjs home-layout`** → FAIL (`DOORS is not defined`).
- [ ] **Step 3: Viết `js/home.js` theo Interfaces.** Chuyển trò sang cửa khác: một id chỉ nằm ở 1 cửa, cửa xuất hiện sau trong `ids` của bản lưu thắng. Sửa `core.js`, `index.html`, `sw.js`. Sửa `main.js` và `parent.js` để không còn chỗ nào dùng `HOME_GROUPS`/`groupOf`.
- [ ] **Step 4: Chạy `node tests/integration.mjs home-layout`** → PASS. Chạy `node tests/integration.mjs files` → PASS.
- [ ] **Step 5: Commit** `feat: cách chia cửa màn hình chính và cách xếp riêng từng bé`

### Task 2: Màn chính 5 cửa + trang nhóm (`js/main.js`, `css/app.css`)

**Files:**
- Modify: `js/main.js` (`renderHome`, `openGame`, `goHome`, mới `openDoor`), `css/app.css`, `js/clean.js` (ic `🛁`), `js/design.js` (ic `🏠`)
- Test: `tests/integration.mjs` (test mới `home-doors:`; sửa `boot:` vì không còn đủ ô trò ở màn chính; sửa `mini:` vì tìm mục "Mini game")

**Interfaces:**
- Consumes: `homeLayout()`, `doorGames()`, `markPlayed()`, `doorOf()` (Task 1)
- Produces:
  - `openDoor(doorId)`: vẽ trang nhóm vào `#tiles`.
    - Gồm nút `.door-back` ⬅️, tiêu đề cửa, lưới `.dgrid` các `.tile`. Trò đang là nhiệm vụ hôm nay có thêm `.qmark` 🎯.
    - Đặt biến `currentDoor=doorId`.
    - Đọc tên cửa, rồi đọc "Bé chọn một trò nhé!" / "Pick a game!".
    - Nếu `doorGames(doorId).length===1` thì gọi thẳng `openGame(id)`.
  - `renderHome()`:
    - `currentDoor` có giá trị và cửa đó còn ≥2 trò → gọi `openDoor(currentDoor)`.
    - Ngược lại: vẽ phần nhiệm vụ như cũ (`.quest-sec`), rồi `.doors` gồm các `.door` (`data-id`) cho cửa có ≥1 trò, theo thứ tự `homeLayout()`.
  - `.door-back`: `currentDoor=null; renderHome()`.
  - `openGame(id)`: thêm `markPlayed(id)`. Khi mở từ nhiệm vụ hôm nay thì đặt `currentDoor=doorOf(id)`.
  - `goHome`: giữ `currentDoor`, nên quay về đúng trang nhóm.
- Cỡ:
  - `.door`: lưới 2 cột trên iPad ngang; cửa thứ 5 nằm giữa (`grid-column:1/-1; justify-self:center; width:50%`). Chiều cao sao cho nhiệm vụ + 5 cửa vừa 768px. Biểu tượng khoảng 9vh, chữ khoảng 3.4vh.
  - `.dgrid`: 3 cột khi rộng ≥ 700px, ngược lại 2 cột; `.tile` cao tối thiểu 150px trên iPad, 120px trên điện thoại.

- [ ] **Step 1: Viết test `home-doors: màn chính 5 cửa vừa 1 màn, trang nhóm ≤ 6 ô to, 🏠 về trang nhóm, cửa rỗng ẩn, cửa 1 trò mở thẳng`**

Các khẳng định, chạy ở `ipad` và `phoneSE`:
- `#tiles .door` có đúng 5 ô.
- iPad: `#tiles.scrollHeight <= #tiles.clientHeight + 2`.
- Bấm `.door[data-id="play"]`: có `.dgrid .tile` (≤ 6), `.door-back`; mỗi `.tile` cao ≥ 150 (iPad) hoặc ≥ 110 (phoneSE).
- Bấm ô `Lật thẻ`, rồi bấm `#back` → lại thấy `.dgrid` có `Lật thẻ`, và `Lật thẻ` đứng đầu.
- Bấm `.door-back` → `.door` 5 ô.
- `settings.enabled` tắt mọi trò của `explore` → `renderHome()` → 4 cửa, không có `data-id="explore"`.
- Chỉ bật `english` trong `explore` → bấm cửa `explore` → `currentGame==='english'`.
- Ở trang nhóm, đổi `setLang('en')` → tiêu đề trang nhóm là tiếng Anh, không lỗi JS.
- `pageErrors.length===0`.

- [ ] **Step 2: Chạy `node tests/integration.mjs home-doors`** → FAIL.
- [ ] **Step 3: Sửa `renderHome`, thêm `openDoor`, CSS.** Đổi biểu tượng `GAMES.clean.ic='🛁'`, `GAMES.design.ic='🏠'`. Sửa test `boot:` thành "mọi trò hiện ở đúng 1 cửa". Sửa test `mini:` để tìm trò qua `doorGames('mini')`.
- [ ] **Step 4: Chạy `node tests/integration.mjs home-doors`, `node tests/integration.mjs boot`, `node tests/integration.mjs mini`, `node tests/integration.mjs games@`** → PASS.
- [ ] **Step 5: Commit** `feat: màn hình chính 5 cửa lớn, trang nhóm ô to`

### Task 3: Nhiệm vụ hôm nay theo cửa (`js/main.js`)

**Files:**
- Modify: `js/main.js` (`todayPicks`, `questPicks`)
- Test: `tests/integration.mjs` (test mới `home-quest:`; chạy lại các test có "quest")

**Interfaces:**
- Consumes: `DOORS[].quest`, `doorOf()`
- Produces: `todayPicks(avail)`. Gom trò theo `quest` slot theo thứ tự `'learn','create','play'`, mỗi slot 1 trò, dùng cùng bộ sinh số theo ngày như hiện nay. Cửa có `quest:null` không góp trò nào.

- [ ] **Step 1: Viết test `home-quest: 3 nhiệm vụ = 1 học + 1 vẽ/truyện + 1 trò chơi, không có trò đóng vai, chuyển trò sang cửa khác vẫn đúng slot của cửa mới`**

```js
const ids=questPicks(); eq(ids.length,3);
eq(ids.map(id=>DOORS.find(d=>d.id===doorOf(id)).quest).join(), 'learn,create,play');
```

- [ ] **Step 2: Chạy test** → FAIL nếu `todayPicks` còn dùng nhóm cũ.
- [ ] **Step 3: Sửa `todayPicks(avail)`; cập nhật lời gọi.**
- [ ] **Step 4: Chạy `node tests/integration.mjs quest` và `node tests/integration.mjs home-quest`** → PASS.
- [ ] **Step 5: Commit** `feat: nhiệm vụ hôm nay chọn theo cửa`

### Task 4: Trang bố mẹ – bật/tắt và sắp xếp theo cửa (`js/parent.js`)

**Files:**
- Modify: `js/parent.js` (mục "🎮 Trò chơi hiện cho bé", khoảng dòng 103–116), `css/app.css`
- Test: `tests/integration.mjs` (test mới `home-arrange:`)

**Interfaces:**
- Consumes: `homeLayout()`, `saveHomeLayout()` (Task 1)
- Produces:
  - Mỗi cửa có một khối `.harr-door` (`data-id`): tiêu đề cửa, nút `.harr-up` / `.harr-down`, rồi danh sách trò.
  - Mỗi trò là một `.harr-game` (`data-id`) gồm: nút bật/tắt cũ `.gtog` (giữ class để test cũ chạy), `.harr-up`, `.harr-down`, và `select.harr-move` liệt kê 5 cửa.
  - Nút `.harr-reset` "↺ Về mặc định".
  - Sau mỗi thao tác: `saveHomeLayout(...)`, rồi vẽ lại mục này. Khi đổi thứ tự trò trong cửa thì thêm cửa đó vào `custom`.
  - **Kéo thả** (người dùng yêu cầu thêm, làm song song với nút ⬆️⬇️):
    - Mỗi `.harr-door` và `.harr-game` có tay nắm `.harr-grip` ☰ (`touch-action:none`). Chỉ kéo từ tay nắm, để không đụng thao tác cuộn trang và chạm bật/tắt.
    - Kéo dùng hàm `draggable()` có sẵn trong `js/core.js`. Khi thả, tìm chỗ thả bằng `document.elementFromPoint`.
    - Kéo cửa: thả lên cửa khác → chèn trước cửa đó nếu điểm thả ở nửa trên, sau nếu ở nửa dưới.
    - Kéo trò: thả lên trò khác → chèn trước/sau trò đó theo nửa trên/dưới, kể cả khi trò kia ở cửa khác (chuyển cửa luôn). Thả vào khoảng trống của một cửa → thêm vào cuối cửa đó.
    - Trong lúc kéo, chỗ sẽ thả sáng lên (`.harr-over`). Thả ra ngoài thì không đổi gì.
  - Chữ gợi ý: "Chạm để bật / tắt. Kéo ☰ hoặc bấm ⬆️⬇️ để đổi chỗ, kéo trò sang cửa khác để chuyển. Bé thấy thứ tự này ở màn hình chính."

- [ ] **Step 1: Viết test `home-arrange: bố mẹ đổi thứ tự cửa, thứ tự trò, chuyển trò sang cửa khác, về mặc định; điện thoại nhỏ không tràn`**
  - Bấm `.harr-door[data-id="mini"] .harr-up` 4 lần → `homeLayout()[0].id==='mini'`; màn chính: `.door` đầu tiên có `data-id="mini"`.
  - Bấm `.harr-game[data-id="puzzle"] .harr-up` → trong `homeLayout()`, `puzzle` đứng trước trò vốn đứng trước nó.
  - Mở trang nhóm `play`: thứ tự `.tile` đúng như `homeLayout()`, không đưa trò vừa chơi lên đầu.
  - Đổi `select.harr-move` của `memory` sang `mini` → `doorOf('memory')==='mini'`.
  - Kéo thả (bằng `Mini.autoDrag(grip, {x,y})`):
    - Kéo ☰ của cửa `create` thả lên nửa trên của cửa `words` → `homeLayout().map(d=>d.id).indexOf('create') < indexOf('words')`.
    - Kéo ☰ của trò `sort` thả lên nửa trên `.harr-game[data-id="place"]` → `doorOf('sort')==='mini'` và `sort` đứng ngay trước `place`.
    - Kéo ☰ của trò `dots` thả ra ngoài trang → bố cục không đổi.
  - Bấm `.harr-reset` → `homeLayout().map(d=>d.id).join()==='words,explore,create,play,mini'`.
  - `phoneSE`: không phần tử nào trong `.ppane:not([hidden])` có `right > innerWidth+2`.
- [ ] **Step 2: Chạy `node tests/integration.mjs home-arrange`** → FAIL.
- [ ] **Step 3: Sửa `parent.js` + CSS** (nút ⬆️⬇️ 40×40px, `select` có `max-width:100%`).
- [ ] **Step 4: Chạy `node tests/integration.mjs home-arrange` và `node tests/integration.mjs popup-ui`** → PASS.
- [ ] **Step 5: Commit** `feat: bố mẹ sắp xếp cửa và trò (kéo thả + nút mũi tên)`

### Task 5: Hoàn tất bản 57

**Files:**
- Modify: `js/core.js` (`APP_VERSION` = `'2026-12-11 · 57'`), `sw.js` (`CACHE` tăng 1), `docs/TINH-NANG.md` (mục A: thêm dòng "Màn hình chính 5 cửa"; mục D2 đổi tên thành "🎪 Đóng vai")

- [ ] **Step 1: Chạy toàn bộ `node tests/integration.mjs`** (khoảng 40 phút, chạy nền) → `0 lỗi`.
- [ ] **Step 2: Chụp màn hình (iPad sáng, iPad tối, điện thoại) màn chính và 1 trang nhóm.** Tự xem: ô to, không đè, màu dịu.
- [ ] **Step 3: Commit** `Bản 57: màn hình chính 5 cửa lớn, trang nhóm ô to, bố mẹ sắp xếp cửa và trò`
