# Soát sự thật: Khoa học / TNXH mầm non – lớp 5 (2026-12-18)

## Phạm vi đã đọc

- `js/science.js`:
  - mầm non: dòng 7–50, 144–224, 649–727, 3075–3100;
  - lớp 1–3: dòng 51–104, 227–417, 568–644, 729–795, 914–1123;
  - lớp 4–5: dòng 106–141, 420–565, 1124–1360;
  - các bài kéo thả: dòng 3101–3145.
- Các file khác:
  - `js/lifeskills.js` (ROUTINES, DOS lớp 0–5, SAFE, SOLVE);
  - `js/lantern.js` (chỉ có ngôn ngữ, không có câu sự thật);
  - `js/flags.js` (đủ 190+ thủ đô);
  - `js/float.js`, `js/circuit.js`;
  - `js/stories*.js` (truyện và truyền thuyết, không có câu khoa học);
  - `js/clinic.js`, `js/rescue.js`, `js/aquarium.js`, `js/clean.js`.
- Không có mảng "Bé có biết" hay fun-fact nào trong app.
- Đã kiểm, **đúng**, không cần sửa:
  - Thủ đô các nước. Gia-các-ta vẫn là thủ đô của In-đô-nê-xi-a vì đến tháng 11/2026 chưa có sắc lệnh dời đô ([The Star 27/11/2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/27/indonesias-nusantara-capital-project-faces-fresh-doubts); [Jakarta Post 15/5/2026](https://www.thejakartapost.com/indonesia/2026/05/15/court-ruling-raises-further-questions-over-nusantaras-future.html)). Nây-pi-đô, A-xta-na, Ghi-tê-ga, Đô-đô-ma, Y-a-mu-xu-crô, Xu-crê, Xri Gia-ya-oa-đê-nê-pu-ra Cốt-tê đều đúng.
  - Số điện thoại 113, 114, 115, 111.
  - Phan-xi-păng, Hoàng Liên Sơn, 54 dân tộc, đồi núi chiếm 3/4 diện tích.
  - Mốc lịch sử: năm 40, 938, 1010, 1789, 1945, 1954, 30/4/1975, 1986, ASEAN 1995.
  - Mặt Trời là ngôi sao; Mặt Trăng là vệ tinh, không tự phát sáng; Trái Đất tự quay sinh ra ngày đêm.
  - Phân loại động vật: cá heo đẻ con, nhện 8 chân không phải côn trùng, giun không xương sống. Không có câu sai về cá voi, dơi, chim cánh cụt.
  - 37 °C; nước sôi ở 100 °C; ni-tơ chiếm nhiều nhất trong không khí.
  - An toàn: dừng – nằm – lăn; cúi thấp khi có khói; động đất thì chui gầm bàn và che đầu; sét thì tránh gốc cây; đuối nước thì gọi người lớn và ném vật nổi, không nhảy xuống cứu; dây điện đứt thì tránh xa; bánh mì mốc thì bỏ cả chiếc.
  - Đất nước sau sáp nhập: Đền Hùng vẫn ở Phú Thọ (tỉnh mới); Hà Giang đã có trong danh sách cũ.
- **Không tìm thấy** câu sơ cứu bỏng, chảy máu cam, hóc dị vật hay chó cắn ở lớp 0–5, nên không có lỗi "kem đánh răng / ngửa đầu".

## Các mục ĐÃ có trong kế hoạch (không báo lại)

Đếm theo các mục L*-0 / MN0 / V0 liên quan tới Khoa học, TNXH, Kỹ năng sống lớp 0–5:

| Nhóm | Số mục | Nội dung |
|---|---|---|
| V0b (lớp 1) | 4 | `science.js:579-580`, `:280`, `:567-568` |
| L2-0 | 4 | `science.js:323-325`, `:952`, `:587`, `:943/:947` |
| L3-0 | 5 | 4 cặp câu trùng, bank "Cơ quan" |
| L4-0 | 4 | `:141`, khoảng 12 cặp trùng, nhãn 👤/📖 (Lý Thái Tổ, trả gươm, Bác Hồ 1911), rà 34 tỉnh |
| L5-0 | 6 | gentle, SCI[5] lấy bank lớp 4, câu trùng (`:551/1252`, `:556/1260`, `:524/1269`…), nhãn 👤/📖, bỏ Lê Văn Tám, circuit |
| lint-loi-lap | 1 | Hà Giang `:1054` |
| Lớp 8 (ngoài phạm vi) | 1 | `float.js` "biển 1,2 g/cm³" |

**Tổng: 25 mục đã biết.** Câu "4 hay 5 đại dương" (`science.js:1094`) đã được ghi là *câu hỏi mở* trong báo cáo lớp 3, nhưng chưa vào L3-0. Lần này có bằng chứng nên đưa vào bảng dưới (mục 6).

## Bảng lỗi MỚI

Mức độ: **A** lời khuyên chưa an toàn > **B** sai sự thật > **C** lỗi thời > **D** chưa chính xác.

| # | Vị trí | Chữ hiện tại | Vì sao chưa đúng | Gợi ý sửa (ngắn, hợp tuổi) | Nguồn | Mức | Đợt |
|---|---|---|---|---|---|---|---|
| 1 | `science.js:68` (lớp 1, tuổi 6) | "Trước khi qua đường, em làm gì đầu tiên?" → "Nhìn trái, nhìn phải" | Luật TTATGT đường bộ 2024, Điều 30 khoản 2 điểm a: **trẻ dưới 7 tuổi qua đường phải có người lớn dẫn dắt**. Đáp án hiện tại ngầm cho bé 6 tuổi tự qua đường. `lifeskills.js:530` đã dạy đúng "Nắm tay người lớn". | Đáp án: "Nắm tay người lớn, cùng nhìn trái, nhìn phải". Bỏ "nhìn trái, nhìn phải" làm đáp án riêng. | [Điều 30 Luật 36/2024](https://hethongphapluat.com/luat-trat-tu-an-toan-giao-thong-duong-bo-2024/dieu-30) | **A** | V0b |
| 2 | `science.js:66` (lớp 1); `lifeskills.js:522-523` (SAFE, có cả mầm non) | "Đèn vàng nghĩa là gì?" → "Đi chậm lại, chuẩn bị dừng"; "Đèn nào bảo mình đi chậm lại? → Đèn vàng" | Luật 36/2024 (hiệu lực 1/1/2025), Điều 11: đèn vàng là **phải dừng trước vạch dừng**, trừ khi đã qua hoặc đã quá sát vạch. "Đi chậm lại" là nghĩa của đèn vàng **nhấp nháy**. Từ 2025, vượt đèn vàng bị phạt như vượt đèn đỏ. | Lớp 1: "Đèn vàng: chuẩn bị dừng lại". SAFE: đổi câu hỏi thành "Đèn nào bảo mình chuẩn bị dừng?", lí do "Đèn vàng thì dừng lại, chờ đèn xanh". | [plo.vn](https://plo.vn/quy-dinh-moi-nhat-ve-tin-hieu-den-vang-khi-tham-gia-giao-thong-post797905.html); [VOH](https://voh.com.vn/giao-thong/vuot-den-vang-muc-phat-tang-nguoi-di-duong-can-luu-y-614630.html). *Chưa đọc trực tiếp nguyên văn Điều 11 trên Công báo.* | **A/C** | V0b (science); MN0 (lifeskills SAFE) |
| 3 | `science.js:65` (lớp 1); `lifeskills.js:535` (SAFE); `science.js:974` (lớp 2) | "Ngồi trên ô tô, em cần làm gì? → Thắt dây an toàn" | Đáp án không sai nhưng **thiếu quy định mới**. Luật 36/2024, Điều 10 khoản 3: trẻ dưới 10 tuổi và cao dưới 1,35 m không ngồi cùng hàng ghế với người lái, phải dùng thiết bị an toàn cho trẻ em. Áp dụng từ 1/1/2026, phạt từ 1/7/2026. | Thêm 1 câu: "Đi ô tô, em ngồi ở đâu? → Ghế sau, ngồi ghế an toàn/thắt dây". Giữ câu cũ. | [luatvietnam – phạt từ 1/7/2026](https://luatvietnam.vn/giao-thong/gia-dinh-su-dung-o-to-co-tre-nho-can-lam-ngay-viec-nay-truoc-khi-bi-xu-phat-tu-01-7-2026-863-109366-article.html); [VOH](https://voh.com.vn/giao-thong/tre-duoi-10-tuoi-va-chieu-cao-duoi-135m-khong-duoc-ngoi-cung-hang-ghe-lai-xe-535462.html) | **A** (thiếu) | V0b, MN0 |
| 4 | `science.js:201` (mầm non) | "Bé bị lạc mẹ ở siêu thị, bé tìm ai giúp? → 👮" | Trong siêu thị hiếm khi có công an. Lời khuyên chuẩn, và cũng là cách chính app dạy ở `lifeskills.js:266`, `:540`, là **đứng yên, nhờ cô chú nhân viên (bảo vệ, thu ngân)**. Hai chỗ trong app đang dạy hai cách khác nhau. | Đáp án: "👩‍💼 Cô bán hàng / chú bảo vệ" (emoji đã có ở Unicode cũ). Hoặc đổi bối cảnh thành "lạc ở ngoài đường" rồi giữ 👮. | Khớp `lifeskills.js:540`. *Nguồn ngoài chưa trích URL.* | D | MN0 |
| 5 | `science.js:917` (`LAB_IRON`, thí nghiệm nam châm lớp 1) | "chìa khoá" là vật nam châm **hút được** | Chìa khoá nhà phần lớn làm bằng **đồng thau**, không bị nam châm hút. Chính `float.js:16` cũng ghi chìa khoá có khối lượng riêng 8,5, tức đồng thau. Bé thử ở nhà sẽ thấy ngược với app. | Thay bằng "🧷 cái ghim băng" hoặc "cái đinh sắt". Cũng xem lại "cái kéo" (lưỡi thép thì hút được, giữ được). | [UMD – Is brass magnetic?](https://terpconnect.umd.edu/~wbreslyn/magnets/is-brass-magnetic.html) | B | V0b |
| 6 | `science.js:1093-1094` (lớp 3) | "Trên Trái Đất có mấy đại dương? → 4" (lựa chọn nhiễu 2, 6, 8, không có 5) | Lịch sử và Địa lí 5 (KNTT, Bài 22) dạy **5 đại dương**, có Nam Đại Dương; National Geographic cũng công nhận từ 2021. Lên lớp 5, bé sẽ học ngược với câu lớp 3. *Chưa xem được trang SGK TNXH 3 Bài 28.* | Hỏi câu không phụ thuộc mô hình: "Đại dương lớn nhất là?". Nếu giữ câu đếm thì đáp án "5", bỏ 4 khỏi lựa chọn. | [Loigiaihay – LSĐL 5 Bài 22](https://loigiaihay.com/bai-22-cac-chau-luc-va-dai-duong-tren-the-gioi-vbt-lich-su-va-dia-li-5-ket-noi-tri-thuc-voi-cuoc-song-a181579.html); [bài giảng LSĐL5 B22](https://storage-vnportal.vnpt.vn/qnm-ubnd/8101/BÀI%20GIẢNG%20LSDL5/T1.%20Bài%2022.pdf) | C | V0d |
| 7 | `science.js:46` (mầm non, lớp 1), `science.js:186` (mầm non) | "Hoa … màu vàng, **luôn** quay về phía Mặt Trời" | Chỉ cây hướng dương **non** quay theo Mặt Trời. Khi hoa đã nở, cây ngừng quay và đứng yên hướng về phía **đông** (Atamian và cs., *Science* 2016). Đây là quan niệm sai phổ biến. | "Hoa gì to, màu vàng, tên là hoa hướng dương?" hoặc "…hướng về phía Mặt Trời mọc?" | [UC Davis](https://www.ucdavis.edu/news/sunflowers-move-clock); [UC Berkeley](https://news.berkeley.edu/2016/08/04/how-sunflowers-follow-the-sun) | D | MN0 (cả `:46`, áp dụng lớp 1 qua SCI_MN.slice) |
| 8 | `science.js:600` (lớp 2) | "Rau sống … Rửa sạch nhiều lần, **ngâm nước muối**" | Ngâm nước muối không làm sạch vi khuẩn hay thuốc trừ sâu tốt hơn. Cách được khuyên là rửa dưới vòi nước chảy, chà nhẹ. | "Rửa sạch nhiều lần dưới vòi nước chảy". | [FDA – Selecting and serving produce safely](https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely) | D | V0c |
| 9 | `lifeskills.js:15` (đánh răng, mầm non trở lên), `clean.js:16`, `science.js:598` (lớp 2) | "Súc miệng sạch sẽ" / "Súc miệng cho sạch bọt" sau khi đánh răng | Hướng dẫn hiện nay (NHS, chương trình chải răng ở trường của Anh): **nhổ bọt, không súc miệng** để florua còn trên răng. Trẻ 3–6 tuổi dùng lượng kem bằng hạt đậu. *Tài liệu Việt Nam thường vẫn dạy súc miệng, chủ dự án cần chọn.* | "Nhổ hết bọt kem" (bước 4); `science.js:598`: "Đánh răng, nhổ bọt". | [NHS – children's teeth](https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/) | D | MN0 (lifeskills, clean), V0c (`:598`) |
| 10 | `science.js:555` (lớp 5), `science.js:1260` (lớp 5) | "Vùng riêng tư… **không ai** được chạm vào" | Thiếu ngoại lệ mà các chương trình phòng xâm hại (NSPCC "PANTS") luôn dạy: bác sĩ khám khi có bố mẹ bên cạnh, người lớn giúp vệ sinh khi bé nhỏ. Nếu không có ngoại lệ, bé có thể sợ hãi khi đi khám, còn kẻ xấu có thể giả làm "người được phép". (`:556/:1260` đã có mục gộp trùng trong L5-0, nhưng câu chữ thì chưa có ai sửa.) | "…không ai được chạm vào, trừ bác sĩ khám bệnh khi có bố mẹ bên cạnh". | [NSPCC – PANTS](https://www.nspcc.org.uk/keeping-children-safe/support-for-parents/pants-underwear-rule/) *(chưa mở lại trang)* | D (gần A) | V0f |
| 11 | `science.js:165` (mầm non), `science.js:982` (lớp 2); `rescue.js:14` | Chim cánh cụt "sống ở xứ lạnh" / "vùng băng giá". Màn "Hồ băng" để 🐧 chung với 🐻 🦊 🐺 🦌 (động vật Bắc bán cầu). | Phần lớn các loài cánh cụt sống ở Nam bán cầu, nhiều loài ở vùng ôn hoà; có loài ở xích đạo (Ga-la-pa-gốt). Cánh cụt và gấu trắng không sống cùng nhau. Đây là quan niệm sai phổ biến. | `:165`: "sống ở biển, bơi giỏi, đi lạch bạch". `:982`: "Vùng biển lạnh ở Nam Cực". `rescue.js`: tách 🐧 khỏi 🐻/🐺 hoặc đổi tên màn thành "Biển băng Nam Cực". | [Britannica – Galápagos penguin](https://www.britannica.com/animal/Galapagos-penguin) *(chưa mở lại trang)* | D | MN0, V0c |
| 12 | `science.js:724` (mầm non) | "Đồ dùng nào **chạy bằng điện**, bé không được tự nghịch? → 🔌 Ổ cắm điện" | Ổ cắm không "chạy bằng điện", nó cấp điện cho đồ dùng khác. | "Chỗ nào có điện, bé không được chọc tay vào? → 🔌 Ổ cắm". | – | D | MN0 |
| 13 | `science.js:1058` (lớp 3) | "**Cảnh quan thiên nhiên** nào do con người làm ra? → Ruộng bậc thang" | Câu tự mâu thuẫn: đã là thiên nhiên thì không do con người làm ra. | "Cảnh đẹp nào do con người tạo ra? → Ruộng bậc thang" (nhiễu: núi lửa, thác nước, biển). | – | D | V0d |
| 14 | `science.js:1349` (lớp 5) | "Điện thoại được sáng chế bởi ai? → Gra-ham Beo" | Bell là người được cấp bằng sáng chế năm 1876. Antonio Meucci làm ra máy trước đó, và Hạ viện Mỹ năm 2002 đã ghi nhận công của ông. Câu hiện tại đơn giản hoá quá mức. | "Ai được cấp bằng sáng chế điện thoại năm 1876?" | [Britannica – Antonio Meucci](https://www.britannica.com/biography/Antonio-Meucci) *(chưa mở lại trang)* | D | V0f |

## Ghi chú, không cần sửa ngay

- `clinic.js:35`: chữa đau họng cho thú bằng "nước mật ong ấm". Cho bé 3 tuổi trở lên thì không sai. Nếu có thẻ cho bố mẹ thì nên nhắc: không cho trẻ dưới 1 tuổi ăn mật ong (nguy cơ ngộ độc botulinum).
- `science.js:9`: nhóm EGG có 🐍. Vài loài rắn đẻ con, nhưng ở lớp 2 "rắn đẻ trứng" vẫn được chấp nhận.
- `science.js:1093` "6 châu lục": khớp mô hình sách giáo khoa Việt Nam. Lựa chọn nhiễu "7" là mô hình quốc tế, dễ gây tranh cãi, có thể đổi thành "10".
- `science.js:1352`: lời khuyên "không dùng điện thoại khi đang sạc" là cẩn thận hơn mức cần, không hại gì.

## Còn chưa kiểm

- Nguyên văn Điều 11 Luật 36/2024 trên Công báo (mục 2 mới dựa vào báo chí).
- Trang SGK TNXH 3 Bài 28 (KNTT) dạy 4 hay 5 đại dương (mục 6).
- Các URL Britannica và NSPCC ở mục 10, 11, 14: ghi theo trí nhớ, chưa mở lại.
- Hướng dẫn chính thức của Bộ Y tế về súc miệng sau khi đánh răng (mục 9).
