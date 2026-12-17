# Màn chính "thế giới của bé" (bản 171)

## Ý định
Bản đồ hiện tại chỉ là tấm tranh đặt lên 5 cửa môn học: bé bấm 2 lần mới vào trò, thế giới đứng yên, bé không có mặt trên bản đồ, và thứ bé thích nhất (quay clip, vẽ, ghép hình) bị giấu sâu. Mục tiêu là để bé muốn mở app ra chơi thay vì xem YouTube hay TikTok.

## Cách làm đã chốt
Chủ dự án chọn **hướng A: giữ 5 cửa môn học, làm thế giới sống lên** ("bạn cứ làm luôn").

Các hướng đã cân nhắc:
- **A. Giữ 5 cửa, làm thế giới sống lên** (đã chọn). Dùng lại tranh và cách xếp cửa của bố mẹ, không cần ảnh AI mới.
- **B. Xếp lại theo việc bé muốn làm** (Quay clip, Vẽ, Ghép hình, Chơi, Học). Phải chia lại khoảng 80 trò, vẽ tranh mới, đổi trang bố mẹ xếp cửa.
- **C. Thế giới mở, bé dắt nhân vật đi khắp nơi.** Vào trò chậm hơn, trẻ mầm non dễ lạc.

## Những gì bé thấy
1. **Hàng "Bé thích" một chạm là chơi**, nằm trên bản đồ. Gồm tối đa 5 thẻ to:
   - 🎬 Studio (nếu bố mẹ đã bật), 🎨 Phòng vẽ, 🧩 Ghép hình;
   - ❤️ trò bé mở nhiều nhất trong 14 ngày (mà chưa có trong hàng);
   - 🆕 trò mới, hoặc trò bé chưa mở lần nào.
   Chạm thẻ là vào thẳng trò.
2. **Bé có mặt trên bản đồ.** Avatar của bé đứng cạnh nơi bé ghé lần trước. Bé chạm một nơi thì avatar đi tới đó (khoảng 0,45 giây), rồi mới mở cửa. Máy bật "giảm chuyển động" thì mở ngay.
3. **Thế giới lớn dần.** Dải đất dưới cùng hiện:
   - nhà cửa bé đã xây trong Ngôi làng của bé;
   - cá và đồ trang trí trong Bể cá của bé;
   - tranh mới nhất bé vẽ, đóng khung.
   Chạm vào là mở trò tương ứng. Chưa có gì thì hiện mầm 🌱 "Xây làng" và giọt nước 💧 "Nuôi cá" để mời bé.

## Bố cục từng loại màn
- **iPad ngang:** dải thế giới nằm ở dải cỏ dưới cùng của cảnh 1600 × 1000.
- **Màn dọc (4 hàng):** dải thế giới thành một hàng cuối.
- **Điện thoại ngang (2 hàng):** màn quá thấp nên không có dải thế giới.
- **Hàng "Bé thích":** là HTML đặt trên khung bản đồ, nên bản đồ vẫn tự co cho vừa phần còn lại. Màn nào cũng không phải kéo.

## Ràng buộc
- Không phải kéo màn; nút ít nhất 48 px.
- Chuyển động chỉ dùng transform và opacity, tắt khi máy bật giảm chuyển động.
- Tranh đọc từ IndexedDB không chặn màn hình. Mỗi bé chỉ thấy đồ của mình (dữ liệu `Mini` và `Art` đã tách theo bé).
- Dạng 5 cửa (bố mẹ chọn) giữ nguyên.

## Quyết định của người làm
- Avatar dùng emoji hồ sơ của bé (`kidCur().av`), chỉ để trang trí, không chặn chạm.
- Bảng tin Học tiếp và cột mốc nhiệm vụ giữ nguyên, mở trò ngay, không đi bộ.
- Thứ tự thẻ và giới hạn 5 thẻ như mục 1.
- Mã nằm ở `js/map-world.js`.
