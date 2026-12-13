# Nghiên cứu: app trò chơi "bản đồ đảo" cho bé 2–5 tuổi (ảnh bố mẹ chụp, 13/12/2026)

Chỉ học **cách chơi**. Không chép tên, nhân vật, hình vẽ, âm thanh của app đó.

## App có gì (đọc từ 2 ảnh)

**Màn chính là một hòn đảo** có khoảng 20 "trạm". Mỗi trạm là một hình 3D nhỏ gợi ý trò chơi. Phần lớn trạm có ổ khoá và nút "Mở khoá tất cả", tức là phải trả tiền.
Bé Học Vui không làm phần khoá và trả tiền: mọi trò đều mở sẵn.

| Trạm trên đảo | Cách chơi đoán được | Bé Học Vui đã có chưa |
|---|---|---|
| Rổ chiên + kệ đồ ăn (ảnh 1) | kéo đồ ăn trên kệ vào rổ, nhúng chiên | có gần giống: 🍳 Bếp của bé, 👨‍🍳 Đầu bếp nhí |
| Bánh burger chồng nhiều lớp | xếp các lớp bánh theo đơn của khách | **chưa có** → bản 110 |
| Tủ quần áo hé cửa, khỉ trên cây | trốn tìm: mở cửa tủ, vén lá tìm bạn thú | **chưa có** → bản 111 |
| Mũ ảo thuật có hình tròn, vuông, tam giác | rút hình từ mũ, phân loại hình | có: 🔷 Màu & hình |
| Mèo trong bồn tắm | tắm cho thú cưng | có: 🛁 Bé sạch sẽ |
| Đĩa tròn có lỗ hình (shape sorter) | thả khối vào đúng lỗ | có một phần (Gắn đúng chỗ, Màu & hình) |
| Thùng trồng cây, xẻng, cào | trồng cây, tưới, thu hoạch | **chưa có** → kế hoạch sau |
| Cờ đua + gấu | đua xe | chưa có → kế hoạch sau |
| Tàu cướp biển + vẹt, phao + mỏ neo | đi tìm kho báu, cứu hộ | chưa có → kế hoạch sau |
| Ô che nắng + vỏ ốc | đi biển nhặt vỏ ốc | có: cảnh Đi biển trong Gắn đúng chỗ |
| Trứng phục sinh, vịt số 1 | tô trứng, đếm | có: Phòng vẽ, Đếm số |
| Bánh donut + lỗ tròn | cho "cái lỗ đói" ăn đúng hình | có một phần (Nghe và đưa) |

**Vì sao app đó cuốn bé:** mỗi trò ngắn, chỉ có một thao tác chính (kéo, chạm). Không có chữ, bé không cần biết đọc. Làm đúng là có hoạt hình vui ngay. Bản đồ nhiều trạm cho bé tự chọn.

## So với Bé Học Vui, nên lấy gì

1. **Xếp bánh theo đơn (bản 110).** Khách đưa phiếu có các lớp bánh từ dưới lên, bé xếp đúng thứ tự. Bé tập ghi nhớ, xếp theo trình tự và đếm, đúng nội dung "nhận biết trình tự, so sánh" của chương trình mầm non. Lớp 1 trở lên: phiếu úp lại sau vài giây, bé phải nhớ.
2. **Trốn tìm (bản 111).** Bạn thú trốn trong tủ, dưới gầm giường, sau rèm, trên cây… Gấu nói gợi ý "Bạn mèo trốn **dưới** gầm giường", bé chạm đúng chỗ. Bé tập từ chỉ vị trí trong, ngoài, trên, dưới, trước, sau (nội dung "định hướng trong không gian" của mầm non), và vui vì được mở, lật đồ vật.
3. Kế hoạch sau (chưa làm đợt này): 🌱 Vườn của bé (gieo hạt, tưới, chờ lớn, thu hoạch rồi đếm); 🏴‍☠️ Tìm kho báu theo hướng (lên, xuống, trái, phải; nối với Trượt về đích); 🏎️ Đua xe đếm số.

Cả hai trò mới đặt ở cửa **Đóng vai**, chơi tự do theo quy ước Mini game: không tính lượt, không sao, không rương, chỉ lưu cảnh đang chơi dở.
Màu pastel dịu. Đồ vật vẽ bằng CSS và emoji cũ (Unicode ≤ 12) để iPad cũ vẫn hiện được.

## Việc sửa thêm phát hiện khi làm

Bản trên GitHub Pages **thiếu thư mục `img/` và `fonts/`**: hình Twemoji của Ghép hình gỗ và font cờ trả lỗi 404.
Đã thêm 2 thư mục này vào `deploy.yml`, và thêm test `deploy:` để lần sau không bị thiếu thư mục nữa.
