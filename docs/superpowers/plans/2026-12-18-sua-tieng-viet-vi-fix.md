# Kế hoạch: Bản VI-FIX, sửa lỗi nội dung tiếng Việt

Ngày: 2026-12-18

Ghi chép: `research_notes/Soát nội dung tiếng Việt/notes.md`. Có 34 lỗi mới, chưa nằm trong kế hoạch nào. Bộ kiểm âm tiết nằm ở `research_notes/Soát nội dung tiếng Việt/scripts/`: `syl.js` và `confuse.js`.

## Thứ tự

**VI-FIX làm ngay sau EN-FIX, trước V0c.**
- Phần lớn lỗi nằm ở mầm non – lớp 3, là nhóm đang dùng app.
- Các lỗi của lớp 5 trở lên đi theo đợt V0 của lớp đó, xem cột "đợt" trong ghi chép.

**Số dòng `viet.js`:** từ dòng 272 trở đi, các kế hoạch L2, L3, L5 ghi nhỏ hơn thực tế 1, vì V0 đã thêm dòng vần "oi". Hãy tìm theo nội dung câu, đừng tìm theo số dòng.

## Quyết định (phiên nghiên cứu chốt)

- **Cách bỏ dấu thanh: theo kiểu mới**, dấu đặt ở âm chính (hoà, khoẻ, thuỷ, luỹ). Tiếng Hán Việt viết i (kĩ, lí, Mĩ).
  - Lý do: app đã dùng kiểu này ở 723 chỗ, kiểu cũ chỉ 110 chỗ, và sách giáo khoa hiện hành cũng viết như vậy.
  - Chuyển hết 110 chỗ kiểu cũ, gồm:
    - VAN1 `viet.js:293-295` (tòa, khỏe, chòe, thủy), cả trong Tàu vần và Tô vần;
    - `:339`, `:45`;
    - VAN2 `:373-374`;
    - `stories-vn2.js` (Thủy Tinh, kỹ);
    - `viet.js:257`, `:1098` (Mỹ).
  - Tên riêng đã quen viết kiểu cũ trong văn bản chính thức thì vẫn theo kiểu mới cho thống nhất. Ghi ngoại lệ vào danh sách cho phép (allowlist) nếu cần.
- **Chữ N:** dạy bằng "nấm", không dùng "nho" (nho có âm đầu nh). Sửa ở `data.js:23` và `lantern.js:30`.
- **Phương án nhiễu cho bé nghe âm đầu** (mầm non): không ghép hai âm mà giọng Bắc hoặc giọng máy đọc giống nhau: tr/ch, d/gi/r, s/x. Áp dụng cho `mnSame` (`viet.js:1128-1130`) và bài tìm tranh `:1266`.
- **"Âm" và "chữ ghi âm":**
  - Khi hỏi "âm", ng/ngh và g/gh tính là một (`digOf`, `digFind` `:343-349`).
  - Muốn luyện luật ngh và gh thì hỏi "chữ nào đúng" trong một từ cụ thể.
- **Bài xếp câu** nhận mọi thứ tự đúng.
  - Thêm trường `alts` cho SENT1, SENT3, SENT5, SUBJ và `lantern.js:47-49`.
  - Sửa chú thích "chỉ có một thứ tự đúng".
- **Nhãn "kết từ"** thay "quan hệ từ" trong `lantern.js`, theo chương trình 2018.

## Các mục

1. Đổi cách bỏ dấu thanh như trên.
2. Chữ N → "nấm".
3. Sửa nhóm vần trong bài chính tả:
   - "quả chanh" (vần anh) không đặt trong nhóm an/ang (`:370`);
   - "quả xoài" (vần oai) không đặt trong nhóm ai/ay (`:372`);
   - "ngọn nến" (vần ên) không đặt trong nhóm oen/en (`:420`).
4. Sửa `mnSame` và bài tìm tranh, như quyết định ở trên.
5. Sửa `digOf` và `digFind`.
6. Bài xếp câu: thêm `alts`.
7. Lọc từ gần nghĩa ra khỏi phương án sai.
   - Ví dụ: to / lớn / khổng lồ, nhanh / mau.
   - Áp dụng cho `synoQ`, bài nối lớp 3 và lớp 5, `lantern.js:88`.
   - Cách làm: thêm bảng nhóm nghĩa, mỗi nhóm gồm các từ không được làm phương án nhiễu của nhau.
8. Các câu lẻ:
   - `viet.js:361`: phương án "Ngửi hoa" thực ra đúng.
   - `:381`: chấp nhận "Hồ Gươm" như các chỗ khác trong app.
   - `:215`, `:216`: câu có hai biện pháp tu từ.
   - `:1312`: thuật ngữ trong lời gợi ý.
   - VAN3 `:419`, `:421`.
9. Câu ghép lớp 5 (`pair5` `:565-568`): 5 câu thực ra là câu đơn. Đưa vào V0f.

## Test: thêm vào `tests/content-lint.mjs`

- Kiểm âm tiết hợp lệ, dùng `syl.js` (chép vào `tests/lib/`).
  - Luật c/k/q, g/gh, ng/ngh.
  - Vị trí dấu thanh theo kiểu mới.
  - i/y trong tiếng Hán Việt, có danh sách cho phép.
- Dữ liệu vần và âm đầu phải khớp với chữ được hiện.
- Phương án nhiễu không cùng âm đầu theo tai nghe (`confuse.js`).
- Không lấy phương án nhiễu cùng nhóm nghĩa.
- Bài xếp câu: thứ tự nào là câu đúng thì được chấp nhận.
- Không còn nhãn thuật ngữ cũ.

## Còn phải kiểm

- Viết "Hồ Gươm" hay "hồ Gươm".
- "dâm bụt" hay "râm bụt".
- Nghe thử giọng "Linh" trên iPad, xem tr/ch và d/r có đọc giống nhau không.

## Quy tắc

- Không thêm tệp âm thanh.
- Mỗi bản một commit, báo cáo bằng tiếng Việt.
