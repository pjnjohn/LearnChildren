# Lượt chơi — Bước 1: Nền tảng (lượt, rương, sticker, lớp tò mò) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mọi trò có điểm kết thúc rõ ràng sẽ chơi theo lượt ngắn, có thanh tiến độ, và hết lượt thì mở rương. Sticker chỉ đến từ rương: 3 lượt = 1 sticker, tối đa 3 sticker/ngày. Không còn bảng nào bật lên giữa lượt.

**Architecture:** Một file mới `js/reward.js` giữ trạng thái rương theo từng bé (logic thuần + màn rương). `quiz()` trong `js/core.js` được thêm thanh tiến độ, đếm lượt, câu bí ẩn và gợi ý khi lưỡng lự. Các trò không dùng `quiz()` gọi `Reward.round()` khi xong một lượt.

**Tech Stack:** HTML/CSS/JS thuần (không build), service worker offline, test tích hợp `tests/integration.mjs` (Chrome headless qua DevTools Protocol).

**Spec:** `docs/superpowers/specs/2026-12-10-luot-choi-thu-vi-design.md` (mục 5.1, 5.3, 5.4, 5.7, và bước 1 ở 5.6). Các kiểu câu mới (5.2), làm dày nội dung (5.5) và tạo giọng đọc là các plan sau.

## Global Constraints

- Độ dài lượt: mầm non **5** câu, lớp 1–2 **6**, lớp 3 trở lên **8**.
- **3 lượt = 1 sticker**, tối đa **3 sticker/ngày/bé**. Khi đã đủ trong ngày, thanh dừng ở mức "đầy", không tích quá 1 sticker. Hôm sau, lượt đầu tiên ra sticker ngay.
- Không có `.pop` nào bật lên **giữa lượt**. Màn rương chỉ hiện sau câu cuối của lượt.
- Sao vẫn +1 cho mỗi câu đúng. Câu bí ẩn đúng thì thêm +1.
- Gợi ý khi lưỡng lự: **8 giây** không chạm. Chỉ vào khu vực trả lời, **không** chỉ đáp án.
- Không mất sticker, sao hay tranh đã có. Sticker cũ = điểm xuất phát.
- Mọi file JS mới phải có trong `index.html` **và** `FILES` của `sw.js`. Phát hành thì tăng `APP_VERSION` (`js/core.js`) và `CACHE` (`sw.js`).
- Song ngữ: mọi chữ mới dùng `tr('…','…')`.
- Hiệu ứng chỉ dùng `transform`/`opacity`. Tôn trọng `@media (prefers-reduced-motion: reduce)`.
- Nút cho bé bấm cao **≥ 52px** trên iPad và điện thoại.
- Làm trên nhánh `feat/luot-choi`. **Không push** khi bố mẹ chưa đồng ý (push lên `main` = phát hành cho bé).

## Review Focus

1. **Bé thoát giữa lượt** (về nhà, đổi tab, đổi lớp): không có rương ma, không lỗi, không cộng lượt. Lượt mới bắt đầu từ 0. → test ở Task 3.
2. **Chạm liên tục vào rương / nút**: chỉ được 1 sticker cho mỗi lần mở. → test ở Task 2.
3. **Đã đủ 100 sticker**: rương ra bất ngờ, không hiện `undefined`, không lỗi. → test ở Task 1.
4. **Nhiều bé trên một máy**: rương và số sticker trong ngày là riêng của từng bé. → test ở Task 1.
5. **Qua ngày mới** (để máy qua đêm, mở lại): giới hạn ngày được đặt lại, sticker "để dành" ra ngay. → test ở Task 1.

---

### Task 0: Nhánh làm việc + chốt bản sửa chống lặp

Working tree hiện có bản sửa chống lặp chưa commit: `js/core.js` (`QHIST`, `smartPick(o,lvl,h,retry)`), `js/grade.js` (`group: q => q.topic`), `js/memory.js` (`lastCat`), `sw.js` (v39), `APP_VERSION` 36. Ngoài ra có file spec và file plan này.

**Files:**
- Test: `tests/integration.mjs` (thêm test sau test `quiz:`)

- [ ] **Step 1:** `git checkout -b feat/luot-choi`
- [ ] **Step 2: Thêm test `quiz: không lặp câu sát nhau, không lặp chủ đề liền nhau`.** Trong trình duyệt, gọi `smartPick` 600 lần với bộ giả 5 phần tử, mỗi lần đẩy kết quả vào `h.keys` như `quiz()` làm. Assert:
  - không key nào trùng trong 3 lượt trước;
  - với bộ 120 phần tử / 12 chủ đề có `group`: không có 2 chủ đề liền nhau.
  - Dùng `currentGame='t'` và `stats.known={}`.
- [ ] **Step 3:** `node tests/integration.mjs quiz`. Expected: 2 đạt.
- [ ] **Step 4: Commit** spec, plan, bản sửa chống lặp và test, message `Chống lặp câu & chủ đề sát nhau; thiết kế lượt chơi`.

### Task 1: `js/reward.js` — trạng thái rương & sticker (logic, chưa có giao diện)

**Files:**
- Create: `js/reward.js`
- Modify:
  - `js/core.js`: `KID_KEYS` thêm `'chest'`; `addStar()` bỏ lời gọi `checkSticker()`.
  - `js/stickers.js`: `stickerCount()` chỉ trả về `stickerSeen`; xoá `checkSticker()`.
  - `index.html`, `sw.js`: nạp `js/reward.js` ngay sau `js/stickers.js`.
- Test: `tests/integration.mjs`: thay test `stickers:` hiện có.

**Interfaces:**
- Produces:
  - `Reward.NEED = 3`
  - `Reward.DAILY = 3`
  - `Reward.state() → {fill:number, day:string, today:number}`. Lưu ở `store` khoá `'chest'`, riêng từng bé. Nếu `day !== todayKey()` thì `today` = 0.
  - `Reward.grant() → {sticker:string|null, fill:number, capped:boolean, full:boolean}`. Ghi nhận 1 lượt xong:
    - `fill = min(NEED, fill+1)`.
    - Nếu `fill===NEED && today<DAILY && stickerSeen<REWARD_STK.length`: `stickerSeen++`, `today++`, `fill=0`, trả về sticker `REWARD_STK[stickerSeen-1]`.
    - Ngược lại `sticker=null`. `capped = (fill===NEED && today>=DAILY)`. `full = stickerSeen>=REWARD_STK.length`.
  - `Reward.roundsToNext() → number`: số lượt còn thiếu (`NEED - fill`), ít nhất 1 nếu đang bị giới hạn ngày.
  - `Reward.migrate()`: chạy 1 lần lúc nạp, khi chưa có khoá `'chest'`. Đặt `stickerSeen = max(stickerSeen, số sticker tính theo sao bằng starsForStickers cũ)`, rồi lưu `{fill:0, day:todayKey(), today:0}`. Giữ `starsForStickers`/`stickerCost` chỉ để làm việc này.

- [ ] **Step 1: Viết test `stickers: 3 lượt = 1 sticker, tối đa 3/ngày, giữ sticker cũ, mỗi bé riêng`.** Trong trình duyệt:
  - Bắt đầu từ `store.set('stickerSeen',0); store.set('chest',{fill:0,day:todayKey(),today:0})`. Gọi `Reward.grant()` 3 lần → chỉ lần thứ 3 có `sticker === REWARD_STK[0]`, và `stickerSeen === 1`.
  - Gọi thêm 9 lần → tổng `stickerSeen === 3`, lần cuối `capped === true`, `state().fill === 3`.
  - Giả qua ngày: `store.set('chest',{...state(), day:'2000-01-01'})`, rồi `grant()` 1 lần → ra sticker ngay, `stickerSeen === 4`.
  - Đủ sổ: `store.set('stickerSeen', REWARD_STK.length)`, gọi `grant()` 3 lần → `sticker===null`, `full===true`, không lỗi.
  - Chuyển đổi: xoá khoá `'chest'`, `stickerSeen=0`, `stars=40`, `Reward.migrate()` → `stickerSeen === 10`.
  - Mỗi bé riêng: tạo bé thứ 2 giống cách test `kids:` làm. `grant()` ở bé 2 không đổi `state()` của bé 1.
  - Giữ các assert cũ: sticker không trùng, có ≥ 80 sticker.
  - Thêm 1 assert: sau khi gọi `addStar()` 10 lần thì `document.querySelector('.newstk')` là `null`.
- [ ] **Step 2:** `node tests/integration.mjs stickers`. Expected: FAIL (`Reward is not defined`).
- [ ] **Step 3:** Cài đặt `Reward` theo Interfaces; sửa `core.js`, `stickers.js`, `index.html`, `sw.js`.
- [ ] **Step 4:** `node tests/integration.mjs stickers` và `node tests/integration.mjs files`. Expected: tất cả đạt.
- [ ] **Step 5: Commit** `Rương phần thưởng: 3 lượt = 1 sticker, tối đa 3/ngày; bỏ bảng sticker bật giữa chừng`.

### Task 2: Màn rương cuối lượt

**Files:**
- Modify:
  - `js/reward.js`: thêm `Reward.showChest`.
  - `js/stickers.js`: dòng gợi ý trong sổ đổi thành `tr(\`Còn ${n} lượt nữa là có sticker mới!\`, \`${n} more rounds for a new sticker!\`)`, với `n = Reward.roundsToNext()`.
  - `css/app.css`: `.chest`, `.chestmeter`, `.chestbtns`, và hiệu ứng rung / bung nắp.
- Test: `tests/integration.mjs`: thay test `ui: nút "Xem sổ / Chơi tiếp"`.

**Interfaces:**
- Consumes: `Reward.grant()`, `openStickerBook()`.
- Produces: `Reward.showChest(stage:HTMLElement, {again:()=>void, home:()=>void}) → void`.
  - Phủ một lớp `.chestwrap` lên `stage` (không phải `.pop` trên `document.body`).
  - Rương rung. Lần chạm đầu tiên vào `.chest` thì gọi `Reward.grant()` **đúng một lần**, rồi hiện kết quả:
    - Có sticker: sticker to + `tr('Sticker mới!','New sticker!')` + nút "📒 Xem sổ".
    - Chưa có: pháo hoa / linh vật nhảy + thanh `.chestmeter` (NEED ô).
  - Câu nói, mỗi câu dùng `tr()`:
    - Có sticker: `'Bé được một sticker mới!'`
    - Chưa đủ: `` `Còn ${n} lượt nữa là có sticker!` ``
    - Bị giới hạn ngày: `'Mai bé quay lại nhận sticker tiếp nhé!'`
    - Đủ sổ: `'Bé đã sưu tập đủ sticker rồi, giỏi quá!'`
  - Sau khi mở thì hiện 2 nút `.btn`: `tr('🔁 Chơi lượt nữa','🔁 Play again')` → `again()`, và `tr('🏠 Về','🏠 Home')` → `home()`.

- [ ] **Step 1: Viết test `ui: màn rương — nút đủ to, chạm nhiều lần chỉ 1 sticker`.** Với `ipad` và `phone`:
  - `store.set('chest',{fill:2,day:todayKey(),today:0})`, `s0 = store.get('stickerSeen',0)`.
  - Gọi `Reward.showChest($('#stage'),{again(){window.__again=1},home(){}})`, rồi click `.chest` 5 lần liền.
  - Assert `stickerSeen === s0+1`.
  - Assert có 2 `.chestwrap .btn` (cộng nút "Xem sổ" nếu có), mỗi nút cao ≥ 52.
  - Click nút "Chơi lượt nữa" → `window.__again === 1` và `.chestwrap` đã bị gỡ.
- [ ] **Step 2:** `node tests/integration.mjs ui`. Expected: FAIL.
- [ ] **Step 3:** Cài đặt `showChest`, viết CSS, sửa dòng gợi ý trong sổ.
- [ ] **Step 4:** `node tests/integration.mjs ui`. Expected: đạt.
- [ ] **Step 5: Commit** `Màn rương cuối lượt`.

### Task 3: Lượt chơi trong `quiz()` + thanh tiến độ

**Files:**
- Modify:
  - `js/core.js` (`quiz()`): đếm câu đã xong, thêm `.trail`, gọi `Reward.showChest` khi đủ lượt.
  - `css/app.css`: `.trail` (đường đi, linh vật tiến từng bước, rương ở cuối).
- Test: `tests/integration.mjs`.

**Interfaces:**
- Consumes: `Reward.showChest`, `settings.level`, `goHome()`.
- Produces:
  - `roundLen(level=settings.level) → number`: `'mn'` → 5; `1`, `2` → 6; còn lại → 8.
  - `quiz(area, o)` nhận thêm `o.roundLen` (mặc định `roundLen()`).
  - Một câu "xong" khi trả lời đúng. Câu hỏi lại (retry) cũng tính.
  - Khi xong câu thứ `roundLen`: không gọi `round()` nữa mà gọi `Reward.showChest(area, {again: bắt đầu lượt mới, home: goHome})`.
  - Lượt mới: số câu về 0, giữ `lvl`, giữ `h` (chống lặp), giữ `retry`.
  - Tất cả hẹn giờ dùng `later()`, để thoát giữa lượt thì không có rương ma.

- [ ] **Step 1: Viết test `quiz: hết lượt mới có rương, không bật bảng giữa lượt`.**
  - Đặt cấp độ `mn` (cách test `kids:` làm), mở `count`.
  - Mỗi câu bấm đáp án đúng. Lấy đáp án đúng qua một móc test: `quiz` gán `area.__target` = câu hiện tại, và đáp án đúng là nút có `.textContent == area.__target.n`.
  - Sau mỗi câu 1–4: assert không có `.chestwrap` và không có `.pop`. Assert `.trail` có số bước đã đi = số câu đã xong.
  - Sau câu 5: assert có `.chestwrap`.
  - Bấm "Chơi lượt nữa" → `.trail` về 0, có câu mới.
  - Thoát giữa lượt: làm 2 câu, gọi `goHome()`, chờ 3 giây → không có `.chestwrap`, không có lỗi trong console.
  - Mở lại `count` → `.trail` ở 0.
- [ ] **Step 2:** `node tests/integration.mjs quiz`. Expected: FAIL.
- [ ] **Step 3:** Cài đặt trong `quiz()`. Sửa test `quiz:` cũ (đếm sao) nếu chạm vào màn rương: test đó dùng ≤ 8 vòng ở cấp `mn` nên có thể gặp rương. Khi gặp `.chestwrap` thì bấm "Chơi lượt nữa".
- [ ] **Step 4:** `node tests/integration.mjs quiz` và `node tests/integration.mjs games`. Expected: tất cả đạt (không tràn ngang ở cả 4 khổ màn hình).
- [ ] **Step 5: Commit** `Học theo lượt ngắn có thanh tiến độ`.

### Task 4: Lớp tò mò trong `quiz()`

**Files:**
- Modify:
  - `js/core.js` (`quiz()`, `Mascot`): thêm `Mascot.point(target:HTMLElement)`.
  - `js/grade.js` (`renderChoice`): đáp án là emoji thì bọc trong `<span class="emo ${animOf(x,'a-jelly')}">`.
  - `css/app.css`: `.mystery`, `.reveal`, `.hintpulse`, khối `@media (prefers-reduced-motion: reduce)` tắt animation vô hạn.
- Test: `tests/integration.mjs`.

**Interfaces:**
- Produces:
  - **Câu bí ẩn**: mỗi lượt chọn ngẫu nhiên 1 vị trí trong `[1, roundLen-2]`. Câu đó:
    - thêm lớp `.mystery` vào prompt, có ⭐ vàng;
    - prompt bắt đầu bị che và mở dần bằng `.reveal` (CSS, khoảng 1,2s);
    - đúng ngay lần đầu thì gọi `addStar()` thêm một lần.
  - **Gợi ý khi lưỡng lự**: 8000ms từ lúc câu hiện ra mà không có lần chạm nào trong `area`:
    - `Mascot.point(choices)` và thêm `.hintpulse` vào **khung** đáp án (`choices`), không phải vào nút đúng;
    - đọc lại `o.askText(target)`;
    - mỗi câu gợi ý tối đa 2 lần;
    - hẹn giờ dùng `later()`.
  - **Chạm để qua nhanh**: sau khi bé trả lời đúng, chạm vào bất kỳ đâu trong `area` thì sang câu tiếp ngay (gọi `stopSpeech()`), không cần nghe hết lời khen.
    - Bỏ qua các lần chạm trong **400ms** đầu sau khi chọn đúng, để chạm đúp không nhảy câu ngoài ý muốn.
    - Chỉ có tác dụng một lần, và lời đọc tự kết thúc cũng không làm sang câu 2 lần.
    - Nếu đó là câu cuối của lượt thì sang thẳng màn rương.

- [ ] **Step 1: Viết test `quiz: câu bí ẩn & gợi ý khi lưỡng lự`.**
  - Mở `count` ở cấp `mn`. Trả lời đúng hết 5 câu và đếm sao → sao tăng đúng 6 (5 + 1 câu bí ẩn), có đúng 1 câu từng mang `.mystery`.
  - Ở câu mới, chờ 8,5s không chạm → `.choices.hintpulse` có mặt, và không nút `.choice` nào mang `.hintpulse`.
  - Chạm để qua nhanh:
    - Bấm đáp án đúng, chờ 500ms, click `area` → trong 300ms đã có câu mới (`area.__target` đổi).
    - Chờ tiếp 4s → chỉ sang đúng 1 câu: bộ đếm câu trên `.trail` chỉ tăng 1.
    - Click `area` trong 100ms sau khi chọn đúng thì **không** sang câu ngay.
- [ ] **Step 2:** `node tests/integration.mjs quiz`. Expected: FAIL.
- [ ] **Step 3:** Cài đặt.
- [ ] **Step 4:** `node tests/integration.mjs quiz` và `node tests/integration.mjs games`. Expected: đạt.
- [ ] **Step 5: Commit** `Câu bí ẩn, gợi ý khi bé lưỡng lự, chạm để qua nhanh, hình đáp án chuyển động`.

### Task 5: Rương cho các trò không dùng `quiz()`

**Files:**
- Modify:
  - `js/memory.js:43-45`, `js/sort.js:38-40`, `js/basic.js:198` (ghép hình): xong bàn → `Reward.showChest(stage,{again:build, home:goHome})`, thay cho `nextButton`.
  - `js/clockmoney.js:211`, `:326`: đếm câu đúng; đủ `roundLen()` → rương.
  - `js/lifeskills.js:102`: mỗi bài xếp bước xong = 1 câu; đủ `roundLen()` → rương.
  - `js/trace.js:117`: tô xong 3 chữ = 1 lượt → rương; `again` tô tiếp chữ kế.
  - `js/stories.js:107` (câu hỏi cuối truyện): trả lời xong câu cuối → rương; `home` về danh sách truyện.
  - Không đổi: `paint.js`, `numpaint.js` (cả nối điểm), `music.js`, `stories.js:85`.
- Test: `tests/integration.mjs`.

**Interfaces:**
- Consumes: `Reward.showChest`, `roundLen()`.

- [ ] **Step 1: Viết test `rewards: mỗi trò có điểm kết thúc đều ra rương, trò sáng tạo thì không`.**
  - Gọi thẳng các hàm thắng / hoàn thành của từng trò (cách test `games` dùng `window.__trace` cho Tập tô; với memory/sort thì gán `level` rồi click đúng thẻ / kéo đúng). Nếu phải viết bot quá phức tạp, mỗi trò được thêm một móc `window.__win` chỉ dùng khi test.
  - Assert: memory, sort, puzzle, trace (sau 3 chữ) đều ra `.chestwrap`.
  - Assert: hoàn thành `numpaint` và `dots` thì không có `.chestwrap`, nhưng sao vẫn tăng.
- [ ] **Step 2:** `node tests/integration.mjs rewards`. Expected: FAIL.
- [ ] **Step 3:** Cài đặt từng trò.
- [ ] **Step 4:** `node tests/integration.mjs`, chạy **toàn bộ**. Expected: tất cả đạt.
- [ ] **Step 5: Commit** `Rương cuối lượt cho lật thẻ, phân loại, ghép hình, đồng hồ, kỹ năng, tập tô, truyện`.

### Task 6: Phát hành nội bộ

**Files:**
- Modify:
  - `js/core.js` `APP_VERSION` → `'2026-12-10 · 37'` (hoặc ngày làm + số kế tiếp);
  - `sw.js` `CACHE` → `be-hoc-vui-v40`;
  - `TAI-LIEU-DU-AN.md` (đoạn về sticker / phần thưởng);
  - `tools/sentences.json`.

- [ ] **Step 1:** `node tools/collect_sentences.mjs` để gom các câu nói mới (rương, gợi ý) vào `tools/sentences.json`. Chưa tạo mp3: phần đó làm ở bước tạo giọng chung (spec 5.6 bước 4). Trước đó app dùng giọng máy.
- [ ] **Step 2:** Cập nhật `TAI-LIEU-DU-AN.md`: sticker đến từ rương cuối lượt, 3 lượt = 1 sticker, tối đa 3/ngày.
- [ ] **Step 3:** `node tests/integration.mjs`. Expected: tất cả đạt.
- [ ] **Step 4: Commit** `Bước 1 lượt chơi: tăng phiên bản, cập nhật tài liệu`.
- [ ] **Step 5:** **Dừng và hỏi bố mẹ** trước khi merge vào `main` / push.
