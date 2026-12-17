# Kế hoạch: Tiếng Anh lớp 8–9 – P0 (sửa ngay, cùng L0), Bản P (lớp 8), Bản Q (lớp 9)

Ngày: 2026-12-17 · Nguồn chính: `reports/Tiếng Anh lớp 8 9 trọng tâm.md`. Các phần cần đọc kỹ trong báo cáo:
- bảng chín cách nhanh nhất ở tuổi 13–15 và hai điều không nên làm;
- bảng dạng đề Hà Nội / TP.HCM 2026 và cột "hoạt động êm trong app";
- tám phòng học (Góc ôn theo dạng đề, máy tập họ từ, kệ bài đọc thông tin, thẻ ngữ pháp, vòng viết, phòng nói, góc mùa thi, kế hoạch tuần);
- hai bảng tra GS8 và GS9;
- kiểm mã (chín vấn đề) và bảng nhãn đã có / sửa / mới;
- việc chủ dự án cần quyết, đo gì, điểm phải kiểm;
- phần kỹ thuật (P0, chủ đề, Góc ôn, viết lại câu, kệ đọc, viết, phòng nói, góc mùa thi, `en_check`, test).

Đọc thêm:
- `docs/superpowers/plans/2026-12-17-tieng-anh-lop-6-7.md`: **toàn bộ phần nền dùng chung** (L0, chế độ lớn `.teen`, cáo bạn học, `enPlan`, sổ từ v2, phim bộ, kệ truyện, Góc phát âm, thẻ quy tắc có `why`, Góc ôn năm dạng, vòng viết bậc 12–15, `EN_REF_GS`). Kế hoạch này chỉ ghi phần thêm cho lớp 8–9;
- `docs/superpowers/plans/2026-12-17-tieng-anh-lop-5.md`, `…-lop-4.md`, `…-lop-3.md`, `…-ban-e.md`: vòng viết, `enParas`, ghi âm theo tuần, `EN_BOOKS`, Góc ôn, bộ máy hoạt cảnh;
- `QUY-TAC.md`.

**Thứ tự:**
- Bản P/Q làm sau Bản L/M (lớp 6–7) và sau lượt rà soát mọi môn của lớp 7, theo quy tắc mở rộng theo lớp.
- Lớp 8–9 dùng các phần chung chưa có trong mã: bộ máy hoạt cảnh (E), `EN_BOOKS`, vòng đọc, Góc ôn (H/I), vòng viết và ghi âm theo tuần (J/K), lịch ôn (N/O), chế độ lớn, sổ từ v2, Góc phát âm, thẻ quy tắc, `fmt:'odd'|'stress'|'cloze'|'rewrite'` (L/M).
- **Riêng P0 làm ngay, cùng đợt với L0** (và R0 của lớp 10–12): test `english-l0` quét phương án của mọi lớp 6–12, nên nếu lớp 8–9 chưa sửa thì test đó không qua. Thứ tự commit trong đợt: L0 → P0 → R0, chạy toàn bộ test một lần ở cuối đợt.

## Nối tiếp lớp 6–7

Báo cáo lớp 8–9 giả định vòng viết lớp 6–7 là bậc 11–14 và bước hình thái 1–12. Kế hoạch lớp 6–7 đã chốt khác, nên kế hoạch này **đánh số lại**:

- **Viết:** lớp 6–7 dùng **bậc 12–15**. Lớp 8 làm **bậc 16** (email đặt chỗ hoặc phản hồi lịch sự, đoạn văn có câu chủ đề – 3 ý – kết, 100–130 từ). Lớp 9 làm **bậc 17** (đoạn nêu ý kiến khoảng 150 từ có nhượng bộ và lý do, viết lại câu theo cấu trúc). Báo cáo ghi "bậc 15–16" thì đọc là 16–17.
- **Bước hình thái:** lớp 6–7 dùng **bước 31–42** (-ment, -sion, -ous, -able, im-/in-, -al, -ive, -ity, -ance/-ence, mis-, over-, -ise/-ize). Lớp 8 làm **bước 43–48**, lớp 9 làm **bước 49–54**. Báo cáo ghi "bước 13 trở đi" thì đọc là 43 trở đi. Chỉ dùng phụ tố L/M chưa dạy (ví dụ -en, en-, re-, -ify, -hood/-ship, under-, inter-, -ist/-ian, non-); phụ tố đã dạy chỉ được ôn qua dạng "chọn từ loại theo vị trí". Đối chiếu danh sách bước 31–42 trong mã trước khi soạn.
- **Kệ đọc mở rộng:** lớp 7 dừng ở mức 11. Lớp 8 dùng **mức 11 (ôn) và 12**, lớp 9 dùng **mức 12 và 13**. Kế hoạch lớp 10–12 bắt đầu từ tầng 13–14.
- **Sổ từ:** giữ `enSeen` v2 của L3 (lịch 1–3–7–14–30, tối đa 12 từ một ngày, `MAX` khoảng 2.500). Lớp 8–9 chỉ thêm họ từ và cụm từ của chủ đề, không đổi lịch.
- **Góc ôn:** L/M có cửa "theo Unit" với năm dạng. P/Q thêm cửa thứ hai **"theo dạng đề"** với 11 dạng, dùng lại năm `fmt` sẵn có và thêm `fmt:'error'|'dict'|'wordform'|'combine'`.
- **Phát âm:** Góc phát âm v1/v2 của L/M giữ nguyên. Lớp 8–9 không thêm nhóm âm mới, chỉ dùng lại khi Unit cần (luyện theo khối, không trộn).

## Trọng tâm lớp 8–9

Em **tự nhớ lại** những gì đã học, trộn các cấu trúc dễ nhầm, mỗi lần sai có một dòng "vì sao".

- **Luyện truy xuất** là kỹ thuật có bằng chứng mạnh nhất (g ≈ 0,70, học sinh trung học lợi nhiều nhất). Góc ôn theo dạng đề chỉ là cái vỏ; ruột là từ, cấu trúc và bài đọc em đã gặp trong app.
- **Ngữ pháp tường minh** bằng tiếng Việt, rồi luyện theo khối, rồi ôn xen kẽ ở các ngày sau. Phát âm vẫn luyện theo khối.
- **Họ từ và cụm từ** thay cho từng từ rời: *decide – decision – decisive*, *make a decision*, *look after*.
- **Đọc bài thông tin** chia trang, không cuộn, không đồng hồ, mỗi bài một chiến lược đọc.
- **Viết** đoạn văn và email bằng bàn phím, máy kiểm vài lỗi chắc chắn của người Việt, em tự sửa rồi so bài mẫu.
- **Nghe nói** không có trong đề vào 10, nên app giữ bằng Piper và phòng nói riêng: nói ngay, nói lại, một tuần sau nói lần nữa.
- **Mùa thi:** góc viết ra điều lo (riêng tư hoàn toàn), kế hoạch tuần em tự chọn. Không điểm, không chuỗi ngày, không đồng hồ mặc định.
- Môn thi thứ ba năm 2027 **chưa chốt**: mọi dạng bài phải có giá trị cả khi không có kỳ thi.

Phần lớn bằng chứng đo ở người lớn hoặc chỉ có bản tóm tắt. Khu bố mẹ không hứa con số nào.

## Quyết định (áp theo gợi ý trong báo cáo, chủ dự án đã giao áp đề xuất)

| Điểm | Quyết định |
|---|---|
| Thời điểm làm P0 | Làm ngay, cùng đợt L0, một lần chạy test ở cuối đợt. |
| Phạm vi `gentle` | **Mọi lớp**, như L0. |
| Dạng sai trong bài kiểu đề | Lớp 8–9 có **dạng thật nhưng sai ngữ cảnh**, kể cả trong "tìm lỗi". Từ không tồn tại thì không bao giờ. Piper chỉ đọc câu đúng. |
| Cấu trúc ngoài sách (bị động, điều kiện loại 2–3, câu hỏi đuôi, thì nâng cao, `used to` ở lớp 8) | Tách sang làn **"Mở rộng"** em tự bật (`settings.enExtra`, mặc định tắt). Xét lại sau khi kiểm chương trình 2018 và đề 2026. |
| Thi thử theo giờ | Tuỳ chọn, **chỉ lớp 9 học kỳ 2**, đồng hồ ẩn mặc định, không bao giờ dừng bài, không điểm. |
| Kiểu đề theo tỉnh | Em chọn "chung" (mặc định), Hà Nội hoặc TP.HCM. |
| Ghi âm phòng nói | Chỉ ghi âm, không quay hình, không phụ thuộc quyền camera của Studio. |
| Trang viết điều lo | Riêng tư hoàn toàn: mặc định không lưu, bố mẹ không bao giờ thấy, không gửi lượt dùng nào. |
| Kiểm bài viết | Theo quy tắc. Mô hình sửa lỗi nhỏ trên máy chỉ thử sau khi đo trên iPad thật. |
| Màn cuối lượt "Bé đúng ngay X trên 8 câu!" | **Thay bằng câu tả việc đã làm, không số** (áp mọi môn, vì dòng này nằm ở `js/core.js` chung). |
| Hai câu gây áp lực thi | Thay bằng câu cùng cấu trúc, ngữ cảnh khác. |
| Góc ôn dạng đề khi môn thi 2027 chưa chốt | Làm, như một lớp vỏ mỏng trên luyện truy xuất. |
| Kế hoạch tuần có cho bố mẹ thấy không | Em chọn chia sẻ hay không, mặc định không. |
| Số chủ đề | 12 chủ đề mỗi lớp, mỗi Unit GS8/GS9 khớp đúng một chủ đề. |
| Tên Unit, tên sách | Chỉ ở khu bố mẹ và Góc ôn phần bố mẹ, dạng "Tiếng Anh 8 Global Success – Unit N". |

## Quy tắc chung

- Giống kế hoạch lớp 6–7:
  - không điểm, không chuỗi ngày, không huy hiệu, không xếp hạng, không phạt, không gạch đỏ;
  - chọn sai không có âm báo sai hay mặt buồn, **`gentle` áp cho mọi lớp**;
  - em tự chọn, có bạn đồng hành (cáo bạn học), học xong mở thêm thế giới;
  - mọi thứ chạy trong máy;
  - tên hiện hai thứ tiếng kèm IPA theo giọng;
  - emoji Unicode ≤ 12.
- **Không tạo, tải hay đóng gói tệp âm thanh nào (.mp3/.wav/.ogg/.m4a) cho câu chữ tiếng Anh.**
  - Bài đọc, câu đề, bài mẫu, bài nói mẫu đều do Piper đọc trong máy, giọng Mỹ hoặc Anh, cả hai giọng đã tải đều được giữ.
  - Nội dung chỉ là dữ liệu văn bản, nạp khi mở, có giới hạn: mỗi bài đọc ≤ 8 KB, mỗi trang khoảng 90 từ, `js/en-exam.js` nạp khi mở Góc ôn.
- Bản ghi âm và bài viết riêng tư chỉ ở trên máy, mặc định tắt / không lưu, không bao giờ gửi đi.
- Mọi nội dung AI viết phải qua `tools/en_check.mjs`, rồi **đưa chủ dự án duyệt trước khi commit**.
- Không chép bài, audio, hội thoại hay câu đề nào của sách giáo khoa và đề thi. Không dùng đề lưu hành làm nội dung. Không dùng tên người thật.
- Tên Unit chỉ ở khu bố mẹ, dạng "Tiếng Anh 8 Global Success – Unit N" / "Tiếng Anh 9 Global Success – Unit N".
- Không chặn giao diện: đọc trước bằng bộ đệm, việc nặng chạy nền.
- Làm trên nhánh `feat/them-noi-dung`.
  - Chỉ stage file của mình.
  - Phần phiên khác đang sửa mà chưa commit thì chờ.
  - Giữ CRLF.
- Mỗi bản một commit. Chạy toàn bộ test một lần ở cuối. Hỏi trước khi push lên main. Báo cáo bằng tiếng Việt.

**Việc nhỏ cần kiểm ngay (báo cáo đã nêu):** `QUY-TAC.md` dòng "Emoji chỉ dùng tới Unicode 11/12" đã loại 🪑. Báo cáo thấy chủ đề `g1-home` (phần bản 185 của phiên kia) dùng 🪑. Ở cây làm việc hiện tại, `g1-home` trong `js/english-world.js` đã dùng 💺 cho "chair". Người làm chỉ cần kiểm lại khi bắt đầu đợt L0/P0: không còn 🪑 trong `js/`, và test `emoji-old-ipad` có 🪑 trong danh sách cấm. Nếu còn thì thay bằng 💺 (chờ phiên kia commit nếu tệp đang bị sửa).

---

## P0. Sửa nhỏ làm ngay (cùng đợt L0)

Phần `gentle`, lời nhắc theo tuổi, `dlg4` nhận phần tử thứ năm `{alts, replies, why}`, `vOpts`/`comparative`/`superlative`/`USEDTO` thuộc L0. Nếu P0 chạy trước L0 thì làm luôn các phần đó **đúng như mô tả của L0**, không tự đặt tên trường khác.

1. **Đổi 24 nhãn chủ đề trùng tên Unit** (`dlg4('Leisure time: verbs of liking|…')`, `'Natural disasters: past continuous'`, `'Tourism: relative pronouns'`…) trong `ENG8_X`, `ENG9_X` sang tên chủ đề app ở hai bảng P8 và Q8, ví dụ `dlg4('Giờ rảnh của mình|My free time', …)`, `dlg4('Ngày xưa bà kể|Grandma remembers', …)`.
   - Tên điểm ngữ pháp chuyển sang `why`, không ở nhãn.
   - Thêm `EN_REF_GS[8]`, `EN_REF_GS[9]` theo mẫu `EN_REF_GS` của L0, chỉ dùng ở khu bố mẹ.
2. **Bỏ mọi phương án là từ hoặc cấu trúc không tồn tại**, thay bằng dạng thật sai ngữ cảnh, chưa có trong phương án, không vô tình thành đáp đúng thứ hai:
   - `ENG8_COUNTRY`: "fastly", "simplier", "gooder", "quicklier", "carefullier", "more earlier", "more well" → *fast, fastest, quickly; simply, most simply, simpler; well, best, more*;
   - `ENG8_ETHNIC` "Yes, they does." → "Yes, they are."; `ENG8_DISASTER` "Yes, it were." → "Yes, it does.";
   - `ENG8_COMM` "her's/your's" → "herself/yourself" hoặc "she/you"; `ENG8_SHOP` "In a week ago." → "A week ago.", "convenience's" → "conveniently";
   - `ENG9_HEALTH` "may to/mays/is may/needn't to" → "can't/mustn't/needn't";
   - `ENG9_ENGLISHES` "coler/collor/coluor": **bỏ câu đánh vần**, thay bằng câu chọn từ ("center/centre", gắn `voice` nếu cần);
   - `ENG9_THENNOW` "foots" → "a foot"; `ENG9_DEVICE` "buy to/save to/to reading" → "buy/save/read"; `ENG9_CITY` "cut off of/cut down in" → "cut off/cut up";
   - bộ chung: `MODALS` "mustn't to/needn't to" → "mustn't/needn't"; `TAGS` "am not I/isn't I" → "am I/don't I"; `REPORTED` "to not being" → "not being".
   - Tên bộ ở trên theo báo cáo; dò lại tên thật trong `js/english.js` trước khi sửa.
3. **Câu có hai đáp khác nhau.** "I wish it ___ raining now." có "weren't" trong `ENG9_PAST` nhưng "would stop" trong `WISH` (`js/english.js` dòng 93 và 974). Xoá mục này khỏi `WISH` (cấu trúc "would stop" ngoài GS9). Vì `Review` lấy câu hỏi làm khoá, test quét mọi lớp: hai câu cùng `plain(q.q)` phải cùng đáp.
4. **Cấu trúc ngoài sách sang làn "Mở rộng".**
   - `ENG[9]` chỉ giữ câu điều kiện loại 1: `COND9 = bank(… chỉ câu loại 1 …)`.
   - `ENG_EXTRA = {8:[USEDTO, presentPerfect], 9:[PASSIVE, COND, TENSES, TAGS, MODALS]}`, chỉ gộp khi `settings.enExtra===true`. Ô bật ở Góc ôn phần em ("Thêm phần mở rộng"), mặc định tắt.
   - `presentPerfect` vẫn ở `ENG[9]` (GS9 U5).
5. **Câu về bản thân nhận hai đáp** (theo mẫu `tableQ` Bản 183, `q.alts`, `q.replies`, `q.picked`):
   - "Will you come to my party on Sunday?" `{alts:["Sorry, I can't."], replies:{"Yes, I will.":"Great! See you on Sunday.","Sorry, I can't.":"That's OK. Maybe next time!"}}`, nhiễu "Yes, I do./Yes, I am./Yes, I come.";
   - "Have you ever tried scuba diving?" `{alts:["Yes, I have."]}` cùng `replies`;
   - "Was it raining when you left home?" đổi thành câu về nhân vật app tự đặt, có tranh ("Was it raining when Nam left home? 🌧️");
   - rà thêm mọi câu Yes/No có "you/your" trong `ENG8_X`/`ENG9_X`.
6. **Một dòng "vì sao" khi sai.** Thêm `why` tiếng Việt cho mỗi câu ngữ pháp của `ENG8_X`/`ENG9_X`, ví dụ `why:'wish (hiện tại) → lùi về quá khứ: had, were, could'`. L0 hiện `q.why` khi sai. Khi đúng, `onRight` trong `js/grade.js` hiện `q.why || q.ex`.
7. **Bỏ dòng điểm cuối lượt.** `js/core.js` dòng 789 (`Bé đúng ngay ${first} trên ${RL} câu!` / `All ${RL} right first time!`) thay bằng câu tả việc đã làm, không số, không chữ "bé": `tr('Xong một lượt – có cả câu ôn lại nữa.','Round done – with some review too.')`, hoặc nếu lượt có nhãn chủ đề thì "Lượt này có *mệnh đề quan hệ* và *tường thuật câu hỏi*". Dòng này dùng chung mọi môn: rà test nào đang đợi chuỗi cũ và sửa theo.
8. **Hai câu gây áp lực thi** (`js/english.js` dòng 825, 963):
   - "Study harder; ___, you may fail the exam." → "Bring a raincoat; ___, you will get wet." (đáp *otherwise*);
   - "If you want to pass the exam, you ___ work harder." → "If you want to run a marathon, you ___ train regularly." (đáp *must*).
9. **`en_check` quét `ENG[8]`, `ENG[9]`** như test dưới (cùng phần quét `ENG[6..12]` của L0).
10. **Test** (mở rộng `english-l0`, thêm `english-p0`):
    - `english-l0` qua ở lớp 8–9. Thêm vào regex cấm của L0: `fastly|simplier|quicklier|carefullier|more earlier|more well|mays|may to|is may|needn't to|mustn't to|coler|collor|coluor|foots|your's|cut off of|convenience's|they does|it were`.
    - `english-p0`: quét mọi lớp, `plain(q.q)` trùng thì `q.a` phải trùng; không nhãn lớp 8–9 nào trùng tên Unit GS8/GS9; `ENG[9]` khi `settings.enExtra!==true` không sinh câu khớp `/would have|had \w+ed\b.*would/` từ `COND`; câu cá nhân ở mục 5 có `alts`; không câu nào chứa "fail the exam"/"pass the exam".
    - Màn cuối lượt mọi môn không khớp `/\d+\s*(trên|of)\s*\d+/` và không có chữ "Bé".

---

## Bản P: Lớp 8

### P1. Chế độ lớn, cáo bạn học, kế hoạch tuần (tiếp L1–L2, M1)

- Giữ nguyên `.teen`, cáo nhỏ ở góc, `enPlan`, gói sở thích.
- Kế hoạch tuần thêm: danh sách gợi ý ưu tiên từ đến hạn (`EnSeen.dueList`), câu sai trong `Review`, dạng đề em hay do dự, nhiệm vụ nói đến lần 3.
- Mỗi việc làm xong, em tự đánh dấu "đã hiểu" hoặc "còn chưa chắc" (`marks:{id:'ok'|'unsure'}`). `share:false` mặc định: em tự quyết cho bố mẹ thấy 3 việc mình chọn.
- Hết tuần kế hoạch tự xoá vào thứ Hai, không lưu lịch sử tuần cũ. Không đếm ngày, không chuỗi, không dấu bỏ lỡ.
- Gợi ý dừng buổi tối dùng `Rest` và `settings.breakMin` sẵn có (mặc định 0 = tắt, Bản 159), chỉ hiện một lần mỗi buổi khi em hoặc bố mẹ đã bật.

### P2. Góc ôn theo dạng đề, bản đầu (`js/en-exam.js`)

- Cửa thứ hai bên cạnh "theo Unit": **"theo dạng đề"**. Lớp 8 có 7 dạng: phát âm -s/-ed, nguyên âm (`phonV`), trọng âm, trắc nghiệm ngữ pháp – từ vựng, chức năng giao tiếp, điền đoạn, đọc hiểu, dạng từ.
- **Chỉ sinh câu từ thứ em đã gặp:** `pool = {words: EnSeen.list({minN:2}), gram: openedRuleKeys(), texts: enReads.done}`. Thiếu nguyên liệu thì bộ sinh trả `null`, bộ chọn bỏ qua.
- **Trộn:** một lượt khoảng 8 câu, nhiều dạng; hai câu liền nhau không cùng `gram`; cặp trong `confuse` ưu tiên đứng gần nhau (wish – điều kiện loại 1, *who/which/whose*, tường thuật câu kể – câu hỏi, *although – because*, to-V – V-ing). Phát âm đi theo khối 2–3 câu.
- **Phản hồi ngắn:** đúng thì "Đúng." (`PRAISE_GROWN`) và Piper đọc câu hoàn chỉnh. Sai thì phương án mờ đi, không âm, không mặt buồn. Sai lần hai mới hiện đáp đúng kèm `why`. Nút "Xem thẻ ngữ pháp" mở thẻ dài hơn.
- Câu sai vào `Review` với khoá `exam:<type>:<id>` (không dùng chữ câu hỏi làm khoá).
- Màn cuối lượt gọi `examSummary(rk)` trả câu chữ ("Lượt này có…"), kèm gợi ý "Muốn xem lại thẻ *whose* không?". **Không số câu đúng.**
- Phát âm -ed/-s suy ra từ âm cuối trong IPA từ gốc (/t d/ → /ɪd/; /p k f s ʃ tʃ θ/ → /t/; còn lại /d/; với -s: /s z ʃ ʒ tʃ dʒ/ → /ɪz/, vô thanh → /s/, còn lại /z/). Trọng âm chỉ dùng từ mà `EN_RAW` (Anh) và `english-ipa-us.js` (Mỹ) nhấn cùng vị trí. Nguyên âm gạch chân dùng danh sách soạn tay theo Unit.
- Chức năng giao tiếp: mọi phương án đúng ngữ pháp, chỉ một câu hợp tình huống. Câu về bản thân nhận mọi câu trả lời hợp lệ (`alts`).
- Câu có "___" không đưa nguyên văn cho Piper (theo kết quả kiểm ở L10).

### P3. Máy tập họ từ và cụm từ; thẻ từ điển

- **Bước hình thái 43–48** (xem "Nối tiếp"), mỗi chủ đề 4–8 họ từ của từ em đã gặp trong truyện và bài đọc của chủ đề (*protect – protection – protective*, *pollute – pollution – polluted*).
- Trọng tâm là **chọn từ loại theo vị trí** (`fmt:'wordform'`): cáo hỏi "Chỗ trống cần một danh từ, vì đứng sau *the*", em chọn hoặc gõ, Piper đọc cả câu. Luyện bằng câu có nghĩa, không bảng ghi nhớ rời.
- **Collocation và cụm động từ** học cả cụm trong câu đủ nghĩa (*make a decision, do research, take a photo, look after, set up, cut down on*). Mỗi tiểu từ có một hình ảnh nghĩa (*up* lên / làm xong, *out* ra / hết, *down* xuống / giảm). **Không dùng dạng ghép mảnh rời của cụm.**
- **Thẻ từ điển** (`fmt:'dict'`): mục từ app tự soạn từ dữ liệu sẵn có (từ, IPA Mỹ/Anh, loại từ, nghĩa, cụm hay đi kèm). Ở lớp 8 chỉ là thẻ tra khi chạm từ; dạng bài "đọc thẻ rồi viết cụm" mở ở lớp 9.
- Họ từ và cụm từ vào `EnSeen` như từ khác (`fam`, mục có dấu cách), đi theo cùng lịch ôn.

### P4. Kệ bài đọc thông tin lớp 8 (`js/en-books/r8.js`)

- 24–36 bài tự viết, mỗi chủ đề 2–3 bài, 150–300 từ, chia 3–5 trang, mỗi trang một đoạn khoảng 90 từ, chữ to, có tranh. **Không cuộn, không đồng hồ.**
- Mỗi bài dạy đúng một chiến lược theo vòng: đọc lướt lấy ý chính → tìm thông tin cụ thể → đoán nghĩa từ ngữ cảnh → suy luận (`strat:'skim'|'scan'|'guess'|'infer'`). Trước bài cáo nói to cách nghĩ ("Mình đi tìm con số *1990*…").
- Câu hỏi kiểu đề sau bài: `qs:[{q, opts, ok, ev:[page, sentIdx], why}]`. Trả lời xong (đúng hay sai), câu chứa đáp án sáng lên.
- Mỗi trang có nút nghe Piper hai tốc độ, giọng Mỹ hoặc Anh, đọc trước 1–2 câu bằng bộ đệm `AIVoiceEn`. Chạm từ hiện IPA và nghĩa (`enGloss`), gọi `EnSeen.add`.
- Kệ truyện đọc mở rộng **mức 11–12** chạy song song (khoảng 30 bài, ≥ 1/3 bài kiến thức, truyện nhiều chương mỗi chương một mục ≤ 6 KB). Em luôn tự chọn.

### P5. Thẻ ngữ pháp 5 bước (12 cấu trúc GS8)

- Dùng khung `rule` của L7, mở rộng thành năm bước:
  1. đoạn chuyện ngắn nhiều ví dụ của cấu trúc (Piper đọc);
  2. thẻ tiếng Việt: bảng mẫu (*S + wish + S + V2/were*), hai ví dụ, một dòng "dễ nhầm với…" (`confuse`);
  3. luyện có kiểm soát 4–6 câu theo khối;
  4. luyện xen kẽ trong Góc ôn ở các ngày sau;
  5. dùng cấu trúc trong câu nói về mình, nhiều đáp đúng.
- Sai: đưa dạng đúng và một gợi ý quy tắc, mỗi lần chỉ một loại lỗi.
- Cấu trúc lớp 8 (theo PREP, đã đối chiếu trong báo cáo): thích/ghét + V-ing/to-V; so sánh hơn của trạng từ; câu đơn, câu ghép; câu hỏi Yes/No, Wh-, danh từ đếm được – không đếm được; mạo từ; tương lai đơn, điều kiện loại 1; mệnh đề thời gian; trạng từ tần suất, hiện tại đơn chỉ lịch trình; quá khứ tiếp diễn; giới từ, đại từ sở hữu; tường thuật câu kể; tường thuật câu hỏi.
- Dữ liệu: `rule:{k, vi, story, ex:[…], confuse:[…], drill:[…], use:{frame}, why:{clue, vi}}`.

### P6. Vòng viết bậc 16 (`fmt:'essay'`)

- **Bậc 16:** email đặt chỗ hoặc phản hồi lịch sự (chào – lý do viết – 2–3 ý – kết), và đoạn văn câu chủ đề – 3 ý – kết, 100–130 từ. Gõ phím là mặc định, khung câu tắt dần sau mỗi lần làm.
- Năm bước: đọc bài mẫu tự soạn và nghe Piper → chọn hoặc tự nghĩ ý → viết trong khung → máy kiểm theo quy tắc → đặt bài mình cạnh bài mẫu, tự đánh dấu theo 3–4 điểm của dàn ý. Bài mẫu chỉ mở sau khi bấm "Mình viết xong".
- Giữ `checks` của L/M (`cap`, `stop`, `s3`, `an`, `topicSentence`, `linker`, `para`, `contrast`) và thêm **sáu luật lỗi người Việt**, độ chính xác cao:
  - `although-but`: `/\balthough\b[^.]*,\s*but\b/i`;
  - `because-so`: "Because…, so…";
  - `if-will`: `/\bif\b[^,.]*\bwill\b/i`, chỉ trong mệnh đề đầu;
  - `wish-present`: `/\bwish(es)?\s+(I|you|we|they|he|she|it)\s+(am|is|are|have|has|can|do|does)\b/i`;
  - `suggest-to`: `/\bsuggest(ed|s)?\s+to\s+\w+/i`;
  - `since-for`: *since* + số + *years/days*.
- Mỗi bài báo **tối đa 2 loại lỗi**, ưu tiên luật đang học trong chủ đề, chỉ vị trí và hỏi ("Câu 2 có *Although* rồi – còn cần *but* không?"), không sửa hộ, không viết lại cả bài.
- Viết lại cùng đề sau vài ngày được gợi ý trong kế hoạch tuần.
- Lưu `enParas` `{text, genre, topic, date, flags, revised}` (giới hạn dùng chung khoảng 200 mục). Không Worker (rẻ).

### P7. Phòng nói riêng: 3 lần nói

- Mỗi chủ đề một nhiệm vụ nói 1 phút, 3 câu gợi ý và một bài nói mẫu Piper đọc (ví dụ kể một lần đi chơi đáng nhớ, khuyên bạn cách giảm căng thẳng).
- **Chỉ ghi âm, không quay hình.** Dùng lại phần ghi âm chỉ tiếng của Góc phát âm L6 (`MediaRecorder({audio:true})`, không xin quyền camera, có hướng dẫn khi Safari chặn micro). Nút micro nói rõ để làm gì ("Ghi giọng cậu để tự nghe lại – chỉ lưu trên máy"), chỉ xin quyền khi em bấm.
- Ba lần: **lần 1** nói luôn; **lần 2** nói lại ngay sau khi nghe bản mình và bài mẫu; **lần 3** sau khoảng một tuần, chỉ xuất hiện lại trong danh sách gợi ý của kế hoạch tuần khi `today - try1.date >= 6 ngày`. Không thông báo, không dấu "quá hạn".
- Màn nghe lại: ▶ Lần 1, ▶ Lần 2, ▶ Lần 3, ▶ Bài mẫu (giọng đang chọn), dải sóng `AnalyserNode`, thời lượng bằng giây. Không số điểm, không chấm phát âm, không nhận dạng giọng nói, không đổi giọng khi phát lại (Bản 178).
- Lưu IndexedDB `behocvui-studio`, `{card:'speak-en', task, try:1|2|3, date}`. `settings.enRec=false` mặc định. Giới hạn ví dụ 24 bản hoặc 30 MB mỗi em (đặt lại theo số đo), bản cũ nhất tự xoá trừ lần 1 của mỗi nhiệm vụ. Xoá hồ sơ thì xoá hết. Bố mẹ xoá được.
- **Điều kiện trước:** chủ dự án báo nút micro trong Studio không mở được. Lỗi micro phải được sửa (thuộc L6/L11 hoặc bản sửa riêng) trước khi làm phòng nói.

### P8. 12 chủ đề lớp 8 (`EN_TOPICS`, `lvl:8`, `teen:true`)

- Học kỳ 1: Unit 1–6, học kỳ 2: Unit 7–12. Mười hai chủ đề theo bảng lớp 8 trong báo cáo:
  - 🎧 Giờ rảnh của mình · My free time;
  - 🌾 Mấy ngày về quê · Village days;
  - 🧑 Tuổi mười ba · Being thirteen;
  - ⛰️ Năm mươi tư sắc màu · Many peoples, one land;
  - 🏮 Nếp nhà mình · Family customs;
  - 🏙️ Mỗi nơi một nếp sống · Ways of living;
  - ♻️ Giữ xanh khu phố · Keep it green;
  - 🛒 Đi chợ, đi siêu thị · Out shopping;
  - 🌪️ Khi thiên tai đến · When nature gets wild (giọng bình tĩnh, nhấn vào cách giữ an toàn);
  - 📡 Liên lạc mai sau · Talking tomorrow;
  - 🔬 Phòng thí nghiệm nhỏ · Little lab;
  - 🚀 Ngoài Trái Đất · Beyond Earth (không dùng 🪐, đã bị loại).
- Trường của L8 (`words`, `patterns`, `fam`, `chunks`, `rule`, `pron`, `write`, `project`, `bank`, `ref`, `recycle`, `story`) thêm `read` (bài đọc thông tin), `speak` (nhiệm vụ nói 3 lần), `exam` (dạng đề Góc ôn dùng). Mẫu: mục `g9-past` trong phần kỹ thuật của báo cáo.
- `bank:'ENG8_*'` gắn bộ câu đã sửa ở P0. Mở chủ đề nào thì trò Tiếng Anh dùng bộ đó.
- `ref:{gs8:[N]}` chỉ khu bố mẹ. Tên Unit 4–7, 9–12 lớp 8 **chưa xác minh** (theo trí nhớ, trùng chú thích trong `js/english.js`).
- Học sinh lớp 8 thấy chủ đề `lvl:8` là "của mình", lớp dưới nằm trong "Ôn lại".

### P9. Góc ôn GS8 theo Unit và khu bố mẹ lớp 8

- Như L10 với `settings.enUnit = {book:'gs8', unit:N}`, dò qua `ref.gs8`. Thêm "Global Success 8" (12 Unit) vào ô chọn sách bản 185 (`js/parent.js`).
- Bảng tra GS8 có cột "đã xác minh / suy ra", ghi "chủ đề tương ứng". Phát âm từng Unit (trừ U1 /ʊ/–/uː/ theo tóm tắt) ghi "chưa xác minh".
- Tín hiệu tiến bộ bằng lời, không phần trăm. Gợi ý xem video có phụ đề tiếng Anh ngoài app. Hộ chiếu can-do lớp 8 khoảng 24 câu, như L11.

### P10. `en_check` ngưỡng lớp 8

- Đổi `g1 = t.lvl !== 'mn'` thành ngưỡng theo `lvl` (lớp 1 giữ như cũ).
- Lớp 8: câu ≤ 20 từ. Từ ngoài chủ đề được phép ở CEFR-J A1–A2; B1 chỉ khi có trong `words`, `fam` hoặc `chunks` của chủ đề; B2 báo lỗi.
- Quét `ENG[8]` và mọi `opts` như test P0.
- Bài đọc `lvl:8`: mỗi trang ≤ 90 từ, mỗi bài ≤ 8 KB, mọi câu hỏi có `ev` và `why`. `kind:'fact'` ≥ 1/3 ở kệ đọc mở rộng.
- Mỗi chủ đề có đủ `fam`, `chunks`, `rule`, `read`, `speak`, `write`, `exam`, `bank`. Phương án là từ thật. Không tên người thật.

### P11. Test `english-g8`

- Mỗi Unit 1–12 có đúng một chủ đề `lvl:8`. `ref` và tên sách chỉ ở khu bố mẹ.
- Bộ sinh Góc ôn không bao giờ dùng từ chưa có trong `EnSeen` (giả lập sổ từ); hai câu liền nhau không cùng `gram`.
- Không `sfx.bad`/`Mascot.oops` ở mọi màn lớp 8. Màn cuối lượt không chứa "x/8", "x trên 8" hay "%".
- Bài đọc vừa khung, không cuộn ở iPad dọc, điện thoại dọc và ngang.
- Ghi âm mặc định tắt, chỉ `audio`, không xin quyền camera, có giới hạn, không gọi mạng; micro bị chặn có hướng dẫn.
- Bài mẫu chỉ mở sau khi viết xong. Tự soát báo tối đa 2 loại lỗi, không sửa hộ.
- Không yêu cầu tệp `.mp3`/`.wav`/`.ogg`/`.m4a`. Đổi giọng Mỹ ↔ Anh không tải lại mô hình đã có.
- Kế hoạch tuần không có dấu "chưa xong", tự xoá thứ Hai, `share` mặc định `false`.
- Emoji ≤ Unicode 12.

---

## Bản Q: Lớp 9

### Q1. Góc ôn theo dạng đề, đủ 11 dạng

- Thêm 4 dạng vào 7 dạng của P2:
  - **tìm lỗi** (`fmt:'error'`, "Cáo viết nhầm một chỗ"): chạm chỗ sai, máy hiện câu đúng; `speakRaw` chỉ nhận câu đúng; lỗi là dạng thật sai ngữ cảnh, không bao giờ là từ không tồn tại;
  - **nối câu** (`fmt:'combine'`): chọn câu gần nghĩa nhất (kiểu Hà Nội);
  - **viết lại câu** (`fmt:'rewrite'`): hai chế độ, chọn câu hoặc tự gõ (kiểu TP.HCM);
  - **thẻ từ điển** (`fmt:'dict'`): đọc mục từ app tự soạn rồi chọn hoặc viết cụm.
- **Viết lại câu:** mẫu sinh tập đáp chấp nhận `{from, cue, ok:[…], var:{contract:true}}`. Chuẩn hoá trước khi so (chữ thường, mở rút gọn, bỏ dấu câu cuối, gộp khoảng trắng). Không khớp thì tô nhẹ chỗ khác, hiện câu mẫu, có nút "Câu mình cũng đúng"; câu đó lưu vào `enClaims` (tối đa 200 mục, chỉ trên máy) để người soạn bổ sung mẫu.
- `settings.enExamCity = 'any'|'hn'|'hcm'`, mặc định `'any'`. Kiểu chỉ đổi tỉ lệ dạng và chế độ viết lại câu.

### Q2. Thi thử 40 câu tuỳ chọn (chỉ lớp 9 học kỳ 2)

- Nút "Thử một đề đủ 40 câu" chỉ hiện ở lớp 9 từ học kỳ 2. Em chọn kiểu Hà Nội (40 câu trắc nghiệm, 60 phút) hoặc TP.HCM (có phần tự gõ).
- Câu vẫn chỉ sinh từ thứ em đã gặp. Tỉ lệ dạng đặt tạm, sửa sau khi kiểm đề gốc.
- Đồng hồ **ẩn mặc định**, em bật lên được, không bao giờ dừng bài, không lưu.
- Xong đề **không điểm, không phần trăm**: danh sách `{type, hesitated:true}` các dạng em do dự lâu hoặc phải thử lại (lấy từ thời gian trả lời và số lần thử), kèm nút mở lại từng dạng. Không lưu điểm.
- Trước khi bắt đầu, mời (không bắt buộc) "Viết ra điều bạn đang lo trong vài phút?" (Q3).

### Q3. Góc mùa thi

- Trang **"Viết ra điều bạn lo"**: mở cho lớp 9 (lớp 8 tìm thấy nếu muốn), được mời trước thi thử. Hướng dẫn viết tự do 5–10 phút.
- Chữ giữ trong biến bộ nhớ, **mặc định biến mất khi đóng trang**. Chỉ khi em bấm "Giữ lại trên máy" mới ghi `localStorage['worry_'+kid]` (một mục, có nút xoá).
- **Bố mẹ không bao giờ thấy:** không hiện ở `js/parent.js`, không vào bản sao lưu xuất cho bố mẹ (kiểm phần xuất dữ liệu). **Không gọi `Tele.hit`**, không đếm lượt lên GoatCounter.
- Ba lời nhắc thực tế: ngủ đủ trước hôm thi, nghỉ sau 20–30 phút, "sai trong lúc ôn là lúc học". Không bài học "tư duy phát triển" riêng.
- Cuối trang một dòng nhỏ: nếu lo lắng kéo dài thì nói với người lớn em tin. Số tổng đài bảo vệ trẻ em chỉ thêm sau khi kiểm trên trang chính thức.

### Q4. Thẻ ngữ pháp lớp 9 (12 cấu trúc GS9)

- Cùng năm bước P5. Cấu trúc (đã đối chiếu Loigiaihay và PREP): từ để hỏi + to-V, cụm động từ; so sánh kép; động từ khuyết thiếu trong điều kiện loại 1; quá khứ tiếp diễn, wish + quá khứ đơn; hiện tại hoàn thành; V + to-V / V-ing; tường thuật câu hỏi Yes/No; đại từ quan hệ; mệnh đề quan hệ xác định; mệnh đề quan hệ không xác định; suggest/advise/recommend + V-ing hoặc *should*; mệnh đề nhượng bộ, kết quả, lý do.
- `confuse` ưu tiên: wish – điều kiện loại 1; *who/which/whose*; xác định – không xác định (dấu phẩy); tường thuật câu kể – câu hỏi; *although – because*.

### Q5. Họ từ bước 49–54, thẻ từ điển dạng bài

- Bước hình thái 49–54, cùng cách P3. Dạng "đọc thẻ từ điển rồi viết cụm" (giống phần dạng mới của TP.HCM), mục từ app tự soạn, không chép từ điển thương mại.

### Q6. Kệ đọc lớp 9

- Kệ bài đọc thông tin lớp 9, 24–36 bài như P4, thêm dạng tờ quảng cáo tour, thẻ từ điển, biểu đồ đơn giản (mô tả bằng chữ, tranh vẽ).
- Kệ đọc mở rộng **mức 12–13**, khoảng 30 bài.

### Q7. Vòng viết bậc 17

- **Bậc 17:** đoạn nêu ý kiến khoảng 150 từ, có nhượng bộ (*although*) và lý do (*because*, *so*), và viết lại câu theo cấu trúc. Cùng năm bước và sáu luật P6.

### Q8. Phòng nói lớp 9 và "Nghe hai giọng"

- Cùng P7, nhiệm vụ theo chủ đề lớp 9 (giới thiệu một kỳ quan bằng mệnh đề quan hệ, kể một lần đầu tiên bằng hiện tại hoàn thành).
- Chủ đề "Tiếng Anh khắp nơi" có **"Nghe hai giọng"**: cùng một câu đọc bằng giọng Mỹ rồi giọng Anh, so *flat/apartment*, *centre/center*. Không tải lại mô hình đã có.

### Q9. 12 chủ đề lớp 9 (`lvl:9`, `teen:true`)

- Mười hai chủ đề theo bảng lớp 9 trong báo cáo:
  - 🏘️ Phố phường quanh mình · Around my neighbourhood;
  - 🚦 Nhịp sống thành phố · City rhythms;
  - 🥗 Khoẻ ở tuổi mười bốn · Feeling good at 14;
  - 👵 Ngày xưa bà kể · Grandma remembers;
  - ✈️ Những lần đầu tiên · First times;
  - 🍚 Xưa và nay · Then and now;
  - 🏞️ Kỳ quan đất trời · Wonders of nature;
  - 🧳 Xách ba lô lên · On the road;
  - 🌐 Tiếng Anh khắp nơi · Englishes everywhere;
  - 🌍 Ngôi nhà Trái Đất · Our home planet;
  - 📱 Thiết bị trong tay · Gadgets in hand;
  - 💼 Mai mình làm gì? · What's next for me?
- Cùng trường như P8, `bank:'ENG9_*'`, `ref:{gs9:[N]}`. Phát âm từng Unit lớp 9 **chưa tìm được nguồn**: để trống `pron` hoặc dùng lại nhóm L/M, ghi "chưa xác minh".

### Q10. Góc ôn GS9 và khu bố mẹ lớp 9

- Như P9 với `book:'gs9'`, thêm "Global Success 9" vào ô chọn sách.
- Bảng tra GS9 (tên và ngữ pháp đã xác minh). Bảng dạng đề Hà Nội / TP.HCM chỉ ở khu bố mẹ, có ghi chú "TP.HCM: tổng điểm theo nguồn báo là 11, đang chờ văn bản Sở" và **"Môn thi vào 10 năm 2027 chưa chốt"**.
- Hộ chiếu can-do lớp 9 khoảng 24 câu.

### Q11. `en_check` ngưỡng lớp 9

- Câu ≤ 25 từ. Cùng luật CEFR-J như P10. Quét `ENG[9]`, `ENG_EXTRA[9]`.
- `fmt:'rewrite'` có `ok` đầy đủ, không biến đổi nào sai. `fmt:'error'` có đúng một chỗ sai, chỗ sai là từ thật.

### Q12. Test `english-g9`

- Như P11, cho lớp 9. Mỗi Unit 1–12 có đúng một chủ đề `lvl:9`.
- Thi thử chỉ hiện ở lớp 9 học kỳ 2, đồng hồ ẩn mặc định, màn kết không chứa chữ số kiểu điểm hay "%".
- Trang viết điều lo: không ghi gì vào bộ nhớ máy khi chưa bấm giữ, không gọi `Tele`, không xuất hiện trong `js/parent.js`.
- Viết lại câu nhận đủ các cách viết đúng có trong mẫu. `fmt:'error'` chỉ cho Piper đọc câu đúng.
- `settings.enExtra` mặc định tắt; khi tắt, `ENG[9]` không sinh câu bị động, loại 2–3, câu hỏi đuôi.

---

## Đo trên máy thật và các em ở nhà (ghi vào báo cáo)

Mọi số đo chỉ lưu trên máy. Học sinh không thấy con số nào, bố mẹ chỉ thấy câu chữ.

1. **Tỉ lệ đúng ngay lần đầu ở câu ôn muộn (cách lần trước ≥ 7 ngày), theo từng cấu trúc.** Đây là chỉ số chính.
2. Ở các cặp dễ nhầm (*who/which/whose*, wish – điều kiện, *although/because*): số lần nhầm giữa hai cấu trúc giảm dần theo tuần.
3. Viết lại câu: tỉ lệ em bấm "Câu mình cũng đúng" (để tìm mẫu còn thiếu).
4. Viết: số lỗi máy báo trên 100 từ, tỉ lệ tự sửa sau khi được báo, độ dài đoạn văn.
5. Nói: bao nhiêu nhiệm vụ có lần 3 sau một tuần; thời lượng lần 3 so với lần 1 (giây, không nhận dạng giọng nói).
6. Đọc: số lần chạm xem nghĩa trên 100 từ trong cùng một mức; số lần mở lại trang chứa đáp án trước khi trả lời.
7. Các dạng đề em bỏ qua nhiều nhất.
8. Tỉ lệ chọn thi thử theo giờ, có mở trang viết điều lo trước đó không. **Chỉ đếm số lần mở trên máy, không bao giờ đọc nội dung, không gửi đi.**
9. Kế hoạch tuần: số việc chọn so với làm xong, tỉ lệ "còn chưa chắc".
10. Độ dài buổi học tối, tỉ lệ đồng ý dừng khi được gợi ý.
11. Trên iPad cũ: dung lượng bản ghi 1 phút chỉ tiếng; `js/en-exam.js` nạp có trễ không; bài đọc chia trang có vừa khung không.

## Còn phải kiểm (không chặn việc làm)

- Tên Unit 4–7, 9–12 lớp 8: mục lục sách giấy hoặc hanhtrangso.nxbgd.vn.
- Phát âm từng Unit lớp 8 (U2–12) và lớp 9: đọc A Closer Look 1, chỉ để đối chiếu.
- Bị động, *used to*, điều kiện loại 2, câu hỏi đuôi nằm ở lớp nào trong chương trình 2018 (TT 32/2018), đề Hà Nội / TP.HCM 2026 có câu bị động không: quyết giữ làn "Mở rộng" hay đưa lại vào mặc định.
- Số câu từng dạng trong đề Hà Nội 2026 (đề gốc dạng ảnh); tổng điểm TP.HCM (11 hay 10) và 90 phút (văn bản Sở): sửa tỉ lệ dạng và bảng khu bố mẹ.
- Môn thi vào 10 năm 2027; tiếng Anh có trong đề định kỳ chung lớp 9 theo TT 89/2026 không.
- Piper đọc rõ trọng âm, -ed (/t/ /d/ /ɪd/), -s (/s/ /z/ /ɪz/) ở cả hai giọng, tốc độ thường và chậm: bỏ từ Piper nhấn sai khỏi "Nhấn ở đâu?".
- Từ nào IPA Mỹ (`english-ipa-us.js`) và IPA Anh (`EN_RAW`) đặt trọng âm khác nhau: so bằng script.
- Con số riêng cho học sinh trung học trong Adesope 2017; tuổi mẫu Suzuki 2022; d ≈ 0,35 của Jeon & Day: đọc toàn văn.
- Mô hình sửa lỗi nhỏ (T5-tiny) trên Safari iPad: chỉ thử trong Worker sau khi đo, chưa làm ở P/Q.
- Dung lượng bản ghi 1 phút trên iPad: đặt giới hạn số bản và MB.
- Số tổng đài bảo vệ trẻ em trên trang chính thức.
- Cấp CEFR-J của từ chủ đề lớp 8–9: chạy `en_check` ngưỡng mới, từ vượt B1 phải có lý do giữ.
- Phần xuất / sao lưu dữ liệu cho bố mẹ (nếu có) không mang theo `worry_*`.
- Lỗi micro Studio trên iPad Safari đã được sửa trước khi làm phòng nói.
