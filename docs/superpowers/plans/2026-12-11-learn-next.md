# Nút "▶️ Học tiếp" – kế hoạch thực hiện

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Màn chính có nút "▶️ Học tiếp". App tự chọn bài vừa sức cho bé: ôn câu tới hạn, luyện chủ đề yếu, đi tiếp chủ đề chưa vững, xen trò nghỉ. Rương cuối lượt có "▶️ Bài tiếp theo".

**Architecture:** File mới `js/path.js` giữ bộ chọn bài `Path`. Bộ chọn chạy theo luật, không ngẫu nhiên, nên dòng xem trước dưới nút luôn khớp với bài được mở. Dữ liệu dùng lại `Review` (sổ ôn, thống kê chủ đề), `lastPlayed`, `homeLayout()`. Trạng thái lộ trình lưu ở store `'path'`, riêng từng bé. Môn theo lớp mở đúng chủ đề qua `Review.focus` (đã có).

**Tech Stack:** HTML/CSS/JS thuần, PWA offline iPad Safari. Kiểm thử: `node tests/integration.mjs <lọc>`.

**Spec:** `docs/superpowers/specs/2026-12-11-learn-next-design.md`

## Global Constraints
- Màn chính iPad 1024×768 vẫn không cuộn (test `home-doors` phải còn đạt).
- Emoji chỉ dùng Unicode ≤ 11. File mới có trong `index.html` và `FILES` của `sw.js`. Khoá mới `'path'` vào `KID_KEYS`.
- Không chép tên, nhân vật, hình của Khan Academy Kids.
- Bản 58: `APP_VERSION` `'2026-12-11 · 58'`, `CACHE` tăng 1.

## Review Focus
1. Bé ở lớp / bố mẹ tắt trò làm không còn trò học nào → nút ẩn, không lỗi (Task 1 test).
2. Dữ liệu `path` hoặc `review` hỏng → vẫn chọn được bài (Task 1 test).
3. Hai lần bấm liền không mở cùng một trò (Task 1 test).
4. Đổi ngôn ngữ: thống kê chủ đề theo ngôn ngữ đang dùng (Review đã lọc theo `LANG`); bộ chọn không được lỗi khi chủ đề không khớp (Task 1 test).
5. Bài mở từ ô cửa thường (không qua Học tiếp) thì rương không có "Bài tiếp theo" (Task 2 test).

---

### Task 1: Bộ chọn bài `Path` (`js/path.js`)

**Files:** Create `js/path.js` (nạp sau `js/home.js`, trước `js/main.js`); modify `js/review.js` (thêm `topicStat`), `js/core.js` (`KID_KEYS` + `'path'`), `index.html`, `sw.js`; test `tests/integration.mjs` (`learn-next-plan:`).

**Interfaces – Produces:**
- `Review.topicStat(id, topic, days=30) -> [ok, bad]` (theo `LANG`).
- `const PATH_BANKS = {math:'MATH', viet:'VIET', english:'ENG', science:'SCI'}` (tên biến toàn cục).
- `Path.grade(game) -> grade | null`: lớp gần nhất mà ngân hàng của môn có, giống `gradeGame`.
- `Path.topics(game) -> [{topic, ok, bad, solid}]`: theo thứ tự chương trình. Mỗi hàm sinh trong `BANK[grade]` thử 9 lần, lấy các chủ đề khác nhau theo thứ tự gặp. `solid` = `ok+bad>=6 && ok/(ok+bad)>=0.8` trong 30 ngày.
- `Path.plan() -> {game, topic|null, kind:'break'|'review'|'weak'|'path', why:[vi,en]} | null`. Không ngẫu nhiên, không ghi gì.
  - Trò học = trò trong cửa có `quest==='learn'`. Trò nghỉ = trò trong các cửa còn lại. Chỉ tính trò có trong `availGames()`, không lấy lại `state.last`.
  - Thứ tự ưu tiên:
    1. `break`: `state.run>=2` → trò nghỉ có `lastPlayed` nhỏ nhất.
    2. `review`: môn theo lớp có `Review.due(game+':'+grade).length`.
    3. `weak`: `Review.weak()`, đúng lớp hiện tại của môn, `bad>=3 && bad>=ok`, chưa luyện hôm nay (`state.done[id+'|'+topic]!==today`).
    4. `path`: trò học có `lastPlayed` nhỏ nhất. Môn theo lớp thì `topic` = chủ đề đầu tiên chưa `solid`.
  - Nếu ưu tiên 1 không có trò nghỉ thì bỏ qua sang 2.
- `Path.state()` → `{day, run, last, done:{}}`. Qua ngày khác thì `run=0`, `done={}`. Dữ liệu hỏng thì về mặc định.
- `Path.go()`:
  - `p=plan()`; không có thì return.
  - Cập nhật state: `run = kind==='break' ? 0 : run+1`; `last=game`; nếu có topic thì `done[...]=today`.
  - Có topic thì `Review.focus={id:game+':'+grade, topic}`.
  - `openGame(p.game)`, rồi `Path.active=true`. Gấu đọc `why` sau khi trò mở xong (có `later`, khoảng 300ms, trước câu hỏi đầu tiên là được).
- `Path.active` (bool): `openGame` đặt `false` trước khi mở; `goHome` đặt `false`.

- [ ] **Step 1: Test `learn-next-plan: chọn bài theo thứ tự ưu tiên, không lặp trò, xen giờ nghỉ, dữ liệu hỏng vẫn chạy`.** Dùng `FAKE_DATE` và `__setDay`, lớp 1.
  - Dữ liệu trống → `kind==='path'`, `doorOf(game)` thuộc cửa học. Nếu `PATH_BANKS[game]` thì `topic===Path.topics(game)[0].topic`.
  - `Review.miss('science:1','k1',{q:'Con gì?',a:'Mèo',opts:['Mèo','Chó']},'Động vật')`, sang ngày hôm sau → `kind==='review'`, `game==='science'`.
  - 3 lần `Review.miss('math:1','w'+i,…,'TOPIC')` với TOPIC = chủ đề thứ 2 của `Path.topics('math')`, trong cùng ngày (chưa tới hạn ôn) → `kind==='weak'`, `topic===TOPIC`.
  - Sau `Path.go()` lần đó, `plan()` không còn trả `weak` cho chủ đề ấy trong ngày, và `plan().game !== state.last`.
  - `store.set('review',null)`; `go()`, `go()` → `plan().kind==='break'`, trò thuộc cửa không phải học.
  - 6 lần `Review.hit('math:1','h'+i, topic0)` → `Path.topics('math')[0].solid===true`. `plan` cho Toán chọn chủ đề kế tiếp.
  - `store.set('path','x'); store.set('review',5)` → `plan()` không lỗi.
  - Tắt hết trò học → `plan()` là `break` hoặc `null`. Tắt mọi trò → `null`.
- [ ] **Step 2:** Chạy `node tests/integration.mjs learn-next-plan` → FAIL (`Path is not defined`).
- [ ] **Step 3:** Viết `js/path.js`, `Review.topicStat`; nối file, `KID_KEYS`. Thêm `Path.active=false` vào `openGame`/`goHome`.
- [ ] **Step 4:** Chạy `learn-next-plan`, `files`, `home-`, `quest` → PASS.
- [ ] **Step 5:** Commit `feat: bộ chọn bài Học tiếp (ôn, chủ đề yếu, lộ trình, giờ nghỉ)`

### Task 2: Nút trên màn chính + "Bài tiếp theo" ở rương + dòng lộ trình ở trang bố mẹ

**Files:** Modify `js/main.js` (`renderHome`), `js/reward.js` (`showChest`), `js/parent.js` (tab `prog`), `css/app.css`, `css/report.css`; test `learn-next-ui:`.

**Interfaces – Consumes:** `Path.plan()`, `Path.go()`, `Path.active`, `Path.topics()`, `Path.grade()`, `PATH_BANKS`.
- Màn chính (không phải trang nhóm):
  - Nút `button.learnnext` đặt trên phần nhiệm vụ. Nội dung `<span class="lnic">▶️</span><span class="lnt">Học tiếp</span><span class="lnwhy">{tên trò} · {chủ đề}</span>`.
  - `plan()===null` thì ẩn nút.
  - Bấm nút: `sfx.boing(); Path.go()`.
  - Nền nút dịu, nổi bật (xanh lá `#5aa17a` qua `deepBg`).
- Rương: trong `chest.onclick`, sau khi thêm nút, nếu `Path.active && Path.plan()` thì `btns.prepend(button.btn.pathnext '▶️ Bài tiếp theo')`. Bấm nút: `wrap.remove(); Path.go()`.
- Trang bố mẹ, tab `prog`: mục `🧭 Lộ trình học`. Mỗi môn theo lớp đang bật có một `div.pathrow`: `{ic} {tên} lớp {g}: vững {n}/{m} chủ đề · tiếp theo: {chủ đề}`.
- CSS: `.learnnext` rộng 100%, cao khoảng 9vh (tối thiểu 64px), chữ khoảng 3.4vh. Giảm `min-height` của `.door` nếu cần, để `home-doors` vẫn đạt "vừa 1 màn" trên iPad.

- [ ] **Step 1: Test `learn-next-ui: nút Học tiếp mở bài đúng plan, có chip chủ đề; rương có Bài tiếp theo chỉ khi đi từ Học tiếp; trang bố mẹ có lộ trình`.** Chạy ở `ipad` và `phoneSE`.
  - `.learnnext` có, `.lnwhy` chứa tên trò của `plan()`.
  - Bấm nút → `currentGame===plan.game`. Plan có topic → `.focuschip` hiện topic.
  - `Reward.showChest($('#stage'),{again(){},home:goHome})`, bấm `.chest` → có `.pathnext`. Bấm → `currentGame` = game của plan mới, khác game trước.
  - `goHome(); openGame('memory'); Reward.showChest(...)`, bấm chest → không có `.pathnext`.
  - `openParent()`, tab prog → có ít nhất 1 `.pathrow` chứa "/".
  - iPad: màn chính không cuộn.
- [ ] **Step 2:** Chạy → FAIL.
- [ ] **Step 3:** Code + CSS.
- [ ] **Step 4:** Chạy `learn-next-ui`, `home-doors`, `rewards`, `parent`, `popup-ui` → PASS.
- [ ] **Step 5:** Commit `feat: nút Học tiếp, Bài tiếp theo ở rương, lộ trình ở trang bố mẹ`

### Task 3: Bản 58
- [ ] Tăng `APP_VERSION`/`CACHE`; `docs/TINH-NANG.md` mục A thêm dòng "Học tiếp (bản 58)".
- [ ] Chạy toàn bộ `node tests/integration.mjs` → 0 lỗi. Chụp màn chính iPad sáng/tối, tự xem.
- [ ] Commit `Bản 58: nút Học tiếp – app tự chọn bài vừa sức, ôn câu tới hạn, luyện chủ đề yếu, xen giờ nghỉ; Bài tiếp theo ở rương; lộ trình ở trang bố mẹ`
