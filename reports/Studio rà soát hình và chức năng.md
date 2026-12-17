# 🎬 Studio của bé – rà soát hình và chức năng (2026-12-17)

Rà soát chỉ đọc trên cây làm việc hiện tại (đã có phần sửa Bản 188 chưa commit của phiên khác). Không sửa file nào của dự án ngoài báo cáo này.
Cách chạy: máy chủ tĩnh riêng (node, cổng 8791, đã tắt theo PID khi xong), Chrome không giao diện với camera và micro giả (`--use-fake-device-for-media-stream`), ba khung màn: iPad ngang 1024×768, iPad dọc 768×1024, điện thoại 390×844. Camera giả chỉ cho hình mẫu màu xanh, không có mặt người. Vì vậy kịch bản tự vẽ một khuôn mặt hoạt hình và đưa toạ độ mặt giả vào `Studio.face` để thấy đồ "đội lên mặt" trông ra sao.

Kịch bản và ảnh chụp nằm ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/studio-audit/` (gọi tắt là `SA/` bên dưới; ảnh trong `SA/shots/`).

---

## 1. Tóm tắt cho chủ dự án

- **Vì sao vương miện ra hình tròn: đúng như anh thấy.** Studio chưa từng có hình thật cho đồ đội. Hình AI dự tính tạo theo `docs/studio-hinh-AI.md` chưa được làm. Thư mục `img/studio/` chỉ có rô-bốt 3D, và `STUDIO_ART = []` (`js/studio-items.js:9`). Gặp món chưa có hình, app vẽ **hình tạm**: một **bong bóng tròn màu**, bên trên là một emoji (`js/studio.js:131-143`).
- **Có 20 món đeo lên người là hình tạm**: cả 6 đồ đội đầu, cả 5 tai thú, 5 món trên mặt (kính tim, kính sao, mũi hề, râu mèo, má hồng) và cả 4 khung. Nhiều emoji còn **sai nghĩa**: "mũ phù thủy" là ông phù thủy 🧙, "mũ sinh nhật" là pháo giấy 🎉, "vương miện bạc" là viên kim cương 💎, "kính tim" là **cả một khuôn mặt** 😍 che kín mặt bé, "tai mèo / tai cáo / tai gấu / sừng kỳ lân" là cả một đầu thú đặt trên đầu bé.
- **Những phần đã đẹp**: 3 mũi và ria vẽ bằng code (mũi heo, mũi cún, ria mép), 3 mặt nạ (mèo, gấu, rô-bốt), 5 phông nền, 6 bạn nhảy vẽ bằng code (công chúa, hoàng tử, gấu bông, mèo, cún, kỳ lân), tranh bé vẽ, rô-bốt 3D, và các hạt phép màu khi đã bật.
- **Khung ảnh bị kéo méo khi iPad nằm ngang**: khung tạm được vẽ theo khổ dọc 540×960 rồi kéo căng ra màn ngang, nên lâu đài 🏰 dẹt ra như cái nhà.
- **Các chức năng chính đều chạy ở cả 3 khung màn**, không có lỗi console và sổ lỗi `ErrLog` trống: quay (đếm 3-2-1 → quay → dừng → xem lại), 🎭 đổi giọng (7 giọng), giữ lại, thư viện, phát lại, 🍿 rạp phim, chụp ảnh, 📚 4 thẻ học (kể lại, nói tiếng Anh, đọc to, giới thiệu), 💃 nhảy, 🎤 micro (Bản 188), rô-bốt 3D, phông nền, phép tay. Không có emoji Unicode 13+ (ô trống trên iPad cũ) trong các file Studio. Không có phần tử nào tràn khỏi màn hình hay chữ bị cắt.
- **Lỗi nhỏ khác**: thanh thẻ học và thanh nhảy che mất đồ đội đầu; trên điện thoại, thanh thẻ học chạm vào nút quay; người nhảy mẫu trong 💃 có đầu là emoji 🦊.
- **Đề xuất**: **vẽ bằng code** 20 món (giống cách đã làm mũi heo), mỗi món một hàm vẽ trong `STUDIO_DRAWN`. Cách này nét, nhẹ, chạy offline, không phải tải gì, và không cần anh tạo hình AI. Tôi đã vẽ thử 3 món: vương miện vàng, tai mèo, kính tim (`SA/shots/sketches.png`). Ước tính khoảng 1–1,5 ngày công cho phiên làm.

---

## 2. Bảng từng món

Ảnh tổng hợp từng món (ô trái: hình trong khay, ô phải: lúc đội lên mặt giả hay cả màn):
- iPad ngang: `SA/shots/ipad-contact-sheet.png`
- iPad dọc: `SA/shots/ipadPortrait-contact-sheet.png`
- điện thoại: `SA/shots/phone-contact-sheet.png`

Ảnh lúc đeo từng món trên iPad ngang: `SA/shots/ipad-worn-<id>.png`. Ảnh khay theo thẻ: `SA/shots/<khung>-tray-<thẻ>.png`.

Ký hiệu nguồn hình: **TẠM** = `placeholder()` (bong bóng tròn + emoji) · **CODE** = vẽ bằng code · **3D** · **TRANH BÉ**.

| Thẻ | id | Nguồn | Trông thế nào (đội lên mặt giả) | Mức |
|---|---|---|---|---|
| 👑 | crown-gold | TẠM | Bong bóng vàng tròn, emoji 👑 ở giữa, đặt trên đầu | Cao |
| 👑 | tiara-silver | TẠM | Bong bóng bạc + viên kim cương 💎, không phải vương miện | Cao |
| 👑 | flower-wreath | TẠM | Bong bóng hồng + **một** bông hoa 🌸, không phải vòng hoa | Cao |
| 👑 | party-hat | TẠM | Bong bóng xanh + pháo giấy 🎉 (không phải mũ), nằm cao, gần mép trên | Cao |
| 👑 | witch-hat | TẠM | Bong bóng tím + **ông phù thủy** 🧙, sai nghĩa | Cao |
| 👑 | big-bow | TẠM | Bong bóng hồng + nơ 🎀 | Cao |
| 🐱 | ears-cat | TẠM | Bong bóng to + **cả đầu mèo** 🐱 đè trên đầu bé, không thấy "tai" | Cao |
| 🐱 | ears-bunny | TẠM | Đầu thỏ 🐰 trong bong bóng, dy −1,45 nên bị cắt ở mép trên khung | Cao |
| 🐱 | ears-bear | TẠM | Đầu gấu 🐻 to che trán | Cao |
| 🐱 | horn-unicorn | TẠM | Đầu kỳ lân 🦄 nhỏ trong bong bóng, không phải sừng | Cao |
| 🐱 | ears-fox | TẠM | Đầu cáo 🦊 to | Cao |
| 😎 | glasses-heart | TẠM | **Khuôn mặt 😍 che kín mặt bé** (bong bóng hồng) | Cao |
| 😎 | glasses-star | TẠM | Khuôn mặt 🤩 che kín mặt bé | Cao |
| 😎 | nose-clown | TẠM | Chấm đỏ trên bong bóng hồng nhỏ, tạm dùng được | Vừa |
| 😎 | whiskers-cat | TẠM | **Mặt mèo 😺** che miệng và cằm, không phải râu | Cao |
| 😎 | cheeks-sparkle | TẠM | 2 bong bóng nhỏ ✨ trên má, tạm dùng được nhưng không "hồng" | Vừa |
| 😎 | nose-pig | CODE | Mũi heo đẹp, đúng chỗ | OK |
| 😎 | nose-puppy | CODE | Mũi cún đẹp | OK |
| 😎 | mustache | CODE | Ria mép đẹp, đúng môi trên | OK |
| 😎 | mask-cat / mask-bear / mask-robot | CODE | Mặt nạ đẹp, hình khay cũng vẽ bằng code (`StudioMask.thumb`) | OK |
| ✨ | fx-hearts / fx-rainbow / fx-sparkle / fx-confetti | khay TẠM, hạt CODE | Hạt bay đẹp; **ô trong khay** là bong bóng + emoji (chấp nhận được như biểu tượng, nhưng khác kiểu các ô khác) | Thấp |
| ✨ | hand-magic | khay TẠM, hạt CODE | Như trên | Thấp |
| 🖼️ | bg-castle / bg-sea / bg-space / bg-garden / bg-snow | CODE | Phông đẹp. Không tách nền thì bé đứng trong khung tròn (đúng thiết kế) | OK |
| 🖼️ | frame-castle | TẠM | Dải màu dày + emoji 🏰 lặp lại. **Màn ngang bị kéo méo** (xem mục 3, lỗi B2) | Cao |
| 🖼️ | frame-flowers | TẠM | Như trên, 🌷 | Cao |
| 🖼️ | frame-stars | TẠM | Như trên, 🌟 | Cao |
| 🖼️ | frame-sea | TẠM | Như trên, 🐠 | Cao |
| 👸 | buddy-princess / prince / teddy / kitten / puppy / unicorn | CODE (`STUDIO_CHARS`, gọi qua `placeholder()` nhưng là hình vẽ thật) | Đẹp, nhún theo nhạc | OK |
| 👸 | buddy-robot | 3D | Tải được (WebGL2 qua SwiftShader), nhảy. Ô khay là bong bóng tạm cho tới khi mô hình tải xong rồi tự chụp; hình chụp nhỏ trong ô | Thấp |
| 👸 | art:… (tranh bé) | TRANH BÉ | Tranh cắt nền, uốn theo nhịp, đẹp. Chưa có tranh thì hiện nút mời sang Phòng vẽ | OK |

Tổng: **20 món đeo là hình tạm**, cộng 5 ô khay của thẻ ✨ cũng là hình tạm.

---

## 3. Lỗi và điểm cần sửa khác

| # | Mức | Ở đâu | Mô tả | Xác nhận bằng |
|---|---|---|---|---|
| B1 | **Cao** | `js/studio-items.js:9`, `js/studio.js:131-143`, `js/studio.js:150` | 20 món đeo không có hình thật, cũng không có hàm vẽ trong `STUDIO_DRAWN`, nên rơi vào `placeholder()` (bong bóng tròn + emoji). Emoji của nhiều món sai nghĩa (mục 2). | Contact sheet ba khung màn; ghi lại các lần gọi `placeholder()` (`SA/items-report-ipad.json`, `placeholderCalls`) |
| B2 | **Cao** | `js/studio.js:137-139` (vẽ khung 540×960 cố định), `js/studio.js:399` `drawFrame` → `drawImage(img, 0, 0, W, H)` | Khung vẽ theo khổ dọc rồi kéo căng ra toàn canvas. iPad ngang và điện thoại ngang bị méo (emoji 🏰 dẹt thành hình cái nhà). Nếu sau này có hình AI vuông hay dọc cũng méo y như vậy. | `SA/shots/ipad-worn-frame-castle.png` |
| B3 | Vừa | `css/studio.css:84` `.sd-cardbar{top:10px…}`, `css/studio.css:165` `.sdd-hud{top:10px…}` | Thanh thẻ học 📚 và thanh 💃 nằm ở mép trên, che đúng chỗ vương miện, tai, mũ. Bé chọn vương miện rồi mở thẻ "Bé nói tiếng Anh" thì không thấy vương miện trên màn (trong clip vẫn có, vì thanh là HTML). | `SA/shots/ipad-f-card-english.png`, `phone-f-card-english.png`, `ipad-f-dance-1.png`, `phone-f-dance-1.png` |
| B4 | Thấp | `css/studio.css:84` `right:84px` ở màn dọc hẹp | Trên điện thoại 390 px, mép phải thanh thẻ học chồng vài px lên nút quay `.sd-rec` (78 px, `right:12px`). Kiểm chồng hình báo `sd-rec` ở cả 4 thẻ. | `SA/features-report.json` (phone → `cover:["sd-rec vid"]`), `SA/shots/phone-f-card-english.png` |
| B5 | Thấp | `js/studio-dance.js:214` `ctx.fillText('🦊', …)` | Người nhảy mẫu là thân vẽ bằng code nhưng đầu là emoji 🦊. Trông lệch kiểu so với các bạn nhảy vẽ bằng code, và thay luôn bạn nhảy bé đã chọn (công chúa biến mất khi nhảy). | `SA/shots/ipad-f-dance-1.png` |
| B6 | Thấp | `js/studio.js:23` `STUDIO_DRAG0` (head s 0,36, ears s 0,42 bề rộng canvas) | Không có camera hay không nhận ra mặt (kéo tay): đồ tạm rất to và đè lên nhau, bong bóng kính 😍 che kín vương miện. Khi đã vẽ bằng code (nền trong suốt) thì đỡ hẳn; nên xem lại cỡ mặc định sau khi có hình mới. | `SA/shots/ipad-f-drag-nocam.png` |
| B7 | Thấp | `js/studio.js:150` + `STUDIO_ITEMS2` (fx, hand) | Ô khay thẻ ✨ là bong bóng tạm. Nên có biểu tượng vẽ bằng code hoặc emoji không nền cho đồng bộ. | `SA/shots/ipad-tray-magic.png` |
| B8 | Thấp | `js/studio.js:171-176` `shot3D` | Ô khay của rô-bốt 3D là bong bóng tạm cho tới khi mô hình tải xong. Hình tự chụp nhỏ, tối trong ô. Có thể thêm `pic:true` và ảnh webp nhỏ, hoặc chụp sát hơn. | `SA/shots/ipad-contact-sheet.png` (ô buddy-robot) |

**Phần chạy tốt** (cả iPad ngang, iPad dọc và điện thoại; chi tiết trong `SA/features-ipad.json` và `SA/features-report.json`):
- 🎤 micro: bật được, nút đỏ viền. Hiện lời nhắc "Micro bật…". Track tiếng `enabled/live`, `_micErr` rỗng (`SA/shots/*-f-mic.png`).
- Quay: đếm 3-2-1 (`*-f-countdown.png`) → đang quay (`*-f-recording.png`) → dừng → xem lại (`*-f-review.png`). Clip 3 giây, 960×638 trên iPad ngang, 476×960 trên điện thoại, không lỗi phát. Có lời khen nỗ lực.
- 🎭 đổi giọng: 7 nút (giọng thật, chuột, gấu, rô-bốt, mèo, bóng bay, loa), bấm từng nút đều chuyển, không lỗi (`*-f-voices.png`).
- Giữ lại → thư viện (`*-f-library.png`) → phát lại chạy (`*-f-playback.png`) → 🍿 rạp phim (`*-f-cinema.png`).
- 📸 chụp ảnh (giả máy không có MediaRecorder): ra màn xem lại ảnh (`*-f-photo.png`).
- 📚 thẻ học: bảng chọn (`*-f-cards.png`). "Bé giới thiệu" chỉ hiện từ lớp 4, đúng. Cả 4 thẻ mở thanh nhắc, quay, dừng, ra màn xem lại (`*-f-card-<id>*.png`).
- 💃 nhảy: bảng an toàn → bắt đầu → pha khởi động chạy (`*-f-dance-safe.png`, `*-f-dance-1.png`, `*-f-dance-2.png`).
- Rô-bốt 3D tải và nhảy (`*-f-robot.png`). Phông vũ trụ cùng phép tay ra hạt hoa và sao (`*-f-bg-hand.png`).
- Console: không có lỗi hay ngoại lệ nào của app, chỉ có cảnh báo `requestFullscreen` (do kịch bản bấm không phải người) và cảnh báo hiệu năng của WebGL phần mềm. `ErrLog.all()` trống.
- Không có phần tử `.sd *` nào ra ngoài màn hình hay chữ bị cắt ở mọi bước (hàm `__aud.overflow` trong `SA/inject.js`).
- Emoji Unicode 13+: không có trong `js/studio*.js`, `js/en-phonics.js` và `css/studio.css` (dùng cùng biểu thức của test `emoji-old-ipad`).

Giới hạn của lần rà: camera giả không có mặt thật, nên độ bám của MediaPipe trên mặt thật không kiểm được ở đây. Safari iPad thật (micro trong PWA, `audioSession`) cũng cần anh thử trên máy.

---

## 4. Cách sửa các món hình tạm: so sánh và đề xuất

| | (a) Vẽ bằng code (`STUDIO_DRAWN`) | (b) Anh tạo hình AI (`docs/studio-hinh-AI.md` + `tools/studio-assets.mjs`) | (c) Chỉ emoji, bỏ bong bóng |
|---|---|---|---|
| Đẹp, đúng nghĩa | Đúng món, nét ở mọi DPR, nền trong suốt | Đẹp nhất (3D chân thực) | **Vẫn sai nghĩa** (🧙, 😍, 😺, 🎉…), emoji mặt người che mặt bé |
| Dung lượng, offline | 0 byte tải thêm, nằm trong js đã cache | ~20 tệp webp (vài trăm KB), thêm vào `sw.js` | 0 |
| Safari cũ | Chỉ dùng canvas 2D cơ bản (tránh `roundRect`, `filter`) | OK | OK, nhưng emoji mỗi máy một kiểu |
| Công | Phiên làm: ~30–60 dòng mỗi món, khoảng 1–1,5 ngày cho 20 món, cộng test | Anh phải tạo, chọn, cắt nền 20 hình. Đã chờ từ bản 153 mà chưa làm | 1 giờ |
| Chặn giao diện | Vẽ một lần khi mở khay, lưu `_cache` | Tải ngầm | Không |

**Đề xuất: chọn (a).** Giữ nguyên đường `STUDIO_ART` (`js/studio.js:150` đã để hình thật thắng hình vẽ), nên nếu sau này anh tạo hình AI thì hình AI tự thay chỗ. Không nên dùng (c), kể cả tạm thời, vì phần lớn emoji sai nghĩa và che mặt bé. Nếu cần sửa gấp trong một bản nhỏ, chỉ nên bỏ bong bóng cho 4 món emoji đúng nghĩa (👑 🎀 🔴 ✨) trong lúc chờ vẽ.

### Danh sách cần vẽ (20 món đeo + 5 biểu tượng khay)

Đồ đội đầu (canvas khoảng 320×220, đáy món trùng chân tóc):
1. `crown-gold`: vương miện vàng, cánh nhọn, ngọc trai trên đỉnh, đai có ngọc đỏ và xanh (đã có bản thử).
2. `tiara-silver`: vương miện bạc thấp, hình vòng cung, 3 đỉnh, ngọc xanh nhạt, viền ánh kim.
3. `flower-wreath`: vòng hoa, 7–9 bông 5 cánh (hồng, vàng, trắng) xen lá xanh, xếp theo vòng cung.
4. `party-hat`: mũ nón sọc chéo, quả bông trên đỉnh, chấm bi, hơi nghiêng.
5. `witch-hat`: mũ phù thủy tím, chóp cong, vành rộng, dải băng vàng và ngôi sao.
6. `big-bow`: nơ to 2 cánh, nút giữa, nếp gấp, có ánh sáng.

Tai thú (canvas khoảng 360×170, hai tai tách, đáy trùng đỉnh đầu):
7. `ears-cat`: tai mèo cam, lòng hồng (đã có bản thử).
8. `ears-bunny`: tai thỏ dài trắng, lòng hồng, một tai cụp. Hạ `dy` từ −1,45 xuống khoảng −1,2 để khỏi bị cắt mép trên.
9. `ears-bear`: tai gấu tròn nâu, lòng nâu nhạt.
10. `horn-unicorn`: sừng xoắn vàng nhạt và hồng, cụm hoa nhỏ ở chân (canvas dọc khoảng 160×240).
11. `ears-fox`: tai cáo nhọn cam, chóp đen, lòng trắng.

Trên mặt:
12. `glasses-heart`: kính tim hồng (đã có bản thử).
13. `glasses-star`: kính hai ngôi sao 5 cánh vàng, tròng trong.
14. `nose-clown`: quả cầu đỏ có ánh sáng (gradient tròn, không bong bóng nền).
15. `whiskers-cat`: 3 sợi râu mỗi bên, chấm mũi tam giác hồng nhỏ, nền trong suốt.
16. `cheeks-sparkle`: vệt má hồng mờ (gradient tròn trong suốt) và 2–3 ngôi sao lấp lánh nhỏ. Món có 2 điểm bám nên mỗi bên vẽ một hình.

Khung (vẽ **theo đúng W×H của canvas**, không dùng khổ cố định; xem B2):
17. `frame-castle`: viền tường gạch hồng, tháp ở 4 góc, cờ.
18. `frame-flowers`: dây hoa và lá chạy quanh viền.
19. `frame-stars`: viền trời tím, sao và trăng.
20. `frame-sea`: viền sóng, rong, cá, bong bóng.

Biểu tượng khay của thẻ ✨ (nhỏ, 112 px): `fx-hearts`, `fx-rainbow`, `fx-sparkle`, `fx-confetti`, `hand-magic`. Có thể dùng lại hàm `StudioFx.drawPart` để vẽ chùm hạt mẫu.

### Mã thử (đã chạy, ảnh `SA/shots/sketches.png`, mã đủ ở `SA/sketches.js`)

```js
// thêm vào STUDIO_DRAWN (js/studio-fx.js) — chỉ dùng canvas 2D cơ bản (Safari cũ)
'crown-gold'(){ const c=studioCanvas(320, 220), x=c.getContext('2d'); x.lineJoin='round';
  const g=x.createLinearGradient(0, 30, 0, 200); g.addColorStop(0,'#fff2a8'); g.addColorStop(0.45,'#f6c945'); g.addColorStop(1,'#d99a1e');
  x.beginPath(); x.moveTo(30,190); x.lineTo(18,70); x.lineTo(90,125); x.lineTo(120,40); x.lineTo(160,112); x.lineTo(200,40); x.lineTo(230,125); x.lineTo(302,70); x.lineTo(290,190); x.closePath();
  x.fillStyle=g; x.fill(); x.strokeStyle='#b57a12'; x.lineWidth=6; x.stroke();
  x.fillStyle='#e9ad2c'; x.beginPath(); x.rect(26,158,268,36); x.fill(); x.stroke();                       // đai (không dùng roundRect: Safari < 16 không có)
  [[80,'#e5484d'],[160,'#3fa7e8'],[240,'#e5484d']].forEach(([cx,col])=>{ x.fillStyle=col; x.beginPath(); x.ellipse(cx,176,15,12,0,0,Math.PI*2); x.fill();
    x.fillStyle='rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(cx-5,171,5,3,-0.4,0,Math.PI*2); x.fill(); });   // ngọc
  [[18,70],[120,40],[200,40],[302,70],[160,112]].forEach(([px,py],i)=>{ const r=i===4?9:13, pg=x.createRadialGradient(px-4,py-4,1,px,py,r);
    pg.addColorStop(0,'#fff'); pg.addColorStop(1,'#e6dcef'); x.fillStyle=pg; x.beginPath(); x.arc(px,py,r,0,Math.PI*2); x.fill(); });   // ngọc trai
  return c; },
'ears-cat'(){ const c=studioCanvas(360, 170), x=c.getContext('2d'); x.lineJoin='round';
  [[1,70],[-1,290]].forEach(([k,cx])=>{ x.save(); x.translate(cx,160); x.scale(k,1); x.rotate(-0.18);
    x.fillStyle='#f3a35b'; x.strokeStyle='#c9773a'; x.lineWidth=6; x.beginPath(); x.moveTo(-58,0); x.quadraticCurveTo(-46,-110,-8,-150); x.quadraticCurveTo(30,-100,58,0); x.closePath(); x.fill(); x.stroke();
    x.fillStyle='#ffc6d3'; x.beginPath(); x.moveTo(-32,-6); x.quadraticCurveTo(-26,-86,-8,-116); x.quadraticCurveTo(14,-80,32,-6); x.closePath(); x.fill(); x.restore(); });
  return c; },
'glasses-heart'(){ const c=studioCanvas(360, 150), x=c.getContext('2d');
  const heart=(cx,cy,s)=>{ x.beginPath(); x.moveTo(cx,cy+s*0.9); x.bezierCurveTo(cx-s*1.5,cy-s*0.1,cx-s*0.9,cy-s*1.2,cx,cy-s*0.45); x.bezierCurveTo(cx+s*0.9,cy-s*1.2,cx+s*1.5,cy-s*0.1,cx,cy+s*0.9); x.closePath(); };
  x.strokeStyle='#d6336c'; x.lineWidth=9; x.lineCap='round'; x.beginPath(); x.moveTo(150,62); x.quadraticCurveTo(180,44,210,62); x.moveTo(30,56); x.lineTo(6,46); x.moveTo(330,56); x.lineTo(354,46); x.stroke();
  [95,265].forEach(cx=>{ heart(cx,78,64); x.fillStyle='rgba(255,120,170,.55)'; x.fill(); x.lineWidth=10; x.strokeStyle='#e64980'; x.stroke();
    x.fillStyle='rgba(255,255,255,.65)'; x.beginPath(); x.ellipse(cx-26,52,14,7,-0.6,0,Math.PI*2); x.fill(); });
  return c; }
```

Lưu ý khi vẽ: canvas cỡ 2× nơi hiển thị lớn nhất (đồ đội to khoảng 1,2–1,5 bề rộng mặt, trên iPad Pro khoảng 500 px; nên vẽ cạnh dài ≥ 360 hoặc thêm tham số tỉ lệ). Nền trong suốt. Tâm `drawImage` là tâm canvas: với đồ đội đầu, đặt đáy món gần giữa canvas, hoặc chỉnh lại `w/dy` cho mỗi món sau khi vẽ. Tỉ lệ khung hình lấy từ `im.width/height`, nên đổi canvas thì `w` không đổi.

---

## 5. Đề xuất sửa cụ thể cho phiên làm

1. **(B1) Vẽ 20 món** trong một file mới `js/studio-drawn.js` (hoặc nối vào `STUDIO_DRAWN` ở `js/studio-fx.js`). Nạp sau `studio-fx.js` trong `index.html`, thêm vào `FILES` của `sw.js`. Mỗi món: `STUDIO_DRAWN['crown-gold']=()=>{…}`. Sau khi vẽ, chỉnh `w`/`dy` trong `js/studio-items.js` cho khớp mặt (thử bằng mặt giả như `SA/inject.js`). Đổi `ic` của các món để biểu tượng gần đúng nghĩa hơn (vd. witch-hat 🎩 không phù hợp lắm, có thể giữ ic chỉ cho aria và không vẽ nữa).
2. **(B2) Khung theo khổ canvas**: cho `STUDIO_DRAWN['frame-*']` nhận `(W, H)`. Cache theo `id+W+H` giống `StudioBg.scene`. Sửa `drawFrame` (`js/studio.js:399`) thành `ctx.drawImage(this.frameImg(id, W, H), 0, 0)`. Ô khay vẽ một bản nhỏ 112×112. Nếu sau này dùng hình AI cho khung, đổi sang kiểu "9-slice" (cắt 4 góc + kéo cạnh) thay vì kéo cả hình.
3. **(B3) Thanh thẻ học / thanh nhảy không che đồ đội đầu**: khi có mặt bám (`F.mode==='track'`) thì thu thanh gọn còn 1 dòng (chỉ câu mẫu và nút 🔊). Hoặc đặt thanh ở dưới (màn ngang: góc dưới trái, trên khay). Hoặc khi đang quay thì làm thanh mờ 50%. Phương án đơn giản: màn ngang đặt `.sd-cardbar, .sdd-hud{top:auto; bottom:12px}`, màn dọc đặt ngay trên khay (`bottom: calc(khay + 8px)`).
4. **(B4)** Màn dọc hẹp: `.sd-cardbar{right:100px}` (nút quay 78 px + 12 px lề + 10 px khe) hoặc `max-width: calc(100% - 112px)`.
5. **(B5)** Người nhảy mẫu: dùng bạn nhảy bé đã chọn nếu là `STUDIO_CHARS` (có `motion`), không thì vẽ đầu cáo bằng code thay vì `fillText('🦊')`.
6. **(B7)** Biểu tượng khay ✨: hàm vẽ nhỏ dùng `StudioFx.drawPart` (chùm 5–7 hạt), đưa vào `STUDIO_DRAWN`.
7. **(B6)** Sau khi có hình mới, xem lại `STUDIO_DRAG0` (cỡ mặc định khi kéo tay) cho món không đè nhau.
8. **Test cũ cần sửa cùng lúc**: `tests/integration.mjs:254-258` (test `mini-studio-items`) đang giả `_src` cho `tiara-silver` và chờ ra `<img>`. Khi tiara đã vẽ bằng code, `img()` trả hình vẽ trước khi xét `_src` (`js/studio.js:150`, chỉ nhường khi `STUDIO_ART` có id). Test phải đẩy id vào `STUDIO_ART` tạm thời, hoặc dùng một id chưa vẽ giả lập. Tên test "hình tạm khi chưa có ảnh" cũng cần đổi.

---

## 6. Danh sách test đề xuất

1. **`studio-no-placeholder`** (quan trọng nhất, sẽ đỏ ngay hôm nay): mở Studio, bọc `Studio.placeholder` để ghi id, xoá `Studio._cache`, bấm lần lượt mọi thẻ khay và `pick` mọi món. Kiểm: danh sách id đi qua `placeholder()` (trừ `STUDIO_CHARS`, `STUDIO_3D` chưa tải, `art:`) phải **rỗng**. Thêm kiểm tĩnh: mọi món trong `STUDIO_ITEMS ∪ STUDIO_ITEMS2` không thuộc nhóm `buddy`/`bg` phải có trong `STUDIO_DRAWN` hoặc `STUDIO_ART`.
2. **`studio-drawn-transparent`**: mỗi hình `STUDIO_DRAWN[id]()` có nền trong suốt: 4 góc alpha = 0, và phần có màu chiếm 15–85% diện tích (không phải hình tròn đặc). Cỡ cạnh dài ≥ 256.
3. **`studio-frame-aspect`**: ở iPad ngang, iPad dọc và điện thoại ngang, hình khung đem vẽ có `width/height` bằng tỉ lệ canvas (sai số dưới 2%). Lấy mẫu pixel giữa khung phải trong suốt.
4. **`studio-anchor-fit`**: với mặt giả (như `SA/inject.js`), hộp bao phần có màu của đồ đội đầu và tai nằm trên đường chân tóc (đáy ≤ mắt − 0,3 fw) và không vượt mép trên canvas. Kính phủ cả hai mắt. Râu và mũi nằm dưới mũi.
5. **`studio-cardbar-clear`**: có thẻ học và đang đội vương miện (mặt giả), vùng vương miện không bị `.sd-cardbar` hay `.sdd-hud` che quá 20%. Ở điện thoại, `.sd-cardbar` không giao với `.sd-rec`.
6. **`studio-tray-icons`**: ô khay của thẻ ✨ và rô-bốt (trước khi tải 3D) không đi qua `placeholder()`.
7. Giữ các test sẵn có: `emoji-old-ipad`, `mini-studio-*`. Chạy cả bộ một lần ở cuối theo quy tắc.

---

## 7. Tệp tạm của lần rà (không nằm trong dự án)

- `SA/server.mjs`: máy chủ tĩnh (đã tắt theo PID).
- `SA/cdp.mjs`: điều khiển Chrome. `SA/inject.js`: mặt giả, ghi lại `placeholder()`, ghép contact sheet, kiểm tràn và chồng hình.
- `SA/items.mjs`: quét mọi thẻ và mọi món. Kết quả `SA/items-report-ipad.json` và `SA/items-report.json` (cả hai là iPad ngang, chạy 2 lần). Kết quả iPad dọc và điện thoại xem ở contact sheet: danh sách thẻ, món và các lần gọi `placeholder()` giống hệt iPad ngang, không tràn màn, không lỗi.
- `SA/features.mjs`: kiểm chức năng. Kết quả `SA/features-ipad.json`, `SA/features-report.json`.
- `SA/sketches.js`, `SA/sketch-run.mjs`: 3 hình vẽ thử, kết quả `SA/shots/sketches.png`.
