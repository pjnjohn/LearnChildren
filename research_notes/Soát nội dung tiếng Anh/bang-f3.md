# F3: soát js/english.js dòng 1108–1584 (lớp 10–12 và ENG_TASKS)

Mức: 1 = dạy sai tiếng Anh hoặc sai sự thật · 2 = có hai đáp án đúng, hoặc không có đáp án nào đúng · 3 = IPA · 4 = không tự nhiên / sai quy tắc dự án · 5 = lặp lại nội dung lớp dưới

## Lỗi mới

| file:line | nội dung hiện tại | vì sao sai | sửa thành | mức | lớp |
|---|---|---|---|---|---|
| js/english.js:1304 | `___ in 2015, the Paris Agreement aims…` → `Signed` | Sai sự thật: Hiệp định Paris được thông qua (adopted) ngày 12/12/2015, đến 22/4/2016 mới mở cho các nước ký. | `Adopted in 2015, the Paris Agreement…` (đáp án `Adopted`; nhiễu `Adopting`, `Adopt`, `To adopt`) | 1 | 11 |
| js/english.js:1373 | `The giant panda is an ___ species.` → `endangered` | Đã cũ: năm 2016 IUCN hạ gấu trúc lớn từ "Endangered" xuống "Vulnerable". Bé học lớp 11 sẽ ghi nhớ một điều không còn đúng. | Đổi con vật: `The saola is an ___ species.` (sao la, cực kỳ nguy cấp) hoặc `The Javan rhino…`; đổi emoji 🐼 cho khớp | 1 | 11 |
| js/english.js:1219 | `"Global warming is a serious problem." → He said that global warming ___ a serious problem.` → `was` (nhiễu có `is`) | Điều nói ra vẫn còn đúng lúc thuật lại, nên không lùi thì (`is`) cũng đúng. Cambridge Grammar và SGK đều cho phép. Câu có hai đáp án đúng. | Dùng một câu chỉ đúng lúc nói: `"The river is very dirty today." → He said that the river ___ very dirty that day.` → `was` | 2 | 10 |
| js/english.js:1408 | `He can play ___ guitar very well.` → `the` (nhiễu có `(no article)`) | Tiếng Anh-Mỹ hay nói `play guitar` không có mạo từ (Merriam-Webster, Cambridge ghi "play (the) guitar"). App mặc định giọng US nên `(no article)` cũng đúng. (chưa chắc: SGK dạy `the`) | Bỏ `(no article)` khỏi nhiễu, thay bằng `some`; hoặc ghi rõ "theo tiếng Anh-Anh" | 2 | 12 |
| js/english.js:1191 | nhiễu `attractiver` | Không phải từ thật. Từ bản 187 dự án đã chốt "phương án chỉ là từ thật" (english.js:70, 86). | `attractive` hoặc `the most attractive` | 4 | 10 |
| js/english.js:1194 | nhiễu `importantest` | Không phải từ thật, trái quy tắc bản 187. | `the most important` (lặp mạo từ, thành câu sai) hoặc `importance` | 4 | 10 |
| js/english.js:1420 | nhiễu `awarely` | Các từ điển người học (Cambridge, Oxford Learner's) không có từ này, trái quy tắc "chỉ từ thật". | `awake` hoặc `award` | 4 | 12 |
| js/english.js:1305 | `___ trees, we can absorb more carbon dioxide.` → `Planting` | Logic sai (lỗi chủ ngữ treo kiểu dangling participle): cây hấp thụ CO₂, không phải "we". Câu dạy mẫu mệnh đề phân từ mà chủ ngữ hai vế lại không khớp nghĩa. | `___ trees, we can reduce the amount of carbon dioxide in the air.` → `Planting` | 4 | 11 |
| js/english.js:1384 | `…she wrote a diary every night.` | Cách nói tự nhiên là `kept a diary` hoặc `wrote in her diary`. | `…she wrote in her diary every night.` | 4 | 12 |
| js/english.js:1211 | `You should make a ___ before you start your project.` → `strategy` | Cụm `make a strategy` ít tự nhiên (thường nói develop / work out a strategy, hoặc make a plan). (chưa chắc) | `You should make a ___…` → `plan` (nhiễu `plane`, `planet`, `plant`), hoặc `develop a strategy` | 4 | 10 |
| js/english.js:1553 (ENG_TASKS mn) | `name=F[3]==='grapes'?'grapes':F[3]+'s'` sinh ra `strawberrys`, `peachs`, `cherriess` (chạy thật 3.000 lần thì ra cả ba) | Bé mầm non nhìn thấy và nghe đọc số nhiều sai chính tả | Thêm cột số nhiều vào FRUITS, hoặc hàm `enPl()`: -y→-ies, -ch/-sh/-s/-x→-es, `cherries` giữ nguyên | 1 | mn |

## Lặp lớp (cùng đáp án, cùng nhiễu, lớp 12 lặp lớp 10–11)

| file:line | nội dung hiện tại | vì sao sai | sửa thành | mức | lớp |
|---|---|---|---|---|---|
| js/english.js:1480 | `Many animals are in danger of ___.` (extinction) | Trùng nguyên văn câu ở :1224 (lớp 10) | Câu mới, khó hơn: `Hunting has driven the species to the brink of ___.` | 5 | 12 |
| js/english.js:1498 | `A ___ school trains students…` (vocational; nhiễu vacation, vocal, various) | Gần như y hệt :1332 (lớp 11), cùng bộ nhiễu | Đổi sang từ lớp 12 (`tertiary`, `internship`) | 5 | 12 |
| js/english.js:1497 | apprenticeship | Cùng từ, cùng nhiễu với :1334 (lớp 11) | Đổi từ khác | 5 | 12 |
| js/english.js:1417 | carbon footprint | Trùng :1133 (lớp 10) | Đổi từ khác | 5 | 12 |
| js/english.js:1430, 1431 | congestion, infrastructure | Trùng :1285, :1281 (lớp 11) và :981 (lớp 9) | Đổi từ khác | 5 | 12 |
| js/english.js:1481, 1482 | endangered, habitat | Trùng :1373, :1372 (lớp 11) và :899 (lớp 8) | Đổi từ khác | 5 | 12 |
| js/english.js:1371 | Biodiversity | Gần như y hệt :1225 (lớp 10) | Đổi từ khác | 5 | 11 |

## Số liệu lặp lớp 12

Cách đo: lấy mẫu 3.000 lần mỗi hàm sinh của lớp 6–12, khoá so sánh là câu hỏi + đáp án. Câu hỏi bỏ thẻ HTML nhưng giữ emoji; khoá trùng thì coi là một câu.

- **Phần Mở rộng tắt** (enExtra=false, mặc định): lớp 12 có 252 câu khác nhau. **125 câu (49,6 %) trùng lớp ≤ 10; 133 câu (52,8 %) trùng lớp ≤ 11.**
- **Phần Mở rộng bật**: 280 câu; 153 câu (54,6 %) trùng lớp ≤ 10 và cũng 153 câu (54,6 %) trùng lớp ≤ 11.
- Theo lượt hỏi, mảng `ENG[12]` có 10 hàm dùng chung và 10 bài riêng. Bé lớp 12 vì thế có khoảng **50 % lượt hỏi lấy từ hàm dùng chung**, và mọi câu của các hàm này đã có ở lớp dưới.
- Theo hàm dùng chung (số câu lớp 12 / trùng lớp ≤ 10 / trùng lớp ≤ 11):

| Hàm | Câu | Trùng ≤ 10 | Trùng ≤ 11 | Lớp có từ |
|---|---|---|---|---|
| WORDFORM | 8 | 8 | 8 | 10 |
| PASSIVE | 48 | 48 | 48 | 10 (lớp 9 nếu bật Mở rộng) |
| COND | 6 | 6 | 6 | 10 |
| RELATIVE | 9 | 9 | 9 | 9 |
| GERUND | 6 | 6 | 6 | **8** (lặp nguyên bốn lớp) |
| REPORTED | 10 | 10 | 10 | 9 |
| PHRASAL | 15 | 15 | 15 | 10 |
| ADJPREP | 12 | 12 | 12 | 10 |
| CONNECT | 10 | 10 | 10 | 10 |
| MODALS | 8 | 0 (8 nếu bật Mở rộng, có ở lớp 9) | 8 | 11 |
| SYN, ANT (Mở rộng) | 10 + 10 | 20 | 20 | 8 / 10 |
| INVERSION (Mở rộng) | 8 | 0 | 0 | chỉ lớp 12 |

- Bài riêng lớp 12 (ENG12_*): 120 câu, chỉ 1 câu trùng nguyên văn (:1480). Còn khoảng 7 câu khác gần trùng như bảng trên: cùng từ, cùng nhiễu, khác chữ một chút.
- **WORDFORM và GERUND chưa có trong kế hoạch.** Đề xuất: bỏ hai hàm này khỏi `ENG[12]`, hoặc chia ngân hàng câu theo cấp (WORDFORM_B1 cho lớp 10, WORDFORM_B2 cho lớp 12). GERUND lớp 12 cần các mẫu khó hơn: `regret / remember / stop / try + V-ing / to V` (khác nghĩa), `mind`, `can't help`, `be worth`, danh động từ hoàn thành.

## Đã soát, không thấy lỗi
- Lớp 10–12 (khoảng 360 câu, dòng 1112–1512): thì, câu bị động, câu điều kiện, mệnh đề quan hệ, câu chẻ, thể sai khiến, so/such, cụm động từ ba thành phần.
- Sự thật đã kiểm: Việt Nam vào ASEAN năm 1995, ASEAN có 11 thành viên (Timor-Leste vào năm 2025), Ban Thư ký ASEAN ở Jakarta, Tràng An là di sản hỗn hợp, Quan họ, Cúc Phương lập năm 1962.
- ENG_TASKS (1532–1584): ngoài lỗi số nhiều trái cây, không thấy lỗi khác. Ô ghép động từ lớp 4 có `do` và `make` cùng nghĩa "làm", nhưng `fMatch` đã chặn hai ô trùng nghĩa (formats.js:428), nên không lỗi.
