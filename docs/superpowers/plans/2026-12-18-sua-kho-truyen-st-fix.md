# Kế hoạch: Bản ST-FIX, sửa kho truyện

Ngày: 2026-12-18
Ghi chép: `research_notes/Soát kho truyện/notes.md`. Có 26 lỗi mới, kèm danh mục 68 truyện.

## Thứ tự

Làm sau VI-FIX, trước V0c. Kho truyện bé mầm non – lớp 3 nghe hằng ngày, nhất là lúc đi ngủ.

## Quyết định (phiên nghiên cứu chốt)

**Truyện giờ đi ngủ**
- Thêm cờ `bed:false`. `bedNext` (`stories.js:133-137`) và nút 🎲 (`:52`) không chọn truyện có cờ này lúc đi ngủ.
- Danh sách ban đầu lấy theo ghi chép: Thánh Gióng, Thạch Sanh, Sơn Tinh Thủy Tinh, Ba chú heo, Cậu bé chăn cừu, Bạch Tuyết. Ban ngày các truyện này vẫn đọc bình thường.
- Chủ dự án có thể chỉnh danh sách.

**Nhãn và nguồn**
- Gắn `kind:'legend'` (📖 Truyền thuyết) cho 6 truyền thuyết, cho khớp `viet.js:208`. Lê Lợi gắn 👤 Người thật.
- Nhóm truyện tự viết đổi tên "Truyện cười" → **"Truyện vui"**, để không trùng tên thể loại học trong Ngữ văn.
- Mục "Ghi công & giấy phép" (`parent.js:435-442`) thêm dòng: "Truyện cổ do Bé Học Vui tự kể lại từ truyện dân gian; truyện vui do Bé Học Vui tự viết."
- Truyện chưa có trường lớp hoặc tuổi. Thêm trường `age` (3–5, 6–8, 9+) để lọc giá truyện theo lớp của bé.
  - Mặc định: bé từ mầm non đến lớp 3 không thấy truyện 9+.
  - Chủ dự án có thể tắt cách lọc này.

## Các mục (không cần chờ duyệt)

1. Thêm cờ `bed:false` và lọc trong `bedNext`.
2. Gắn nhãn truyền thuyết và người thật. Bổ sung chi tiết người con cả theo mẹ lên Phong Châu (Con Rồng cháu Tiên).
3. Sửa câu hỏi:
   - `stories-quiz.js:175` Củ cải khổng lồ: đáp án đang là 🥕 cà rốt.
   - Truyện Lợn con: 🛁 không có trong lời truyện.
   - Thay 🕸️ bằng 🥅 cho "lưới".
   - 🥜 cho hạt đậu.
4. Sửa lời:
   - "quãng đường đông" → "đường cong" (Bà còng).
   - `stories-quiz.js:41` "Thủy" → "Thuỷ".
   - Thêm "Lý Thông" vào danh sách cho phép của lint.
5. Ghi công trong `parent.js`, đổi tên "Truyện vui", thêm trường `age`.
6. Thêm vào `content-lint`:
   - tên truyền thuyết phải có `kind`;
   - không nhắc người còn sống;
   - `bedNext` không chọn truyện có `bed:false`;
   - câu hỏi: đáp án hợp lệ, phương án không trùng nhau, emoji ≤ Unicode 12;
   - chạy `syl.js` trên lời truyện;
   - truyện CC BY phải có đủ ghi công (chuẩn bị cho sau này).

## Các mục soạn nháp, chủ dự án duyệt trước khi commit

7. **Tác quyền.** Tự viết lại các câu sau:
   - Sự tích cây vú sữa (`stories-vn2.js:97-99`): ba hình ảnh gần như nguyên văn bài tập đọc trong SGK.
   - Sơn Tinh Thủy Tinh (`:24-25`, `:29`).
8. **Kết truyện Sự tích cây vú sữa** (`:95`, `:100`): thêm trang mẹ về, mẹ con ôm nhau.
9. **Bỏ định kiến:**
   - "da trắng như tuyết" (Bạch Tuyết);
   - vợ Cuội bị trách "hay quên";
   - ba truyện có cảnh "gả" con gái: thêm nửa câu cô gái đồng ý.
10. **Nu na nu nống:** chọn giữ bản cải biên hiện đại (chưa rõ tác giả) hay về bản cổ.

## Quy tắc

- Không thêm tệp âm thanh.
- Mỗi bản một commit, báo cáo bằng tiếng Việt.
