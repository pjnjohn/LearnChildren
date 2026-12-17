# Kế hoạch: Studio – vẽ 20 món đồ bằng code và sửa các lỗi hiển thị (bản SV)

Ngày: 2026-12-18
Báo cáo: `reports/Studio rà soát hình và chức năng.md`. Ảnh chụp nằm ngoài repo (scratchpad của phiên nghiên cứu), báo cáo có ghi đường dẫn.
Làm sau Bản 188 và trước V0.

## Chủ dự án báo

"Các hình vương miện toàn hình tròn", và nhờ kiểm luôn các mục khác.

## Nguyên nhân (đã xác nhận bằng chạy thử)

- `STUDIO_ART = []` (`js/studio-items.js:9`): chưa có hình AI nào. Mọi món không nằm trong `STUDIO_DRAWN` đều đi qua `placeholder()` (`js/studio.js:131-143`), vẽ ra một bong bóng tròn màu có emoji ở giữa.
- **20 món đang là hình tạm:**
  - đầu: crown-gold, tiara-silver, flower-wreath, party-hat, witch-hat, big-bow;
  - tai: ears-cat, ears-bunny, ears-bear, horn-unicorn, ears-fox;
  - mặt: glasses-heart, glasses-star, nose-clown, whiskers-cat, cheeks-sparkle;
  - khung: frame-castle, frame-flowers, frame-stars, frame-sea.
- **Emoji sai nghĩa và che mặt bé:**
  - 🧙 thay cho mũ phù thuỷ, 🎉 thay cho mũ tiệc, 💎 thay cho vương miện bạc;
  - tai thú là cả một đầu thú;
  - 😍 🤩 😺 là cả khuôn mặt, che kín mặt bé.

## SV1. Vẽ 20 món bằng code (quyết định: phương án a của báo cáo)

- Thêm 20 hàm vào `STUDIO_DRAWN` (`js/studio-fx.js`, hoặc tệp mới `js/studio-draw.js` nếu quá dài). Mỗi hàm trả canvas nền trong suốt, theo mẫu `nose-pig`:
  - gradient mềm, viền tối hơn một tông, một vệt sáng;
  - màu pastel dịu, ít chói;
  - đúng hình món: vương miện 5 cánh có đá quý và ngọc trai; vương miện bạc mảnh; vòng hoa nhiều bông; mũ tiệc hình nón có sọc và quả bông; mũ phù thuỷ chóp cong có vành; nơ to;
  - tai mèo, thỏ, gấu, cáo là **hai tai rời** (không phải cả đầu thú); sừng kỳ lân có xoắn;
  - kính tim, kính sao là **gọng kính trong suốt ở giữa**, để lộ mắt bé;
  - mũi hề tròn đỏ bóng; râu mèo là 6 nét mảnh; má là hai vệt hồng có lấp lánh.
- Phiên nghiên cứu đã vẽ thử 3 món chạy được (vương miện vàng, tai mèo, kính tim). Mã mẫu có trong báo cáo.
- Vẽ một lần rồi cache (`_cache`). Không chặn giao diện: vẽ lần lượt bằng `requestIdleCallback`/`setTimeout`, ô khay hiện ngay khi vẽ xong.
- **Khung:** vẽ theo đúng khổ W×H hiện tại của canvas, không kéo căng khổ dọc 540×960 (`js/studio.js:137`, `drawFrame` khoảng 399). Đổi hướng máy thì vẽ lại. Như vậy lâu đài không còn bị dẹt khi iPad nằm ngang.
- **Ô khay ✨** (5 phép màu) và **ô rô-bốt 3D** lúc chưa tải: biểu tượng vẽ bằng code, không dùng bong bóng.
- Giữ `STUDIO_ART`: nếu sau này có hình AI thì hình AI tự thay chỗ. Sửa comment ở `studio-items.js` cho khớp.
- Mọi emoji còn dùng phải thuộc Unicode ≤ 12.

## SV2. Các lỗi hiển thị khác

- **B3:** thanh thẻ học 📚 và thanh nhảy 💃 ở mép trên che vương miện, tai, mũ (`css/studio.css:84`, `:165`). Chuyển các thanh này xuống mép dưới, hoặc thu gọn, sao cho không đè lên vùng trên đầu bé.
- **B4:** trên điện thoại, thanh thẻ học chồng lên nút quay. Đặt lại vị trí.
- **B5:** người nhảy mẫu có đầu là emoji 🦊 (`js/studio-dance.js:214`), và thay luôn bạn nhảy bé đã chọn. Phải giữ bạn bé đã chọn, đầu người mẫu vẽ bằng code.
- **B6:** khi không nhận ra mặt, đồ mặc định to và đè lên nhau. Xếp gọn, cỡ vừa.

## SV3. Test

- **`studio-no-placeholder`:** mở mọi tab khay, chọn mọi món. Nếu còn món nào đi qua `placeholder()` thì test báo đỏ (đếm số lần gọi).
- **`studio-frame-landscape`:** khung ở iPad ngang giữ đúng tỉ lệ, không bị kéo căng.
- **`studio-bars-no-cover`:** khi thẻ học hay nhảy đang mở, vùng trên đầu (vị trí neo của món đầu) không bị thanh nào che.
- Sửa `mini-studio-items` (`tests/integration.mjs:254-258`): test này đang chờ tiara ra `<img>`.
- Ảnh chụp tất cả các món ở iPad ngang, iPad dọc và điện thoại. Đính đường dẫn ảnh trong báo cáo cho chủ dự án xem.

## Quy tắc

- Đọc `QUY-TAC.md` trước. Giao diện pastel dịu mắt, hình to, rõ.
- Không tải thêm tệp. Chạy offline. Không chặn giao diện.
- Một commit. Chạy toàn bộ test ở cuối. Báo cáo tiếng Việt.
- Ghi rõ phần nào chưa thử với mặt thật trên iPad thật.
