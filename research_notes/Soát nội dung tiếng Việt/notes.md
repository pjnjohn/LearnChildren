# Soát nội dung Tiếng Việt / Ngữ văn (mầm non → lớp 9)

Ngày soát: 2026-12-18. Chỉ đọc, không sửa code.

**Phạm vi:** `js/viet.js` (mọi bank, hàm sinh câu và `VIET_TASKS`), `js/formats.js` (`fGroup`, `fMatch`, `order`), `js/grade.js`, `js/lantern.js`, `js/rhyme.js` (Tàu vần), `js/trace.js` (Tô vần), `js/data.js` (`LETTERS_VI`), `js/stories-vn.js`, `js/stories-vn2.js`. Ưu tiên mầm non đến lớp 5.

**Không tính:** các lỗi đã có trong mục L*-0, V0, MN0 và LINT của `docs/superpowers/plans/2026-12-1*-*.md`, cùng các lỗi bản quyền. Danh sách các lỗi trùng ở mục 4.

**Lệch dòng:** các kế hoạch L2-0, L3-0, L5-0 được viết trước khi V0 thêm dòng vần "oi" (`viet.js:272`). Vì vậy, từ dòng 272 trở đi, số dòng trong kế hoạch nhỏ hơn số dòng hiện tại 1 đơn vị. Ví dụ: "VAN3 :419, :421" trong L3-0 nay là dòng 420 (oen/en) và 422 (iêu/ươu). Ghi chép lớp 3 (`tieng-viet.md:191`) xác nhận điều này.

## 1. Cách soát

- Nạp app bằng node vm. Bộ nạp ở `scratchpad/audit/load.js`. Các script của đợt này ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/vi-audit/`:
  - `syl.js`: bộ kiểm âm tiết;
  - `scan.js`: quét mọi chuỗi có dấu trong 15 file trong phạm vi và toàn bộ `js/`;
  - `sample.js`, `sample2.js`: sinh **5.000 câu mỗi hàm** của `VIET[mn..12]`, 3.000 câu mỗi hàm `VIET_TASKS`, 5.000 câu mỗi lớp `lnTask(0..9)` và 5.000 chuyến `rhymeTrip`;
  - `static.js`: kiểm khớp dữ liệu vần, âm đầu, ghép vần;
  - `confuse.js`: tìm cặp hai tiếng có biến thể s/x, ch/tr, d/gi/r, l/n, hỏi/ngã, -n/-ng, -t/-c cùng có mặt trong app.
- `syl.js` tách mỗi tiếng thành âm đầu + vần + thanh và kiểm:
  - vần có trong danh sách khoảng 150 vần viết hợp lệ;
  - luật k/gh/ngh chỉ đứng trước e, ê, i (y);
  - q luôn đi với u;
  - không có "ươ" mà thiếu âm cuối (phải viết "uơ": thuở);
  - vị trí dấu thanh: kiểu cũ (hòa) hay kiểu mới (hoà);
  - i/y ở tiếng Hán Việt.
- **Kết quả chính tả: rất sạch.** Ngoài từ phiên âm nước ngoài (vectơ, Niutơn, Xtốc-khôm…) và phương án sai cố ý của bài chính tả (cíu, koèn…), không có tiếng nào sai luật ghép chữ. Kiểm cặp s/x, tr/ch… cũng không thấy từ viết sai trong phạm vi.
- Lỗi thật nằm ở cách xếp vần và âm, câu có hai đáp án, nhãn sai, và chỗ dấu thanh không thống nhất.

## 2. Quy ước dấu thanh và i/y của app

**Vị trí dấu thanh.** App theo **kiểu mới**: dấu đặt ở âm chính (hoà, khoẻ, thuỷ, nhân hoá, tuỳ bút, luỹ tre, Uỷ ban).
- Toàn bộ `js/`: 723 lần viết kiểu mới, 110 lần kiểu cũ.
- Đây cũng là cách SGK theo CT 2018 viết, dựa trên quy định chính tả dùng cho SGK (QĐ 1989/QĐ-BGDĐT, 2018). ⚠️ *Chưa đối chiếu nguyên văn điều khoản về dấu thanh.*
- Chỗ viết kiểu cũ trong phạm vi soát:

| File:dòng | Chữ kiểu cũ | Ảnh hưởng |
|---|---|---|
| `viet.js:293-295` (VAN1) | tòa, khỏe, chòe, thủy | **Chính bài vần oa/oe/uy lớp 1**, còn hiện ở Tàu vần (`rhyme.js`) và Tô vần (`trace.js:21` đọc "vần oe, khỏe mạnh") |
| `viet.js:339` (DIG1) | khỏe | lớp 1 |
| `viet.js:373-374` (VAN2) | cứu hỏa, tàu thủy, lũy tre (cùng dòng có phương án sai "tuý xách" viết kiểu mới) | **bài chính tả ui/uy lớp 2** |
| `viet.js:45` (sentType2) | hiền hòa (trong khi `lantern.js:53` viết "hiền hoà") | lớp 2 |
| `viet.js:1151` (đồng dao) | khỏe | mầm non |
| `stories-vn.js:29, 82, 85, 86` | hóa, khỏe | truyện |
| `stories-vn2.js:20-31, 78, 80, 105, 107, 112` | Thủy (Sơn Tinh Thủy Tinh), khỏe (trong khi `viet.js:208` viết "Sơn Tinh, Thuỷ Tinh") | truyện |
| `stories-princess.js:13, 15, 78, 94, 104, 117`, `stories-quiz.js:142`, `stories-world.js:86` | thủy, khỏe, khóa, xóa | truyện (ngoài phạm vi chính) |
| Ngoài phạm vi | `science.js` (15), `flags.js` (5), `post.js` (4), `lifeskills.js` (4), `mini.js`, `clinic.js`, `basic.js`… | gộp vào LINT |

**i/y.** App viết **i** cho tiếng Hán Việt: kĩ, kí, lí, kì, Mĩ thuật. Tên riêng giữ y (Lý Công Uẩn) là đúng. Chỗ lệch:
- "kỹ" ở `stories-vn2.js:66`, `:86`, `stories-world.js:46`;
- "Mỹ" ở `viet.js:257` (2 lần, "chống Mỹ") và `viet.js:1098`, trong khi `viet.js:445` viết "Mĩ thuật".

## 3. Bảng lỗi MỚI

**Mức nặng:**
1. dạy sai chữ, sai vần, sai nghĩa;
2. hai đáp án đúng hoặc không có đáp án đúng;
3. nhãn sai;
4. câu gượng, không tự nhiên;
5. lọt lớp.

**Đợt:** MN0 (mầm non), V0b lớp 1, V0c lớp 2, V0d lớp 3, V0e lớp 4, V0f lớp 5, V0g lớp 6, V0h lớp 7, V0i lớp 8, V0j lớp 9, LINT (nhiều lớp). ⚠️ *Cách gán chữ cái V0b–V0g cho từng lớp là suy ra từ V0h = lớp 7, V0i = lớp 8, V0j = lớp 9 trong các kế hoạch.*

### 3.1. Mức 1: dạy sai

| # | File:dòng | Hiện tại | Vì sao sai | Sửa | Nguồn | Mức | Đợt |
|---|---|---|---|---|---|---|---|
| 1 | `data.js:23` (`LETTERS_VI`), `lantern.js:30` (`LN_ABC`) | Chữ **N** – "Nho", "chùm nho" | Tiếng "nho" có âm đầu **nh** (chữ ghép), không phải n. Bé học chữ N mà nghe âm "nhờ". Bảng này dùng cho Chữ cái, Tô chữ và Lồng đèn mầm non. | N – "Nấm 🍄 cây nấm" (hoặc "Na", "Nồi") | SGK Tiếng Việt 1 dạy n và nh là hai âm riêng; luật ghép chữ | 1 | MN0 + V0b |
| 2 | `viet.js:370` (VAN2, nhóm **an/ang**) | `['quả chanh','quả chan','🍋']` | "chanh" có vần **anh**, không thuộc an/ang. Bé học rằng "chanh" là chữ của nhóm an/ang. | Thay bằng `['cây đàn','cây đàng','🎸']` | Bảng vần SGK TV1–2 (anh là vần riêng) | 1 | V0c |
| 3 | `viet.js:372` (VAN2, nhóm **ai/ay**) | `['quả xoài','quả xoày','🥭']` | "xoài" có vần **oai** (âm đệm o), "xoày" có vần oay. Đây không phải lỗi ai/ay. | Thay bằng `['bãi biển','bãy biển','🏖️']` | Như trên (oai/oay là cặp vần riêng ở lớp 1) | 1 | V0c |
| 4 | `viet.js:420` (VAN3, nhóm **oen/en**) | `['ngọn nến','ngọn noến','🕯️']` | "nến" có vần **ên**, không phải en. *(L3-0 đã ghi "noến" là phương án vô nghĩa. Lỗi xếp sai vần của "nến" là lỗi mới; nên sửa cùng lúc.)* | Bỏ dòng này. Nếu cần từ thay, dùng một từ vần en, ví dụ "bông sen"; phương án sai lấy theo lỗi bé hay mắc như L3 đề xuất (hoen/hen, nhoẻn/nhẻn) | Bảng vần | 1 | V0d |
| 5 | `viet.js:293-295` (VAN1 oa/oe/uy), `:339`, `:373-374` (VAN2 iu/ưu, ui/uy) | tòa, khỏe, chòe, thủy; cứu hỏa, tàu thủy, lũy tre | Bài vần và bài chính tả ui/uy dạy đúng chỗ đặt dấu, nhưng ở đây dấu đặt kiểu cũ, ngược với 723 chỗ khác trong app và với SGK. Cùng một dòng VAN2 có cả "thủy" và "tuý". | toà, khoẻ, choè, thuỷ; cứu hoả, tàu thuỷ, luỹ tre | QĐ chính tả cho SGK (dấu ở âm chính) ⚠️ chưa đối chiếu nguyên văn | 1 | V0b, V0c |

### 3.2. Mức 2: hai đáp án đúng

| # | File:dòng | Hiện tại | Vì sao sai | Sửa | Nguồn | Mức | Đợt |
|---|---|---|---|---|---|---|---|
| 6 | `viet.js:1128-1130` (`mnSame`), `:1266` (tìm tranh mầm non) | Nghe âm đầu. Phương án nhiễu được lọc chỉ theo **chữ cái đầu**. | Giọng Bắc và giọng máy đọc trên iPad (giọng Linh, theo kế hoạch lớp 1 dòng 25) đọc **tr = ch** và **d = r = gi**. Bé nghe "chuối" và "trứng", "dê" và "rùa" có âm đầu như nhau, mà app báo sai. Tỉ lệ: **6,8%** câu `mnSame` (339/5.000); **11%** lượt tìm tranh (331/3.000). | Lọc thêm theo lớp âm: `{ch,tr}`, `{d,gi,r}`, `{s,x}`. Có thể cân nhắc thêm `{v,d}` cho giọng Nam. | Ngữ âm phương ngữ Bắc (Đoàn Thiện Thuật, *Ngữ âm tiếng Việt*) | 2 | MN0 |
| 7 | `viet.js:343-349` (`digOf`, `digFind`) | "Tiếng 'nghé' bắt đầu bằng **âm** gì?" có phương án ng, ngh. "Tiếng nào bắt đầu bằng 'ng'?" có phương án nghé, nghe, nghĩ. "ghế" có phương án g. | ng/ngh và g/gh là **cùng một âm**, chỉ khác chữ ghi (SGK gọi là ngờ đơn / ngờ kép, gờ đơn / gờ kép). Ngoài ra, chuỗi chữ "nghé" cũng bắt đầu bằng "ng". Tỉ lệ: **27%** câu `digOf`, khoảng **18%** câu `digFind`. | Hỏi "bắt đầu bằng **chữ** gì". `digFind` không lấy tiếng ngh… khi hỏi ng, và không lấy tiếng g… khi hỏi gh (và ngược lại). | SGK TV1 (âm /ŋ/ ghi bằng ng/ngh) | 2 | V0b |
| 8 | `viet.js:361` (DOC1) | "Voi dùng vòi để làm gì?" Đáp án: Uống nước. Phương án nhiễu: **Ngửi hoa**. | Vòi voi chính là mũi, voi dùng vòi để ngửi thật. Phương án nhiễu là một sự thật. | Đổi phương án nhiễu thành "Bay", "Hát" | Kiến thức sinh học | 2 | V0b |
| 9 | Bài xếp câu (`formats.js:123`, chỉ nhận đúng một thứ tự): `viet.js:27`/`:364` (SENT1), `:476` (SENT3), `:1214` (SENT5), `:71` qua `:1302` (SUBJ lớp 4), `lantern.js:47-49` (LN_SENT, ghi chú "câu chỉ có một thứ tự đúng") | "Em quét nhà giúp mẹ", "Em chăm chỉ học bài", "Em giúp mẹ nấu cơm", "Mẹ mua cho em cái áo", "Cả lớp em chăm chỉ học", "Những bông hoa hồng nở rộ trong vườn", "Các bạn học sinh chăm chú nghe giảng", "Bà kể chuyện cổ tích cho em nghe" | Mỗi câu còn một thứ tự khác cũng đúng: "Em giúp mẹ quét nhà", "Em học bài chăm chỉ", "Em nấu cơm giúp mẹ", "Mẹ mua cái áo cho em", "… học chăm chỉ", "… trong vườn nở rộ", "… nghe giảng chăm chú", "Bà kể cho em nghe chuyện cổ tích". Bé xếp đúng nghĩa mà vẫn bị lắc thẻ. *(Đã kiểm: chữ hoa đầu câu khoá được tiếng đầu, nên đảo chủ ngữ và tân ngữ không thành vấn đề.)* | Bỏ các câu này khỏi bài xếp, hoặc thêm `alts` cho định dạng `order`, nhận mọi thứ tự trong danh sách. | Ngữ pháp | 2 | V0b–V0e; thêm `alts` vào LINT |
| 10 | `viet.js:57`, `:203`, `:389`, `:427` dùng ở `synoQ` (lớp 5–6), `syn3`; bài nối `:1305` (lớp 5), `:1292` (lớp 3); `lantern.js:88` (lớp 6–7) | Phương án nhiễu lấy từ cặp đồng nghĩa khác | Các cặp gần nghĩa lẫn sang nhau: to / lớn / to lớn / khổng lồ; nhanh / mau / nhanh nhẹn / hoạt bát / lanh lợi; vui vẻ / vui tươi / hạnh phúc / sung sướng; quê hương / quê nhà / đất nước / tổ quốc / non sông. Ví dụ: "Đồng nghĩa với 'to'" có cả "lớn" và "khổng lồ". Tỉ lệ (không tính lỗi "chăm chỉ" đã có trong L5-0): khoảng **5%** câu `synoQ`, **10,7%** lượt nối lớp 5, **13,2%** lượt nối lớp 3, khoảng **4%** câu đồng nghĩa ở Lồng đèn. | Gắn mỗi từ một mã nhóm nghĩa. `pairs`, `fMatch` và `lnTask` không lấy hai từ cùng nhóm. *(Liên quan đến việc L4-0 sửa `pairs` cho thành ngữ, nhưng kho đồng nghĩa và `lantern.js` chưa có trong kế hoạch nào.)* | Hoàng Phê (các mục từ đều là "to, lớn") | 2 | V0d, V0f, V0g + LINT |
| 11 | `viet.js:381` (`proper2`, lớp 2) | Đáp án duy nhất đúng là `hồ Gươm`. "Hồ Gươm" là phương án **sai**. | Ngay trong app viết "Hồ Gươm": `viet.js:459`, `:467`, `:497`, `:499`, `stories-vn2.js:58`. Sách cho trẻ cũng thường viết "Hồ Gươm" như một tên riêng đã thành tên. Hai cách viết cùng được dùng, không nên chấm sai một cách. | Bỏ mục này, hoặc nhận cả hai. Thống nhất một cách viết trong toàn app. | ⚠️ Chưa đối chiếu: Nghị định 30/2020 (Phụ lục II, tên địa lí) và bài "Hồ Gươm" trong SGK TV2 | 2 | V0c |
| 12 | `viet.js:215` (RHET "Nói quá") | "Đen như cột nhà cháy" | Câu có từ "như", tức cũng là **so sánh**, mà "So sánh" có trong phương án | Thay bằng câu nói quá không có từ so sánh: "Nói cạn lời mà nó vẫn không nghe" (tự viết) | SGK Ngữ văn 7 (nói quá thường đi cùng so sánh) | 2 | V0g |
| 13 | `viet.js:216` (RHET "Liệt kê") | "Gió thổi, mây bay, chim hót, **hoa cười**" | "Hoa cười" là **nhân hoá**, mà "Nhân hoá" có trong phương án | "Gió thổi, mây bay, chim hót, lá rơi" | Như trên | 2 | V0g |
| 14 | `viet.js:9` + `:1277` (nối tên hình lớp 1) | 😴 ngủ / 🛋️ nghỉ ngơi; 🏠 ngôi nhà / 🏡 nghỉ hè có thể ra cùng lượt | Hình gần như nhau, bé dễ nối chéo (1,3% số lượt). "🚣 ghe" là từ miền Nam, trẻ miền Bắc ít biết. | Bài nối không lấy "🏡 nghỉ hè" và "🛋️ nghỉ ngơi" (vẫn giữ ở bài điền chữ, vì ở đó có chữ đi kèm); có thể thêm "🎧 nghe nhạc". Bỏ "ghe" khỏi bài nối. | – | 2 | V0b |
| 15 | `viet.js:455-457` (`theme3`) | "bạn bè" xếp vào trường học; "chăm sóc" xếp vào gia đình; "giúp đỡ", "chia sẻ" xếp vào cộng đồng | Câu hỏi luôn có đủ 5 chủ điểm, nên các từ này hợp với hơn một chủ điểm | Thay bằng từ chỉ thuộc một chủ điểm, ví dụ "bàn ghế học sinh", "ông nội", "tổ dân phố" | – | 2 | V0d |
| 16 | `viet.js:660` (`adv6` "mục đích") | "**Vì tương lai**, chúng ta phải chăm học." | "Vì" vừa chỉ nguyên nhân vừa chỉ mục đích. L4-0 đã sửa câu giống hệt ("Vì Tổ quốc", `:183`), nhưng câu lớp 6 chưa sửa. | "Để có tương lai tốt đẹp, …" | SGK Ngữ văn 6 (trạng ngữ) | 2 | V0g |
| 17 | `viet.js:497` (`noun4`) | "sông Hồng" xếp là danh từ riêng | Đây là cụm "sông" (danh từ chung) + "Hồng" (danh từ riêng), nên câu hỏi "chung hay riêng?" có hai cách hiểu | Chỉ hỏi "Hồng", hoặc in đậm phần cần hỏi | SGK TV4 (danh từ chung, danh từ riêng) | 2 | V0e |
| 18 | `viet.js:498`, `:502` (`pred4`, xếp loại vị ngữ bằng regex) | "Dòng sông quê em uốn lượn quanh làng" → "Ai làm gì?" | Vị ngữ này tả đặc điểm của dòng sông, nên cũng là "Ai thế nào?" | Bỏ câu này khỏi bài xếp loại vị ngữ | – | 2 | V0e |

### 3.3. Mức 3: nhãn sai, gọi sai tên

| # | File:dòng | Hiện tại | Vì sao sai | Sửa | Nguồn | Mức | Đợt |
|---|---|---|---|---|---|---|---|
| 19 | `viet.js:565-568` (`pair5` "Cặp kết từ nối các **vế câu ghép**") | "Nhờ chăm chỉ luyện tập mà bạn Nam bơi rất giỏi." "Do thức khuya nên sáng nay em dậy muộn." "Dù bị ốm nhưng Minh vẫn làm đủ bài." "Chẳng những cây cho bóng mát mà còn cho quả ngọt." "Bạn ấy không chỉ chăm học mà còn hay giúp bạn." | Một vế thiếu chủ ngữ nên đây là **câu đơn**, không phải câu ghép. Bé học sai khái niệm câu ghép. | Thêm chủ ngữ cho vế thiếu: "Nhờ Nam chăm chỉ luyện tập mà bạn ấy bơi rất giỏi." "Do em thức khuya nên sáng nay em dậy muộn." "Dù Minh bị ốm nhưng bạn ấy vẫn làm đủ bài." "Chẳng những cây cho bóng mát mà cây còn cho quả ngọt." "Không chỉ bạn ấy chăm học mà bạn ấy còn hay giúp bạn." | SGK TV5 bài Câu ghép: mỗi vế có cấu tạo như một câu đơn, có chủ ngữ và vị ngữ | 3 | V0f |
| 20 | `lantern.js:55-60` (`LN_KIND5`, `LN_KIND_HINT`, `LN_KIND_Q`) | Nhãn "quan hệ từ" | SGK theo CT 2018 gọi là **kết từ**. L5-0 chỉ đổi tên ở `viet.js:76`. | Đổi thành "kết từ" ở cả 3 chỗ | SGK TV5 (KNTT) | 3 | V0f |
| 21 | `viet.js:1312` (`vietHint`, chủ đề âm đầu, mầm non – lớp 3) | "Mình nghe **tiếng** đầu tiên phát ra nhé!" | Trong môn Tiếng Việt, "tiếng" nghĩa là âm tiết. Câu này bảo bé nghe cả âm tiết đầu, trong khi bài hỏi âm đầu. | "Mình nghe âm đầu tiên khi đọc tiếng đó nhé!" | Thuật ngữ SGK TV1 | 3 | MN0, V0b |
| 22 | `viet.js:1124-1125` (`MN_AMDAU`) | ếch → "Ê", ong → "O", ghi là "âm đầu" | Hai tiếng này **không có âm đầu**. Hiện chỉ dùng làm phương án nhiễu, và `mnAmDau` không còn được gọi. | Ghi rõ là "chữ đầu", hoặc bỏ hai dòng này | SGK TV1 | 3 | MN0 |

### 3.4. Mức 4: câu gượng, câu nhiễu vô lí

| # | File:dòng | Hiện tại | Vì sao chưa ổn | Sửa | Mức | Đợt |
|---|---|---|---|---|---|---|
| 23 | `viet.js:435` (CMP3) | "**Hạt mưa rơi** lộp độp như tiếng trống." Câu hỏi: "hạt mưa rơi được so sánh với gì?" | Đem một vật (hạt mưa) so với một âm thanh (tiếng trống) là khập khiễng | "**Tiếng mưa** rơi lộp độp như tiếng trống." Vế được so sánh: "tiếng mưa" | 4 | V0d |
| 24 | `viet.js:419` (VAN3 oc/ooc), `:421` (VAN3 ay/ây) | Phương án sai: ngoọc trai, moọc lên, hoọc bài, đoọc sách, boóc kẹo, con coóc; máy bây, chậy nhảy, sây sưa, cay cối, bàn tây | Không bé nào viết sai như vậy. L3-0 chỉ ghi hai dòng 420 và 422 (theo dòng hiện tại). | Phương án sai theo lỗi bé hay mắc (ay/ây: "xay/xây", "thợ xây/thợ xay" đã ổn) | 4 | V0d |
| 25 | `viet.js:563` (`sense5`) | "Chiếc **tay** áo bị ngắn." | Không ai nói "chiếc tay áo" | "**Tay** áo của em bị ngắn." | 4 | V0f |
| 26 | `viet.js:158` (HOI_NGA) | sữa tươi = "đồ uống từ bò" | Định nghĩa gượng, và sữa không chỉ có từ bò | "sữa mới vắt, chưa chế biến nhiều" | 4 | V0d |
| 27 | `viet.js:205` (PERSON_S) | "Những **chú** hoa sen ngủ say trong đầm." | Không ai gọi hoa là "chú". Phép nhân hoá đã nằm ở "ngủ say". | "Những bông sen ngủ say trong đầm." | 4 | V0d |
| 28 | `viet.js:1172` (MN_TRAINGHIA) | "áo vừa lăn ra đất" | Áo không tự lăn | "áo vừa bị lấm đất thì …" | 4 | MN0 |
| 29 | `viet.js:1163` (MN_NGHE) | "Ông đang **làm gì**?" Đáp án: 📰 (đồ vật) | Hỏi việc làm mà đáp án là đồ vật | "Ông đang đọc gì?" | 4 | MN0 |
| 30 | `viet.js:848` (`compound9`) | "Dòng sông quê em hiền hoà chảy." | Trật tự từ gượng | "Dòng sông quê em chảy hiền hoà." | 4 | V0j |
| 31 | `viet.js:643` (`meta6`) và `:68` (PROVERB) | "gần đèn thì **sáng**" và "gần đèn thì **rạng**" | Cùng một câu tục ngữ, app chép hai cách | Thống nhất "rạng" | 4 | V0g |
| 32 | `viet.js:286` (VAN1 "ung") | Tiếng "**Trung**" viết hoa | Trong `vanFind` và Tàu vần, chỉ một thẻ viết hoa giữa các thẻ chữ thường, nên chữ hoa làm lộ thẻ đó | Dùng "trung thu" (dạng chữ thường để luyện vần) hoặc đổi sang tiếng "thùng" | 4 | V0b |
| 33 | `viet.js:483` + `:643` ("râm bụt") và `science.js:696` ("dâm bụt") | Hai cách viết | ⚠️ Chưa kiểm chứng: Hoàng Phê ghi "dâm bụt", "râm bụt" là biến thể? | Thống nhất một cách | 4 | LINT |
| 34 | `viet.js:583` (`RESPECT5`) | Đáp án đúng duy nhất: "viếng **Lăng Bác**". Không có phương án "lăng Bác". | `viet.js:126` viết "Viếng lăng Bác" (tên bài thơ). Viết hoa "lăng" là chưa thống nhất. | ⚠️ Cần chủ dự án hoặc giáo viên chọn một cách. Nên dùng câu không gây tranh cãi, ví dụ "Bác Hồ", "Người". | 2/4 | V0f |

**Lọt lớp:** không thấy lỗi mới. Các chỗ lọt lớp ở lớp 4–5 (`spellInit`, `hoiNga`, `findCompare`) đã có trong LINT.

Một điểm ghi để thống nhất, không tính là lỗi: Lồng đèn mầm non hỏi chữ cái in hoa (`lantern.js:69-72`), trong khi MN0 đã bỏ chữ in hoa ở `mnAmDau`. Chương trình GDMN 5–6 tuổi có nội dung "nhận dạng chữ cái", nên đây không sai. Chỉ cần thống nhất với quyết định MN0.

**Từ địa phương bị chấm là lỗi:** chỉ gặp ở #6 (tr/ch, d/r trong bài nghe âm mầm non). `localQ` và `impl8` ghi rõ là từ địa phương nên đúng.

## 4. Đã thấy nhưng đã có trong kế hoạch (không tính)

- `synoQ`: "chăm chỉ" vừa là từ hỏi vừa là phương án, khoảng 1% số câu (L5-0).
- `syn3`: "gan dạ" có phương án "dũng cảm" (L3-0).
- VAN3: phương án vô nghĩa ở dòng 420 và 422 (L3-0).
- `diep5:575`: chép sai câu thơ của Nguyễn Duy (L5-0, nằm trong các câu có tác giả).
- RHET `:213` (L7-0).
- DOC2 `:405` "Mách cô giáo" (L2-0).
- `countWords` (LINT).
- `wordKind4` (L4-0).
- PROVERB (L4-0).
- `LINKSENT` (L5-0).
- "bạn ấy" là đại từ (L5-0).
- "Quan hệ từ" ở `viet.js:76` (L5-0).

**Đối chiếu với kế hoạch lớp 1** (`2026-12-17-lop-1-cac-mon.md`): **0** trong 34 lỗi trên đã có trong kế hoạch này. Mục gần nhất là V2 dòng 88: DOC1 dùng chữ chưa học ("mướp", "bưởi"). Đó là lỗi khác với #8.

## 5. Đề xuất kiểm tự động cho `tests/content-lint.mjs`

Mỗi kiểm dưới đây là một kiểm mới. Đặt chung luồng Tiếng Việt, dùng cơ chế chuẩn (ratchet) với các lỗi đang có.

1. **Kiểm âm tiết (phonotactics).**
   - Chép `scratchpad/vi-audit/syl.js` vào `tests/lib/vi-syllable.mjs`. Nó tách âm đầu (27 âm, tính cả gi, qu), vần (danh sách khoảng 150 vần viết) và thanh.
   - **Cứng:** mọi tiếng trong đáp án đúng và trong đề phải hợp lệ.
   - Phương án sai chỉ được phép không hợp lệ khi chủ đề khớp `/Chính tả/`.
   - Có danh sách ngoại lệ cho từ phiên âm, lưu ở `tests/data/vi-loan.json` (vectơ, Niutơn, Ga-vrốt, Đắk Lắk…).
2. **Luật c/k/q, g/gh, ng/ngh.**
   - k, gh, ngh chỉ đứng trước e, ê, i, y.
   - c, g, ng không đứng trước e, ê, i.
   - q phải đi với u.
   - Áp dụng cho đáp án đúng ở mọi bài.
3. **Vị trí dấu thanh và i/y.**
   - Đếm vần mở oa, oe, uy có dấu đặt trên o/u (kiểu cũ). Chuẩn hiện tại là 110 chỗ trong toàn app; chỉ được giảm, không được tăng.
   - Riêng VAN1, VAN2, DIG1, `trace` phải bằng 0 (kiểm cứng).
   - Báo các tiếng Hán Việt ky/ly/my/ty/sy viết bằng y khi không viết hoa (tên riêng thì bỏ qua).
4. **Khớp dữ liệu vần và âm** (kiểm tĩnh, cứng):
   - VAN1: vần của tiếng phải bằng tên mục;
   - VAN2/VAN3: tiếng khác nhau giữa từ đúng và từ sai phải có vần thuộc cặp đang luyện (bắt được #2, #3, #4);
   - DIG1, CT_RULES, SPELL_WORDS, LN_SYLL: âm đầu tách được phải bằng âm ghi trong dữ liệu;
   - `LETTERS_VI`, `LN_ABC`, `MN_AMDAU`: từ ví dụ của chữ X phải có âm đầu đúng bằng X, không phải chữ ghép bắt đầu bằng X (N ≠ nh, C ≠ ch, G ≠ gh/gi, K ≠ kh, T ≠ th/tr, P ≠ ph). Bắt được #1.
5. **Phương án nhiễu cùng âm.**
   - Câu nghe âm đầu mầm non: không được có phương án nhiễu cùng lớp âm `{ch,tr}`, `{d,gi,r}`, `{s,x}` với đáp án.
   - Câu "âm đầu" lớp 1: không trộn `{ng,ngh}`, `{g,gh}`, `{c,k,q}`, trừ khi đề hỏi "chữ".
   - Bắt được #6, #7.
6. **Nhóm nghĩa.**
   - Thêm `tests/data/vi-nghia.json` gồm các nhóm gần nghĩa và trái nghĩa.
   - Câu đồng nghĩa, trái nghĩa và các bài nối, Lồng đèn: không có hai phương án (hay hai cặp) cùng nhóm.
   - Từ đang hỏi không được nằm trong phương án.
   - Bắt được #10 và lỗi L5-0.
7. **Bài xếp câu có nhiều thứ tự đúng.**
   - Định dạng `order` nhận thêm `alts`.
   - Lint báo các câu trong SENT1, SENT3, SENT5, SUBJ, LN_SENT có dấu hiệu đảo được mà chưa có `alts`: kết thúc bằng "giúp X", "cho X (nghe)"; có "chăm chỉ", "chăm chú" ở giữa hoặc cuối câu; có cụm chỉ nơi chốn "trong …", "trên …". Người soát duyệt danh sách một lần.
8. **Câu ghép.**
   - Với câu xếp nhãn câu ghép (`pair5`, `COMPOUND_C`, `compound9`), báo vế mở đầu bằng "Nhờ/Do/Dù/Vì/Tuy/Mặc dù" mà ngay sau đó là động từ hay tính từ (từ trong `W_HD`, `W_DD` hoặc danh sách nhỏ), và câu có "mà còn" mà không có chủ ngữ ở vế sau.
   - Đây là kiểm đoán (heuristic), chỉ báo để người soát xem. Bắt được #19.
9. **Viết hoa nhất quán.**
   - Một tên riêng (so không phân biệt hoa thường) không được vừa là đáp án đúng vừa là phương án sai ở chỗ khác với cách viết hoa khác.
   - Ví dụ: "Hồ Gươm" / "hồ Gươm" (#11), "Lăng Bác" / "lăng Bác" (#34).
10. **Thuật ngữ trong lời gợi ý.** Lời gợi ý của chủ đề âm đầu hay vần không được chứa "tiếng đầu tiên" (#21).
11. **Nhãn thuật ngữ cũ.** Trong `viet.js` và `lantern.js` không còn chuỗi "quan hệ từ", "câu cầu khiến/nghi vấn/trần thuật" ở lớp ≤ 5 (#20).

## 6. Điểm chưa kiểm chứng

- Nguyên văn điều khoản về vị trí dấu thanh và về i/y trong quy định chính tả dùng cho SGK (QĐ 1989/QĐ-BGDĐT, 2018). Phần trên dựa vào cách SGK hiện hành viết và vào việc chính app chủ yếu viết kiểu mới.
- Cách viết "Hồ Gươm" / "hồ Gươm" và "Lăng Bác" / "lăng Bác" trong Nghị định 30/2020 và trong SGK TV2, TV5 (#11, #34).
- "dâm bụt" / "râm bụt" trong Từ điển Hoàng Phê (#33).
- Giọng máy đọc "Linh" trên iPad có thật đọc tr giống ch, d giống r không. Ghi nhận này theo ngữ âm giọng Hà Nội, chưa nghe thử trên máy (#6).
- Danh hiệu "Bà mẹ Việt Nam anh hùng": có viết hoa "Anh hùng" theo Nghị định 30 không (`RESPECT5:578`, chưa đưa vào bảng).
- Cách gán chữ cái V0b–V0g cho từng lớp (xem mục 3).
