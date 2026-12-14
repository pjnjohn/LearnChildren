# Bố cục lại app và dùng hết màn hình – thiết kế

Ngày: 2026-12-14. Người duyệt: chủ dự án. Đọc kèm `QUY-TAC.md` (quy tắc giao diện, emoji, đăng ký trò, test, push).

## 1. Vì sao làm

Bé 4 tuổi (con chủ dự án) chơi app nhanh chán, đòi game của app khác hoặc đòi xem YouTube (hoạt hình, kênh trẻ con đóng vai kiểu Nastya / Diana & Roma, live camera kiểu TikTok). Chủ dự án muốn tiến tới một game hoàn chỉnh như game thương mại, lớn dần theo bé (ba hướng A/B/C: bé là nhân vật chính, bạn nhỏ để chăm, "YouTuber nhí" có camera – làm sau, thiết kế riêng).

Việc **trước** game lớn, là bản thiết kế này: app hiện có quá nhiều chức năng xếp chồng, và nhiều màn hình ảnh nhỏ, chỉ dùng khoảng nửa màn hình. Chủ dự án yêu cầu:
- sắp xếp lại bố cục đã có;
- dùng hết màn hình (full screen nếu được), tận dụng khoảng trống;
- kiểm cả trên iPhone, không chỉ iPad.

Chủ dự án chọn làm **cả ba phần** dưới đây, theo thứ tự 1 → 2 → 3.

## 2. Hiện trạng đo được (14/12/2026)

Đo tự động ~60 trò ở mầm non, trên iPad 1024×768, iPhone dọc 390×844, iPhone ngang 844×390 (tỉ lệ khung chứa mọi phần tử nhìn thấy / vùng dưới thanh tiêu đề, và cạnh ngắn của hình lớn nhất):
- **28 trò cửa Đóng vai** (dùng `Mini.run`, `js/mini.js`): mỗi trò tự tính một `.mg-board` tỉ lệ cố định 4:3 (máy ngang) / 3:4 (máy dọc) trong `.mg-wrap`, rồi đặt nội dung theo đơn vị `--u` = bề ngang/100 (hoặc /75). Trên thanh `#game .bar` (~80 px) còn thêm hàng `.mg-title` (nút ☰ + tên cảnh, ~50 px). iPhone ngang: bảng chỉ chiếm 30–40% màn hình (ví dụ Tiệm pizza); iPhone dọc: trống trên/dưới bảng.
- **Màn chọn cảnh** của trò Đóng vai (`.mg-menu` / `.mg-cards`): một hàng thẻ ~150 px ở 1/4 trên màn iPad, phần dưới trống.
- **Trò lẻ dùng ~nửa màn**: Lật thẻ (`memory`), Màu & hình (`shapes`), Đếm (`count`), Chìm hay nổi (`float`), Thợ lát gạch (`tiles`), Ban nhạc (`band`), Hũ gộp số (`jar`), Dọn phòng (`clean`). Danh sách đầy đủ và số đo: chạy test tạm `zz-audit-space` (mục 7).
- **Màn hình chính** (`index.html #home`, `js/main.js renderHome`, `js/home.js`): hàng trên có 6 nút (bố mẹ 👨‍👩‍👧, ngôn ngữ, nhạc, 📲, hồ sơ bé, lớp 🎓) + tên app + sao; dưới là Học tiếp (+ 3 nút tốc độ rùa/thỏ/hổ), Góc của bé, Nhiệm vụ hôm nay (3 ô), 5 cửa (Chữ và số, Khám phá, Vẽ và truyện, Trò chơi, Đóng vai) với ~80 trò. iPhone dọc phải cuộn.
- iPhone Safari **không** cho trang tự bật toàn màn hình (Fullscreen API chỉ có trên iPad/máy tính; `FullScr` trong app đã dùng ở đó). Trên iPhone chỉ mất thanh địa chỉ khi mở từ biểu tượng ở màn hình chính (app đã có hướng dẫn 📲 / `A2HS`).

## 3. Mục tiêu, không làm, phải tránh

**Mục tiêu**
- Mọi màn chơi dùng gần hết vùng dưới thanh tiêu đề trên cả iPad, iPhone dọc, iPhone ngang: vùng chơi ≥ 85% (đo như mục 2), hình chính to hơn rõ rệt.
- Màn hình chính gọn: bé 4 tuổi nhìn là thấy chỗ chạm; iPhone dọc không phải cuộn để thấy các cửa.
- Bé nhỏ ít bị ngợp (phần 2), bé lớn vẫn tới được mọi trò.
- Có màn chính dạng bản đồ thế giới làm nền cho game lớn (phần 3).

**Không làm trong thiết kế này**
- Game lớn (hướng A/B/C), nhân vật của bé, camera – thiết kế riêng sau.
- Không thêm nội dung học, không đổi luật chơi các trò.

**Phải tránh (dù chạy được vẫn coi là hỏng)**
- Làm mất hay khó tìm một trò bé đang chơi; làm mất dữ liệu (sao, tiến độ, bố cục bố mẹ đã xếp trong `homeLayout`).
- Phóng to làm nút/hình đè nhau, chữ tràn, nút 🔊 che đáp án (lỗi đã gặp ở bản 95 khi phóng to iPad 1024×768).
- Bất kỳ thứ gì vi phạm quy tắc đã chốt: thưởng ngẫu nhiên, chuỗi ngày, nhắc ép quay lại, phạt khi sai, chặn giao diện (`no-ui-blocking`), emoji > Unicode 12.
- Chữ/hình mờ khi phóng (canvas phải vẽ theo `devicePixelRatio`).

## 4. Ràng buộc

- PWA offline, vanilla JS + CSS, chạy cả iPad/iPhone Safari đời cũ: không `:has()`, không `color-mix`, không thuộc tính `translate/scale/rotate` đứng riêng (dùng `transform`); `inset` đang dùng nhiều nơi – giữ, không thêm phụ thuộc mới hơn thế.
- Mọi file mới phải vào `sw.js` FILES và tăng CACHE; mỗi bản tăng `APP_VERSION` (`js/core.js`).
- Mỗi bản có test trong `tests/integration.mjs`, xem ảnh chụp, chạy full suite một lần trên worktree tách rồi push (QUY-TAC).
- Tiền tố CSS mới phải chưa dùng (danh sách ở QUY-TAC dòng 40).
- Không đưa dự án lên Claude artifacts.

## 5. Các cách đã cân nhắc

Ba cách đã đưa ra: (1) dọn và lấp đầy, giữ 5 cửa; (2) màn chính thành bản đồ thế giới; (3) rút gọn theo tuổi. Mỗi cách có cái hay riêng (1: lợi ngay cho mọi trò, ít rủi ro; 2: hút bé, làm nền cho game lớn; 3: bớt ngợp cho bé nhỏ). **Chủ dự án chọn làm cả ba**, thứ tự 1 → 2 → 3 (bản đồ cần tranh nên làm sau cùng). Về tranh cho bản đồ, ba lựa chọn: tự vẽ bằng mã (vector), chủ dự án cung cấp tranh (hoạ sĩ / AI), hoặc kết hợp. **Chủ dự án chọn kết hợp**: Claude vẽ bản đầu bằng SVG, chủ dự án thay tranh sau.

## 6. Thiết kế

### Phần 1 – Dọn và lấp đầy (giữ 5 cửa)

**1a. Màn hình chính**
- Hàng trên chỉ còn: một nút bố mẹ, tên app, sao. Chạm nút bố mẹ mở một bảng nhỏ **không cần cổng** gồm: bật/tắt nhạc và đổi bé (hồ sơ). Các mục còn lại – ngôn ngữ, lớp 🎓, 📲 đưa ra màn hình chính, và trang bố mẹ đầy đủ – nằm **sau cổng phép tính** hiện có (`parentGate`, `js/parent.js`). *(Quyết định của Claude: hiện ngôn ngữ và lớp chạm một lần là đổi; bé 4 tuổi đổi nhầm lớp thì các trò hiện ra thay đổi, trái với "không làm khó tìm trò bé đang chơi".)*
- Học tiếp, Góc của bé, Nhiệm vụ hôm nay: giữ, nhưng gọn lại thành một dải (ví dụ Học tiếp to bên trái, Góc của bé + Nhiệm vụ bên phải trên iPad; xếp dọc gọn trên iPhone) để 5 cửa thấy được ngay; iPhone dọc không cuộn mới thấy cửa.
- Cửa và ô trò to ra theo chỗ trống (lưới tự tính số cột theo bề ngang và số ô).

**1b. Khung chung trò Đóng vai**
- Một thanh tiêu đề duy nhất: nút ☰ (chọn cảnh) và tên cảnh dời lên thanh `#game .bar` (thay cho hàng `.mg-title` riêng). iPhone ngang: thanh mỏng hơn.
- Bảng chơi lấp vùng còn lại theo hình dạng màn hình thay vì đóng khung 4:3/3:4: thêm một hàm fit dùng chung trong `Mini` (thay cho ~17 bản `fitR` chép tay trong từng trò) cho phép tỉ lệ bảng giãn theo đúng hình dạng vùng trống, trong khoảng 4:3 tới 21:9 cho máy ngang và 9:20 tới 3:4 cho máy dọc (đủ cho iPhone 844×330 sau thanh mỏng và 390×~760) *(quyết định của Claude, để đạt mục tiêu lấp đầy trên iPhone)*. Trò nào bố cục không giãn được tới mức đó thì vào danh sách ngoại lệ của test 1e kèm lý do, và bảng dừng ở tỉ lệ rộng nhất trò đó chịu được, đặt `--u` theo cạnh ngắn để chữ/hình không méo. Từng trò chuyển sang hàm chung và chỉnh vị trí phần tử (nhiều phần tử đang đặt theo % bề ngang/cao) – xem ảnh chụp từng trò ở cả 3 cỡ màn.
- Màn chọn cảnh: thẻ cảnh to lấp màn (lưới tự tính để cả bộ thẻ vừa màn không cuộn, thẻ càng ít càng to).

**1c. Trò lẻ còn bỏ trống**: Lật thẻ, Màu & hình, Đếm, Chìm hay nổi, Thợ lát gạch, Ban nhạc, Hũ gộp số, Dọn phòng – mỗi trò cho phần chính (thẻ, bảng, hũ…) giãn lấp vùng trống, giữ nút ≥ 48 px.

**1d. Toàn màn hình**: giữ `FullScr` (iPad/máy tính). Trên iPhone, hiện lời mời "Đưa app ra màn hình chính để chơi kín màn hình" đúng lúc (ví dụ lần đầu mở trò khi chưa standalone), không lặp lại liên tục.

**1e. Phép đo thành test**: biến test tạm `zz-audit-space` thành test thật: với mỗi trò ở 3 cỡ màn, vùng chơi ≥ ngưỡng (đề xuất 85%; trò nào chưa đạt có danh sách ngoại lệ ghi lý do, giảm dần), không phần tử nào ra ngoài màn (`MG_FIT` đã có).

### Phần 2 – Rút gọn theo tuổi
- Mầm non: mỗi cửa hiện tối đa khoảng 8 trò, ô thật to. Chọn theo: trò bé hay chơi (đã có đếm lượt mở / `markPlayed`), trò mới (`NEW_GAMES`), rồi thứ tự cửa. Các trò còn lại sau nút "Thêm trò" (mở cùng cửa, hiện đủ). Không xoá, không khoá.
- Lớp 1–3: tối đa khoảng 12 trò/cửa; lớp 4+: hiện tất cả như nay. (Con số là đề xuất – người làm chỉnh theo ảnh chụp.)
- Bố mẹ đã xếp bố cục riêng (`homeLayout.custom`) thì tôn trọng thứ tự bố mẹ xếp: 8 trò đầu trong thứ tự đó là trò hiện.
- Trang bố mẹ: công tắc "Rút gọn theo tuổi" (mặc định bật).

### Phần 3 – Bản đồ thế giới (màn chính)
- Màn chính mặc định là một cảnh phủ kín màn hình (kéo ngang nếu rộng hơn màn): các "nơi chốn" là cửa – trường học (Chữ và số), nhà khám phá / vườn thú (Khám phá), nhà hát / thư viện (Vẽ và truyện), sân chơi (Trò chơi), dãy phố (Đóng vai). Chạm một nơi → vào cửa đó (lưới trò như phần 1–2). Học tiếp và Nhiệm vụ hôm nay nằm trên bản đồ (ví dụ bảng tin / cột mốc), nút bố mẹ ở góc. **Góc của bé** là một nơi riêng trên bản đồ – "nhà của bé" – hiện các món bé đã mở khoá, đúng quy tắc "học xong thì thế giới đổi" (QUY-TAC). *(Quyết định của Claude.)*
- Có chuyển động nhẹ (mây, khói, chim – theo quy tắc nền chuyển động sẵn có `Mini.ambient`), không nhấp nháy, không đòi bé quay lại.
- **Tranh**: Claude vẽ bản đầu bằng SVG phẳng màu pastel, **mỗi nơi chốn và nền là một file riêng** trong `img/map/` (ví dụ `img/map/bg.svg`, `img/map/school.svg`, `img/map/playground.svg`…) với kích thước, điểm neo và vùng chạm ghi trong một file cấu hình (`js/map.js`), để chủ dự án thay tranh mà không sửa mã. Cách thay *(quyết định của Claude)*: cấu hình ghi tên file từng nơi; tranh mới được thả vào `img/map/` **đúng tên đó** (kể cả đuôi; bản đầu dùng `.svg`, nếu tranh mới là PNG thì đổi đuôi trong cấu hình – một dòng, có hướng dẫn). Service worker cache tranh bản đồ kiểu "dùng bản đã lưu, tải bản mới ở nền" (riêng cho `img/map/`), nên tranh thay xong tự về máy bé lần mở sau mà không phải sửa `sw.js`; vẫn có sẵn offline. Kèm `img/map/README.md` ghi cỡ tranh, phong cách, nền trong suốt, cách thay.
- Công tắc trang bố mẹ: "Màn chính dạng bản đồ / dạng cửa" (mặc định bản đồ khi xong phần 3), để quay lại kiểu cũ nếu bé không quen.

## 7. Để lại cho người làm
- Chia phần 1 thành các bản (đề xuất: 1a màn chính; 1b khung Đóng vai + màn chọn cảnh; 1c trò lẻ; 1e test đo), mỗi bản một số phiên bản `APP_VERSION`.
- Chi tiết bố cục từng màn, con số ngưỡng, số ô mỗi cửa: chỉnh theo ảnh chụp ở 3 cỡ màn (iPad, iPhone dọc, iPhone ngang) và iPad dọc.
- Test tạm `zz-audit-space` đang nằm chưa commit trong `tests/integration.mjs` (biến `AUDIT_VP`, `AUDIT_IN`): dùng làm điểm xuất phát cho 1e, không commit dạng tạm.
- Thiết kế nét vẽ SVG của bản đồ (bố cục cảnh, màu) – theo `ui-soft-modern`: pastel dịu, hình to rõ.
