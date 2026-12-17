# Kế hoạch: Khung AI theo lớp (QĐ 2422/2026) – bổ sung cho các kế hoạch lớp

Ngày: 2026-12-18
Ghi chú:
- `research_notes/Khung AI theo lớp/khung-ai.md`
- `research_notes/Khung AI theo lớp/phu-luc-yccd-2422.md` (282 mã yêu cầu cần đạt)

## Điều đã chắc

- **QĐ 2422/QĐ-BGDĐT (18/8/2026)** là khung chính thức cho lớp 1–12.
  - Phần bắt buộc là chuyên đề 12 tiết mỗi lớp mỗi năm.
  - Không kiểm tra, không chấm điểm riêng.
  - Dạy đại trà từ năm học 2026–27 theo CV 5588.
- Khung giữ nguyên 4 mạch, 13 chủ đề và cách đánh mã của QĐ 3439. Từ nay mọi kế hoạch ghi nguồn là **2422 + CV 5588**. Các mã đang dùng (6.A1.1, 8.A1.x, 9.A2.2…) vẫn đúng.
- Khung không có phần cho mầm non.
- Hướng dẫn cho tiểu học: không tạo tài khoản, có người lớn giám sát, không đủ máy thì mô phỏng thủ công.
- Luật Bảo vệ dữ liệu cá nhân 91/2025 và Nghị định 356/2025 có hiệu lực từ 1/1/2026.

## Quyết định (phiên nghiên cứu chốt)

- **Góc AI trong app chạy hoàn toàn trong máy:**
  - không chatbot;
  - không mô hình tạo sinh;
  - không camera;
  - không tài khoản;
  - không lưu dữ liệu ra ngoài.
- Chỉ dùng thẻ hình vẽ sẵn bằng code.
- Rô-bốt trong trò AI luôn nói rõ "mình là máy, mình học từ ví dụ của bạn, mình có thể sai". Lý do: nghiên cứu PopBots thấy trẻ học nhiều dễ coi AI giống người. Các bạn đồng hành con vật giữ nguyên.

### Hai bộ máy dùng chung

**`ai-teach.js` – "Dạy máy"**
1. Bé đưa thẻ ví dụ có nhãn.
2. Máy học bằng thuật toán đơn giản: láng giềng gần nhất trên vài đặc điểm của thẻ, như màu, hình, kích thước, có cánh hay không.
3. Máy đoán thẻ mới.
4. Máy đoán sai thì bé sửa nhãn hoặc thêm thẻ, rồi máy học lại.

Có thêm các màn:
- soát thẻ dán nhầm nhãn;
- so "luật nếu… thì…" với "máy tự học";
- thử máy bằng dữ liệu mới rồi đếm đúng/sai;
- dữ liệu lệch dẫn tới đoán thiên vị.

**`ai-check.js` – "Kiểm chứng"**
- Một câu hoặc một hình (vẽ bằng code, không dùng mặt người thật) kèm nguồn giả lập.
- Bé tìm chỗ sai và kiểm ở nguồn khác.
- Dùng lại khung "Ai đứng sau tin này?" của lớp 8.

## Đợt làm

1. **AI-1** làm sau V1 (nội dung lớp 1), trước TG1.
   - Dựng `ai-teach.js` cùng trò lớp 1 (mã 1.D1): dạy máy phân "quả – không phải quả" bằng 6–10 thẻ.
   - Test: máy học lại đúng sau khi bé sửa; không gọi mạng; không truy cập camera.
2. **Lớp 2** (vào L2-…): "Khi nào nên và không nên dùng AI" (mã 2.C3, 2.A2). Đây là thẻ tình huống, có người lớn giám sát.
3. **L3-7** đổi từ tùy chọn làm cuối thành **cốt lõi lớp 3**. Thêm màn soát thẻ nhầm nhãn (3.D2.MR1), màn "dữ liệu tốt", màn "máy có thể học sai", và so luật với máy học.
4. **L5-8:** thêm "lá khoẻ – lá sâu" (5.C5.MR2) và màn công bằng dữ liệu.
5. **L6:** dựng `ai-check.js`, bắt đầu từ trò "kiểm chứng" ở mức lớp 6.
6. **L8-7:** ghi mã 8.A1.2, 8.A2.2, 8.A3.3. Thêm vòng "máy viết sai chỗ nào" và vòng "ghi rõ dùng AI ở đâu".
7. **L9-14:** thêm 9.D2.1 (thử mô hình rồi đếm đúng/sai), 9.C4.1, 9.B2.3. Nội dung giả chỉ dùng hình vẽ.
8. **Lớp 10–12, "Góc AI và sự trung thực":**
   - trò xếp "tạo sinh hay phân loại" (10.C3.3);
   - viết prompt bằng cách sửa mẫu, không gọi mô hình;
   - lớp 11 thêm phân cụm và một nơ-ron;
   - mẫu khai báo dùng AI theo đúng chữ của khung;
   - không dùng máy dò AI.

Bảng mã chi tiết cho từng lớp nằm trong ghi chú.

## Còn phải kiểm

- Soát lại lớp 4 trong PDF, khoảng trang 20–22, vì mới trích được 17 mã.
- PDF gốc của CV 5588.
- Toàn văn Điều 24 Luật 91/2025 và Nghị định 356.
- Xem `robot.js` có dùng lại được cho `ai-teach.js` không.

## Quy tắc

- Không thêm tệp âm thanh. Nội dung tự viết.
- Nội dung do AI viết phải qua chủ dự án duyệt.
- Mỗi bản một commit, báo cáo bằng tiếng Việt.
