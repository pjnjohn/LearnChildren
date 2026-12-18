# Kế hoạch: Giao diện theo mùa và tuỳ chọn giao diện (GD1–GD3)

Chủ dự án đề xuất (18/12/2026): "giao diện tự động theo mùa, hoặc được tuỳ chọn giao diện". Tôi chọn làm **cả hai**, theo nguyên tắc dưới đây.

## Nguyên tắc
- **Chỉ đổi màu và đồ trang trí, không bao giờ đổi vị trí.** Ô trò, nút, cửa, nơi trên đảo giữ nguyên chỗ (bé tìm theo vị trí, xem stable-game-order).
- **Dịu mắt:** một lớp trang trí ở mép (viền trên, góc màn chính và bản đồ). Tối đa 1 vật động chậm (tuyết rơi thưa, lá bay, đèn lồng đung đưa), tắt khi máy bật giảm chuyển động hoặc máy yếu. Không lấp lánh, không nhấp nháy.
- **Mỗi giao diện có đủ cặp màu sáng và tối.** Chạy test tương phản (CONTRAST_JS, ew-theme) cho mọi giao diện × light/dark.
- **Nhẹ:** lớp trang trí là SVG/canvas vẽ một lần, không tải ảnh lớn, không âm thanh mới.
- Không popup báo "đã sang mùa mới". Đổi lặng lẽ; bạn đồng hành có thể nói một câu khi bé tự chạm vào đồ trang trí.

## GD1 – Theo mùa và lễ hội Việt Nam (tự động, mặc định bật)
Dùng lịch dương. Ngày âm lịch của Tết và Trung thu lấy từ bảng tính sẵn cho các năm 2026–2035, không cần thư viện.

| Dịp | Khoảng ngày | Màu chủ đạo | Trang trí |
|---|---|---|---|
| Tết Nguyên đán | 14 ngày trước → 7 ngày sau mùng 1 | đỏ hồng nhạt, vàng mai | cành mai/đào ở góc, bao lì xì, câu đối không chữ |
| Xuân | còn lại tháng 2–4 | xanh lá non, hồng | hoa nhỏ, bướm |
| Hè | tháng 5–8 | xanh biển, vàng cát | sóng, vỏ sò, mặt trời |
| Trung thu | 10 ngày trước → 2 ngày sau rằm tháng 8 | cam, tím đêm | đèn lồng ông sao, trăng, thỏ |
| Thu | còn lại tháng 9–11 | cam nhạt, nâu | lá vàng bay thưa |
| Giáng sinh / đông | tháng 12 – trước Tết | xanh lạnh, trắng ngà | tuyết thưa, cây thông nhỏ |

- Biến CSS `--season-*` nằm cạnh `--bg1/2/3` và có cặp tối. `document.documentElement.dataset.season` do `applyTheme()` đặt.
- Gắn với học: khi chạm đồ trang trí, đọc tên Việt + Anh (mai flower, lantern, snowflake…). Mỗi dịp lễ thêm một nơi tạm thời trên đảo tiếng Anh và một tranh tô theo dịp (đã có pics-fe-tet-mid, pics-fe-xmas-halloween).

## GD2 – Tuỳ chọn giao diện
Cài đặt `settings.look`, có 4–5 mục:
- `auto` theo mùa (mặc định);
- 🌸 Vườn hoa;
- 🌊 Biển xanh;
- 🌲 Rừng;
- 🍬 Kẹo ngọt (pastel hiện tại).

Mỗi mục là một bộ biến màu cộng lớp trang trí riêng.

- **Bé chọn:** trong Nhà của bé (NB2, hộp 🎁 thêm chỗ "Giao diện"), xem trước bằng một ô nhỏ, chạm là đổi ngay. Không cần mở khoá, cả 5 mục có sẵn.
- **Bố mẹ chọn:** ở trang bố mẹ, cạnh mục Sáng / Tối / Tự động. Có công tắc "Tắt trang trí theo mùa" cho nhà nào thích tối giản.
- Lưu theo bé (mỗi bé một giao diện, đổi bé thì đổi giao diện).

## GD3 – Kiểm thử
- `look-theme`: 6 dịp mùa + 4 giao diện × sáng/tối, mỗi tổ hợp chụp màn chính, bản đồ, một cửa, đảo tiếng Anh. Tương phản chữ ≥ 4,5 (chữ to ≥ 3). Vị trí các ô trò giống hệt nhau giữa mọi giao diện (so toạ độ getBoundingClientRect).
- Giả ngày (Date override) để kiểm đúng dịp: 20/1/2028 → Tết; ngày rằm tháng 8 → Trung thu.
- perf-probe: màn chính có trang trí không có đoạn chặn ≥ 300 ms; ≤ 1 vật động.

Thứ tự: sau NB2, vì GD2 dùng hộp 🎁 của NB2. GD1 có thể làm sớm hơn nếu chủ dự án muốn có trang trí kịp Giáng sinh / Tết.
