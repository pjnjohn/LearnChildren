# Lượt chơi — Bước 2: Các kiểu câu mới (Mầm non → Lớp 5) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trong mỗi lượt, bé gặp nhiều kiểu câu khác nhau chứ không chỉ "bấm 1 trong 4 nút":
- **Kéo vào**: kéo thẻ vào ô trống, hoặc kéo đồ vật vào giỏ.
- **Ghép cặp**: nối từng cặp với nhau.
- **Xếp thứ tự**: chạm các thẻ theo đúng thứ tự.
- **Tìm trong cảnh**: chạm vào những thứ đang chuyển động trong cảnh.
- **Phân nhóm**: kéo từng thứ vào đúng nhóm.

Áp dụng cho Toán 1–5, Tiếng Việt 1–5, Đếm số và Chữ cái (mầm non), Tiếng Anh mn–5, Khoa học mn–5.

**Architecture:**
- File mới `js/formats.js` chứa bộ vẽ cho từng kiểu câu. Mỗi bộ vẽ nhận một "bài" (dữ liệu thuần) và báo kết quả qua `api.solve()` / `api.miss()`.
- `quiz()` (`js/core.js`) nhận thêm `o.tasks`: danh sách hàm sinh bài. Mỗi câu trong lượt sẽ là câu chọn cũ hoặc một bài, theo luật trộn.
- Sao, `track()`, con đường, rương, câu bí ẩn, chạm để qua nhanh, chống lặp, hỏi lại khi sai: tất cả đi qua đúng một chỗ trong `quiz()` (đã có từ bước 1).
- Mỗi môn có một bảng bài theo lớp (`MATH_TASKS`, `VIET_TASKS`, ...), đặt trong file của môn đó.

**Tech Stack:** HTML/CSS/JS thuần, test `tests/integration.mjs` (Chrome headless).

**Spec:** `docs/superpowers/specs/2026-12-10-luot-choi-thu-vi-design.md`, mục 5.2 và 5.6 bước 2. Phần làm dày nội dung (5.5) là bước 3. Kế hoạch bước 1: `docs/superpowers/plans/2026-12-10-luot-choi-nen-tang.md`.

## Global Constraints

- Mỗi môn ở mỗi lớp có **ít nhất 2 kiểu câu mới** (spec 5.5).
- Trong một lượt: **ít nhất 2 kiểu câu khác nhau** (khi mục đó có từ 2 kiểu trở lên), và **không bao giờ có 3 câu liền nhau cùng một kiểu** (spec 5.1). Kiểu "chọn" (4 nút) cũng tính là một kiểu.
- Bài nhiều bước (ghép 4 cặp, xếp 4 thẻ, phân nhóm 6 thứ):
  - tính là **1 câu**, được **1 ⭐**, chiếm **1 bước** trên con đường;
  - mỗi lần nối sai / thả sai / chạm sai tính là **1 lần "sai"**, và sai 2 lần thì giảm độ khó, hẹn hỏi lại;
  - `key` = kiểu + nội dung đã sắp xếp, ví dụ `match:1+2,3+4,...` (spec 5.2).
- Mầm non và lớp 1: không có bài nào cần đọc chữ. Bài nào cũng có lời đọc (`ask`), có nút 🔊, và chạm vào thẻ hình thì nghe tên. Ngoại lệ: Tiếng Việt lớp 1 được có chữ, vì đọc là bài học (spec 5.2).
- Thẻ / ô / nút cho bé chạm phải có cạnh **≥ 56px** trên iPad và điện thoại. Không tràn ngang ở 4 khổ màn hình (test `games@*`).
- Kéo thả dùng `draggable()` có sẵn trong `core.js`. **Xếp thứ tự dùng chạm lần lượt**, không kéo (xem Ruling R1).
- Chạm vội trong **350ms** đầu sau khi bài hiện ra thì bỏ qua (giống câu chọn ở bước 1).
- Hiệu ứng chỉ dùng `transform`/`opacity`. Tôn trọng `prefers-reduced-motion`: cảnh "tìm" vẫn chơi được, chỉ là đứng yên.
- Song ngữ qua `tr()` / `T()`.
- File JS mới phải có trong `index.html` **và** `sw.js`. Phát hành thì tăng `APP_VERSION` và `CACHE`.
- Làm trên nhánh `feat/kieu-cau`. **Không push** khi bố mẹ chưa đồng ý.

**Ruling R1** (người lập kế hoạch quyết): Xếp thứ tự = bé chạm các thẻ theo thứ tự, thẻ bay vào hàng ô. Lý do: kéo nhiều thẻ trên iPad dễ trượt với tay bé, còn chạm thì vẫn thể hiện đúng "xếp thứ tự". Nếu sai: kém giống "kéo thả" so với spec 5.2.

## Review Focus

1. **Bài sinh ra không giải được hoặc trùng giá trị**: hai thẻ cùng số trong bài xếp thứ tự, hai cặp cùng vế phải trong bài ghép, nhóm rỗng. → Kiểm bằng `validTask` trong mọi test nội dung (Task 7–11).
2. **Đổi tab / đổi lớp / về nhà giữa lúc đang kéo**: không lỗi, không bài ma. → Test ở Task 1.
3. **Màn dọc trên điện thoại**: cảnh "tìm" và khay phân nhóm không tràn, thẻ vẫn ≥ 56px. → Test ở Task 2–6, chạy ở `phone`.
4. **Chạm liên tục vào cùng một thẻ đúng / cặp đã ghép**: chỉ tính một lần, không cộng sao 2 lần. → Test ở Task 3, 4, 5.
5. **Tiếng Anh**: chữ trên thẻ là tiếng Anh nhưng lời đọc vẫn đúng giọng. → Test ở Task 10.

---

### Task 0: Nhánh làm việc
- [ ] `git checkout -b feat/kieu-cau`, rồi commit file plan này với message `Kế hoạch bước 2: kiểu câu mới`.

### Task 1: Khung trộn kiểu câu trong `quiz()`

**Files:**
- Create: `js/formats.js` (chỉ chứa phần khung)
- Modify:
  - `js/core.js` (`quiz()`)
  - `index.html`, `sw.js` (nạp `js/formats.js` ngay sau `js/core.js`)
- Test: `tests/integration.mjs`

**Interfaces:**
- Produces:
  - `const FORMATS = {}`: bảng bộ vẽ. Mỗi bộ vẽ là `FORMATS[fmt] = (box:HTMLElement, task, api) => void`, với `api = {solve():void, miss():void, say(x):Promise}`.
  - Một "bài" là `task = {fmt:string, key:string, topic?:string, ask:string|string[], ...dữ liệu riêng của kiểu}`.
  - `validTask(task) → string|null`: `null` nếu hợp lệ, ngược lại là chuỗi mô tả lỗi. Kiểm phần chung (`fmt` có trong `FORMATS`, có `key`, có `ask`), rồi gọi `FORMATS[fmt].valid?.(task)` nếu kiểu đó có.
  - `quiz(area, o)` nhận thêm `o.tasks: Array<(lvl:number)=>task>`. Khi có `o.tasks`:
    - mỗi câu chọn **kiểu**: `'choice'` hoặc chỉ số một hàm sinh trong `o.tasks`;
    - luật chọn: (a) không có 3 câu liền nhau cùng `fmt`; (b) câu cuối của lượt mà cả lượt mới chỉ có 1 kiểu thì bắt buộc đổi kiểu; (c) ngoài hai luật đó, chọn ngẫu nhiên đều giữa `'choice'` và các hàm sinh;
    - bài được chọn qua `smartPick` với `pickTarget` = hàm sinh, `key: t=>t.key`, dùng chung lịch sử chống lặp `h`.
  - Bài hiện ra: xoá `prompt` / `choices`; prompt hiện `task.topic` (nếu có) và nút 🔊 đọc `task.ask`; vẽ bài vào `choices` bằng `FORMATS[task.fmt](choices, task, api)`.
  - `api.solve()` và `api.miss()` gọi **đúng** hai nhánh đúng / sai mà câu chọn đang dùng. Tách hai nhánh đó thành `onRight(target, el)` và `onWrong(target, el, wrongText)` bên trong `quiz()`, để sao / track / con đường / bí ẩn / chạm qua nhanh / retry hoạt động y hệt nhau.
    - `api.solve()` chỉ có tác dụng một lần cho mỗi bài.
    - `api.miss()` bị bỏ qua sau khi đã `solve`, và cả khi `!alive()`.
  - `area.__target` = bài hiện tại (móc test, giống bước 1).
  - Bộ vẽ nào cũng gán `box.__auto = async () => { … }`: móc **chỉ dùng cho test**, tự làm đúng bài bằng sự kiện DOM thật (click / pointer). Mỗi bước cách nhau ≥ 400ms.

- [ ] **Step 1: Viết test `formats: lượt trộn kiểu câu, không 3 câu liền cùng kiểu, bài tính 1 sao, sai 2 lần thì hỏi lại`.**
  - Trong trang, đăng ký một kiểu giả `FORMATS.__t`: vẽ 2 nút `.ft-ok` / `.ft-bad`, gọi `api.solve` / `api.miss`, và gán `box.__auto` bấm `.ft-ok`.
  - Mở `count` qua `openGame`, rồi thay `area` bằng một `quiz()` mới với `o.tasks=[()=>({fmt:'__t', key:'t'+rnd(50), ask:'thử'})]` và các hàm của `count` (tạo một `quiz` riêng trong `#stage .area` đã xoá trống).
  - Chơi 4 lượt (20 câu) bằng: nếu có `.ft-ok` thì `__auto`, không thì `ANSWER_RIGHT`. Ghi dãy kiểu (`'choice'` | `'__t'`) từ `area.__target.fmt||'choice'`. Assert:
    - không có 3 câu liền cùng kiểu;
    - mỗi lượt có cả 2 kiểu;
    - số sao tăng = số câu (+ số câu bí ẩn trúng; chấp nhận tối đa +1 mỗi lượt).
  - Sai: bấm `.ft-bad` 2 lần → `area.__target` không đổi, `stats.games.count.wrong` +2. Bấm `.ft-ok` → con đường +1.
  - Đổi sang tab khác giữa lúc bài `__t` đang hiện (dùng `letters`, có `tabbed`), rồi gọi `api.solve` cũ → không lỗi, không có `.chestwrap`.
- [ ] **Step 2:** `node tests/integration.mjs formats`. Expected: FAIL (`FORMATS is not defined`).
- [ ] **Step 3:** Cài đặt khung trong `formats.js` và `quiz()`.
- [ ] **Step 4:** `node tests/integration.mjs formats` và `node tests/integration.mjs quiz`. Expected: đạt hết (câu chọn cũ không đổi hành vi).
- [ ] **Step 5: Commit** `Khung trộn kiểu câu trong lượt chơi`.

### Task 2: Kiểu "Kéo vào" (`fmt:'drag'`)

**Files:** Modify `js/formats.js`, `css/app.css`. Test: `tests/integration.mjs`.

**Interfaces:**
- **Dạng ô trống**: `{fmt:'drag', q:string (HTML, mỗi ô trống viết là ☐), tiles:string[], answer:string[]}`.
  - `answer[i]` là giá trị đúng cho ô thứ i.
  - `tiles` gồm mọi giá trị trong `answer` cộng 1–3 thẻ nhiễu, không trùng nhau.
  - Kéo thẻ vào ô sai → `miss()` và thẻ bay về khay. Đủ ô → `solve()`.
- **Dạng giỏ**: `{fmt:'drag', basket:true, item:emoji, count:N, extra:M}`.
  - Khay có N+M đồ vật giống nhau. Bé kéo vào giỏ, giỏ đếm to từng cái ("một, hai…").
  - Nút **✅** (cao ≥ 56px): đúng N thì `solve()`, sai thì `miss()` và giỏ đổ hết ra khay.
- `valid`: mọi `answer` đều có trong `tiles`; số ☐ = `answer.length`; giỏ thì `1 ≤ count ≤ 10` và `extra ≥ 1`.

- [ ] **Step 1: Viết test `formats: kéo vào ô trống và kéo vào giỏ`.**
  - Gọi `FORMATS.drag` trực tiếp vào một `div` trong `#stage` với `api` giả có đếm số lần gọi.
  - Ô trống `3 + ☐ = 5`, `tiles=['1','2','4']`: kéo `'4'` → miss 1 lần, thẻ quay về khay; kéo `'2'` → solve 1 lần.
  - Giỏ `count:3, extra:2`: kéo 2 cái rồi bấm ✅ → miss, giỏ rỗng; kéo 3 cái rồi bấm ✅ → solve.
  - `__auto` giải được cả hai dạng.
  - Ở khổ `phone`: mọi thẻ cao ≥ 56px, `document.documentElement.scrollWidth <= innerWidth`.
  - `validTask` bắt được bài có `answer` không nằm trong `tiles`.
- [ ] **Step 2:** chạy, thấy FAIL. **Step 3:** cài đặt. **Step 4:** chạy, thấy đạt.
- [ ] **Step 5: Commit** `Kiểu câu kéo vào ô trống / vào giỏ`.

### Task 3: Kiểu "Ghép cặp" (`fmt:'match'`)

**Interfaces:**
- Bài: `{fmt:'match', pairs:[[left,right],...]}`, gồm 3–4 cặp. Mỗi vế là HTML ngắn hoặc emoji.
- Giao diện: hai cột, cột phải xáo trộn.
  - Chạm một thẻ trái (thẻ sáng lên) rồi một thẻ phải: đúng cặp thì cả hai đổi màu giống nhau và khoá lại; sai thì `miss()` và rung.
  - Ghép đủ → `solve()`.
  - Chạm vào thẻ đã khoá: không có tác dụng.
  - Thẻ là emoji thì chạm vào sẽ nghe tên, nếu bài có `names:{[value]:spoken}`.
- `valid`: các vế trái khác nhau, các vế phải khác nhau, và có 3–4 cặp.

- [ ] **Step 1: Viết test `formats: ghép cặp`.**
  - Ghép sai 1 lần → miss 1. Ghép đúng hết → solve 1.
  - Chạm lại 5 lần vào một cặp đã khoá → solve vẫn là 1 và miss không tăng.
  - Bài có 2 vế phải trùng nhau → `validTask` báo lỗi.
  - `__auto` giải được. Ở `phone`: không tràn, mọi thẻ ≥ 56px.
- [ ] **Step 2–4:** RED → cài đặt → GREEN.
- [ ] **Step 5: Commit** `Kiểu câu ghép cặp`.

### Task 4: Kiểu "Xếp thứ tự" (`fmt:'order'`)

**Interfaces:**
- Bài: `{fmt:'order', items:string[] (đúng thứ tự), hint?:string}`, gồm 3–6 thẻ.
- Giao diện: khay thẻ xáo trộn, phía trên là một hàng ô trống.
  - Bé chạm thẻ: đúng thẻ kế tiếp thì thẻ bay vào ô; sai thì `miss()` và thẻ rung.
  - Đủ hàng → `solve()`.
  - `hint` là lời đọc, ví dụ "từ bé đến lớn".
- `valid`: các thẻ khác nhau, có 3–6 thẻ.

- [ ] **Step 1: Viết test `formats: xếp thứ tự`.**
  - Chạm sai thẻ đầu → miss 1.
  - Chạm đúng thứ tự → solve 1.
  - Chạm đúp rất nhanh vào thẻ đúng → thẻ chỉ vào ô 1 lần.
  - Bài có thẻ trùng → `validTask` báo lỗi.
  - `__auto` giải được. Ở `phone`: không tràn.
- [ ] **Step 2–4:** RED → cài đặt → GREEN.
- [ ] **Step 5: Commit** `Kiểu câu xếp thứ tự`.

### Task 5: Kiểu "Tìm trong cảnh" (`fmt:'find'`)

**Interfaces:**
- Bài: `{fmt:'find', scene:[{e:string (emoji hoặc HTML ngắn), ok:boolean, say?:string}], move?:'swim'|'fly'|'float'|'walk'}`, gồm 5–8 thứ, có 1–4 thứ `ok`.
- Giao diện: các thứ di chuyển chậm qua lại trong khung bằng CSS animation riêng `.fmove-*`. Mỗi thứ chạy với `animation-delay` và hướng khác nhau. Vùng chạm của mỗi thứ ≥ 56px.
  - Chạm thứ `ok` thì nó nhảy, phát sáng, đứng yên, và nghe `say` nếu có.
  - Chạm thứ không `ok` thì `miss()`.
  - Tìm đủ hết thứ `ok` → `solve()`.
  - Chạm lại thứ đã tìm thấy: không có tác dụng.
- `valid`: có ít nhất 1 thứ `ok` và ít nhất 2 thứ không `ok`.

- [ ] **Step 1: Viết test `formats: tìm trong cảnh`.**
  - Chạm sai 1 thứ → miss 1. Chạm đủ hết thứ đúng → solve 1. Chạm lại thứ đã tìm → không đổi.
  - Ở `phone` và `ipadPortrait`: mọi thứ nằm trong khung (`getBoundingClientRect` nằm trong rect của `box`, sai lệch ≤ 4px), không tràn ngang.
  - `__auto` giải được.
- [ ] **Step 2–4:** RED → cài đặt → GREEN.
- [ ] **Step 5: Commit** `Kiểu câu tìm trong cảnh động`.

### Task 6: Kiểu "Phân nhóm" (`fmt:'group'`)

**Interfaces:**
- Bài: `{fmt:'group', groups:[{name:string, ic:string}], items:[{e:string, g:number}]}`, gồm 2–3 nhóm và 4–6 thứ. Nhóm nào cũng có ít nhất 1 thứ.
- Giao diện: các giỏ nhóm ở trên (biểu tượng + tên, chạm vào giỏ thì nghe tên nhóm), các thứ ở khay dưới.
  - Kéo vào đúng giỏ → thứ đó vào giỏ.
  - Kéo vào sai giỏ → `miss()` và thứ đó bay về khay.
  - Hết khay → `solve()`.
  - Dùng `draggable()`.
- `valid`: mọi `g` là chỉ số nhóm hợp lệ, nhóm nào cũng có ít nhất 1 thứ, các `e` khác nhau.

- [ ] **Step 1: Viết test `formats: phân nhóm`.**
  - Kéo sai giỏ → miss 1, thứ đó quay về khay. Kéo đúng hết → solve 1.
  - Ở `phone`: các giỏ và thẻ ≥ 56px, không tràn.
  - `__auto` giải được.
- [ ] **Step 2–4:** RED → cài đặt → GREEN.
- [ ] **Step 5: Commit** `Kiểu câu phân nhóm`.

### Task 7–11: Gắn bài vào từng môn

Mỗi task làm theo cùng một khuôn:
- Thêm bảng `XXX_TASKS = {lớp: [hàm sinh bài,...]}` vào file của môn.
- Truyền vào `quiz` qua `o.tasks`. Với `gradeGame`: thêm `o.tasks` (bảng theo lớp) vào tham số của `gradeGame`, rồi truyền `o.tasks[grade]` vào `quiz`.
- Ở lớp mầm non / lớp 1, lời đọc `ask` phải nói đủ yêu cầu để bé không cần đọc.

Mỗi task có một test cùng khuôn: `formats-<môn>: mỗi lớp có ≥2 kiểu câu mới, bài hợp lệ, chơi được trọn một lượt`:
- Với mỗi lớp: gọi mỗi hàm sinh 60 lần (`lvl` từ 0 đến 8) → `validTask(t) === null` ở mọi lần, và số `fmt` khác nhau ≥ 2.
- Mở trò đó ở mỗi lớp, chơi trọn 1 lượt bằng `__auto` / `ANSWER_RIGHT` → có `.chestwrap`, `pageErrors` rỗng.
- Chạy một lần ở `phone` để kiểm không tràn.

Bước làm của mỗi task: viết test → RED → cài đặt → GREEN → `node tests/integration.mjs games` → commit.

**Task 7 — Toán** (`js/math.js`, `MATH_TASKS`). Mọi số trong bài phải theo đúng phạm vi của lớp, như các câu chọn hiện có.

| Lớp | Bài |
|---|---|
| 1 | **drag** `a + ☐ = c` (c ≤ 10); **match** 4 cặp `a + b` ↔ tổng (≤ 10); **order** 4 số ≤ 20 từ bé đến lớn; **find** "Chạm vào các quả bóng có số lớn hơn N" (6 bóng 🎈 mang số ≤ 10) |
| 2 | **drag** `a + ☐ = c` trong 100 (có nhớ); **match** 4 cặp bảng nhân 2/5; **group** Chẵn / Lẻ (6 số ≤ 50); **order** 4 số ≤ 100 |
| 3 | **drag** `☐ × b = c` (b từ 2 đến 9); **match** 4 cặp nhân/chia 2–9; **order** 4 số ≤ 1000 |
| 4 | **order** 4 phân số cùng mẫu từ bé đến lớn; **match** 4 cặp `a × 10/100/1000` ↔ kết quả; **group** "Chia hết cho 3" / "Không chia hết cho 3" (6 số ≤ 200) |
| 5 | **order** 4 số thập phân từ bé đến lớn; **match** 4 cặp `p% của n` ↔ giá trị; **drag** `a + ☐ = c` với số thập phân |

Commit `Toán 1–5: kéo vào, ghép cặp, xếp thứ tự, tìm, phân nhóm`.

**Task 8 — Tiếng Việt** (`js/viet.js`, `VIET_TASKS`). Dùng lại các mảng có sẵn: `CT_RULES`, `TONES`, `SENT1`, `W_SV/W_HD/W_DD`, `ANTONYM`, `SYNONYM`, `PROVERB`, `SUBJ`, `LAY/GHEP`.

| Lớp | Bài |
|---|---|
| 1 | **drag** chữ c/k, g/gh, ng/ngh vào ô trống của từ (có hình); **match** 3 cặp hình ↔ từ (từ `CT_RULES`); **group** 2 thanh (4 tiếng); **order** các tiếng thành câu (`SENT1`, ≤ 5 tiếng) |
| 2 | **order** câu (`SENT1`); **group** sự vật / hoạt động (6 từ); **match** 4 cặp trái nghĩa |
| 3 | **match** 4 cặp trái nghĩa; **group** sự vật / hoạt động / đặc điểm (6 từ); **order** câu |
| 4 | **group** danh từ / động từ / tính từ (6 từ); **match** 3 cặp tục ngữ ↔ ý nghĩa; **order** các từ trong `SUBJ` thành câu |
| 5 | **match** 4 cặp đồng nghĩa; **group** từ láy / từ ghép (6 từ); **order** câu ≥ 6 tiếng |

Commit `Tiếng Việt 1–5: kiểu câu mới`.

**Task 9 — Đếm số & Chữ cái** (`js/basic.js`). Mỗi trò truyền `o.tasks` vào `quiz` của nó.
- **Đếm số**: **drag dạng giỏ** "Bé bỏ N quả táo vào giỏ" (N theo cấp như `pickTarget` hiện có: ≤ 5, rồi ≤ 10); **find** "Chạm vào tất cả các con cá" (1–4 con trong 6–8 thứ, có `move`).
- **Chữ cái**: **match** 4 cặp chữ hoa ↔ chữ thường; **find** "Chạm vào bóng có chữ X" (2–3 bóng đúng, các bóng khác mang chữ khác).
- Chạm vào chữ thì nghe cách đọc chữ đó (dùng `letterTalk` / `L[1]`).

Commit `Đếm số & Chữ cái: kéo vào giỏ, tìm trong cảnh, ghép chữ hoa – thường`.

**Task 10 — Tiếng Anh** (`js/english.js`, `ENG_TASKS`). Mọi lời đọc tiếng Anh dùng `sayLang:'en'` hoặc cơ chế đọc tiếng Anh hiện có trong `startEnglish`. Test kiểm: chạm vào thẻ chữ tiếng Anh thì `say` được gọi với ngôn ngữ en.

| Lớp | Bài |
|---|---|
| mn | **find** nghe một từ, chạm con / vật đó (1 đúng trong 5, đang chuyển động); **find** "Tap all the apples" (2–3 đúng) |
| 1 | **match** 3 cặp hình ↔ từ (`ANIMALS`, `FRUITS`); **order** ghép chữ cái thành từ 3 chữ có hình (cat, dog, pig, cow, hen, bee, fox, sun, bus, egg) |
| 2 | **match** hình ↔ từ (`EN_BODY` / `EN_WEATHER` / `EN_SCHOOL`); **order** ghép chữ thành từ 3–4 chữ |
| 3 | **group** a / an (`AN_WORDS` / `A_WORDS`); **match** 4 cặp số ít ↔ số nhiều (`PLURALS`); **order** 4 thứ liên tiếp trong tuần (`DAYS`) |
| 4 | **order** 4 tháng liên tiếp (`MONTHS`); **match** 4 cặp động từ ↔ nghĩa tiếng Việt (`VERBS`); **group** much / many |
| 5 | **match** 4 cặp động từ ↔ quá khứ (`VERBS`); **group** quy tắc / bất quy tắc (`REGULAR`); **order** câu đơn tiếng Anh ghép từ `S3/SP` + động từ + tân ngữ có sẵn trong `presentSimple` |

Commit `Tiếng Anh mn–5: kiểu câu mới`.

**Task 11 — Khoa học** (`js/science.js`, `SCI_TASKS`).

| Lớp | Bài |
|---|---|
| mn | **group** sống dưới nước / trên cạn (`WATER_A` / `LAND_A`); **find** "Chạm vào các con biết bay" (`FLY_A`, có `move:'fly'`) |
| 1 | **group** ăn cỏ / ăn thịt (`HERB` / `CARN`); **match** 4 cặp bộ phận ↔ việc làm (👁️ ↔ nhìn, 👂 ↔ nghe, 👃 ↔ ngửi, 👅 ↔ nếm, ✋ ↔ sờ) |
| 2 | **group** đẻ trứng / đẻ con (`EGG` / `LIVE`); **order** cây lớn lên: 🌰 hạt → 🌱 nảy mầm → 🌿 cây con → 🌳 cây lớn |
| 3 | **match** 4 cặp cơ quan ↔ chức năng (lấy từ bank "Cơ quan trong cơ thể"); **order** một ngày: 🌅 sáng → ☀️ trưa → 🌇 chiều → 🌙 tối |
| 4 | **group** các nhóm chất (dùng nhóm của `FOODG`); **order** chuyển thể: 🧊 nước đá → 💧 nước → ♨️ hơi nước |
| 5 | **group** dẫn điện / không dẫn điện (dữ liệu của `CONDUCT`); **order** vòng đời bướm: 🥚 trứng → 🐛 sâu → nhộng → 🦋 bướm |

Commit `Khoa học mn–5: kiểu câu mới`.

### Task 12: Phát hành nội bộ
- [ ] Tăng `APP_VERSION` (`'2026-12-10 · 38'`, hoặc ngày làm + số kế tiếp) và `CACHE` (`be-hoc-vui-v41`).
- [ ] Chạy `node tools/collect_sentences.mjs`. Nếu câu nói mới của bài không được gom tự động, thêm `ask` của các bài mẫu vào nơi `collect_sentences` đọc.
- [ ] Cập nhật `TAI-LIEU-DU-AN.md`: mục "Lượt chơi & phần thưởng" thêm các kiểu câu mới và `js/formats.js`.
- [ ] `node tests/integration.mjs`. Expected: tất cả đạt.
- [ ] Commit `Bước 2 kiểu câu mới: tăng phiên bản, tài liệu`. **Dừng và hỏi bố mẹ** trước khi merge / push.
