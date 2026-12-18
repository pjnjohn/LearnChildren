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

## GD2b – Thêm 4 dịp (chủ dự án duyệt 2026-12-18), làm cùng GD2
Vẫn theo nguyên tắc: chỉ đổi màu và đồ trang trí, không popup, không phần thưởng, bố mẹ tắt được bằng seasonDeco. Thứ tự ưu tiên khi trùng ngày: sinh nhật bé > Tết > Trung thu > Giáng sinh > 1/6 > khai giảng > mùa.
- **1/6 Quốc tế Thiếu nhi** (29/5 – 2/6): bóng bay pastel, cờ dây nhiều màu. Trong Nhà của bé có chùm bóng bay ở góc.
- **Khai giảng** (1/9 – 7/9): cặp sách, trống trường nhỏ, lá cờ. Trong phòng, cặp sách đặt cạnh giường. Gấu nói một lần: "Năm học mới vui nhé!", không lặp lại.
- **Giáng sinh** (20/12 – 26/12, nằm trong mùa đông): chiếc tất đỏ treo, ông già Noel nhỏ trên dây trang trí, cây thông trong phòng có sao vàng và đèn nháy chậm (không chớp nhanh). Ngoài khoảng này, mùa đông vẫn như cũ.
- **Sinh nhật bé** (đúng ngày, kéo dài 1 ngày):
  - trang bố mẹ có ô nhập ngày sinh (chỉ ngày/tháng), lưu theo bé, không bắt buộc;
  - bánh kem có nến trong Nhà của bé, chạm vào thì nến tắt kèm tiếng "phù" nhẹ;
  - gấu chúc "Chúc mừng sinh nhật [tên bé]!" đúng một lần khi bé mở app, bằng bong bóng chữ chứ không phải popup;
  - không có quà hay thưởng ép.
- Season.of() trả thêm 'kids', 'school', 'xmas', 'bday'. Mỗi dịp có garland và vật góc riêng (SVG nhỏ). Món góc mùa trong phòng hiện theo dịp.
- Test look-season bổ sung: ngày giả 1/6, 5/9, 24/12, sinh nhật; kiểm thứ tự ưu tiên khi trùng ngày (ví dụ sinh nhật trùng Tết); seasonDeco=false thì không có gì.

## Lưu theo từng bé (chủ dự án 2026-12-18: "setup được theo từng bé")
- Hiện settings.theme, settings.seasonDeco nằm trong `settings` chung của máy. GD2 chuyển sang khoá riêng từng bé (thêm vào KID_KEYS): 'look' (diện mạo bé chọn), 'seasonDeco' (bật/tắt trang trí theo mùa), 'bday' (ngày/tháng sinh), và sáng/tối nếu bố mẹ đặt riêng.
- Lần đầu: đọc giá trị chung cũ làm mặc định cho mọi bé, không mất cài đặt cũ.
- Đổi bé (profile) thì applyTheme() và Season.apply() chạy lại ngay, không cần tải lại trang.
- Trang bố mẹ ghi rõ "(lưu riêng từng bé)" cạnh các mục này, như readPct, readTwice, filmAsk.
- Test: bé A chọn diện mạo X và tắt trang trí, bé B giữ mặc định; đổi qua lại thì đúng của từng bé; sinh nhật bé A không hiện bánh kem ở bé B.

## Sinh nhật âm lịch hoặc dương lịch (chủ dự án 2026-12-18)
- Trang bố mẹ: ô ngày sinh có lựa chọn "Dương lịch / Âm lịch" + ngày/tháng. Lưu theo bé: bday = {cal:'solar'|'lunar', d, m}.
- Âm lịch: đổi sang ngày dương của năm hiện tại bằng thuật toán âm lịch Việt Nam (Hồ Ngọc Đức, múi giờ UTC+7) viết trong js/season.js. Đây là tính toán thuần JS vài chục dòng, không cần bảng dữ liệu hay file mới.
  - Năm đó tháng âm không có ngày 30 thì dùng ngày 29.
  - Tháng nhuận: dùng tháng thường (không nhuận).
- Trang bố mẹ hiện dòng xác nhận: "Năm nay sinh nhật bé rơi vào ngày dd/mm (dương lịch)".
- Dùng luôn hàm này để tính Tết (mùng 1 tháng Giêng) và Trung thu (rằm tháng 8) thay cho bảng TET/MID 2026–2035, để không hết hạn sau 2035. Giữ bảng cũ làm test đối chiếu.
- Test lunar-cal: đổi âm → dương khớp bảng TET/MID 2026–2035 (mùng 1/1 và 15/8). Sinh nhật âm 15/8 năm 2027 → 15/9/2027. Ngày 30 thiếu → 29. Sinh nhật dương 1/6 giữ nguyên.

## GD3 – Kiểm thử
- `look-theme`: 6 dịp mùa + 4 giao diện × sáng/tối, mỗi tổ hợp chụp màn chính, bản đồ, một cửa, đảo tiếng Anh. Tương phản chữ ≥ 4,5 (chữ to ≥ 3). Vị trí các ô trò giống hệt nhau giữa mọi giao diện (so toạ độ getBoundingClientRect).
- Giả ngày (Date override) để kiểm đúng dịp: 20/1/2028 → Tết; ngày rằm tháng 8 → Trung thu.
- perf-probe: màn chính có trang trí không có đoạn chặn ≥ 300 ms; ≤ 1 vật động.

Thứ tự: sau NB2, vì GD2 dùng hộp 🎁 của NB2. GD1 có thể làm sớm hơn nếu chủ dự án muốn có trang trí kịp Giáng sinh / Tết.
