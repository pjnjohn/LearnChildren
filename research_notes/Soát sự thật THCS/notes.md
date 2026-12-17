# Soát sự thật: lớp 6–9 (THCS) – 2026-12-18

## Phạm vi đã đọc

- `js/science.js`:
  - bank chung KHTN 6–9: dòng 797–850 (UNITS, CELL, STATES, ELEM, các hàm sinh câu, BODY8, GEN9, ECO);
  - lớp 6: 1364–1584; lớp 7: 1588–1804; lớp 8: 1808–2040; lớp 9: 2044–2283. Đọc đủ KHTN, Lịch sử – Địa lí, Tin, Công nghệ, GDCD.
- `js/lifeskills.js`: DOS lớp 6–9 (dòng 350–431). Phần SAFE và SOLVE chỉ có câu cho bé nhỏ.
- `js/lantern.js` lớp 6–9: chỉ có ngôn ngữ (từ đồng nghĩa, Hán Việt, tu từ, tục ngữ), không có câu sự thật.
- `js/float.js`: bảng khối lượng riêng `FL_OBJ`. `js/circuit.js`: lời từng màn. `js/robot.js`: lời gợi ý toạ độ, đối xứng.
- `js/viet.js`: các đoạn DOC6 (611–619), DOC7 (684–692), DOC8 (745–752), DOC9 (818–825).

**Cách làm:** đọc nguồn, so với SGK chương trình 2018 và văn bản luật, rồi tra web những chỗ có thể đã đổi sau năm 2025.

### Đã kiểm, đúng

- **Vật lí:**
  - P = 10m (g ≈ 10); 36 km/h = 10 m/s;
  - 1 mol = 6,022 × 10²³; ở 25 °C, 1 bar thì 1 mol khí chiếm 24,79 L;
  - pH nước tinh khiết = 7; 220 V – 50 Hz;
  - định luật Ohm I = U/R; điện trở nối tiếp, song song; 40 W × 5 giờ = 0,2 kWh;
  - quy tắc đối xứng Ox, Oy ở `robot.js`.
- **Hoá:**
  - kí hiệu, số hiệu, nguyên tử khối trong `ELEM` (Cl 35,5; Hg 201);
  - tên IUPAC dùng nhất quán kiểu SGK mới: sodium (natri), potassium, aluminium, sulfur;
  - Al₂O₃; giấm ăn là acetic acid 2–5%; độ rượu tính ở 20 °C; dãy hoạt động hoá học; Fe + CuSO₄.
- **Sinh:**
  - phương trình quang hợp (nguyên liệu, sản phẩm); ti thể, lục lạp;
  - người có 46 NST, nam XY; tỉ lệ Mendel 3 : 1 và 1 : 2 : 1;
  - hội chứng Down do thừa NST 21; nhóm máu (`:1893` đã có trong L8-0).
- **Địa lí:**
  - bờ biển 3260 km; đồi núi chiếm 3/4 diện tích; nước mặn 97,5%;
  - lãnh hải 12 hải lí, vùng đặc quyền kinh tế 200 hải lí;
  - Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hoà (vẫn đúng sau 1/7/2025);
  - Phong Châu – Phú Thọ, Hoa Lư – Ninh Bình (tỉnh mới vẫn giữ tên); Cúc Phương; Phú Quốc.
- **Lịch sử:** các mốc 40, 544, 905, 938, 939, 981, 1010, 1042, 1054, 1070, 1226, 1288, 1400, 1418–1427, 1785, 1789, 1802, 1858, 1884, 1885, 1911, 1919, 1925, 1930, 1941, 22/12/1944, 19/8/1945, 2/9/1945, 6/1/1946, 19/12/1946, 1950, 7/5/1954, 1959–1960, 1968, 1972, 27/1/1973, 30/4/1975, 1976, 1977, 1986, 1995, 2007, 2012; Liên Xô 1922–1991.
- **Luật:**
  - trẻ em là người dưới 16 tuổi: Luật Trẻ em sửa đổi ngày 21/11/2026 sửa 15 điều nhưng các nguồn tìm được không nhắc tới đổi độ tuổi. **Chưa đọc được nguyên văn Điều 1**;
  - tuổi lao động tối thiểu đủ 15 (BLLĐ 2019, Điều 3); 111, 113, 114, 115;
  - cấm kết hôn giữa người có họ trong phạm vi ba đời; vượt đèn đỏ là vi phạm hành chính; công tắc lắp ở dây pha.
- **`float.js`:** khối lượng riêng các vật hợp lí (gạch 1,9; thép 7,9; đồng thau 8,5; trứng 1,1; khoai tây 1,1). Lỗi "nước biển 1,2" đã có trong L8-0.

## Các mục ĐÃ có trong kế hoạch (không báo lại)

| Nhóm | Số mục sự thật / nội dung liên quan | Ví dụ |
|---|---|---|
| L6-0 Khoa học | 6 | câu vượt cấp ở `:850` (ti thể, Pa/Ω, thăng hoa `:813`), 4 câu mầm non `:1459-1462`, nhãn 👤/📖 `:1473-1513`, câu trùng |
| L7-0 Khoa học | 9 | Cô-lôm-bô `:1697`, "thịnh vượng nhất" `:1704`, "ngữ hệ La-tinh" `:1757`, Diên Hồng `:1730`, thuốc lá điện tử `:1801`, nhãn 15 người |
| L8-0 | 7 | `:1893` ABO, `:1979` Bến Tre, `float.js:10` nước biển, `lifeskills.js:403`, nhãn 17 người, `circuit.js` chọn màn theo lớp |
| L9-0 | 7 | Phạm Tuân `:2217`, GEN9 viết "DNA", ECO/UNITS kéo vào `:850`, DOC9 `:818/820/821` (số liệu "hai nghìn lần", vai Vũ Như Tô) |
| LINT | 2 | Phạm Tuân `:2218`; test kiến thức "63 tỉnh", tỉnh cũ, người còn sống (gồm cả phương án nhiễu tỉnh cũ như Kiên Giang `:2001`, Bình Thuận `:2001`, Nha Trang, Vũng Tàu `:2000`) |

Cộng lại khoảng **31 mục đã biết**. Các dòng trong kế hoạch lệch +1 so với tệp hiện tại ở `viet.js`. Ví dụ "theo O. Henry" nay ở `:749`, "Một nghiên cứu…" nay ở `:750`.

## Mục MỚI

Mức độ xếp từ nặng tới nhẹ: unsafe > wrong > outdated > imprecise.

| # | File:dòng | Câu hiện tại | Vì sao chưa đúng | Đề xuất sửa (lời cho học sinh) | Nguồn | Mức | Đợt |
|---|---|---|---|---|---|---|---|
| 1 | `science.js:2218` | Phương án nhiễu "B. On-đrin" (câu "Năm 1969, người đầu tiên đặt chân lên Mặt Trăng là ai?") | Buzz Aldrin **còn sống**: tròn 96 tuổi ngày 20/1/2026, xem phóng Artemis II tháng 4/2026. Vi phạm quy tắc "không đưa người còn sống vào phương án". Kế hoạch mới ghi Phạm Tuân ở dòng này. | Ba phương án nhiễu đều là người đã mất: I. Ga-ga-rin (đã có), C. Cô-lôm-bô, Ph. Ma-gien-lăng. Không dùng V. Te-rét-xcô-va vì bà còn sống. | [Washington Times 2/2/2026](https://m.washingtontimes.com/news/2026/feb/2/happy-belated-96th-birthday-buzz-aldrin/); [AOL – Artemis II](https://www.aol.com/news/buzz-aldrin-2nd-person-walk-173042086.html) | wrong (quy tắc) | V0j (cùng chỗ Phạm Tuân) |
| 2 | `science.js:2239` | "Tây Nguyên là vùng duy nhất của nước ta có đặc điểm gì?" → "Không giáp biển" | **Cũ** từ ngày 1/7/2025. Đắk Lắk (gộp Phú Yên), Gia Lai (gộp Bình Định), Lâm Đồng (gộp Bình Thuận) đều có biển; Kon Tum đã gộp vào Quảng Ngãi. Nếu hiểu "vùng" là tập hợp tỉnh thì nay vùng này giáp biển. Chỉ vùng địa hình cao nguyên mới không giáp biển. | Đổi thành "Cao nguyên Tây Nguyên (vùng địa hình) có đặc điểm gì?" → "Gồm các cao nguyên xếp tầng, đất ba-dan" hoặc "Nằm sâu trong đất liền, không trực tiếp giáp biển". Hoặc bỏ chữ "duy nhất". Kiểm lại SGK Địa 9 bản đang dùng năm học 2026–2027. | [Thư viện pháp luật – Gia Lai giáp biển](https://thuvienphapluat.vn/hoi-dap-phap-luat/sau-sap-nhap-tinh-gia-lai-co-giap-bien-khong-138085267.html); [Đắk Lắk giáp biển](https://thuvienphapluat.vn/hoi-dap-phap-luat/sau-sap-nhap-tinh-dak-lak-co-giap-bien-khong-138085446.html); [Quản lý nhà nước – Tây Nguyên sau sáp nhập](https://www.quanlynhanuoc.vn/2025/06/05/thoi-co-va-thach-thuc-dat-ra-trong-phat-trien-khu-vuc-tay-nguyen-sau-khi-sap-nhap-cap-tinh/). Lâm Đồng gộp Bình Thuận theo NQ 202/2025/QH15, **chưa mở văn bản gốc** | outdated | V0j |
| 3 | `science.js:1925` | "Ai **chế tạo thành công máy hơi nước** năm 1784?" → Giêm Oát | Gây hiểu sai. Máy hơi nước đã có từ Niu-cô-men (1712). Oát **cải tiến** máy (bằng sáng chế bình ngưng riêng năm 1769, máy quay tròn và tác dụng kép năm 1781–1784). | "Năm 1784, ai đã **cải tiến** máy hơi nước, giúp máy chạy được trong nhà máy?" → Giêm Oát | [Britannica – James Watt](https://www.britannica.com/biography/James-Watt) | imprecise / misleading | V0i |
| 4 | `science.js:1550` | "**Ba** hoạt động cơ bản khi máy tính xử lí thông tin là gì?" → "Thu nhận, xử lí và lưu trữ, truyền thông tin" | Tin học 6 (KNTT bài 2) dạy **bốn** hoạt động: thu nhận, lưu trữ, xử lí, truyền. Gộp "xử lí và lưu trữ" làm một sẽ khiến học sinh trả lời sai trên lớp. | "Quá trình xử lí thông tin gồm những hoạt động nào?" → "Thu nhận, lưu trữ, xử lí và truyền thông tin" | [VietJack – Tin 6 KNTT bài 2](https://vietjack.com/tin-hoc-6-kn/trac-nghiem-bai-2-xu-ly-thong-tin.jsp) (nguồn thứ ba, **chưa đối chiếu sách gốc**) | imprecise | V0g |
| 5 | `science.js:2230` | "Nhà máy thuỷ điện nào có công suất lớn nhất nước ta?" → Sơn La | Hai tổ máy Hoà Bình mở rộng hoà lưới ngày 19/8 và 14/11/2025, đưa cụm Hoà Bình lên **2.400 MW**, bằng Sơn La (2.400 MW). "Lớn nhất" nay là ngang nhau. Hoà Bình không nằm trong phương án nên chưa sai đáp án, nhưng câu dễ gây tranh cãi. | "Hai nhà máy thuỷ điện lớn nhất nước ta (cùng 2.400 MW) nằm trên sông nào?" → Sông Đà. Hoặc "Thuỷ điện Sơn La nằm trên sông nào?" | [Tạp chí Công Thương – tổ máy 2 Hoà Bình MR](https://tapchicongthuong.vn/thuy-dien-hoa-binh-mo-rong-hoan-tat-hoa-luoi-to-may-so-2-312469.htm); [SGGP](https://www.sggp.org.vn/to-may-so-2-thuy-dien-hoa-binh-mo-rong-chinh-thuc-hoa-luoi-dien-quoc-gia-post823515.html) | outdated | V0j |
| 6 | `circuit.js:38` (dùng cho lớp 7–9) | "Ba nhà nối tiếp: mỗi đèn chỉ được **một phần ba**." | Không rõ một phần ba của cái gì. Mỗi đèn nhận 1/3 hiệu điện thế, nhưng công suất (độ sáng) chỉ còn khoảng **1/9**. Chú thích đầu tệp (`:7`) cũng ghi "Độ sáng = hiệu điện thế", trái với P = U²/R (KHTN 9). Lời `:30` "sáng yếu hơn" thì đúng. | "Ba nhà nối tiếp: mỗi đèn chỉ nhận một phần ba hiệu điện thế nên sáng yếu hẳn." Nếu muốn hình khớp vật lí, độ sáng nên theo U² (nối tiếp 2 bóng còn khoảng 1/4). | KHTN 9, bài công suất điện (P = U·I = U²/R) | imprecise | V0i (cùng chỗ sửa `circuit.js`) |
| 7 | `science.js:1625` (và `:1621`) | "Liên kết trong **phân tử** muối ăn NaCl là loại liên kết nào?" | NaCl là hợp chất ion, có mạng tinh thể, không tồn tại dạng phân tử riêng. Câu dễ gieo hiểu lầm khi học sinh lên lớp 10. **Chưa kiểm** SGK KHTN 7 có viết "phân tử sodium chloride" hay không. | "Liên kết giữa các nguyên tử trong muối ăn (sodium chloride, NaCl) là loại liên kết nào?" → Liên kết ion | IUPAC Gold Book, mục *ionic bond*; SGK Hoá 10 (mạng tinh thể ion) | imprecise | V0h |
| 8 | `science.js:1748` | "Hoang mạc lớn nhất thế giới ở châu Phi là hoang mạc nào?" → Xa-ha-ra | Hoang mạc lớn nhất thế giới là Nam Cực (hoang mạc lạnh). Xa-ha-ra là hoang mạc **nóng** lớn nhất. SGK Địa 7 có lúc viết gọn, nhưng nên viết chính xác. | "Hoang mạc **nóng** lớn nhất thế giới, ở châu Phi, là hoang mạc nào?" | [NOAA / Britannica – largest deserts](https://www.britannica.com/place/Sahara-desert-Africa) | imprecise | V0h |
| 9 | `science.js:2123` | "Vì sao học sinh không được uống rượu bia?" → "Gây hại cho não, gan…" | Không sai, nhưng thiếu ý luật. Luật Phòng, chống tác hại của rượu, bia 2019, Điều 5: nghiêm cấm người chưa đủ 18 tuổi uống rượu bia, và nghiêm cấm bán rượu bia cho họ. | "…Gây hại cho não, gan đang phát triển. Pháp luật cấm người dưới 18 tuổi uống rượu bia." | [Luật 44/2019/QH14](https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Luat-phong-chong-tac-hai-cua-ruou-bia-2019-418221.aspx) | imprecise (bổ sung) | V0j |
| 10 | `viet.js:748` (DOC8) | "Rạn san hô… chiếm chưa đến một phần trăm diện tích đáy biển… khoảng một phần tư các loài sinh vật biển." | Số liệu đúng, nhưng không có nguồn. Cùng loại lỗi kế hoạch đã ghi cho `:750` và DOC9. | Thêm "(theo NOAA)" vào cuối câu, hoặc viết "Các nhà khoa học ước tính…". | [NOAA – coral reef ecosystems](https://www.noaa.gov/education/resource-collections/marine-life/coral-reef-ecosystems) | imprecise | V0i |

### Điểm nhỏ, chưa đưa vào bảng (chủ dự án chọn)

- `science.js:1382`: "Nhiệt kế hoạt động dựa trên hiện tượng chất lỏng nở ra khi nóng lên". Nên viết "Nhiệt kế **chất lỏng**…", vì nhiệt kế điện tử dùng cảm biến.
- `science.js:813` (đã bị gỡ khỏi lớp 6 trong L6-0, nhưng nếu dùng lại ở nơi khác thì sửa): "Băng phiến **(long não)**". Băng phiến là naphthalene, long não là camphor, hai chất khác nhau (cả hai đều thăng hoa).
- `science.js:1752`: "Châu Mỹ nằm hoàn toàn ở bán cầu Tây". SGK viết như vậy; nói chặt thì một phần quần đảo A-lê-út vượt qua kinh tuyến 180°. Giữ theo SGK.

## Ghi chú

- **Chưa kiểm:**
  - mục 2: văn bản gốc NQ 202/2025 cho phần Lâm Đồng – Bình Thuận, và SGK Địa 9 bản 2026–2027 đang mô tả vùng Tây Nguyên ra sao;
  - mục 4 và mục 7: chưa đối chiếu SGK gốc;
  - Luật Trẻ em sửa đổi 21/11/2026: chưa đọc nguyên văn, cần xác nhận vẫn là "dưới 16".
- Không thấy câu sơ cứu nào (CPR 30 : 2, chảy máu cam, bỏng, hóc dị vật) ở lớp 6–9, nên không có lỗi loại này.
- Không thấy câu về tuổi chịu trách nhiệm hình sự, tuổi lái xe gắn máy, hay luật an ninh mạng ở lớp 6–9. Câu xe máy 16 tuổi nằm ở lớp 10 (`lifeskills.js:444`, đã có trong báo cáo lớp 10).
- Các thiếu sót về nội dung (thuốc lá điện tử theo NQ 173/2024, an toàn mạng, cá độ…) đã có trong L6-1, L7-1 và L9-0, không báo lại.
