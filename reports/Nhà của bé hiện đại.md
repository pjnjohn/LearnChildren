# Nhà của bé – nghiên cứu và đề xuất (18/12/2026)

## Hiện trạng
- Trên bản đồ, chạm 🏠 Nhà của bé sẽ mở trang `currentDoor==='corner'` (js/main.js), trong đó chỉ có **một dải "Góc của bé" cao khoảng 110 px** (js/corner.js): gấu 🐻, một ô "gấu nhờ", rồi tối đa 4 tranh bé tô, công chúa, căn phòng thiết kế, màn bé dựng và 3 sticker.
- Bé mới, chưa làm gì thì trang gần như trống: một con gấu emoji, một ô ➕ và nền gradient. Đó là lý do chủ dự án thấy "trống trải".
- Ý hay sẵn có, cần giữ: bày đồ do chính bé làm ra; gấu nhờ nhẹ nhàng; không sao, không rương; ảnh nạp sau, không chặn.

## Nghiên cứu (rút gọn)
1. **Cá nhân hoá + được chọn thì bé hứng thú và học sâu hơn.** Cordova & Lepper (1996): cho trẻ chọn những chi tiết bề ngoài (biểu tượng, tên) trong trò học làm tăng mạnh hứng thú, độ say mê và cả cách giải. Hiệu quả cao nhất khi **có cả lựa chọn lẫn cá nhân hoá**. Tổng hợp 41 nghiên cứu của Patall, Cooper & Robinson (2008): được chọn thì tăng động lực bên trong, công sức và cảm giác "mình làm được".
2. **Bày tác phẩm của trẻ ngang tầm mắt tạo niềm tự hào, cảm giác "của mình" và thuộc về.** Nguồn: hướng dẫn NAEYC / Penn State Better Kid Care; nghiên cứu hiện tượng học năm 2008 trên trẻ 4–6 tuổi (Australian Art Education 31(2)). Có hai lưu ý: nên **để trẻ tự chọn món được treo**, và **bày quá nhiều thì rối mắt**.
3. **Thiết kế ứng dụng có thể nuôi hoặc làm mất tự chủ của trẻ** (Hiniker và cộng sự, ĐH Washington 2018). Tự phát liên tục làm trẻ khó dừng. Ứng dụng nên dễ ngắt giữa chừng và có vai trò cho bố mẹ.
4. **Phần thưởng bên ngoài làm giảm hứng thú tự thân** (Lepper, Greene & Nisbett 1973). Vì vậy đồ trang trí **không mua bằng điểm/sao**. Đồ mới chỉ xuất hiện như dấu vết tự nhiên của việc bé đã làm: tô tranh thì có giá vẽ, xem phim tiếng Anh thì có áp phích phim. Cách này đúng quy tắc "học mở ra thế giới" và "không nhắc, không rương".
5. Những app trẻ nhỏ mê nhất (dạng "nhà búp bê số": căn phòng bày đồ, chạm món gì cũng có phản ứng) giữ chân trẻ bằng **thế giới chạm được** và **căn phòng của riêng mình**, không bằng điểm số.

## Đề xuất: "Căn phòng của bé" toàn màn hình
Thay dải 110 px bằng **một căn phòng tranh pastel vẽ bằng code**, cùng phong cách nền EW4 và rối giấy EW3. Bé mới vào đã thấy phòng đầy đủ, ấm cúng. Đồ của bé dần lấp vào. Món nào cũng chạm được.

```
┌────────────────────────────────────────────────────────┐
│ ⬅️  🏠 Nhà của bé                                        │
│  [cửa sổ: trời thật theo giờ]   [tường tranh: 6 khung]  │
│   ☀️/🌙  rèm khẽ lay           ▢ ▢ ▢  (tranh bé tô)      │
│                                ▢ ▢ ▢  (khung trống ➕)   │
│  [kệ đồ chơi]                   [bể cá]   [giá sách]    │
│   👸 công chúa  🏠 nhà búp bê     🐠 cá bơi   📚 phim/truyện│
│   🧩 màn bé dựng  🫙 lọ sticker                          │
│  [giường + gấu rối giấy]  [thảm bé chọn]  [đèn, chậu cây]│
│                                     🎁 hộp đồ trang trí   │
└────────────────────────────────────────────────────────┘
```

Các khu:
1. **Tường tranh** – 6 khung ngang tầm mắt. Tranh bé tô tự treo vào; khung trống có nét đứt ➕ ("Bé tô một bức nhé" → Phòng vẽ). Bé **giữ và kéo tranh để đổi chỗ**, hoặc chọn bức nào treo (tự chọn = của mình). Chạm tranh: phóng to dịu nhẹ, hai nút to "🖌️ Tô tiếp" / "↩️ Treo lại".
2. **Kệ đồ chơi** – bạn công chúa bé tạo (prDraw); căn phòng Bé thiết kế thành nhà búp bê nhỏ; màn bé dựng (Logic) thành hộp đồ chơi; lọ sticker (sticker mới rơi vào lọ). Chạm thì mở đúng trò đó để làm tiếp.
3. **Bể cá** – cá và đồ trang trí lấy từ trò Bể cá của bé (`Mini.get('aq_*')`). Chưa chơi thì có 2 cá mặc định. Chạm cá: cá dừng, đọc tên Việt + Anh (fish, goldfish…) theo quy tắc song ngữ.
4. **Cửa sổ** – trời đổi theo giờ thật (sáng / chiều / tối), lúc tối khớp chế độ tối. Chạm: "It's morning! Trời sáng rồi" (song ngữ).
5. **Giá sách** – gáy sách / bìa phim của 3 phim tiếng Anh và 3 truyện bé xem gần nhất. Chạm là xem lại. Giường là lối vào Truyện trước giờ ngủ.
6. **Gấu bạn đồng hành** (rối giấy EnFig, không dùng emoji) ngồi trên giường. Giữ nguyên "lời nhờ nhỏ" hiện có, nói bằng bong bóng, không popup.
7. **🎁 Hộp đồ trang trí** – 5 chỗ bé tự chọn: giấy dán tường, thảm, đèn, chậu cây, rèm. Mỗi chỗ 3–4 mẫu. Mẫu mới **chỉ đến từ việc bé đã học/làm**:
   - tô 3 tranh → giá vẽ;
   - học xong chủ đề Colors → thảm cầu vồng;
   - xem hết một bộ phim → áp phích;
   - chăm Vườn → chậu hoa;
   - Bể cá có 5 món → bể to hơn;
   - chơi trò Toán đếm → đồng hồ đếm số.
   Có mẫu mới thì hộp chỉ có một chấm nhỏ, không bật thông báo, không đếm, không nhắc lại.
8. **Chạm món gì cũng có phản ứng**: đèn bật/tắt, rèm kéo, gối nảy, chậu cây lắc lá, mỗi lần kèm tên món Việt + Anh. Rẻ mà vui, lại thêm từ vựng đồ trong nhà (lamp, bed, window…) khớp chủ đề tiếng Anh "My house".

## Ràng buộc
- Không chặn giao diện: lớp tĩnh (tường, sàn, đồ cố định) vẽ **một lần** vào canvas ẩn như EW4; mỗi khung hình chỉ vẽ lại ≤ 2 vật động (cá, rèm/mây). Ảnh tranh nạp sau, tối đa 6, thu nhỏ.
- Chế độ sáng/tối: phòng ban đêm có đèn ngủ ấm, không trắng chói. Chạy test tương phản như ew-theme.
- Không sao, không rương, không popup khi đang chơi; lời nói qua bong bóng gấu.
- iPad ngang và máy dọc: máy dọc xếp tường tranh trên, kệ/bể giữa, giường dưới, cuộn dọc nhẹ.

## Nguồn
- Cordova & Lepper (1996), J. Educational Psychology 88(4): https://www.kellogg.northwestern.edu/academics-research/research/detail/1996/intrinsic-motivation-and-the-process-of-learning-beneficial-effects
- Patall, Cooper & Robinson (2008), Psychological Bulletin: https://selfdeterminationtheory.org/wp-content/uploads/2019/10/2008_PatallCooperRobinson_PsychBulletin.pdf
- ĐH Washington (2018), app cho trẻ nên ưu tiên lựa chọn của trẻ và bố mẹ: https://washington.edu/news/2018/05/01/apps-for-children-should-emphasize-parent-and-child-choice-researchers-say
- Kucirkova và cộng sự (2020), trẻ nhỏ dùng công nghệ cá nhân hoá: https://e-space.mmu.ac.uk/626324/
- NAEYC, cách bày tranh của trẻ: https://www.naeyc.org/node/5323 ; Penn State Better Kid Care: https://extension.psu.edu/programs/betterkidcare/news/celebrate-creativity-through-effective-art-displays
- Nghiên cứu trẻ 4–6 tuổi xem tranh mình được bày (2008): https://core.ac.uk/download/10893827.pdf
