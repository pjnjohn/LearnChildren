# Bé Học Vui: hướng dẫn cho bố mẹ

Game chạy trong **Safari** (iPad, iPhone) hoặc trình duyệt bất kỳ (máy tính, Android), không cần cài ứng dụng.
Có **tiếng Việt và tiếng Anh**, giao diện **sáng/tối tự động** theo máy.

## Các trò chơi
Chọn cấp độ bằng nút 🎓 trên màn hình chính:
- **Mầm non (3–5 tuổi):** Đếm số · Chữ cái · Nhận biết (con vật, trái cây, rau củ, đồ ăn, đồ vật, xe cộ) · Màu & hình · To nhỏ, nhiều ít · Phân loại · Tập tô chữ & số
- **Lớp 1 → 12:** ➗ Toán theo lớp (chương trình GDPT 2018), đề tự sinh, có lời giải ngắn
- **Mọi lứa tuổi:** 🎨 Phòng vẽ (tranh tô màu, vẽ tự do, cọ, dán hình, tải tranh về) · 🃏 Lật thẻ · 🧩 Ghép hình · 🎹 Âm nhạc

## Trang bố mẹ (nút 👨‍👩‍👧, mở bằng một phép cộng)
- Hẹn giờ chơi mỗi ngày, xem số phút chơi trong 7 ngày gần nhất
- Ẩn hoặc hiện từng trò
- Đổi ngôn ngữ, giao diện, nhạc nền, tốc độ đọc
- Xem bé đã biết gì và cần ôn gì
- **Ảnh thật & giọng thu:** chụp ảnh đồ vật thật và thu giọng bố mẹ đọc tên; game sẽ dùng thay cho hình vẽ và giọng máy

## Giọng đọc
- **iPad/iPhone:** có sẵn giọng Linh. Muốn hay hơn: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải bản Nâng cao.
- **Windows + Edge:** có sẵn giọng HoaiMy/NamMinh khi có mạng.
- **Windows + Chrome:** Chrome không có giọng Việt riêng. Cần thêm ngôn ngữ Tiếng Việt kèm Giọng nói trong Cài đặt Windows, rồi khởi động lại Chrome.
- Nếu máy không có giọng tiếng Việt, game sẽ không đọc to và hiện chữ trong bong bóng của bạn Gấu 🐻, để không đọc sai bằng giọng nước ngoài.

## Chơi OFFLINE trên iPad: đưa lên web có HTTPS một lần (miễn phí)
1. Vào https://app.netlify.com/drop và kéo cả thư mục `LearnChildren` vào. Netlify sẽ cho một địa chỉ `https://...`.
2. Trên iPad, mở địa chỉ đó bằng Safari, bấm **Chia sẻ** rồi chọn **Thêm vào MH chính**.
3. Mở game một lần khi có mạng. Từ lần sau, game chơi được khi không có mạng.
(Thu âm giọng bố mẹ cũng cần địa chỉ https://.)

## Chơi thử qua Wi-Fi nhà (không chơi offline được)
Nhấp đúp `chay-tren-may-tinh.bat`, rồi gõ địa chỉ hiện ra vào Safari trên iPad.

## Tải tranh vẽ về
Trong Phòng vẽ, bấm 💾. Trên iPad, bảng Chia sẻ sẽ hiện ra: chọn **Lưu hình ảnh** để lưu vào ứng dụng Ảnh (từ đó có thể in). Trên máy tính, tranh tải về dạng file PNG.

## Khi sửa game
Sửa file trong `js/` hoặc `css/`, tăng số phiên bản `CACHE` trong `sw.js`, rồi đưa lên lại.
