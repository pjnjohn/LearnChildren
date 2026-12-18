# Tổng hợp việc còn lại – 18/12/2026 (sau Bản 218)

Main đang ở Bản 218, commit 57bdf23b. Từ Bản 214, quy trình là: chạy test liên quan → push → chạy bộ test đầy đủ ở chế độ nền.

## A. Đang trong hàng đợi của phiên làm mã (theo thứ tự)
| # | Việc | Kế hoạch | Ghi chú |
|---|---|---|---|
| 1 | **NB2** – chạm là phản ứng (đọc vi + en), cửa sổ theo giờ, hộp 🎁 trang trí mở khoá bằng việc đã làm | nha-cua-be.md | Gộp 5 chỉnh sau NB1: ẩn gấu emoji, gấu ngồi trên giường, đồ theo dịp trong phòng, bỏ dải 110 px, đồng hồ treo tường |
| 2 | **GD2** – chọn giao diện (4 kiểu), bé chọn trong hộp 🎁, bố mẹ chọn ở trang bố mẹ | giao-dien-theo-mua.md | Còn nợ từ GD1: nơi tạm theo dịp trên đảo tiếng Anh, tranh tô theo dịp |
| 3 | **EW6** – 4 trò mới trong cửa Chơi: tìm đồ, tô màu, bóng bay, hộp quà | the-gioi-tieng-anh-dep.md | Thêm vào test ew-theme và btn-overflow |
| 4 | **NB3** – bể cá sống, giá sách mở lại phim/truyện, khung ảnh Studio | nha-cua-be.md | |
| 5 | **NB4** – âm thanh nền nhẹ, perf-probe, tương phản | nha-cua-be.md | |

## B. Việc nhỏ đã hứa, chưa làm
- Popup mục f: sổ sticker, chọn tranh / thư viện tranh, chọn bé, chọn lớp → chuyển thành trang hoặc khung trong trang.
- Studio trên máy yếu: không chạy cùng lúc nhận diện mặt, tách nền và 3D khi deviceMemory ≤ 4 (cần thử trên các trò Studio).
- Nhân vật rối giấy cho cá, bò, heo (bộ khung hiện chỉ có con vật đứng hai chân).
- **Nhật ký đơ:** chờ chủ dự án gửi nhật ký sau khi dùng Bản 213+, để xác nhận nguyên nhân app treo.

## C. Đã nghiên cứu và có kế hoạch, CHƯA làm
Tiếng Anh:
- **TA2** – nội dung mầm non: 5 chủ đề mới, truyện, chant, 15 phim mầm non. **TA3** – đời sống của cáo, sổ sưu tầm, giờ ngủ. **TA4** – "Nói cùng Cáo" bậc 1. Nguồn: the-gioi-tieng-anh-hap-dan.md.
- **PHIM3 phần còn lại** – đủ 24 phim lớp 1. **PHIM4** – nhân vật gần thật cho lớp 6 trở lên, truyện tranh động. **PHIM5** – nói đuổi và nghe chép cho lớp 9–12.
- **PA1–PA4** – phát âm tiếng Anh cho trẻ Việt (phat-am-tre-viet.md). Có file js/en-phonics.js chưa đưa vào repo.
- **LT1–LT3** – lồng tiếng cảnh phim, đọc diễn theo vai, bố mẹ xuất clip.
- **CM1–CM5** – bố mẹ cùng con học tiếng Anh (trò chuyện sau phim, câu tiếng Anh trong nhà, mục tiêu tuần, kỳ nghỉ).
- **DO2** – hai chỉ số đo hiệu quả không cần kiểm tra.
- **Nội dung theo lớp:** lớp 2 (Bản F/G), lớp 3 (H/I), lớp 4 (J/K), lớp 5 (N/O), lớp 6–7 (L/M), lớp 8–9 (P/Q), lớp 10–12 (R). Tất cả đã có kế hoạch, mục tiêu làm dần tới lớp 12.

Các môn khác:
- **TG0–TG6** – "thế giới học" cho các môn ngoài tiếng Anh.
- **MN1–MN4**, **L2…L12** – nội dung các môn theo từng lớp. MN0 và V0a/V0b đã xong.
- **V0c** và các bước V1–V6 của lớp 1 các môn.
- Khung AI theo lớp (QĐ 2422/2026), Studio vẽ đồ bằng code, các bản sửa kho truyện / tiếng Việt / tiếng Anh (st-fix, vi-fix, en-fix): cần đối chiếu xem phần nào đã làm.

## D. Gợi ý chủ đề NGHIÊN CỨU CHUYÊN SÂU tiếp theo
1. **Đo bé thật:** chưa có người dùng thật; GoatCounter mới là lưu lượng thử. Cần cách thử với vài bé (phiếu quan sát cho bố mẹ, chỉ số giữ chân, chỉ số học) trước khi viết thêm nội dung.
2. **Vì sao bé ở nhà thích video / TikTok hơn app:** điều gì làm trẻ quay lại. Gồm nhịp, nhân vật, cốt truyện nhiều tập, nhạc. Áp vào Rạp phim và bạn đồng hành.
3. **Hiệu năng và độ ổn định trên iPad cũ:** bộ nhớ, Safari giết tab, giới hạn canvas và WebGL. Dựa trên nhật ký đơ thật.
4. **Thứ tự ưu tiên nội dung:** làm sâu mầm non → lớp 3 (nhóm tuổi bé trong nhà) hay làm rộng tới lớp 12.
5. **Âm nhạc và giọng:** giọng Piper trên máy, có đủ ấm cho trẻ nhỏ không; hát và chant không dùng file âm thanh.
6. **An toàn và quyền riêng tư:** camera Studio, ảnh của bé, chia sẻ clip.
