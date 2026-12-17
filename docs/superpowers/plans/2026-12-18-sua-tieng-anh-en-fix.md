# Kế hoạch: Bản EN-FIX, sửa lỗi nội dung tiếng Anh

Ngày: 2026-12-18

Ghi chép nằm ở `research_notes/Soát nội dung tiếng Anh/`. Có 81 lỗi mới, chưa nằm trong kế hoạch nào:
- `notes.md`: bảng tổng hợp lỗi.
- `bang-f1.md` … `bang-f4.md`: bảng chi tiết.

## Thứ tự

**EN-FIX làm ngay sau bản 192 (LINT), trước V0c.**
- Các lỗi này dạy sai tiếng Anh ở mọi lớp, kể cả mầm non: nghĩa sai, IPA giọng Mỹ (giọng mặc định) sai, câu sai ngữ pháp.
- Nếu diff lớn thì tách làm hai: EN-FIX a gồm mục 1–2, EN-FIX b gồm mục 3–6.

## Quyết định (phiên nghiên cứu chốt)

- Tra nghĩa ưu tiên **khớp nguyên từ**. Chỉ khi không có nguyên từ mới tách đuôi, và đuôi tách ra phải nằm trong danh sách quy tắc. Không còn chuyện "uses" thành "us".
- **Bảng từ đồng hình khác âm** (read, close, live, use, bow, excuse, subject, record, present, lead, wind, tear…): IPA chọn theo nghĩa của câu. Nếu không biết nghĩa thì không hiện IPA, còn hơn hiện sai.
- Số đếm, tên riêng và từ ghép chỉ có **một dấu nhấn chính**.
- Thế giới tiếng Anh lớp 1: mỗi emoji chỉ gắn với một từ trong cùng một câu hỏi. Ví dụ 👧 là girl thì trong câu đó không có sister.

## Các mục

1. **`enLookup` (`js/english.js:2493-2496`)**
   - Sửa cách tra như quyết định ở trên.
   - Có test đầu vào và đầu ra, gồm: uses, used, using, used to, hates, notes, ones, as, fires, news, seconds, ringing, younger, stronger.
   - Ở giọng Mỹ, đuôi -er đọc /ɚ/.
2. **IPA giọng Mỹ**
   - `tools/ipa_us.mjs:28`: thêm bảng đồng hình theo nghĩa, rồi chạy lại công cụ sinh IPA.
   - Sửa các từ: thirteen, fourteen, seventeen, nineteen, lemonade (thừa dấu nhấn chính); thirty; kilometre; sometimes; email; giraffe.
   - Sửa các dạng suy ra: reads, reading, closed, closing.
   - Đây chỉ là chạy lại công cụ dữ liệu, không tải giọng đọc mới.
3. **Câu ghép sai ngữ pháp**
   - "Enjoy your some bread!" (`:356`).
   - "How much is the noodles?" (`:436`): dùng "are" với danh từ số nhiều.
   - "This is run!" (`english-world.js:334`).
   - `:61-79`: động từ cần tân ngữ thì phải có tân ngữ.
   - Động từ chỉ trạng thái (know, like, want…) không chia tiếp diễn hay hoàn thành tiếp diễn.
4. **Số nhiều ở mầm non** (`:1553`): strawberries, peaches, cherries.
5. **Sự thật**
   - Hiệp định Paris: "adopted in 2015".
   - Gấu trúc: "vulnerable", theo IUCN từ 2016.
6. **Hai đáp án đúng**
   - Biển 🅿️ và "can't park" (`:767`).
   - "Should I open the window?".
   - "take exercise".
   - Emoji trùng nghĩa ở lớp 1.
   - Danh sách đủ có trong bảng chi tiết.
7. **Lớp 12 trùng lớp dưới**
   - `WORDFORM` và `GERUND` có bank riêng cho lớp 11–12.
   - Mục tiêu: câu trùng lớp ≤ g−2 dưới 10%.
8. **Phần còn lại** gồm 28 câu không tự nhiên và các mục IPA khác. Gộp vào bản tiếng Anh của từng lớp.

## Test: thêm vào `tests/content-lint.mjs`

- Kiểm định dạng IPA: dấu /…/, đúng một dấu ˈ cho từ đơn.
- Tra từ (`enLookup`) với danh sách từ ở mục 1.
- Số nhiều bất quy tắc và các đuôi -y→-ies, -ch→-ches.
- Động từ trạng thái không đi với "-ing".
- Câu trùng giữa các lớp:
  - với lớp ≤ g−2: tối đa 10%, cảnh báo khi vượt 5%;
  - với lớp liền kề: tối đa 20%.

Có thể chuyển các script ở `scratchpad/en-audit` thành test. Phiên nghiên cứu đã chép các bảng vào `research_notes`; riêng script nằm ở thư mục tạm, có thể mất.

## Quy tắc

- Không tải thêm giọng đọc, không thêm tệp âm thanh.
- Giữ cả giọng US và UK.
- Mỗi bản một commit, báo cáo bằng tiếng Việt.
