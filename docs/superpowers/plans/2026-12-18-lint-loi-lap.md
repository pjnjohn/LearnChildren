# Kế hoạch: Bản LINT, sửa lỗi lặp toàn app và test chung `content-lint`

Ngày: 2026-12-18
Ghi chép: `research_notes/Rà lỗi lặp toàn app/notes.md`.
- Mục 9 của ghi chép là đặc tả test, có mã giả.
- Mục 10 chia các lỗi nhỏ theo từng lớp.

## Thứ tự

**LINT làm ngay sau V0a (bản 190), trước V0b.**
- Bộ test chung sẽ bắt lỗi cho mọi đợt V0 sau.
- Các lỗi trong bản này là chấm sai, đề hỏng hoặc lộ đáp án, có ở nhiều lớp.

Lỗi chữ, định dạng, câu lọt lớp và tỉnh cũ thì gộp vào đợt V0 của lớp tương ứng (xem mục 10 của ghi chép).

## Quyết định (phiên nghiên cứu chốt)

- **Lộ đáp án:** test chỉ báo lỗi khi có hàm mới bị lộ, hoặc hàm cũ lộ nặng hơn mức đang ghi. Danh sách hàm đang lộ là chuẩn ban đầu, giảm dần qua các bản.
- **Chữ "bé":** thêm hàm `kid(g)`.
  - Lớp ≤ 3 trả về "bé".
  - Lớp 4–5 trả về "con" hoặc câu trung tính. Thay các câu `ask` mở đầu bằng "Bé…".
  - Lớp ≥ 6 dùng câu trung tính.
  - Thay dần khoảng 947 dòng. Bản LINT chỉ sửa những chỗ hiện ở lớp ≥ 4.
- **`reflex.js` (ván 45 giây từ lớp 1):** mặc định bỏ đồng hồ đếm ngược, chơi tự do như các mini game khác. Chủ dự án có thể chốt lại.
- **Sao còn hiện ở `dance.js:56`, `reflex.js:126`, `shadow.js:252`:** ẩn, theo phương án B đã duyệt.

## Bản LINT

### 1. Đáp án luôn nằm giữa: hàm `numOpts` (`math.js:18`)

**Hiện tại**
- Phương án nhiễu sinh đối xứng hai bên đáp án.
- Chỉ khoảng 11% câu có đáp án là số nhỏ nhất hoặc lớn nhất.

**Sửa**
- Đáp án là số nhỏ nhất, số thứ hai, số thứ ba hoặc số lớn nhất, xác suất ngang nhau.
- Phương án nhiễu vẫn là các lỗi hay gặp.

**Kiểm riêng các hàm cố định 100%**
- Toán: `g3AddSub`, `g3Mul`, `g3Div`, `g3DivRem`, `g1CountShapes`, `g1Flat`.
- Tiếng Việt: `countWords` (`viet.js:28`).
- Khoa học: `weightQ`, `densityQ`, `zQ`, câu thế năng ở `science.js:898` (98%).

### 2. Đáp án luôn dài nhất

**Hiện tại**
- Tiếng Việt lớp 10–12 và Khoa học lớp 1–5: đáp án dài nhất ở 52% số câu.
- Có 18 hàm Tiếng Việt và 13 hàm Khoa học ở mức 100%. Tiếng Anh: `presentCont` và `presentCont5`.

**Sửa**
- Viết lại phương án nhiễu cho dài gần bằng đáp án.
- Hoặc rút gọn đáp án.

Danh sách hàm nằm trong ghi chép.

### 3. Phân số và hỗn số

- `math.js:838`: có hai phương án nhiễu cùng bằng 1 (3/3 và 7/7). Bỏ dạng "6/1".
- `math.js:980`: tối giản đáp án (đang ra "1 4/6"). Bỏ "1 6/4".
- `g4FracOp`: có hai phương án nhiễu bằng nhau (1/2 và 6/12).
- Thêm kiểm tra chung: không có hai phương án bằng nhau về giá trị.

### 4. Đáp án dồn về một giá trị

- `math.js:1863`: "10" ở 50% số câu.
- `math.js:1879`: "9" ở 41%.
- Cộng trong phạm vi 10 ở lớp 1: "10" ở 27%.

Sửa bằng cách sinh đều các giá trị.

### 5. Định dạng dùng chung

- Hàm `sgn` (`math.js:1830-1831`): dùng dấu trừ chung của V0a. Lớp 6 đang dính lỗi ở 75–99,7% số câu.
- `math.js:1110`, `:1180`: bỏ "− 1x".
- `zQ`: viết "35,5" thay cho "35.5".
- `:1878`: bỏ "[1x² …]".

### 6. Quy tắc êm

- `quiz()` phải nhận `gentle` theo lớp ở các chỗ sau:
  - `compare.js:8`
  - `shapes.js:41`
  - `flags.js:279`
  - `basic.js:32`, `:98`, `:131`
  - `clockmoney.js:121`, `:241`
- Cách khác: đặt mặc định gentle trong `core.js:885` theo lớp đang chọn.
- Ẩn sao ở 3 trò đã nêu. Bỏ đồng hồ ở `reflex.js`.

### 7. Kĩ năng sống `dosFor`

- Lớp ≥ 4 không lấy các thẻ có chữ "bé".
- Lớp ≥ 6 chỉ lấy tối đa 1/3 số thẻ từ lớp thấp hơn. Lớp 9 hiện có 168/228 thẻ từ lớp 6 trở xuống.

### 8. Test `tests/content-lint.mjs` (đặc tả ở mục 9 của ghi chép)

- **Cách chạy:** bằng node, không cần trình duyệt. Mỗi môn một luồng. Mỗi hàm lấy 1.500 câu; riêng các hàm làm tròn và phân số lấy 20.000 câu. Mục tiêu dưới 2 phút.
- **12 kiểm tra:**
  1. hình dạng bảng dữ liệu (bắt được lỗi thiếu dấu phẩy);
  2. câu hợp lệ;
  3. hai đáp án đúng, gồm cả bằng nhau về giá trị;
  4. định dạng: gạch nối dùng làm dấu trừ, "1x", "+ 0", "x¹", NaN, dấu chấm thập phân;
  5. lộ đáp án: vị trí, độ dài, thứ hạng, so với chuẩn;
  6. quy tắc êm: `sfx.bad`, `Mascot.oops`, sao, đồng hồ;
  7. chữ "bé" ở lớp ≥ 4;
  8. danh sách đen thơ;
  9. kiến thức: "63 tỉnh", tỉnh cũ, "Hiến pháp 2013", người còn sống;
  10. câu lọt từ lớp thấp hơn từ 2 lớp trở lên;
  11. Lồng đèn;
  12. bài kiểu mới.
- **Danh sách đen thơ:** thêm 9 câu ghi trong ghi chép, như "Quê hương là chùm khế ngọt", "Sông Đuống…".
- **Chạy ở đâu:** thêm vào bước test nhanh trước mỗi commit. Bộ đầy đủ vẫn chạy ở cuối đợt.

### Thêm vào các đợt V0 sau (đã chia theo lớp ở mục 10 của ghi chép)

- **Tỉnh cũ làm phương án nhiễu:**
  - Hà Giang (`science.js:1054`): sửa ở V0b–V0d.
  - Vũng Tàu, Kiên Giang, Bình Thuận (`science.js:2000-2001`): sửa ở đợt V0 của lớp tương ứng.
- **Phạm Tuân:** `science.js:2218` cũng phải sửa, kế hoạch V0j mới ghi `:2217`.
- **Câu lọt lớp:**
  - Tiếng Anh lớp 12: word forms, gerund/to-infinitive. Có 45,5% câu trùng lớp dưới.
  - Khoa học lớp 11: định luật Ôm.
  - Tiếng Việt lớp 4–5.
  - Tiếng Anh lớp 6.

## Quy tắc

- Mỗi bản một commit, báo cáo bằng tiếng Việt.
- `content-lint` phải đạt trước khi commit mọi bản V0 sau.

## Phụ lục: soát sự thật mầm non – lớp 5 (2026-12-18)

Ghi chép: `research_notes/Soát sự thật Khoa học tiểu học/notes.md`. Bảng trong đó có đủ số dòng, câu hiện tại, cách sửa và nguồn.

Bản 191 (V0b, MN0) đang chạy test, nên **các mục MN0 và V0b dưới đây gộp vào bản LINT**. Các mục của lớp khác đi theo đợt V0 của lớp đó.

### Mức A: an toàn, gộp vào LINT

1. `science.js:68` (lớp 1): khi qua đường, đáp án là "Nắm tay người lớn", không phải "Nhìn trái, nhìn phải". Luật 36/2024 Điều 30: trẻ dưới 7 tuổi qua đường phải có người lớn dắt.
2. `science.js:66`, `lifeskills.js:522-523`: đèn vàng là phải dừng trước vạch, trừ khi xe đã quá vạch (Luật 36/2024 Điều 11). "Đi chậm, chú ý" là nghĩa của đèn vàng nhấp nháy.
3. Thêm một câu: trẻ dưới 10 tuổi và cao dưới 1,35 m không ngồi ghế trước ô tô, phải dùng ghế an toàn. Áp dụng từ 1/1/2026. Đặt ở `science.js:65`, `lifeskills.js:535`, `science.js:974`.

### Mức B–D

- `science.js:917` (lớp 1, gộp vào LINT): nam châm không hút chìa khoá đồng thau. Đổi thành đinh, kẹp giấy.
- **MN0, gộp vào LINT:**
  - `science.js:201`: bị lạc thì đứng yên và nhờ nhân viên cửa hàng, giống `lifeskills.js:266`.
  - `science.js:46`, `:186`: hoa hướng dương. Chỉ cây non quay theo Mặt Trời.
  - `science.js:165`, `:982`, `rescue.js:14`: chim cánh cụt không sống chung với gấu và sói.
  - `science.js:724`: sửa câu "ổ cắm chạy bằng điện".
- **V0c (lớp 2):**
  - `science.js:600`: rửa rau dưới vòi nước chảy.
  - `science.js:982`: chim cánh cụt.
- **V0d (lớp 3):**
  - `science.js:1094`: có 5 đại dương, khớp với Lịch sử và Địa lí 5. Kiểm sách TNXH 3 trước khi sửa.
  - `science.js:1058`: câu tự mâu thuẫn.
- **V0f (lớp 5):**
  - `science.js:555`, `:1260`: thêm ngoại lệ bác sĩ khám khi có bố mẹ bên cạnh. Câu chữ để chủ dự án duyệt.
  - `science.js:1349`: điện thoại. Ghi "Bell được cấp bằng sáng chế đầu tiên", hoặc bỏ câu.
- **Súc miệng sau khi đánh răng** (`lifeskills.js:15`, `clean.js:16`, `science.js:598`): giữ nguyên đến khi chủ dự án chọn. Hai lựa chọn là theo NHS (nhổ bọt, không súc) hoặc theo cách dạy quen ở Việt Nam.

## Phụ lục: soát sự thật THCS lớp 6–9 (2026-12-18)

Ghi chép: `research_notes/Soát sự thật THCS/notes.md`. Có 10 mục mới, không mục nào nguy hiểm. Mỗi mục đi theo đợt V0 của lớp.

- **V0g (lớp 6):** `science.js:1550` đổi thành bốn hoạt động xử lí thông tin: thu nhận, lưu trữ, xử lí, truyền.
- **V0h (lớp 7):**
  - `science.js:1625`: NaCl là hợp chất ion, không gọi là "phân tử".
  - `science.js:1748`: Xa-ha-ra là "hoang mạc nóng lớn nhất".
- **V0i (lớp 8):**
  - `science.js:1925`: Oát **cải tiến** máy hơi nước.
  - `circuit.js:38`, `:7`: nói rõ mỗi đèn nhận 1/3 hiệu điện thế và sáng yếu hơn nhiều. Không viết "được một phần ba độ sáng".
  - `viet.js:748` (DOC8): ghi "theo NOAA". Số dòng `viet.js` trong các kế hoạch có thể lệch +1.
- **V0j (lớp 9):**
  - `science.js:2218`: phương án nhiễu "On-đrin" là Buzz Aldrin, người còn sống. Thay cùng lúc với Phạm Tuân, dùng Ga-ga-rin, Cô-lôm-bô, Ma-gien-lăng.
  - `science.js:2239`: sau ngày 1/7/2025, Tây Nguyên không còn là "vùng duy nhất không giáp biển". Hỏi về cao nguyên thay vì giáp biển.
  - `science.js:2230`: Hoà Bình mở rộng nay 2.400 MW, bằng Sơn La. Bỏ chữ "lớn nhất".
  - `science.js:2123`: thêm ý người dưới 18 tuổi bị cấm uống rượu bia (Luật 44/2019 Điều 5).
- **Test LINT, kiểm tra 9 (người còn sống):** thêm Buzz Aldrin, "On-đrin" vào danh sách.
