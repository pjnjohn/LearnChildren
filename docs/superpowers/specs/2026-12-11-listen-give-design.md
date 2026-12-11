# Trò "🛍️ Nghe và đưa" (cửa Đóng vai) – thiết kế ngắn + kế hoạch

## Vì sao
Học theo ý hay của easygames.vn: từ vựng gắn liền với thao tác chơi. App đã có bộ chủ đề dùng chung (js/data.js: con vật, trái cây, rau củ, đồ ăn, đồ vật, xe cộ, có tên Việt/Anh). Đây là kiểu chơi đầu tiên theo hướng "khung trò × chủ đề".

## Cách chơi
- Một bạn thú đứng cạnh giỏ, nói "Cho tớ quả táo nào!". Kệ có 4 món (mầm non) hoặc 6 món (lớp 1+). Bé kéo đúng món vào giỏ.
- Đúng: cảm ơn, đọc lại tên món. Sai: không trừ gì, "Đây là quả chuối. Tớ cần quả táo cơ!". Sai 2 lần thì món đúng sáng lên.
- Chạm món: nghe tên. Chạm bạn thú hoặc bong bóng lời: nghe lại yêu cầu.
- Lớp 1+: xen câu hỏi theo tiếng kêu ("Con gì kêu meo meo?") với món có tiếng kêu.
- Ngôn ngữ: nút 🇻🇳 / 🇬🇧 / 🇻🇳+🇬🇧, nhớ riêng từng bé (Mini 'fetchLang').
- Mỗi cảnh 6 lần đưa đồ. Không lượt, không sao, không rương; lưu cảnh dở để làm tiếp (Mini.run).

## Cảnh
🛒 Đi chợ (trái cây + rau củ) · 🍱 Bữa trưa (đồ ăn) · 🎒 Soạn cặp đi học · 🐶 Nông trại (con vật) · 🚗 Bãi đỗ xe (xe cộ) · 👕 Tủ quần áo · 🧸 Dọn đồ chơi · 🏠 Đồ trong nhà.

## Không làm
Chưa gắn chế độ này vào 5 trò Đóng vai cũ. Không chép hình hay nội dung của trang khác.

## Kế hoạch (1 task)
- Tạo `js/fetch.js` (`FE_SCENES`, `startFetch`, `GAMES.fetch`), CSS `fe-*` trong `css/mini.css`.
- Nối: `index.html`, `sw.js` FILES, `ORDER` (main.js), `DOORS.mini.ids` (home.js).
- Test `mini-fetch`: 6 lần đưa đúng thì xong, không rương; kéo sai không tính và có gợi ý sau 2 lần; lưu dở rồi làm tiếp; đổi ngôn ngữ được nhớ; mọi món có tên Việt + Anh, không trùng hình trong 1 cảnh; vừa màn hình iPad và điện thoại.
- Sửa test `mini:` (cửa Đóng vai có 6 trò). Bản 60.
