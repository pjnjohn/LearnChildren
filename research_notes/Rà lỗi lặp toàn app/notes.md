# Rà lỗi lặp toàn app (mầm non → lớp 12) – ghi chép

Ngày 18/12/2026, khoảng 03:50–04:10. Chỉ đọc repo, không sửa, không commit.

## 0. Điều kiện khi rà (cần biết để đọc đúng các con số)

- Cây làm việc đang được phiên khác sửa ngay trong lúc rà. Lúc 04:09, bản **190 (V0a)** vừa commit (`6c1da2b9`), và còn 20 file sửa dở (math, viet, science, core, grade, flags, reflex…).
- Hệ quả:
  - Một số lỗi đã hết trong lúc rà: dấu phẩy `lifeskills.js:293`, `sfx.bad` ở 19 trò Đóng vai, nhiễu số âm của `g1Word`. Mục 5 ghi trạng thái **lúc 04:09**.
  - Số dòng ghi theo cây làm việc lúc quét. `math.js` lệch khoảng ±5 dòng so với HEAD; khi cần, tôi ghi cả tên hàm.
  - Có một lúc `math.js` sửa dở không parse được. Bộ nạp khi đó tự dùng bản HEAD và có ghi lại việc này.
- Công cụ (scratch, không nằm trong repo): `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/audit/`
  - `load.js`: nạp mọi script của `index.html` vào `vm` với DOM giả; file nào không parse được thì dùng HEAD.
  - `sample.js` + `report.js`: lấy mẫu mọi hàm sinh của MATH, VIET, SCI, ENG.
  - `shape.js`: quét AST bằng acorn.
  - `lantern.js`, `syn.js`, `leak.js`, `leak2.js`, `rank.js`, `tasks.js`, `copy.js`, `textdup.js`, `sameq*.js`.
- Cỡ mẫu:
  - MATH, VIET, SCI, ENG: **10.000 câu mỗi hàm sinh**, mỗi lớp, tổng 1.268 ô hàm sinh (MATH 354, VIET 269, SCI 325, ENG 320).
  - MATH chạy lại 2.000 câu/hàm trên cây hiện tại, sau V0a. MATH tiếng Anh 3.000 câu/hàm.
  - Lồng đèn 20.000 lượt mỗi lớp. Bài kiểu mới (`*_TASKS`) 3.000 lượt mỗi hàm.
  - Lấy mẫu chưa lên 20.000 như đề bài: 10.000 câu/hàm đã mất khoảng 2,5–3 phút mỗi môn.
- **Chưa chạy được:**
  - kiểm tra trong trình duyệt;
  - `stories-quiz.js`, `studio-cards.js`, `flags.js` (dữ liệu cờ), `english-world.js`;
  - các trò Đóng vai tự sinh đề (pizza, aquarium, balance, robot…), vì phải gọi qua DOM;
  - VIET, SCI, ENG ở chế độ tiếng Anh;
  - kiểm tra hai đáp án đúng *theo nghĩa* cho câu Khoa học văn xuôi, vì máy không phán được.

---

## 1. Lỗi hình dạng bảng dữ liệu

**Cách làm.** Parse mọi `js/*.js` bằng acorn.

- (a) Tìm `MemberExpression` có `object` là mảng hoặc chuỗi literal và `property` là `SequenceExpression` hay literal. Đây đúng dấu hiệu "thiếu dấu phẩy giữa hai hàng".
- (b) Với mọi mảng literal có ít nhất 4 hàng, trong đó ít nhất 60% là mảng con, so độ dài và kiểu từng cột.

**Kết quả.**

- (a) Có 39 biểu thức "mảng[...]". Chỉ **1** là lỗi thật: `lifeskills.js:293` (`DOS`). Đã biết; phiên làm đã sửa trong cây lúc khoảng 04:05, quét lại thì còn 0.
  - Các trường hợp còn lại là tra bảng cố ý, như `['#f48fb1',…][i%4]` hay `'⁰¹²³…'[d]`.
- (b) Có 110 bảng không đồng đều. Rà tay 28 bảng nội dung: **không có hàng hỏng mới**, mọi khác biệt đều là trường tuỳ chọn.
  - `DOS` có 6 hoặc 7 phần tử: phần tử 7 là lớp, thiếu thì coi là mầm non.
  - `dlg4` của english có phần tử thứ 5 là `{alts, replies, why}`.
  - Gói cử chỉ của `english-world` có phần tử là chuỗi hoặc mảng.
  - `flags.js:211` là nhóm cờ dài ngắn khác nhau.
  - `MN_PAT` (`math.js:80`) có `[0,1]` và `[0,0,1]`, đúng ý đồ.

**Bài học cho test.** Kiểm (a) là đủ bắt lỗi kiểu `:293`, chạy dưới 1 giây. Kiểm (b) cần allowlist "cột cuối tuỳ chọn" theo từng bảng.

---

## 2. Hai đáp án đúng, phương án trùng

**Cách làm** (trên mỗi câu sinh ra):

- đáp án có nằm trong `opts` (sau NFC) không;
- `opts` có trùng nhau không;
- đáp án có xuất hiện hai lần không;
- trùng theo giá trị số: "0,5" = "1/2" = "50%", "−0" = "0", hỗn số "2 1/2";
- trùng chữ sau khi bỏ dấu câu, emoji, hoa/thường. Bỏ qua chủ đề viết hoa và chính tả, vì ở đó hoa/thường chính là đáp án;
- với VIET: bao đóng đồng nghĩa (`SYNONYM`, `SYN2`, `SYN3`) và trái nghĩa trên câu "cùng/giống/trái nghĩa với …";
- với lồng đèn: bao đóng như trên, và câu `RHET` nằm ở hai nhãn;
- chéo câu: phương án nhiễu của câu này là đáp án của một câu khác có cùng đề.

**Kết quả chung.** Lỗi máy móc bằng 0 ở cả 4 môn:

- 0 câu đáp án không có trong phương án;
- 0 câu phương án trùng thô;
- 0 câu sinh ra `null`, ném lỗi, NaN hay `undefined`.

(`grade.js` vốn đã tự gộp phương án trùng bằng `Set`.)

**Trường hợp MỚI (chưa có trong kế hoạch):**

| Chỗ | Ví dụ | Loại |
|---|---|---|
| `math.js:838` (HEAD), câu "Chuyển hỗn số … thành phân số" lớp 5 | `2 1/3 → 7/3 \| 3/3 \| 2/3 \| 7/7 \| 6/1` | Hai phương án nhiễu cùng bằng 1 (`(w+m)/d` khi m=1 và `(wd+m)/(wd+1)`); nhiễu dạng "x/1". Gặp ở 4,3% số câu. Đề cũng có hỗn số chưa tối giản, như "2 2/4". |
| `math.js:980` (HEAD), câu "Viết phân số … dưới dạng hỗn số" lớp 6 | `10/6 → 1 4/6 \| 4 1/6 \| 2 4/6 \| 1 6/4` | **Đáp án chưa tối giản** (1 4/6 thay vì 1 2/3) khi m/d rút gọn được. Phương án "1 6/4" không phải hỗn số hợp lệ. |
| `g4FracOp` (`math.js:755` HEAD), nhân phân số lớp 4 | `2/6 × 4/6 → 2/9 \| 1/2 \| 6/12 \| 2/3` | Hai phương án nhiễu bằng nhau (1/2 = 6/12), phương án chưa rút gọn. Gặp ở 0,3–0,6% số câu. Kế hoạch L4-0 chỉ nêu `g4Frac` (`:744`, `:747`). |
| `math.js:1845` câu `7/29` (cộng số hữu tỉ, lớp 7) | `6/3 + 2/3 → 8/3 \| 4/3 \| −8/3 \| 8/6` | Đề có phân số chưa tối giản. "8/6" là nhiễu chưa rút gọn, cùng họ lỗi với V0h (`:1829`). |

**Đã có trong kế hoạch (chỉ đếm):** 2 nguồn bị bắt lại.

- `syn3` (`viet.js:431`): "can đảm → gan dạ, cũng đúng: dũng cảm", 0,3%.
- `SYNONYM` "chăm chỉ / siêng năng / cần cù" (`viet.js:58`): 0,5% ở lớp 5. Nguồn này cũng chảy vào **Lồng đèn lớp 6–7** (10–18 lần trên 20.000). Kế hoạch L5-0 sửa `SYNONYM` là hết cả Lồng đèn, nên test cần kiểm cả `lnTask`.

**Báo động giả đã loại:**

- câu viết hoa (`proper2`, `capSent2`, `properQ`, `org4`, `respect5`): hoa/thường là đáp án;
- chấm màu `eg1Listen`: chữ giống nhau nhưng màu khác;
- công thức Khoa học kiểu "v = s / t" và "v = t / s": bỏ ký hiệu đi thì thành chữ giống nhau.

---

## 3. Định dạng

**Cách làm.** Chạy regex trên `q`, `a`, `opts`, `ex`, `why` (bỏ HTML):

- gạch nối làm dấu trừ;
- `1x`, `+ 0`, `−0`, `x¹` (không tính x¹², x¹⁰), `0 + …t`;
- dấu cách kép, `/1`;
- dấu chấm thập phân trong tiếng Việt;
- `NaN`, `undefined`, `Infinity`, `null`.

Chạy lại trên cây sau V0a, 2.000 câu/hàm.

**Kết quả.**

- **Không có** NaN, `undefined`, Infinity hay null ở môn nào.
- **Không có** dấu chấm thập phân trong tiếng Việt, trừ `science.js:822` `zQ`: nguyên tử khối "35.5" (7,9% câu `zQ`). Đây là **trường hợp mới**.

**Toán còn 45 ô (hàm sinh × lớp) có gạch nối làm dấu trừ, 18 ô "+ 0", 18 ô "1x".** Phần lớn đã có trong kế hoạch:

- L7-0: hàm định dạng chung;
- L8-0: `:1214`, `:1224-1228`, `:1167`;
- L9-0: `:1839-1845`;
- L10-0: `:1460`, `:1848-1856`;
- V0l: `:1857-1873`.

**MỚI hoặc chưa nêu đích danh:**

- **Lớp 6:**
  - `math.js:1830` / `:1831`: cộng và nhân số nguyên, 75% và 99,7% câu có "(-8)" bằng gạch nối. Hàm `sgn` (`math.js:15`) in "(-n)".
  - `MATH6` "thứ tự phép tính": phương án "-5", 3,5%.
  - `(-14) − 0 = ?`, 0,3%.
  - Kế hoạch L6-0 không có mục dấu trừ. Hàm định dạng chung của V0h sẽ sửa, nhưng test `grade6-l6-0` không kiểm.
- **Lớp 7, `math.js:1110` (HEAD), "Thu gọn: px + qx − sx":** ra "− 1x", 5,2%. `:1180` cùng mẫu với x²y. Kế hoạch L8 chỉ nêu `:1214`, `:1167`.
- **Lớp 12, `math.js:1878` (∫):** lời giải in "[1x² + 8x]₀^2", 26%. Chỉ thấy sau khi bé đã trả lời đúng, nhưng vẫn sai định dạng.
- **Hàm `sgn`, gốc chung:** sửa `sgn` (`n<0 ? '(−'+|n|+')' : …`) là hết phần lớn lỗi lớp 6–7.

**Đã loại:** "x¹²" không phải lỗi. Regex trong test phải là `/[xyzt]¹(?![⁰¹²³⁴⁵⁶⁷⁸⁹])/`.

---

## 4. Lộ đáp án

### 4a. Đáp án luôn là phương án dài nhất (MỚI, lỗi hệ thống, kế hoạch chỉ nêu `g11Par`, `g11Trig`)

**Cách làm.** Mô phỏng đúng cách `grade.js` hiện câu: đáp án và 3 phương án nhiễu bốc ngẫu nhiên. Đếm số lần đáp án dài nhất *duy nhất* rồi so với ngẫu nhiên.

| Môn | Lớp 1–5 | Lớp 6–9 | Lớp 10–12 |
|---|---|---|---|
| VIET | đáp án dài nhất 27% (ngẫu nhiên 22%), 17/97 hàm lộ | **42%** (20%), 35/93 | **52%** (23%), 31/68 |
| SCI | **52%** (25%), 51/123 | **45%** (25%), 28/100 | **46%** (25%), 26/80 |
| ENG | 23% (24%), 4/111 | 24% (24%), 4/116 | 23% (25%), 0/80 |
| MATH | 3% (26%) | 7% | 8% |

"Hàm lộ" nghĩa là đáp án dài nhất ở ít nhất 60% số câu và ít nhất gấp đôi tỉ lệ ngẫu nhiên. Ở lớp 10–12, chiến thuật "chọn câu dài nhất" đúng khoảng một nửa số câu Ngữ văn và Khoa học.

- **Có 18 hàm VIET và 13 hàm SCI ở mức 100%**, ví dụ:
  - `viet.js:575`, `:573`, `:603`, `:593` (lớp 5);
  - `:826` doc9, `:886`, `:880` (lớp 9);
  - `:900` doc10, `:957`, `:953` (lớp 10);
  - `:974`, `:1020`, `:1023` (lớp 11);
  - `:1040`, `:1051`, `:1043`, `:1057`, `:1056`, `:1111` (lớp 12);
  - SCI các ô `3#14`, `3#15`, `3#20`, `4#13`, `5#12`, `5#14`, `5#17`, `7#24`, `9#22`–`9#24`, `10#25`, `12#25`.
- **ENG:** `presentCont` (`english.js:74`) và `presentCont5` (`english.js:43`, `:67`) đúng 100%: "am having" so với "having / am have / has". Câu hẹn ngày lớp 5 (`english.js:378`) 63%.
- Danh sách đủ: `rep_VIET.txt`, `rep_SCI.txt`, `rep_ENG.txt` trong thư mục scratch.

### 4b. Đáp án luôn nằm giữa theo giá trị số (MỚI, lỗi hệ thống)

**Cách làm.** Với câu có 4 phương án là số, đếm thứ hạng của đáp án (0 là nhỏ nhất).

- `numOpts` (`math.js:18`) sinh nhiễu đối xứng a ± k. Kết quả: đáp án nhỏ nhất hoặc lớn nhất chỉ khoảng **11%**, nằm giữa khoảng **89%**.
- Chọn "một trong hai số giữa" đúng 50% thay vì 25%. Lỗi có ở hầu hết hàm Toán dùng `numOpts`, từ lớp 1 đến lớp 12, ví dụ `math.js:1811`, `:1820`, `:1871`, `:1884`.
- **Thứ hạng gần như cố định:**
  - `countWords` (`viet.js:28-29`, lớp 1): opts luôn `[n, n−1, n+1, n+2]`, nên đáp án **luôn nhỏ thứ hai** (100%), cộng thêm "5" chiếm 67% số câu;
  - `g3AddSub` (`math.js:491`), `g3Mul` (`:501`), `g3Div` (`:503`), `g3DivRem` (`:505`): 100% nhỏ thứ hai;
  - `g3Mental` 97%, `g3Money` 99%, `g3Roman` 89%;
  - `g1CountShapes`, `g1Flat`: 100%;
  - `BCNN` (`math.js:1833`) 92%, `ƯCLN` 77%, "101²" (`:1849`) 100%, `C(n,k)` 78%, `A(n,k)` 73%;
  - Mầm non `mnAdd`, `mnSub`, `mnBond`, `mnNext`: 92–99% nhỏ thứ hai;
  - SCI `weightQ` (`science.js:831`), `densityQ` (`:832`), `zQ` (`:822`), `molarQ` (`:827`) 90–100%;
  - **SCI thế năng (ô `10#3`, `science.js:898`): đáp án lớn nhất 98%.**

### 4c. Đáp án lệch về một giá trị

| Chỗ | Lệch |
|---|---|
| `math.js:1811` (lớp 1, cộng trong 10) | đáp án "10" ở 27% số câu, vì `a=randInt(0,10), b=randInt(0,10−a)`; trừ thì "0" ở 21% |
| `math.js:1863` HEAD (lớp 10, khoảng cách AB) | "10" ở 50% (bộ ba [6,8,10] và [8,6,10]), chỉ có 3 đáp án khác nhau — MỚI |
| `math.js:1879` HEAD (lớp 12, AB trong Oxyz) | "9" ở 41%, chỉ có 4 đáp án — MỚI |
| `g1_3D` (`math.js:244-264`, lớp 1) | "Khối hộp chữ nhật" 47% — MỚI, nhẹ |
| `science.js:516` (lớp 5) | "Biến đổi lí học" 43% — nhẹ |

Đã có trong kế hoạch: `g4Mass` (L4-0), `g5Cmp` "=" (L5-0), `:1134-1137` "AB" 54% (L7-0), `:1342` (L9-0).

Các câu hai lựa chọn kiểu từ ghép/từ láy, câu đơn/câu ghép, many/much: 50/50 là đúng thiết kế. Câu có `alts` (permitQ, tableQ, likeQ) cũng đúng thiết kế.

---

## 5. Vi phạm quy tắc êm (không phạt, không sao, không gọi "bé" ở lớp ≥ 4)

**Trạng thái lúc 04:09, sau commit V0a:**

- **`sfx.bad`/`Mascot.oops`** chỉ còn ở `core.js:885`, nhánh mặc định của `quiz()` khi không có `gentle`. Các chỗ `quiz()` **chưa truyền `gentle`** (mọi lớp):
  - `basic.js:32`, `:98`, `:131` (Đếm số, Chữ cái): MN0 chỉ nêu mầm non;
  - `compare.js:8`: **MỚI**;
  - `shapes.js:41`: **MỚI**;
  - `flags.js:279` (đố cờ): **MỚI**;
  - `clockmoney.js:121`, `:241`: L2-0 nêu trò 🕐 nhưng chỉ ghi `:217`, `:338`, `:366`; hai chỗ `quiz()` này phải thêm `gentle`.
  - Trước V0a, `clockmoney.js:305` (đủ 30 đồng xu thì kêu `sfx.bad`), `flags.js:384` (ghim bản đồ) và `reflex.js:77` cũng có `sfx.bad`. Ba chỗ này không có trong kế hoạch và đã bị gỡ trong cây.
- **Sao còn hiện cho bé:**
  - `dance.js:56/70/86`: bộ đếm "⭐ n" trong trò Nhảy — **MỚI**;
  - `reflex.js:126`: 1–3 sao cuối ván — **MỚI**;
  - `shadow.js:252`: 1–3 sao — **MỚI**;
  - `creek.js:213`: "⭐ x/N" ở bản đồ — MỚI, nhẹ, là tiến độ;
  - đã có: `pipes.js:159`, `logic.js:92/119/139` (L3-0), `jar.js:75/107` (L4-0).
- **Đồng hồ ép:** `reflex.js:23` có mỗi ván **45 giây** từ lớp 1, kèm thanh thời gian (`:112`) và kỉ lục (`:118`, chỉ hiện khi `recordsOn()`). Không có trong kế hoạch nào. Theo `rest.js` và `chapter.js`, app cố ý không đếm ngược, nên đây là ngoại lệ cần chủ dự án chốt.
- **Chữ "bé" ở lớp ≥ 4:** heuristic đếm chuỗi có "bé" làm đại từ gọi trẻ, đã loại "em bé", "cậu bé", "số bé", "nhỏ bé", "bé hơn".
  - Kết quả: **947 dòng trong 91 file**. Phần lớn là trò chung mọi lớp.
  - File chưa có trong kế hoạch nào: `english-world.js` (32 dòng), `studio.js` (22), `basic.js` (13), `clean.js` (12), `stories-princess.js` (12), `corner.js` (11), `garden.js` (11), `stories-vn.js` (11), `rest.js` (10), `shadow.js` (9), `design.js`, `paint.js`, `reward.js` (8 mỗi file)…
  - Đã kiểm trực tiếp: **mọi** lời `ask` của bài kiểu mới lớp 4–5 (`MATH_TASKS`, `VIET_TASKS`, `SCI_TASKS`, `ENG_TASKS`) đều bắt đầu bằng "Bé…" (100%). Ví dụ "Bé chạm các phân số theo thứ tự…", "Bé kéo vật liệu dẫn điện…". L5-0 chỉ nêu `viet.js:1303-1305`, `math.js:1942`, `:1948`.
  - **Nội dung các bank** ở lớp ≥ 4 dùng "em". Câu có "bé" trong bank đều là từ thường ("em bé", "Số bé là…"), không phải lỗi.
  - **Đề xuất:** sửa ở gốc một lần, bằng một hàm `kid()` ("bé" ở lớp ≤ 3, "em" hoặc bỏ chủ ngữ ở lớp ≥ 4) hay một lượt thay ở tầng `say`/`buddy`. Vá 900 dòng một thì không xuể.
- **Kĩ năng sống `dosFor` (`lifeskills.js:494`)** gom mọi thẻ có lớp ≤ lv.
  - Ở mọi lớp ≥ 3 có **40 thẻ chứa "bé"**.
  - Thẻ từ lớp thấp hơn ít nhất 3 lớp: 58/94 ở lớp 3, 168/228 ở lớp 9, 228/288 ở lớp 12.
  - L10-0 chỉ nêu lớp 10. Phải sửa cho **mọi lớp ≥ 4**, ví dụ chỉ lấy cửa sổ lớp lv−2 … lv.

---

## 6. Tác quyền

**Cách làm.** Lập danh sách đen 74 cụm. Nguồn:

- các câu đã nêu trong `reports/*.md`: "chùng chình qua ngõ", "i tờ", "hòn lửa", "áo nâu liền với áo xanh", "bàn tay ta làm nên tất cả", "thức dâng…", "bé bằng cái vung", "kèo ong", cụm SGK 2006 (L5);
- thêm các câu nổi tiếng của tác giả còn bảo hộ: Tố Hữu, Huy Cận, Xuân Diệu, Thế Lữ, Trần Đăng Khoa, Xuân Quỳnh, Phạm Tiến Duật, Chính Hữu, Viễn Phương, Thanh Hải, Nguyễn Duy, Nguyễn Khoa Điềm, Chế Lan Viên, Tế Hanh, Hoàng Cầm, Quang Dũng, Bằng Việt, Y Phương, Đỗ Trung Quân, Trần Quốc Minh, Tô Hoài, Nguyễn Tuân, Đoàn Giỏi, Thạch Lam.

Quét mọi `js/*.js` (trừ `pics`). Liệt kê thêm mọi chuỗi có dạng câu thơ "… / …" có dấu tiếng Việt, và mọi chỗ nhắc tên tác giả.

**Kết quả: không có trường hợp mới ngoài các khoảng dòng kế hoạch đã nêu.**

- Các chỗ trúng: `viet.js:88-93` (RHET), `:104`, `:204`, `:212-218`, `:236`, `:547-552`, `:684-692`, `lantern.js:91` (dự phòng, không chạy vì RHET luôn có). Tất cả nằm trong L3-0, L4-0, L5-0, L6-0, L7-0, L8-0, V0l.
- Trong đó có vài câu kế hoạch chỉ nêu bằng khoảng dòng, nên đưa đích danh vào danh sách đen của test:
  - "Quê hương là chùm khế ngọt" (Đỗ Trung Quân, `:88`);
  - "Sông Đuống trôi đi… nằm nghiêng nghiêng" (Hoàng Cầm, `:89`);
  - "Người cha mái tóc bạc / Đốt lửa cho anh nằm" (Minh Huệ, `:90`);
  - "Ngày ngày mặt trời đi qua trên lăng" (Viễn Phương, `:90`);
  - "Một trái tim lớn lao đã giã từ cuộc đời" (`:91`);
  - "Ông trăng tròn sáng tỏ / Soi rõ sân nhà em" (`:214`);
  - "Những ngôi sao thức ngoài kia" (Trần Quốc Minh, `:204`);
  - "Bà như quả ngọt chín rồi" (`:204`);
  - "Than ôi, thời oanh liệt nay còn đâu" (Thế Lữ, `:104`).
- Tên tác giả ở `viet.js:122-132`, `:254-261`, `:1012-1016`, `:1103-1105` chỉ là cặp *tên tác phẩm – tác giả* (`WORKS`). Không có rủi ro tác quyền; bộ này đã có kế hoạch bỏ.
- Đồng dao `songs-vn.js` thuộc phạm vi công cộng.
- Giới hạn: danh sách đen dựa trên trí nhớ. Câu văn xuôi phỏng sát mà không trùng cụm thì cách này không bắt được.

---

## 7. Kiến thức cũ

| Mục | Kết quả |
|---|---|
| "63 tỉnh" | 1 chỗ: `science.js:2686` (đã có trong V0l) |
| Tên tỉnh trước 2025 dùng như đơn vị hiện tại | Đã có: `:1979`, `:2948`, `:2991`. **MỚI (nhẹ, chỉ là phương án nhiễu):** `science.js:1054` "Hà Giang" (nhiễu cho vịnh Hạ Long); `:2001` "Kiên Giang", "Bình Thuận" (nhiễu cho Trường Sa); `:2000` "Vũng Tàu". Đáp án "Khánh Hoà" (Trường Sa) và "Đà Nẵng" (Hoàng Sa) vẫn đúng sau sáp nhập. |
| "huyện" là cấp hành chính hiện tại | 0 chỗ. "Uỷ ban nhân dân xã Hoà Bình" (`viet.js:519`) là tên xã, không sao. |
| Hiến pháp | `science.js:2487` "Hiến pháp hiện hành… Năm 2013", thiếu "(sửa đổi, bổ sung năm 2025)". Đã có trong báo cáo lớp 10 và đã chuyển cho phiên làm. `lifeskills.js:480` đã có trong V0l. |
| ADN/mARN | `science.js` có 11 dòng ADN/mARN, 17 dòng DNA/mRNA (`:839`, `:881`, `:888`, `:891`, `:892`…). Đã có trong V0j và V0l. |
| Người còn sống trong phương án | Phạm Tuân ở `science.js:2217` **và `:2218`**. Kế hoạch V0j chỉ ghi `:2217`; `:2218` là câu Armstrong, cùng cách sửa. |
| Người thật thiếu 👤 | Không quét lại; các kế hoạch L4–V0l đã khoanh dải dòng cho từng lớp. |

---

## 8. Câu của lớp thấp lọt lên lớp cao

**Cách làm.**

- (a) So danh tính hàm sinh giữa các lớp.
- (b) Lấy mẫu 1.500 câu mỗi hàm, đếm câu ở lớp g trùng *nguyên văn* (đề và đáp án) với câu của lớp ≤ g−2.
- Chưa tính phần "ôn lớp dưới" cố ý của `grade.js` (1/6 số câu lấy từ lớp g−1, có nhãn 🔁).
- MATH bỏ qua, vì chuẩn hoá chữ số thì mọi phép cộng giống nhau.

| Môn, lớp | Tỉ lệ trùng câu lớp ≤ g−2 | Trạng thái |
|---|---|---|
| ENG 12 | **45,5%** (lớp 10: 30,5%, lớp 9: 10%, lớp 8: 5%) | `SYN`, `ANT`, `INVERSION` đã có trong kế hoạch tiếng Anh 10–12. Phần word forms (`english.js:117-120`) và Gerund/to-inf (`:124-126`) **chưa nêu** cho lớp 12, lớp 11. |
| VIET 12 | 21,7% (Phương thức biểu đạt, Phong cách ngôn ngữ, Thao tác lập luận của lớp 10; RHET của lớp 6) | V0l "bỏ bộ sách cũ" |
| VIET 10 | 17,8% (RHET lớp 6, `worksQ` lớp 8) | L10-0, L6-0 |
| VIET 8, 9, 11 | 8–9% (RHET lớp 6) | L6-0 lọc `rhetQ` |
| VIET 4 ← 2 | 4,5% `antoQ` (`viet.js:56`) | **MỚI, nhẹ** |
| VIET 5 ← 3 | 4,0% `hoiNga` (`viet.js:156-161`) | **MỚI, nhẹ** |
| SCI 3 ← 1 | 4,2% "Con vật nào ăn thịt?" (`science.js:54`) | **MỚI, nhẹ** |
| SCI 9 ← 6 | 4,8% `UNITS` | V0j |
| SCI 11 ← 9 | 8,9% định luật Ôm (`ohmQ`) | **MỚI.** Có thể giữ làm ôn, nhưng nên gắn nhãn 🔁. |
| ENG 6 ← 4 | 5% `presentSimple` (`english.js:62`) | **MỚI, nhẹ** |
| ENG 11 ← 8 | 6,7% gerund/to-inf | xem dòng ENG 12 |
| Lồng đèn lớp 9–12 | 50% tục ngữ (`lantern.js:93`) | Lớp 9, 10: L9-0, L10-0; lớp 11–12: V0l |
| Lồng đèn lớp 8–12 | 9 nhãn RHET kể cả nhãn lớp 6–7, và câu thơ còn bảo hộ | Có một phần trong L8-0. Cần lọc như `rhetQ`. |
| `dosFor` | xem mục 5 | mở rộng L10-0 |

---

## 9. Đặc tả test chung `tests/content-lint.mjs` (chạy bằng node, không cần trình duyệt, dưới 2 phút)

### Hạ tầng

- `tests/lib/load-app.mjs`: tách từ `audit/load.js`. Nạp mọi script của `index.html`, bỏ studio, pics, telemetry, aivoice, music, main, home, map, path.
  - Dùng `vm` với DOM giả kiểu Proxy, và `MutationObserver`, `ResizeObserver` giả.
  - Có `settings.lang` (vi, en).
  - Trả về `ev(name)`.
  - Script nào lỗi thì **test fail** (không âm thầm dùng HEAD).
- Chạy 4 `worker_threads`, mỗi worker một môn.
  - Đo được: 10.000 câu/hàm mất khoảng 160–180 giây mỗi môn, tức khoảng 45 µs mỗi câu đã kiểm.
  - Mặc định **N = 1.500 câu/hàm**. Ước tính khoảng 25–35 giây mỗi môn chạy song song, tổng dưới 60 giây.
  - Riêng danh sách `HOT` (hàm làm tròn, thập phân, phân số, hỗn số: `g5Mental`, `g5Round`, `g6Dec`, `math.js:1051`, `:838`, `:980`, `g4FracOp`) lấy **20.000** câu.
- Mọi lỗi in ra `môn lớp#chỉ-số`, `file:dòng` (từ `fn.name`/`toString` hoặc tìm theo cụm chữ của đề) và một câu ví dụ.

### Các kiểm tra

1. **`shape`** (acorn, dưới 1 giây): không có `MemberExpression` mà `object` là mảng/chuỗi literal và `property` là `SequenceExpression`/literal chuỗi; không có `CallExpression` mà `callee` là mảng literal.
   - Bảng có ít nhất 60% hàng là mảng con: mọi hàng phải là mảng, độ dài nằm trong `ALLOW_LEN[tên bảng]`, ví dụ `DOS:[6,7]`, `dlg4:[4,5]`.
   - Sẽ bắt `lifeskills.js:293`.
2. **`valid`**, mọi câu của `MATH`, `VIET`, `SCI`, `ENG` × mọi lớp × hai thứ tiếng (tiếng Anh dùng N/3):
   - không ném lỗi, không `null`;
   - `a ∈ opts` (NFC);
   - sau khi gộp trùng vẫn còn ít nhất 4 phương án, hoặc nằm trong allowlist `TWO_CHOICE` (từ ghép/láy, câu đơn/ghép, many/much, nghĩa gốc/chuyển…) hay câu có `alts`.
3. **`two-correct`**:
   - (a) không phương án nhiễu nào cùng giá trị số với đáp án. Hàm `val()` hiểu "0,5", "1/2", "50%", "2 1/2", "−0" và đơn vị;
   - (b) không có hai phương án nhiễu cùng giá trị (sẽ bắt `math.js:838`, `g4FracOp`);
   - (c) VIET: phương án nhiễu không nằm trong bao đóng đồng nghĩa/trái nghĩa của từ hỏi (sẽ bắt `syn3`, `SYNONYM`, Lồng đèn 6–7);
   - (d) câu RHET không thuộc hai nhãn;
   - (e) Oxyz và véc-tơ: không có phương án cùng phương với đáp án (có sẵn trong V0k, V0l; đưa vào đây cho dùng chung);
   - (f) allowlist cho chủ đề viết hoa và chính tả, vì ở đó hoa/thường là đáp án.
4. **`format`**: regex trên `q`, `a`, `opts`, `ex`, `why` sau khi bỏ HTML:

   ```js
   const BAD = {
     asciiMinus: /(^|[\s(=,;:[])-\d|\d ?- ?\d|[a-z] - \d|\(-/,          // vi + en
     oneX:      /(^|[^\d.,])1[xyzt](?![\d⁰¹²³⁴⁵⁶⁷⁸⁹])/,
     plusZero:  /([a-z²³)] [+−] 0(?![\d,.\/]))|[+−] 0[a-z]/,
     zeroPlus:  /(^|[=(;] ?)0 \+ [^=]*[a-z]/,
     sup1:      /[xyzt]¹(?![⁰¹²³⁴⁵⁶⁷⁸⁹])/,
     over1:     /\d\/1(?!\d)/,                                         // chỉ trong đáp án + đề; phương án nhiễu "đảo tử mẫu" thì allowlist g3Frac
     junk:      /NaN|undefined|Infinity|\[object|\bnull\b/,
     dbl:       /\S  +\S/,
     dotDecVi:  /\d\.\d(?!\d{2}\b)/                                    // chỉ khi LANG='vi', bỏ qua english.js
   };
   ```

   Ngoài ra: đáp án phân số và hỗn số phải tối giản (sẽ bắt `math.js:980`). Sẽ bắt mọi lỗi định dạng đã liệt kê ở V0h–V0l, cộng `sgn` lớp 6, `:1110`, `:1180`, `zQ` "35.5".
5. **`giveaway`**, theo từng hàm sinh và chỉ khi có ít nhất 3 đề khác nhau:
   - (a) đáp án dài nhất duy nhất trong cách hiện đã mô phỏng: tỉ lệ ≤ max(45%, 1,8 × tỉ lệ ngẫu nhiên);
   - (b) đáp án số: thứ hạng 0 hoặc 3 phải chiếm ít nhất 25%, và không thứ hạng nào quá 55%;
   - (c) không đáp án nào chiếm quá 40% số câu.
   - Allowlist ban đầu: các hàm vượt ngưỡng hôm nay, ghi ngày. Test **chỉ fail khi có hàm mới vượt ngưỡng hoặc hàm cũ tệ hơn** (ratchet), để danh sách bị lộ teo dần mà không chặn bản.
   - Sẽ bắt `presentCont`, `countWords`, `numOpts`, `:1863`, `:1879`, cùng 63 hàm VIET và 106 hàm SCI ở mục 4a.
6. **`calm`** (quét mã tĩnh):
   - `grep sfx.bad|Mascot.oops` chỉ được phép ở `core.js` nhánh mặc định;
   - mọi lời gọi `quiz(` phải có `gentle:`, allowlist rỗng (sẽ bắt `basic`, `compare`, `shapes`, `flags`, `clockmoney`);
   - không có `'⭐'.repeat` hay `'⭐ '+` trong file trò, allowlist theo phương án B;
   - mọi `DUR=`/`setInterval` đếm giờ chơi phải nằm trong `ALLOW_TIMER` (`reflex` chờ chủ dự án chốt).
7. **`kid-word`**:
   - (a) mọi câu sinh ở lớp ≥ 4, kể cả `ask` của `*_TASKS`: không khớp `/(?<!\p{L})[Bb]é(?! (hơn|nhất|xíu|tí|bỏng|con))(?!\p{L})/u` sau khi loại "em bé|cậu bé|cô bé|số bé|nhỏ bé";
   - (b) `LIFE_DOS_FOR(lv)` với lv ≥ 4: không thẻ nào chứa "bé", và thẻ của lớp < lv−2 chiếm không quá 30%.
   - Sẽ bắt mọi lời `ask` "Bé…" lớp 4–5 và `dosFor`.
8. **`blacklist`**: danh sách đen trong `tests/data/blacklist.json` (74 cụm ở mục 6 cộng cụm SGK 2006 của L5). Tìm chuỗi đã chuẩn hoá NFC và chữ thường trong mọi `js/*.js`, trừ `WORKS` (chỉ có tên).
   - Sẽ bắt `viet.js:88-93`, `:104`, `:204`, `:214`, `:236`, `:547-552`, `:684-692`.
9. **`facts`**:
   - không có `/63 tỉnh|63 provinces/`;
   - không có tên tỉnh cũ (danh sách 30 tỉnh đã sáp nhập) trong *đáp án*. Trong phương án nhiễu thì chỉ cảnh báo (warn);
   - không có `/ADN|mARN|tARN/` trong khoa học lớp ≥ 9;
   - không có "Năm 2013" đứng một mình trong câu Hiến pháp;
   - không có tên người còn sống trong danh sách `LIVING` (bắt đầu với "Phạm Tuân").
10. **`grade-leak`**: với mỗi môn và lớp g ≥ 3, câu trùng nguyên văn với lớp ≤ g−2 không quá 10%, và phần `🔁` của `grade.js` không quá 1/6. Lồng đèn: `lnTask(lv)` với lv ≥ 9 không lấy tục ngữ (theo L9-0, L10-0, V0l).
11. **`lantern`**: `lnTask(lv,i)` với lv 0–12, i 0–9, 2.000 lượt: `want ∈ opts`, không trùng, chạy cả kiểm 3c và 3d.
12. **`tasks`**: `*_TASKS`: `drag.answer ⊂ tiles`, có ít nhất 3 tiles (allowlist ng/ngh), `match` không trùng vế phải, `order` không trùng mục.

### Mã giả

```js
// tests/content-lint.mjs
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
if (isMainThread) {
  const fails = [];
  fails.push(...shapeCheck(), ...calmCheck(), ...blacklistCheck(), ...factsStatic());   // tĩnh, < 3 s
  const subj = ['MATH','VIET','SCI','ENG'];
  const res = await Promise.all(subj.map(s => run(new Worker(import.meta.url, { workerData:{ s, N:1500 } }))));
  res.forEach(r => fails.push(...r.fails));
  fails.push(...ratchet('giveaway', res.flatMap(r => r.giveaway)));   // so với tests/data/giveaway-baseline.json
  report(fails); process.exit(fails.length ? 1 : 0);
} else {
  const { ev } = loadApp({ lang:'vi' }); const B = ev(workerData.s); const out = { fails:[], giveaway:[] };
  for (const g of Object.keys(B)) B[g].forEach((gen, i) => {
    const N = HOT.has(gen.name) ? 20000 : workerData.N, st = newStats();
    for (let k = 0; k < N; k++) { const q = gen(k % 9); validate(q, g, st); twoCorrect(q, st); format(q, st); giveaway(q, st); kidWord(q, g, st); leakKey(q, g); }
    out.fails.push(...st.fails); out.giveaway.push(summary(g, i, gen, st));
  });
  parentPort.postMessage(out);
}
```

### Lỗi đã biết mà test này sẽ bắt

- `lifeskills.js:293`: kiểm 1.
- `syn3` / `SYNONYM` / thành ngữ hai đáp án: 3c (phần thành ngữ cần bảng nhóm nghĩa ở 3d).
- `g4Frac` nhiễu trùng, `tBlank` "0,5" ×2: 3a, 3b, 12.
- `g5Mental`, `g5Round`, `g6Dec` sai số: không nằm trong lint. Cần một kiểm **đối chiếu đáp án** riêng cho danh sách `HOT`: tính lại đáp án bằng số nguyên (BigInt) từ các con số trong đề.
- "1x", "+ 0", "x¹", "0 + 4t", gạch nối: kiểm 4.
- `g5Cmp` "=", "AB" 54%, `:1342` 57%: kiểm 5c.
- `g11Par` / `g11Trig` đáp án dài: kiểm 5a.
- `sfx.bad` ở 29 file, sao ⭐☆: kiểm 6.
- "Bé…" ở lớp ≥ 4, `dosFor` lớp 10: kiểm 7.
- Danh sách đen thơ của các lớp: kiểm 8.
- "63 tỉnh", Phạm Tuân, ADN: kiểm 9.
- Tục ngữ trong Lồng đèn lớp 9–12, `rhetQ` lấy nhãn lớp khác: kiểm 10 và 3d (`rhetQ` cần bảng nhãn theo lớp).

**Không bắt được** (vẫn cần người hoặc test riêng): đáp án sai về kiến thức (như "con đậu", "bạn ấy là đại từ"), văn xuôi phỏng sát sách, lời phán xét, nội dung nhạy cảm, tam giác không tồn tại (cần kiểm hình học riêng, như `:1201`).

---

## 10. Thứ tự ưu tiên cho các trường hợp MỚI

### Sửa ngay trong V0a hoặc bản kế (chấm sai, đề hỏng, lộ đáp án, phạt)

1. **`numOpts` (`math.js:18`) đặt đáp án ở giữa** khoảng 89% số câu, cộng thứ hạng cố định 100% ở `g3AddSub`, `g3Mul`, `g3Div`, `g3DivRem`, `countWords` (`viet.js:28`), `g1CountShapes`, `g1Flat`, SCI `weightQ`, `densityQ`, `zQ`, thế năng (`science.js:898`).
   - Sửa ở gốc: sinh nhiễu lệch một phía có xác suất. Với `countWords`, chọn ngẫu nhiên `[n−2..n+2]`.
2. **Hỗn số:**
   - `math.js:838`: hai phương án nhiễu cùng bằng 1, nhiễu "x/1";
   - `math.js:980`: đáp án chưa tối giản ("1 4/6"), phương án "1 6/4" không hợp lệ;
   - `g4FracOp`: hai phương án nhiễu bằng nhau (1/2 = 6/12).
3. **Lộ đáp án vì độ dài:**
   - `presentCont` / `presentCont5` (`english.js:43`, `:67`, `:74`), 100%;
   - 18 hàm VIET và 13 hàm SCI đúng 100% (mục 4a).
   - Cách sửa: thêm phương án nhiễu dài tương đương, hoặc cắt đáp án gọn lại. Đây là việc biên soạn, nên làm dần theo bộ ratchet, nhưng 31 hàm 100% thì nên vào V0a.
4. **Đáp án lệch:** `math.js:1863` (AB = 10 ở 50%), `math.js:1879` (Oxyz 41%), `math.js:1811` (10 ở 27%).
5. **Phạt còn sót:** `quiz()` không có `gentle` ở `compare.js:8`, `shapes.js:41`, `flags.js:279`, `basic.js:32/98/131` (lớp ≥ 1) và `clockmoney.js:121/241`.
6. **Sao và đồng hồ:**
   - `dance.js:56` bộ đếm ⭐;
   - `reflex.js:126` 3 sao, `shadow.js:252` 3 sao;
   - `reflex.js:23` ván 45 giây từ lớp 1: cần chủ dự án chốt giữ hay bỏ.

### Gộp vào đợt V0 của từng lớp (lời, định dạng, nhẹ)

- **Lớp 1:** "Khối hộp chữ nhật" 47% (`g1_3D`); câu cộng ra "10" quá nhiều.
- **Lớp 3:** SCI "Con vật nào ăn thịt?" lấy từ lớp 1 (`science.js:54`).
- **Lớp 4:** VIET `antoQ` lấy từ lớp 2; mọi `ask` "Bé…" của `*_TASKS`; `science.js:1054` nhiễu "Hà Giang".
- **Lớp 5:** VIET `hoiNga` lấy từ lớp 3; `ask` "Bé…" ở `MATH_TASKS`, `SCI_TASKS`, `ENG_TASKS`.
- **Lớp 6:** dấu trừ gạch nối ở `sgn` (`math.js:15`), `:1830`, `:1831`, `MATH6` thứ tự phép tính; ENG `presentSimple` lấy từ lớp 4.
- **Lớp 7:** "− 1x" ở `math.js:1110`, `:1180`; "35.5" ở `zQ` (`science.js:822`).
- **Lớp 9:** `science.js:2218` Phạm Tuân, câu thứ hai (cùng mục V0j); `science.js:2000`, `:2001` nhiễu tỉnh cũ (Vũng Tàu, Kiên Giang, Bình Thuận).
- **Lớp 11:** SCI định luật Ôm lớp 9 (8,9%): gắn 🔁 hoặc thay; ENG gerund/to-inf lớp 8.
- **Lớp 12:** "[1x² + …]" trong lời giải ∫ (`math.js:1878`); ENG word forms lớp 10 (30,5%).
- **Mọi lớp ≥ 4:**
  - `dosFor` dùng cửa sổ lớp (mở rộng mục L10-0);
  - lọc nhãn RHET theo lớp cho Lồng đèn 8–12;
  - kế hoạch chung thay "bé" bằng hàm `kid()` (947 dòng; file chưa có kế hoạch: `english-world`, `studio`, `basic`, `clean`, `stories-princess`, `corner`, `garden`, `stories-vn`, `rest`, `shadow`, `design`, `paint`, `reward`…).
- **Danh sách đen:** ghi đích danh 9 câu ở mục 6 (hiện kế hoạch chỉ ghi khoảng dòng).
