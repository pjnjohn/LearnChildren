# Toán lớp 5: trẻ 10–11 tuổi học toán lớp 5 bền thế nào, app Bé Học Vui cần đổi gì

(Ghi chú nghiên cứu, 2026-12-18. Phần kiểm tra app chỉ đọc mã, không sửa file nào. `file:dòng` lấy từ nhánh `feat/them-noi-dung` lúc ghi. Không nhắc lại nguồn đã có trong ghi chú lớp 2–4: Fuchs Fraction Face-Off, Siegler 2011/2012, WWC Practice Guide 15, WWC 94764 dạy theo lược đồ, Hickendorff, Mokros & Russell, Tian 2021. Chỉ dẫn lại khi cần. Bộ máy L3/L4 dùng lại: `term`/`order`, lưới ô, sơ đồ đoạn thẳng, tia số 🌉, thẻ bước, thước đo góc và ê-ke ảo, cắt phần bằng nhau.)

## Câu 0 – Yêu cầu cần đạt Toán lớp 5 (GDPT 2018, TT 101/2026 không đổi) và thứ tự HK1/HK2 của ba bộ sách

### Takeaway
Đã chép nguyên văn bảng yêu cầu lớp 5 (PDF trích CT 2018, tr. 23–29). Mọi mục trong đề bài đều thuộc lớp 5, **kể cả chuyển động đều** (vận tốc, quãng đường, thời gian). Những giới hạn và mục mới app phải theo:
1. **Nhân, chia với số thập phân có không quá hai chữ số, dạng a,b và 0,ab.** Với phép chia thì là "hai chữ số khác không".
2. **Sắp xếp không quá 4 số thập phân.** Làm tròn **tới số tự nhiên gần nhất, hoặc tới một hay hai chữ số ở phần thập phân**.
3. Phần trăm chỉ có ba dạng: **tính tỉ số phần trăm của hai số** và **tìm giá trị phần trăm của một số cho trước**, cùng tổng – tỉ, hiệu – tỉ. **Không có dạng "tìm một số khi biết giá trị phần trăm".**
4. Phân số lớp 5 có thêm **cộng, trừ hai phân số bằng mẫu số chung là tích hai mẫu**, phân số thập phân và hỗn số.
5. Biểu đồ hình quạt tròn: **"không yêu cầu học sinh vẽ hình"**, chỉ sắp xếp số liệu vào biểu đồ.
6. Bài toán số tự nhiên **"có đến bốn bước tính"**, **"quan hệ phụ thuộc trực tiếp và đơn giản"**.
7. Hình học có các mục bắt bé thao tác:
   - nhận biết tam giác nhọn, vuông, tù, đều;
   - hình khai triển của hình lập phương, hình hộp chữ nhật, **hình trụ**;
   - vẽ hình thang, hình bình hành, hình thoi trên lưới ô;
   - vẽ đường cao của tam giác;
   - vẽ đường tròn khi biết bán kính hoặc đường kính.
8. Đo lường:
   - đơn vị vận tốc có **km/h và m/s**;
   - **ước lượng thể tích** (ví dụ hộp phấn);
   - "**thể tích qua biểu tượng cụ thể**", tức là hiểu thể tích trước khi học công thức.

Thứ tự trong năm:
- **Cả ba bộ** để số thập phân và bốn phép tính với số thập phân ở **HK1**. Hình khối, thể tích, số đo thời gian và vận tốc ở **HK2**. Ha và km² ở HK1.
- **Lệch kỳ giữa các bộ:**
  - tỉ số, tổng – tỉ, hiệu – tỉ, tỉ lệ bản đồ: CD và CTST HK1, KNTT HK2;
  - tỉ số phần trăm: CD HK1, KNTT và CTST HK2;
  - tam giác, hình thang, hình tròn: KNTT và CTST HK1, CD HK2;
  - tỉ số mô tả số lần lặp lại: CTST HK1, KNTT và CD HK2.

### Cited Findings
- **Yêu cầu cần đạt lớp 5 (nguyên văn)**, nguồn: [navi.edu.vn – CT GDPT 2018 Toán lớp 5 (PDF trích CT, tr. 23–29)](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-5.pdf). Mã tôi đặt để dùng ở Câu 2:
  - **Số tự nhiên (ôn)**
    - **N1** "Đọc, viết, so sánh, xếp thứ tự được các số tự nhiên." "Thực hiện được các phép tính cộng, trừ, nhân, chia các số tự nhiên. Vận dụng được tính chất của phép tính … để tính nhẩm và tính hợp lí." "Ước lượng và làm tròn được số trong những tính toán đơn giản."
    - **N2** "Giải quyết được vấn đề gắn với việc giải các bài toán **có đến bốn bước tính** liên quan đến các phép tính về số tự nhiên; liên quan đến **quan hệ phụ thuộc trực tiếp và đơn giản**."
  - **Phân số (ôn và bổ sung)**
    - **F1** "Rút gọn được phân số." "Quy đồng, so sánh, xếp thứ tự … trong trường hợp có một mẫu số chia hết cho các mẫu số còn lại."
    - **F2** Cộng, trừ trong trường hợp đó, "và nhân, chia phân số."
    - **F3** "Thực hiện được phép cộng, phép trừ hai phân số bằng cách **lấy mẫu số chung là tích của hai mẫu số**."
    - **F4** "Nhận biết được **phân số thập phân** và cách viết phân số thập phân ở dạng **hỗn số**."
    - **F5** Bài toán "(có một hoặc một vài bước tính)" về phân số.
  - **Số thập phân**
    - **D1** "Đọc, viết được số thập phân." **D2** "Nhận biết được số thập phân gồm phần nguyên, phần thập phân và hàng của số thập phân."
    - **D3** "**Thể hiện được các số đo đại lượng bằng cách dùng số thập phân.**"
    - **D4** "Nhận biết được cách so sánh hai số thập phân." "sắp xếp các số thập phân theo thứ tự … trong một nhóm có **không quá 4 số thập phân**."
    - **D5** "Làm tròn được một số thập phân tới số tự nhiên gần nhất hoặc tới số thập phân có một hoặc hai chữ số ở phần thập phân."
  - **Phép tính với số thập phân**
    - **C1** "Thực hiện được phép cộng, phép trừ hai số thập phân."
    - **C2** "phép nhân một số với số thập phân có **không quá hai chữ số ở dạng: a,b và 0,ab**."
    - **C3** "phép chia một số với số thập phân có **không quá hai chữ số khác không** ở dạng: a,b và 0,ab."
    - **C4** "Vận dụng được tính chất của các phép tính với số thập phân và quan hệ giữa các phép tính đó trong thực hành tính toán."
    - **C5** "phép nhân, chia nhẩm một số thập phân với (cho) 10; 100; 1000;... hoặc với (cho) 0,1; 0,01; 0,001;..."
    - **C6** Bài toán một hoặc vài bước với số thập phân.
  - **Tỉ số, tỉ số phần trăm**
    - **R1** "Nhận biết được tỉ số, tỉ số phần trăm của hai đại lượng cùng loại."
    - **R2** Bài toán "liên quan đến: **tìm hai số khi biết tổng (hoặc hiệu) và tỉ số** của hai số đó; **tính tỉ số phần trăm của hai số; tìm giá trị phần trăm của một số cho trước**."
    - **R3** "Nhận biết được tỉ lệ bản đồ. Vận dụng được tỉ lệ bản đồ để giải quyết một số tình huống thực tiễn."
    - **R4** "Làm quen với việc sử dụng **máy tính cầm tay**" cho bốn phép tính số tự nhiên, tỉ số phần trăm, giá trị phần trăm.
  - **Hình học trực quan**
    - **H1** "Nhận biết được hình thang, đường tròn, một số loại hình tam giác như **tam giác nhọn, tam giác vuông, tam giác tù, tam giác đều**."
    - **H2** "Nhận biết được **hình khai triển** của hình lập phương, hình hộp chữ nhật và **hình trụ**."
    - **H3** "Vẽ được hình thang, hình bình hành, hình thoi (**sử dụng lưới ô vuông**)." **H4** "Vẽ được **đường cao** của hình tam giác." **H5** "Vẽ được **đường tròn** có tâm và độ dài bán kính hoặc đường kính cho trước."
    - **H6** Đo, vẽ, lắp ghép, tạo hình gắn với thực tiễn và với Mĩ thuật, Công nghệ, Tin học.
  - **Đo lường**
    - **M1** "km² (ki-lô-mét vuông), ha (héc-ta)." **M2** "Nhận biết được '**thể tích' thông qua một số biểu tượng cụ thể**." **M3** "cm³, dm³, m³."
    - **M4** "Nhận biết được vận tốc của một chuyển động đều; tên gọi, kí hiệu của một số đơn vị đo vận tốc: **km/h (km/giờ), m/s (m/giây)**."
    - **M5** Thực hành cân, đo, đong, đếm, xem thời gian, mua bán.
    - **M6** "chuyển đổi và tính toán với các số đo thể tích (cm³, dm³, m³) và số đo thời gian."
    - **M7** "Tính được diện tích hình tam giác, hình thang." "Tính được chu vi và diện tích hình tròn." "Tính được diện tích xung quanh, diện tích toàn phần, thể tích của hình hộp chữ nhật, hình lập phương."
    - **M8** "**ước lượng thể tích** trong một số trường hợp đơn giản (ví dụ: thể tích của hộp phấn viết bảng,...)."
    - **M9** Bài toán chuyển động đều: "tìm vận tốc, quãng đường, thời gian của một chuyển động đều".
  - **Thống kê**
    - **T1** "thu thập, phân loại, so sánh, sắp xếp số liệu thống kê theo các tiêu chí cho trước."
    - **T2** "Đọc và mô tả được các số liệu ở dạng biểu đồ hình quạt tròn." "Sắp xếp được số liệu vào biểu đồ hình quạt tròn (**không yêu cầu học sinh vẽ hình**)." "**Lựa chọn được cách biểu diễn** (bằng dãy số liệu, bảng số liệu, hoặc bằng biểu đồ)."
    - **T3** Nhận xét, phát hiện quy luật; liên hệ "số thập phân, tỉ số phần trăm".
  - **Xác suất**
    - **X1** "Sử dụng được tỉ số để mô tả số lần lặp lại của một khả năng xảy ra (nhiều lần) của một sự kiện trong một thí nghiệm so với tổng số lần thực hiện thí nghiệm đó ở những trường hợp đơn giản". Ví dụ trong CT: tỉ số 2/5 cho "2 lần xảy ra khả năng 'mặt sấp đồng xu xuất hiện' … khi tung đồng xu 5 lần".
  - **Thực hành – trải nghiệm**
    - Ước lượng thể tích hình khối thật; ước lượng vận tốc, quãng đường, thời gian.
    - Thu thập số liệu về "biến đổi khí hậu, phát triển bền vững, giáo dục tài chính, chủ quyền biên giới, biển đảo, giáo dục STEM".
    - "**thực hành tính tiền lãi, lỗ trong mua bán; tính lãi suất trong tiền gửi tiết kiệm** và vay vốn."
    - Tangram ("Bảy mảnh nghìn hình"); tung đồng xu, xúc xắc.
- **Kiểm tra từng mục đề bài nêu:**
  - Có ở lớp 5: số thập phân, bốn phép tính, tỉ số, phần trăm, tỉ lệ bản đồ, tổng – tỉ, hiệu – tỉ, tam giác, hình thang, hình tròn, hình hộp chữ nhật, hình lập phương (diện tích xung quanh, toàn phần, thể tích), cm³–m³, ha, km², số đo thời gian, quạt tròn, tỉ số lặp lại, **chuyển động đều (có)**.
  - **Số đo thời gian:** CT viết "chuyển đổi và **tính toán**", không giới hạn ở cộng trừ. Cả ba bộ sách đều có bài **nhân, chia số đo thời gian với một số** (KNTT Bài 58, CD Bài 70, CTST Bài 80–81).
  - **Rút về đơn vị và tìm tỉ số:** CT lớp 5 chỉ ghi "quan hệ phụ thuộc trực tiếp và đơn giản" (N2). Cánh Diều có "Bài toán liên quan đến quan hệ phụ thuộc", CTST có "Ôn tập và bổ sung bài toán liên quan đến rút về đơn vị".
- **TT 101/2026** chỉ sửa kế hoạch giáo dục tiểu học và môn Ngoại ngữ, không đụng Toán — dẫn lại từ báo cáo lớp 3–4 ([hethongphapluat – TT 101/2026](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html)).
- **KNTT Toán 5** — [VietJack – Toán 5 KNTT](https://vietjack.com/toan-5-kn/index.jsp):
  - **Tập 1:**
    - CĐ1 Ôn tập và bổ sung: số tự nhiên, phân số, **phân số thập phân**, **cộng trừ hai phân số khác mẫu**, **hỗn số**, hình học và đo lường.
    - CĐ2 Số thập phân: khái niệm, so sánh, **viết số đo đại lượng dưới dạng số thập phân**, làm tròn.
    - CĐ3 km², ha, các đơn vị đo diện tích.
    - CĐ4 Cộng, trừ, nhân, chia số thập phân; nhân chia với 10; 100… và 0,1; 0,01…
    - CĐ5 Tam giác, hình thang, đường tròn (chu vi, diện tích); thực hành đo, vẽ, lắp ghép.
    - CĐ6 Ôn tập HK1.
  - **Tập 2:**
    - CĐ7 Tỉ số, tỉ số phần trăm, tỉ lệ bản đồ, tổng – tỉ, hiệu – tỉ, tìm tỉ số phần trăm, tìm giá trị phần trăm, máy tính cầm tay.
    - CĐ8 Thể tích, cm³, dm³, m³.
    - CĐ9 Hình khai triển (lập phương, hộp chữ nhật, trụ); diện tích xung quanh, toàn phần; thể tích; **ước lượng thể tích**.
    - CĐ10 Đơn vị đo thời gian, cộng trừ, **nhân chia số đo thời gian**, vận tốc, quãng đường, thời gian.
    - CĐ11 Thu thập số liệu, **quạt tròn**, tỉ số lặp lại, thực hành.
    - CĐ12 Ôn tập.
- **Cánh Diều Toán 5** — [VietJack – Toán 5 Cánh Diều](https://vietjack.com/toan-5-cd/index.jsp):
  - **Tập 1, Chương 1:** ôn số tự nhiên, phân số; **tỉ số, tổng – tỉ, hiệu – tỉ, quan hệ phụ thuộc**; hỗn số, phân số thập phân, số thập phân (bốn bài), số thập phân bằng nhau, so sánh, làm tròn; ha, km².
  - **Tập 1, Chương 2:** cộng, trừ, nhân (×10…, × số tự nhiên, × số thập phân), chia (theo cùng thứ tự); viết số đo dưới dạng số thập phân; **tỉ số phần trăm, tìm tỉ số %, giá trị %**, máy tính cầm tay, **tỉ lệ bản đồ**.
  - **Tập 2, Chương 3:** tam giác, hình thang, hình tròn (chu vi, diện tích); hộp chữ nhật, lập phương, **hình trụ**, hình khai triển, diện tích xung quanh và toàn phần, thể tích, cm³–m³; thời gian (cộng trừ, nhân chia); vận tốc, quãng đường, thời gian.
  - **Tập 2, Chương 4:** quạt tròn, cách biểu diễn số liệu, **"Mô tả số lần lặp lại của một kết quả có thể xảy ra trong một số trò chơi đơn giản"**, ôn tập.
- **Chân trời sáng tạo Toán 5** — [VietJack – Toán 5 CTST](https://vietjack.com/toan-5-ct/index.jsp):
  - **Tập 1, Chương 1:** ôn tập, phân số thập phân, **tỉ số**, **tỉ số của số lần lặp lại**, rút về đơn vị, **bài toán bốn bước**, tổng – tỉ, hiệu – tỉ, ha, km², **tỉ lệ bản đồ**.
  - **Tập 1, Chương 2:** số thập phân (hàng, đọc viết, bằng nhau, so sánh, làm tròn); viết số đo độ dài, khối lượng, diện tích dưới dạng số thập phân; cộng, trừ, nhân, chia (gồm "chia số tự nhiên cho số tự nhiên mà thương là số thập phân").
  - **Tập 1, Chương 3:** tam giác, hình thang, hình tròn.
  - **Tập 2, Chương 5:** **tỉ số phần trăm**, máy tính cầm tay, viết số liệu dưới dạng tỉ số %, **quạt tròn**.
  - **Tập 2, Chương 6:** hộp chữ nhật, lập phương, **hình trụ**, thể tích, cm³–m³.
  - **Tập 2, Chương 7:** số đo thời gian (cộng, trừ, nhân, chia), vận tốc, quãng đường, thời gian.

### Inferences
- **Cả ba bộ cùng theo:**
  - **HK1** = ôn phân số (phân số thập phân, hỗn số) → số thập phân (đọc viết, hàng, bằng nhau, so sánh, làm tròn, viết số đo) → ha, km² → bốn phép tính với số thập phân.
  - **HK2** = thể tích và hình khối (khai triển, diện tích xung quanh và toàn phần, thể tích) → số đo thời gian → vận tốc, quãng đường, thời gian → ôn tập.
- **Mở cả hai kỳ** (theo quyết định đã chốt ở L2–L4): tỉ số, tổng – tỉ, hiệu – tỉ, tỉ lệ bản đồ; tỉ số phần trăm; tam giác, hình thang, hình tròn; tỉ số lặp lại; quạt tròn.
- **Ràng buộc cứng về thứ tự:**
  - Tỉ số phần trăm và quạt tròn đi **sau** số thập phân. Cả ba bộ đều vậy: CD đặt % cuối HK1 sau các phép tính, hai bộ còn lại đặt % ở HK2.
  - Vận tốc đi sau số đo thời gian (cần đổi 1 giờ 30 phút = 1,5 giờ).
  - Thể tích đi sau cm³, dm³, m³.

### Gaps
- PDF là bản trường đăng lại, không phải bản Bộ ký. Cấu trúc khớp mục lục ba bộ sách.
- Không có bảng phân phối tiết, chỉ có thứ tự bài.
- Chưa đọc từng bài SGK để biết "quan hệ phụ thuộc" (CD Bài 9) có gồm dạng ngược (nhiều ngày thì ít người) hay không. Xem Câu 2, `g5Word` k=1.

## Câu 1 – Bằng chứng: trẻ 10–11 tuổi học số thập phân, phần trăm, tỉ số, diện tích hình tròn, thể tích, vận tốc bền thế nào

### Takeaway
1. **Hiểu sai số thập phân rất phổ biến ở lớp 5, có loại khó bỏ.**
   - Khoảng **40% học sinh Year 5 (Úc) theo kiểu "dài hơn là lớn hơn"** (0,35 > 0,8). Tỉ lệ giảm còn khoảng 5% ở Year 10.
   - Kiểu **"ngắn hơn là lớn hơn"** (0,4 > 0,45) giữ ở mức **10–20% suốt cấp hai**. Học sinh ra vào kiểu này nhiều lần.
   - Đã thành thạo thì hầu như không mất lại.
   - Nghĩa là câu so sánh phải **cố ý** đánh vào cả hai kiểu, và cần **ôn lại nhiều lần**, không dạy một lần là xong. Bằng chứng: **Vừa đến Mạnh** (nghiên cứu dọc lớn, mô tả, không phải RCT).
2. **Cho xem lời giải sai cạnh lời giải đúng** giúp sửa hiểu sai về độ lớn số thập phân. RCT 74 em lớp 4–5 cho kết quả tốt. Nhưng luận án mở rộng (n = 342) **không thấy khác biệt**, và so sánh có thể quá tải với một số em. Bằng chứng: **Vừa, kết quả lẫn**.
3. **Tia số:**
   - Đặt phân số và số thập phân **trên cùng một tia số** được xem là then chốt để nối hai cách viết (nghiên cứu nhỏ).
   - Ước lượng trên tia số **có phản hồi** thì tiến bộ. Không có phản hồi thì không (trò Catch the Monster, phân số).
   - Riêng phần "học chung phân số – số thập phân" của Fraction Face-Off **không thêm hiệu quả** so với chỉ học độ lớn phân số, trừ ở bài giống hệt bài đã luyện.
   - Bằng chứng: **Vừa**.
4. **Tỉ số, phần trăm, tỉ lệ:**
   - Dạy theo lược đồ (SBI) kèm sơ đồ được thử trên **1.999 học sinh lớp 7** (RCT theo lớp) và cải thiện giải toán tỉ lệ. WWC xếp "đạt chuẩn không bảo lưu".
   - Lỗi chính là **dùng phép cộng thay cho tỉ lệ** ("thêm 3 bên này thì thêm 3 bên kia"), và ngược lại là dùng tỉ lệ cho bài cộng.
   - Bằng chứng: **Mạnh** (lớp 7, cần thận trọng khi chuyển xuống lớp 5).
5. **Thể tích:**
   - Lúc đầu trẻ nhìn khối xếp lập phương như **một tập các mặt rời**, thường chỉ đếm khối nhìn thấy.
   - Phải học "cấu trúc" (lớp, hàng, cột) thì mới hiểu V = a × b × c (Battista & Clements 1996).
   - Bằng chứng: **Vừa** (nghiên cứu nền, phỏng vấn).
6. **Hình tròn:** lỗi hay gặp là lẫn chu vi với diện tích, lẫn r với d. Cắt hình tròn thành hình quạt rồi xếp thành gần hình bình hành là cách dạy phổ biến (cạnh đáy = nửa chu vi). Bằng chứng: **Yếu** (tài liệu dạy học, không có thí nghiệm).
7. **Vận tốc là "đại lượng cường độ" (tỉ số)**, khó hiểu với trẻ tiểu học. Khó khăn chủ yếu ở **khái niệm**, không ở thủ tục. Học sinh hay thay số vào công thức mà không hiểu quan hệ. Vài giờ dạy có chủ đích đã cải thiện. Bằng chứng: **Yếu đến Vừa**.

### Cited Findings
- **Tỉ lệ hiểu sai số thập phân (Steinle & Stacey, Đại học Melbourne, nghiên cứu dọc Year 4–10):**
  - "about 40% of Year 5 students" theo kiểu longer-is-larger, giảm còn khoảng 5% ở Year 10.
  - Shorter-is-larger ổn định "10%-20% throughout the secondary school"; học sinh "move in and out" kiểu này. Xác suất làm lại bài vẫn ra kiểu S là 0,38 (847 cặp bài).
  - Khi đã đạt mức thành thạo, học sinh "almost always retained it"; "a small core of students retains 'longer-is-larger' misconceptions".
  - Nguồn: [Steinle & Stacey 2004 – Persistence of decimal misconceptions](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/backinfo/abstracts/ste2004b.htm); [Changes with age](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/backinfo/abstracts/ste2004c.htm); [MERGA 2004 Steinle & Stacey](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2004%20Annual%20Conference%20Proceedings/RP652004%20Steinle%20Stacey.pdf); [PME28 Stacey](https://emis.univie.ac.at/proceedings/PME28/RR/RR195_Stacey.pdf). Số liệu lấy qua tóm tắt kết quả tìm kiếm; trang "miscon.htm" và "incidenc.htm" trả về 404, không đọc được toàn văn.
- **Lời giải sai làm ví dụ (Durkin & Rittle-Johnson 2012, *Learning and Instruction* 22(3)):**
  - 74 học sinh lớp 4–5, chia ngẫu nhiên. Nhóm so sánh ví dụ đúng với ví dụ sai tiến bộ về thủ tục và khái niệm then chốt hơn nhóm chỉ xem ví dụ đúng, **giảm hiểu sai**. Hiệu quả không phụ thuộc kiến thức ban đầu. Nguồn: [ERIC EJ955374](https://eric.ed.gov/?id=EJ955374)
  - Luận án Durkin (n = 342, ba nhóm): "no main effects for condition"; so sánh "may be overwhelming for some students"; sửa hiểu sai là "a difficult and gradual process". Nguồn: [Vanderbilt IR 1803/15069](https://ir.vanderbilt.edu/handle/1803/15069)
- **Tia số phân số – số thập phân:**
  - Thí nghiệm dạy học với 3 em lớp 5 trong 5 tuần: đặt số thập phân và phân số trên cùng một tia số "appeared especially critical" — [Cutter-Lin, UW–Madison](https://minds.wisc.edu/items/ee4fc8d0-9610-460e-9547-f2f45925b35e)
  - Phần học chung phân số – số thập phân của Fraction Face-Off không thêm giá trị, trừ ở bài thập phân giống bài đã luyện — [Stanford EdKnowledge 273](https://edknowledge.stanford.edu/index.php/node/273); [WWC 88774](https://ies.ed.gov/ncee/WWC/Study/88774)
  - Catch the Monster (lớp 4–5): nhóm có phản hồi tiến bộ lớn; nhóm luyện ước lượng **không có phản hồi** thì không tiến bộ — [Nuraydin et al. 2022](https://www.uni-trier.de/fileadmin/fb1/prof/PSY/PAE/Team/Schneider/NuraydinEtAl2022_FractionGame.pdf)
- **Tỉ số, tỉ lệ, phần trăm:**
  - SBI (Jitendra và cộng sự 2015, *J. Educational Psychology*): 82 lớp, 1.999 học sinh lớp 7, 50 học khu, chia ngẫu nhiên theo lớp. SBI giải toán tỉ lệ tốt hơn cách dạy thường. Nguồn: [ERIC ED572835](https://eric.ed.gov/?id=ED572835)
  - WWC: bài kiểm tra giải toán tỉ lệ sau 9 tuần 14,29 so với 12,59, có ý nghĩa; phần trả lời ngắn không có ý nghĩa — [WWC Study 90011](https://ies.ed.gov/ncee/wwc/Study/90011)
  - Phỏng vấn nhận thức: **sơ đồ đoạn thẳng có tỉ lệ (bar model) hỗ trợ nhiều hơn tape diagram** trong việc thấy quan hệ so sánh theo lần — [Boise State 2019](https://scholarworks.boisestate.edu/td/1584) (mẫu nhỏ)
  - Không tìm được thí nghiệm so sánh trực tiếp tia số kép với thanh phần trăm cho học sinh — [kết quả tìm kiếm; Minnesota DOE Appendix N](https://education.mn.gov/api/assets/published/7722de1a-075b-489f-9841-685c4d0dc367/slug/appendix-n-proportional-reasoning-models/native)
  - Trẻ hay giải bài tỉ lệ bằng phép cộng; một số em lại dùng tỉ lệ cho bài cộng (Van Dooren, De Bock & Verschaffel 2010). Lamon 1993: "unitizing" và "norming" là hai quá trình then chốt — [NSF PAR 10316737](https://par.nsf.gov/servlets/purl/10316737); [Steinthorsdottir PME29](https://www.maths.tcd.ie/EMIS/proceedings/PME29/PME29RRPapers/PME29Vol4Steinthorsdottir.pdf) (qua tóm tắt tìm kiếm)
- **Thể tích (Battista & Clements 1996, *JRME* 27(3)):**
  - Lúc đầu trẻ thấy mảng lập phương 3 chiều như "an uncoordinated set of faces".
  - "Structuring" là lập đơn vị, lập quan hệ giữa các đơn vị, và nhận ra một nhóm con lặp lại sinh ra cả khối (tr. 282).
  - Trẻ kém suy luận không gian chỉ đếm khối nhìn thấy. Đếm khối là nền của công thức thể tích.
  - Nguồn: [SUNY ResearchConnect](https://researchconnect.suny.edu/en/publications/students-understanding-of-three-dimensional-rectangular-arrays-of/); [Springer MERJ 2021 (trích lại)](https://link.springer.com/article/10.1007/s13394-021-00405-7); [Finesilver 2017](https://kclpure.kcl.ac.uk/ws/files/67257027/Finesilver_2017_3DArrays_MTL_acceptedauthormanuscript.pdf)
- **Hình tròn (tài liệu dạy học, không có thí nghiệm):**
  - Lẫn chu vi với diện tích; nên nối diện tích hình tròn với diện tích hình chữ nhật — [CPALMS](https://www.cpalms.org/PreviewStandard/Preview/15475)
  - Học sinh không thấy cạnh đáy hình bình hành chỉ bằng ½ chu vi; khó phân biệt C, d, r — [NCTM Circles Lesson 2](https://nctm.org/Classroom-Resources/ARCs/Measures-of-Circles/Circles-Lesson-2)
  - Hoạt động cắt hình quạt xếp lại chỉ cho xấp xỉ, không phải chứng minh — [Victoria DET learning sequence](https://learningsequences.educationapps.vic.gov.au/let-s-experiment-discovering-area-and-volume-formulas/stages/circles-establishing-area-formula)
- **Vận tốc:**
  - "over 30 years of research shows that the intensive quantity concept is difficult for children to grasp" — [Bell 2008, Oxford Brookes](https://radar.brookes.ac.uk/radar/file/39594868-090a-4c27-9067-82dabfed7fed/1/Bell2008RelationalThinking.pdf)
  - Học sinh tiểu học mọi lứa tuổi gặp khó với đại lượng cường độ khi chưa được dạy. Khó khăn chủ yếu là khái niệm. Hai, ba giờ dạy đã cải thiện — [Howe, research brief](https://res.cloudinary.com/bloomsbury-online-resources/image/upload/v1655538486/Reflective%20teaching/RTS5/10_HoweRB_no_10_Jul05.pdf) (qua tóm tắt tìm kiếm)
  - Học sinh 14 tuổi làm bài xe đẩy dùng nhiều chiến lược, từ tính đủ tới chỉ xét thời gian hoặc quãng đường — [Cuthbert & Pegg, MERGA 1993](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/1993%20Annual%20Conference%20Proceedings/RP_Cuthbert_Pegg_1993.pdf)
- **Đã có ở ghi chú trước, dùng lại:**
  - Whole number bias và lý thuyết tích hợp (Siegler 2011): mở rộng dần các loại số đặt được trên trục số; số thập phân là bước kế tiếp sau phân số.
  - Tian 2021: tia số phải đi kèm so sánh có phản hồi.
  - Lược đồ kèm sơ đồ (WWC 94764) cho tổng – hiệu, nay mở rộng sang tổng – tỉ, hiệu – tỉ.

### Inferences
- **Số thập phân lớp 5, theo thứ tự:**
  1. Phân số thập phân → số thập phân trên **bảng hàng** (đơn vị | phần mười | phần trăm | phần nghìn) và trên **tia số phóng to** (0–1 chia 10, phóng vào một đoạn 0,1 chia 10 nữa).
  2. Số thập phân bằng nhau (0,5 = 0,50 = 0,500 là cùng một điểm).
  3. So sánh **có ước lượng trước**.
  4. Viết số đo bằng số thập phân (thước dây, cân).
  5. Làm tròn = "điểm gần mốc nào hơn".
- **Câu nhiễu phải theo từng kiểu hiểu sai:**
  - longer-is-larger: 0,35 với 0,8; 4,125 với 4,7;
  - shorter-is-larger: 0,4 với 0,45; 3,1 với 3,12;
  - số 0: 4,08 với 4,8;
  - nhân thì luôn lớn hơn: 6 × 0,5.
  - Phản hồi khi sai là hai điểm trên tia số hoặc bảng hàng, kèm một "lời giải của bạn" (sai) để bé chỉ ra chỗ nhầm. Không bắt so sánh dài, theo cảnh báo của Durkin.
- **Phần trăm và tỉ số:** dùng **thanh phần trăm** (một thanh 0–100% chồng lên thanh số lượng) và **sơ đồ đoạn thẳng có số phần**.
  - Thanh phần trăm cho mốc 50%, 25%, 10%, 1%; tính 35% = 25% + 10% hoặc 3 × 10% + 5%.
  - Sơ đồ đoạn thẳng có số phần dùng cho tổng – tỉ, hiệu – tỉ, tỉ lệ bản đồ (1 cm ứng với bao nhiêu).
  - Câu nhiễu "cộng thay vì nhân".
- **Thể tích:** xếp lập phương 1 cm³ thành **một lớp** (đáy a × b), rồi **chồng lớp** (× c), đếm cả khối khuất, rồi mới tới công thức.
  - Gấp hình khai triển thành hộp (H2).
  - Ước lượng hộp phấn, thùng sữa, bể cá (M8).
- **Hình tròn:** compa ảo (H5); cắt 8 → 16 → 32 hình quạt xếp thành "gần hình chữ nhật", đáy = nửa chu vi, cao = r. Câu nhiễu lẫn r với d và lẫn C với S.
- **Vận tốc:** **tia số kép** thời gian – quãng đường (mỗi giờ xe đi thêm v km), đổi phút sang giờ, m/s.
  - So sánh hai xe "xe nào nhanh hơn" khi cả quãng đường lẫn thời gian khác nhau, để tránh học thuộc công thức.

### Gaps
- Không tìm được nguồn tốt cho:
  - phần trăm mốc ở trẻ 10–11 tuổi (không có nghiên cứu đối chứng);
  - thí nghiệm đối chứng dạy diện tích hình tròn ở tiểu học;
  - nghiên cứu Việt Nam về hiểu sai số thập phân.
- Chưa đọc toàn văn Steinle & Stacey (trang tóm tắt bị 404), Battista & Clements, Jitendra 2015. Số liệu lấy từ tóm tắt.
- Bằng chứng SBI là lớp 7. Chuyển xuống lớp 5 là suy luận.

## Câu 2 – App đang có gì cho Toán lớp 5: thiếu, sai cấp, câu nhiễu hỏng, hai đáp án, thiếu hình, phạt (kiểm tra mã)

### Takeaway
`MATH5` (`math.js:922-923`, 36 bộ sinh câu, 24 loại) phủ gần đủ **tên** chủ đề lớp 5. Câu nhiễu nhìn chung theo lỗi thật:
- quên chia 2 ở diện tích tam giác;
- ×10, ÷10 sai chỗ dấu phẩy;
- lẫn r với d;
- lẫn chu vi đáy × cao với thể tích.

Nhưng có **3 lỗi ra đáp án sai** (nặng nhất từ lớp 2 tới nay) và nhiều chỗ thiếu:
1. **Đáp án sai:**
   - `g5Mental` với "× 0,01" và ": 100" làm tròn kết quả 4 chữ số thập phân xuống 3 chữ số, nên đáp án **sai ở 8.910/9.899 trường hợp** (đã chạy thử). Ví dụ 12,34 × 0,01 ra 0,123.
   - `g5Cmp` k=1 với a nguyên ra "2 ☐ 20", đáp án "=".
   - `g5Round` làm tròn bằng số thực, sai ở các trường hợp …5 (ví dụ 1,005 → 1 thay vì 1,01; 568/198.000 trường hợp).
2. **Vượt cấp:**
   - `g5Percent` k=1 "biết p% của một số là …, tìm số đó" không có trong R2 (dạng này thuộc lớp 6).
   - `g5Word` k=1 "nhiều ngày thì ít người" là tỉ lệ nghịch, trong khi CT ghi "quan hệ phụ thuộc trực tiếp".
3. **Thiếu cả mảng CT:**
   - phân số lớp 5 (F1–F5, nhất là cộng trừ với mẫu chung là tích hai mẫu);
   - **viết số đo bằng số thập phân (D3)**;
   - tính chất phép tính với số thập phân (C4);
   - bài toán bốn bước (N2);
   - nhận biết các loại tam giác, hình thang, đường tròn (H1);
   - hình khai triển, hình trụ (H2);
   - vẽ trên lưới ô, đường cao, compa (H3–H5);
   - thể tích qua khối lập phương (M2), ước lượng thể tích (M8);
   - m/s (M4);
   - sắp xếp số liệu vào quạt tròn, chọn cách biểu diễn (T1, T2);
   - thí nghiệm thật (X1);
   - máy tính cầm tay (R4);
   - tiền lãi, lỗ.
4. **Hầu như toàn chữ.** Chỉ quạt tròn có hình.
5. **Không chia kỳ.** Không có `term`/`order`.
6. **Phạt:** `startMath` không truyền `gentle` nên vẫn âm báo sai ở lớp 5. Trò Đóng vai lớp 5 còn `sfx.bad`, ⭐ hiện ở 🫙. Lời "Bé chạm…" vẫn có trong câu lớp 5.

### Cited Findings (mã nguồn của app)

**Lỗi ra đáp án sai (đã chạy thử bằng node, script trong scratchpad)**
- **`g5Mental` (`math.js:854-855`)**
  - `res=a*f` với a có 2 chữ số thập phân. f = 0,01 (cả "× 0,01" lẫn ": 100") cho 4 chữ số thập phân. `dOpt` gọi `r3` (`math.js:815-816`) và `dec` (`math.js:11`) làm tròn còn 3 chữ số.
  - Kết quả: **8.910/9.899 giá trị a ra đáp án sai**. Câu nhiễu `res/10`, `res/100` cũng bị làm tròn, có thể trùng nhau.
  - Hai trong chín phép của bộ sinh này bị lỗi, tức khoảng 22% câu `g5Mental`.
- **`g5Cmp` k=1 (`math.js:839`)**
  - `a=randInt(1,99)/10`. Khi a là số nguyên (10, 20, …, 90, khoảng 9%), `dec(a)` = "2", câu thành "2 ☐ 20" với đáp án "=". **Sai.**
  - Ngoài ra k=1 **luôn có đáp án "="** (cùng lỗi đoán được như `g4Frac` k=4 ở lớp 4).
- **`g5Round` (`math.js:843-844`)**
  - `Math.round(n*f)/f` với n = i/1000. Ví dụ 1,005 → 1 (đúng là 1,01), 1,255 → 1,25. Sai ở **568/198.000** trường hợp f = 10 và 100, dồn vào đúng các số có chữ số 5 ở vị trí cần làm tròn, là chỗ bé cần luyện nhất.
  - Thêm câu vô nghĩa: n = 12,5 mà hỏi "làm tròn đến hàng phần trăm", khi đó floor = ceil = đáp án.

**Đối chiếu từng yêu cầu**

| Mã | Đang có | Đánh giá |
|---|---|---|
| N1, N2 ôn số tự nhiên, bốn bước | Không có trong `MATH5` | **Thiếu.** Không có bài bốn bước. `g5Word` chỉ một bước hoặc hai bước |
| F1–F3 phân số | Không có | **Thiếu hẳn.** Phân số chỉ ở `MATH4`. Cộng trừ "mẫu chung là tích hai mẫu" (mới ở lớp 5) chưa có |
| F4 phân số thập phân, hỗn số | `g5DecFrac` ×2 (`math.js:830-835`) | Tốt. k=0 có thể ra nhiễu "0" khi n/(p·10) làm tròn về 0 (p = 1000, n nhỏ). k=2 hỗn số mẫu 2–5 là bài SGK (KNTT Bài 7, CD Bài 11), đúng |
| D1 đọc, viết | `g5Read` ×2 (`math.js:821-825`) | Tốt. Nhiễu đảo chữ số, ±1 phần nguyên, thêm 0. Kiểu đọc lẫn: 5,05 đọc "năm phẩy không năm" nhưng 5,034 đọc "năm phẩy không ba bốn". **Cần đối chiếu SGK** (thường đọc phần thập phân như số: "không trăm ba mươi tư") |
| D2 hàng | `g5Place` (`math.js:826-829`) | Tốt (chục → phần nghìn). Chỉ chữ, không có bảng hàng |
| D3 số đo bằng số thập phân | Không có | **Thiếu** (cả ba bộ đều có bài riêng, ví dụ 3 m 25 cm = 3,25 m; 2 kg 50 g = 2,05 kg) |
| D4 so sánh, sắp xếp ≤ 4 số | `g5Cmp` (`math.js:836-842`); `tOrder` 4 số (`math.js:1941-1942`) | k=2 trộn phần mười và phần trăm, chạm được kiểu longer-is-larger. **Không có câu cố ý** theo shorter-is-larger hay theo số 0 (4,08 với 4,8). Lỗi k=1 ở trên |
| D5 làm tròn | `g5Round` | Đúng phạm vi, lỗi số thực ở trên |
| C1 cộng trừ | `g5AddSub` ×2 (`math.js:845-846`); `tBlank` (`math.js:1946-1948`) | Có nhiễu thẳng hàng phải (`a+b/10`). `tBlank` với b = 0,5 cho nhiễu `|b−1|` = 0,5 **trùng đáp án** (hai thẻ "0,5") |
| C2 nhân (a,b và 0,ab) | `g5Mul` k=0, k=1 (`math.js:847-849`) | Đúng phạm vi. Thiếu thừa số dạng 0,ab (0,25; 0,75). Không có câu "nhân với số bé hơn 1 thì nhỏ đi" |
| C3 chia | `g5Div` (`math.js:850-853`) | Có ba dạng (số thập phân : số tự nhiên; số tự nhiên : số tự nhiên ra thập phân; chia cho 0,b). Thiếu số chia dạng a,b (ví dụ 7,5 : 2,5) |
| C4 tính chất | Không có | **Thiếu** (4,7 × 2,5 × 4; 3,6 × 99 + 3,6) |
| C5 nhân chia nhẩm | `g5Mental` | **Lỗi đáp án** ở trên |
| R1 tỉ số, % | `g5Ratio` ×2 (`math.js:856-860`) | Được. Biến tên `boys` nhưng hỏi bạn nữ (chỉ là tên biến). k=0 với b = 25, a = 5: nhiễu `${b-a}%` = 20% trùng đáp án, `opt` gộp nên còn 3 lựa chọn |
| R2 tổng – tỉ, hiệu – tỉ, %, giá trị % | `g5SumRatio` (`math.js:865-867`); `g5Percent` ×2 (`math.js:861-864`); `tMatch` % (`math.js:1943-1945`) | Câu nhiễu tốt. **Không có sơ đồ đoạn thẳng.** **`g5Percent` k=1 vượt cấp** ("tìm số biết p% của nó", không có trong R2) |
| R3 tỉ lệ bản đồ | `g5Scale` (`math.js:868-870`) | Chỉ một chiều (bản đồ → thật). Không có chiều ngược (thật → bản đồ), không có bản đồ để đo bằng thước |
| R4 máy tính cầm tay | Không có | Thiếu. Ưu tiên thấp |
| H1 nhận biết hình | Không có | **Thiếu.** Không có câu nào cho tam giác nhọn, vuông, tù, đều, hay nhận biết hình thang, đường tròn bằng hình |
| H2 khai triển, hình trụ | Không có | **Thiếu** |
| H3–H5 vẽ | Không có | **Thiếu** (vẽ trên lưới ô, đường cao, compa) |
| M1 ha, km² | `g5AreaUnit` (`math.js:871-875`) | Có. CT chỉ yêu cầu "nhận biết", nên câu đổi đơn vị là vừa đủ |
| M2, M3 thể tích, cm³–m³ | `g5VolUnit` (`math.js:876-880`) | Có đổi đơn vị, dm³ = lít. **Không có biểu tượng thể tích** (xếp khối) |
| M4 vận tốc | `g5Speed` ×2 (`math.js:904-907`) | Ba dạng v, s, t, nhiễu tốt (s × t, s + t). **Thiếu m/s**, thiếu thời gian tính bằng phút (45 phút = 0,75 giờ), thiếu "xe nào nhanh hơn" |
| M6 số đo thời gian | `g5TimeOp` ×2 (`math.js:898-903`) | Có cộng, trừ, nhân, đổi giờ thập phân. Thiếu chia (có ở cả ba bộ) |
| M7 diện tích tam giác, hình thang, hình tròn, hộp | `g5Tri`, `g5Trap`, `g5Circle` ×2, `g5Box` ×2 (`math.js:881-897`) | Đúng phạm vi, nhiễu tốt. **Toàn chữ, không có hình nào** (không có đáy, đường cao vẽ ra, không có hình tam giác tù với đường cao nằm ngoài) |
| M8 ước lượng thể tích | Không có | **Thiếu** |
| T1, T2 quạt tròn | `g5Pie` (`math.js:908-914`) | Hình thật (CSS `conic-gradient`, Safari ≥ 12.1). Chỉ có **đọc**. Thiếu "sắp xếp số liệu vào biểu đồ", thiếu chọn cách biểu diễn. Chỉ 6 bộ số, một chủ đề (thể thao) |
| X1 tỉ số lặp lại | `g5Prob` (`math.js:915-917`) | Đúng dạng CT. Chỉ đọc số đã cho, **không có thí nghiệm thật**. Tiếng Anh "mặt sấp" = *tails*, trong khi `G3_CHANCE` (`math.js:637`) dịch "Mặt sấp" = *Heads*: **không nhất quán** |
| N2 quan hệ phụ thuộc | `g5Word` k=0 (rút về đơn vị), k=1 (người – ngày) (`math.js:918-921`) | k=0 đúng. **k=1 là tỉ lệ nghịch**, CT ghi "phụ thuộc trực tiếp". Cần đối chiếu CD Bài 9; nếu SGK không có thì dời |
| Trải nghiệm: lãi, lỗ, tiết kiệm | Không có | Thiếu. Hợp với 🏪 Chợ quê |

**Trò Đóng vai ở lớp 5**
- 🌉 `numline.js:23,44-48`: lớp 5 là mode `dec`, tốt nhất trong các trò.
  - Có phần trăm, phân số mẫu 4, 5, 10 và số thập phân trên cùng tia 0–1, cùng tia 0–2 (đúng gợi ý của Cutter-Lin).
  - Thiếu phần nghìn, thiếu bài "phóng to" một đoạn 0,1, thiếu so sánh hai điểm.
  - Gợi ý khi sai là mốc 0,5 (`numline.js:123`).
- 🍕 `pizza.js:21,29-30`:
  - lớp 5 = `equiv` (phân số bằng nhau, nội dung lớp 4, đã ghi trong L4);
  - **phần trăm `pct` lại để lớp 6**, trong khi % là nội dung lớp 5. Lệch một lớp.
- 🐠 `aquarium.js:23,30-32`:
  - lớp 5 = `frac` (phân số của một số, lặp lại lớp 4);
  - **`ratio` (tỉ số a : b) để lớp 6–7**, trong khi tỉ số là lớp 5. Lệch một lớp.
- 🏡 `village.js:20,26`: lớp 5 vẫn là khối 100 000 … 1, giống hệt lớp 4. **Không có khối phần mười, phần trăm.**
- 🫙 `jar.js:19`: lớp 4–5 ghép hai phân số có tổng 1. Lớp 5 có thể ghép số thập phân có tổng 1 (0,35 + 0,65). ⭐ hiện ở lọ gom (`jar.js:75,107`).
- ⚖️ `balance.js:25,35`: lớp 3–5 = gam, bội 100 g. Lớp 5 có thể dùng kg thập phân (1,25 kg) để luyện D3.
- 🏎️ `race.js:28-29`: lớp ≥ 3 là cộng hai xúc xắc, không có nội dung lớp 5. Rất hợp để làm **vận tốc**.
- 🚂 `train.js:9`: lớp 5 có dãy số thập phân (0,5; 0,25…). Có.

**Phạt, sao, chia kỳ, cách xưng hô**
- `startMath` (`math.js:1952-1957`) không truyền `gentle`. `onWrong` rơi vào `sfx.bad(); Mascot.oops()` (`core.js:877-881`). `Grown.on()` bật từ lớp 4 (`core.js:594`) nhưng chỉ ẩn gấu, **âm báo sai vẫn kêu**. Nhánh `'teen'` đã có sẵn (`core.js:878-880`), chỉ cần truyền vào.
- Trò Đóng vai còn `sfx.bad()` khi sai ở lớp 5:
  - `pizza.js:83,92,107,119`;
  - `aquarium.js:111`;
  - `balance.js:134,206`;
  - `race.js:84`.
- Lời "Bé…" trong câu lớp 5: `math.js:1942` ("Bé chạm các số thập phân…"), `math.js:1948` ("Bé kéo số thích hợp…"). Thang gợi ý chung cũng có `core.js:895` ("Bé xem bàn tay…", "Bé chạm vào chỗ…") cho mọi lớp.
- Không có `term`/`order` trong `MATH5`. Phần trăm, thể tích, vận tốc ra ngay tháng 9.

### Inferences
- **Lỗi đúng/sai sửa ngay (không cần bằng chứng):** `g5Mental`, `g5Cmp` k=1, `g5Round` làm tròn bằng số nguyên, nhiễu trùng của `tBlank`, `g5Percent` k=1 vượt cấp.
- **Thiếu hình** ở đúng các chỗ CT bắt thao tác (H1–H5, M2, M8, T2) và chỗ bằng chứng mạnh nhất (bảng hàng và tia số cho số thập phân, sơ đồ cho tỉ số).
- 🍕 và 🐠 lệch một lớp: % và tỉ số nằm ở lớp 6–7, trong khi lớp 5 lặp lại nội dung lớp 4.

### Gaps
- Chưa chạy app để đo tỉ lệ ra câu thật (`smartPick` và `safe4` có thể làm lệch).
- Chưa đối chiếu SGK về cách đọc số thập phân có chữ số 0 sau dấu phẩy, và về bài "quan hệ phụ thuộc" (CD Bài 9).
- Chưa kiểm `conic-gradient` trên iPad cũ nhất mà chủ dự án dùng.

## Câu 3 – 5–8 thay đổi giá trị nhất, thứ tự HK1/HK2, cách nối vào Chợ quê và bộ máy L4, đợt sửa nhỏ L5-0

### Takeaway
Làm theo thứ tự:
1. **L5-0:** sửa 3 lỗi đáp án sai, bỏ phạt, đổi lời "Bé".
2. Chia `term`/`order`: số thập phân ở HK1; thể tích, thời gian, vận tốc ở HK2.
3. **Số thập phân trên bảng hàng và tia số phóng to, câu nhiễu theo từng kiểu hiểu sai** (giá trị cao nhất).
4. Viết số đo bằng số thập phân với thước dây và cân.
5. Sơ đồ đoạn thẳng và thanh phần trăm cho tỉ số, tổng – tỉ, hiệu – tỉ, %, bản đồ.
6. Thể tích bằng xếp khối lập phương và gấp hình khai triển.
7. Hình có thật: các loại tam giác, đường cao, compa, hình tròn cắt quạt.
8. Vận tốc trên tia số kép ở 🏎️, thí nghiệm tung đồng xu, quạt tròn kéo số liệu, lãi lỗ ở Chợ quê.

Mọi thứ thêm vào 🏪 Chợ quê thành tầng lớp 5, dùng lại sơ đồ đoạn thẳng, lưới ô, thẻ bước, tia số, ê-ke và thước của L3/L4.

### Cited Findings
- Giới hạn CT:
  - nhân, chia với a,b và 0,ab;
  - sắp xếp ≤ 4 số;
  - làm tròn đến số tự nhiên, 1 hoặc 2 chữ số thập phân;
  - % chỉ có tính tỉ số % và tìm giá trị %;
  - quạt tròn không vẽ;
  - km/h và m/s;
  - ước lượng thể tích;
  - Nguồn: [CT 2018 Toán lớp 5](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-5.pdf)
- Thứ tự sách: [KNTT](https://vietjack.com/toan-5-kn/index.jsp), [Cánh Diều](https://vietjack.com/toan-5-cd/index.jsp), [CTST](https://vietjack.com/toan-5-ct/index.jsp)
- Bằng chứng từng mục (xem Câu 1):
  - Số thập phân: [Steinle & Stacey](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/backinfo/abstracts/ste2004b.htm), [Durkin & Rittle-Johnson](https://eric.ed.gov/?id=EJ955374), [Nuraydin 2022](https://www.uni-trier.de/fileadmin/fb1/prof/PSY/PAE/Team/Schneider/NuraydinEtAl2022_FractionGame.pdf)
  - Tỉ số: [WWC 90011](https://ies.ed.gov/ncee/wwc/Study/90011)
  - Thể tích: [Battista & Clements](https://researchconnect.suny.edu/en/publications/students-understanding-of-three-dimensional-rectangular-arrays-of/)
  - Vận tốc: [Bell 2008](https://radar.brookes.ac.uk/radar/file/39594868-090a-4c27-9067-82dabfed7fed/1/Bell2008RelationalThinking.pdf)

### Inferences

**Tám thay đổi giá trị nhất (kèm độ mạnh bằng chứng)**

1. **Số thập phân là số có độ lớn: bảng hàng, tia số phóng to, so sánh theo từng kiểu hiểu sai (HK1, cốt lõi).**
   - 🏡 Ngôi làng lớp 5 dùng khối 1 | 0,1 | 0,01 | 0,001 (thanh, tấm mỏng) thay cho khối 100 000, để "trả" giá 2,35.
   - 🌉 thêm bài "phóng to": chạm vào đoạn 0,3–0,4 thì đoạn đó mở ra 10 vạch. Thêm phần nghìn. Thêm bài "đặt hai số rồi nói số nào lớn hơn".
   - Câu so sánh cố ý: 0,35 với 0,8; 0,4 với 0,45; 4,08 với 4,8; 0,5 với 0,50.
   - Sai thì hiện hai điểm trên tia số và một "lời giải của bạn Cáo" (sai) để chỉ chỗ nhầm.
   - Ôn cách quãng suốt năm, vì shorter-is-larger hay quay lại.
   - *Bằng chứng: Vừa đến Mạnh* (Steinle & Stacey, dọc, lớn; Durkin 2012 RCT nhỏ, có kết quả trái chiều; phản hồi trên tia số: Nuraydin).
2. **Chia kỳ và bỏ phạt.**
   - `MATH5` có `term`/`order`:
     - HK1 = phân số thập phân, hỗn số, cộng trừ phân số với mẫu chung là tích, số thập phân, số đo, làm tròn, ha, km², bốn phép tính;
     - HK2 = thể tích, hình khối, thời gian, vận tốc.
   - Mở cả hai kỳ: tỉ số, tổng – tỉ, hiệu – tỉ, bản đồ, %, tam giác, hình thang, hình tròn, quạt tròn, tỉ số lặp lại. Riêng % và quạt tròn chỉ mở sau khi đã có số thập phân.
   - `startMath` truyền `gentle: g>=4 ? 'teen'` (đúng quyết định L4). Bỏ `sfx.bad` trong 🍕 🐠 ⚖️ 🏎️.
   - *Bằng chứng: Vừa* và quy tắc chủ dự án.
3. **Viết số đo bằng số thập phân (D3) với thước dây, cân, bình đo (HK1).**
   - ⚖️ lớp 5 dùng kg thập phân: đặt 1 kg + 200 g + 50 g → "1,25 kg".
   - Thước dây 3 m 25 cm → 3,25 m. Có câu bẫy số 0: 2 kg 50 g = 2,05 kg, không phải 2,5 kg.
   - Nối thẳng với bảng hàng (m | dm | cm giống đơn vị | phần mười | phần trăm).
   - *Bằng chứng: khớp chương trình* (cả ba bộ có bài riêng). Lỗi số 0 cùng gốc với hiểu sai ở thay đổi 1.
4. **Tỉ số, tổng – tỉ, hiệu – tỉ, %, tỉ lệ bản đồ bằng sơ đồ đoạn thẳng và thanh phần trăm.**
   - Dùng lại sơ đồ đoạn thẳng của L4 (tổng – hiệu): mỗi phần là một ô bằng nhau, bé kéo số phần, rồi chia tổng.
   - Thanh phần trăm 0–100% chồng lên giá hàng ở Chợ quê. Mốc 50%, 25%, 10%, 1%. Bé ghép 35% = 25% + 10%.
   - Tỉ lệ bản đồ: thước ảo đo trên bản đồ làng, rồi đổi theo "1 cm ứng với …". Có cả chiều thật → bản đồ.
   - Câu nhiễu "cộng thay vì nhân". Bỏ dạng "tìm số biết p%".
   - *Bằng chứng: Mạnh* cho lược đồ kèm sơ đồ (SBI, WWC; lớp 7), *Vừa* cho bar model.
5. **Thể tích từ khối lập phương, rồi công thức; gấp hình khai triển; ước lượng (HK2).**
   - Bé xếp một lớp lập phương 1 cm³ trên đáy (dùng lại lưới ô), rồi chồng lớp. Hộp có thể xoay để thấy khối khuất.
   - Câu "cần bao nhiêu khối" trước khi có V = a × b × c.
   - Gấp hình khai triển thành hộp, hình lập phương, hình trụ. Chọn hình khai triển nào gấp được.
   - Diện tích xung quanh = "mở bốn mặt bên thành một hình chữ nhật" (chu vi đáy × cao).
   - Ước lượng: hộp phấn, thùng sữa, bể cá 🐠 (nối lít = dm³).
   - *Bằng chứng: Vừa* (Battista & Clements). CT bắt buộc M2, M8, H2.
6. **Hình lớp 5 có hình thật (mở cả hai kỳ).**
   - Phân loại tam giác nhọn, vuông, tù, đều bằng kéo thả, dùng lại thước đo góc và ê-ke ảo của L4.
   - Vẽ đường cao bằng ê-ke, cả trường hợp tam giác tù có đường cao nằm ngoài.
   - Vẽ hình thang, bình hành, thoi trên lưới ô (H3).
   - Compa ảo vẽ đường tròn theo r hoặc d (H5).
   - Diện tích tam giác = nửa hình chữ nhật (cắt ghép). Hình thang = ghép hai hình thành hình bình hành.
   - Hình tròn cắt 8 → 16 → 32 quạt xếp thành gần hình chữ nhật. Câu nhiễu lẫn r với d, lẫn C với S.
   - Đưa hình vào các câu `g5Tri`, `g5Trap`, `g5Circle`, `g5Box` (SVG nhỏ có ghi kích thước).
   - *Bằng chứng: Yếu* (tài liệu dạy học), nhưng CT bắt thao tác (H1–H5).
7. **Vận tốc ở 🏎️ (HK2).**
   - Lớp 5 đổi `race.js` từ cộng xúc xắc sang "đường đua có vạch km": xe chạy v km mỗi giờ, hiện tia số kép giờ – km.
   - Bé đoán xe tới đâu sau 1,5 giờ, sau 45 phút. Câu "xe nào nhanh hơn" khi cả s và t khác nhau.
   - Có m/s (người chạy, xe đạp). Trước đó là số đo thời gian (cộng, trừ, nhân, chia; giờ thập phân).
   - *Bằng chứng: Yếu đến Vừa* (đại lượng cường độ khó về khái niệm; vài giờ dạy giúp được).
8. **Thống kê, xác suất, tài chính bằng việc làm thật.**
   - Tung đồng xu hoặc xúc xắc ảo nhiều lần, bé gạch kiểm đếm, rồi viết tỉ số 2/5 (đúng ví dụ CT). Dùng lại Heo đất kiểm đếm của L4.
   - Kéo các phần % vào quạt tròn có sẵn (T2: không vẽ).
   - Chọn cách biểu diễn: bảng, cột hay quạt.
   - Sổ bán hàng Chợ quê: lãi, lỗ, tiết kiệm (đúng mục trải nghiệm của CT). Tiền chỉ là nội dung học, không là phần thưởng.
   - *Bằng chứng: khớp chương trình.*

**Lộ trình lớp 5 đề xuất** (bé tự đi theo tốc độ riêng; (*) là chủ đề lệch kỳ, mở ở cả hai kỳ)

*HK1 (tháng 9 – tháng 1):*
1. Ôn số tự nhiên, bài toán bốn bước; ôn phân số; cộng trừ phân số với mẫu chung là tích hai mẫu.
2. Phân số thập phân; hỗn số.
3. Số thập phân: hàng, đọc viết, bằng nhau, so sánh, sắp xếp ≤ 4 số, làm tròn (🏡 khối thập phân, 🌉 phóng to).
4. Viết số đo độ dài, khối lượng, diện tích bằng số thập phân (⚖️, thước dây); ha, km².
5. Cộng, trừ; nhân (× số tự nhiên → × a,b, 0,ab); chia (theo cùng thứ tự); nhân chia nhẩm với 10… và 0,1…; tính chất phép tính.
6. (*) Tỉ số; tổng – tỉ, hiệu – tỉ; tỉ lệ bản đồ; tam giác, hình thang, hình tròn; tỉ số lặp lại. Sau mục 5 mới mở tỉ số % và quạt tròn.

*HK2 (tháng 2 – tháng 5):*

7. (*) Tỉ số %, giá trị %, máy tính cầm tay, quạt tròn (nếu bé chưa làm ở HK1).
8. Thể tích (xếp khối), cm³, dm³, m³; hình khai triển; diện tích xung quanh, toàn phần; thể tích hộp, lập phương; ước lượng.
9. Số đo thời gian: cộng, trừ, nhân, chia.
10. Vận tốc, quãng đường, thời gian (🏎️).
11. Thu thập số liệu, chọn cách biểu diễn; thí nghiệm xác suất; lãi, lỗ ở Chợ quê.
12. Ôn cả năm; ôn số thập phân xen kẽ (vì hiểu sai hay quay lại).

**L5-0: sửa nhỏ, gộp vào đợt sửa chung (V0 / L4-0)**
1. **`g5Mental` (`math.js:854-855`):** tính bằng số nguyên (a lấy trăm lần rồi dịch dấu phẩy) hoặc định dạng 4 chữ số thập phân riêng cho bộ này. Không dùng `r3`/`dec` 3 chữ số. Nhiễu "dịch sai một hàng" tính cùng cách.
2. **`g5Cmp` k=1 (`math.js:839`):** a không được là số nguyên (bỏ bội 10). Trộn câu "=" với câu "≠" như 0,5 ☐ 0,05, để đáp án không luôn là "=".
3. **`g5Round` (`math.js:843-844`):** làm tròn bằng số nguyên (từ i = n × 1000). Bỏ câu có ít chữ số thập phân hơn hàng cần làm tròn. Thêm câu có chữ số 5 đúng chỗ.
4. **`g5Percent` k=1 (`math.js:863`):** bỏ khỏi lớp 5 (dời sang lớp 6). Thay bằng "tính tỉ số % của hai số" trong bối cảnh Chợ quê.
5. **`g5Word` k=1 (`math.js:920`):** đối chiếu CD Bài 9. Nếu SGK không có dạng ngược thì thay bằng rút về đơn vị thuận hoặc bài bốn bước.
6. **`tBlank` lớp 5 (`math.js:1947`):** tránh nhiễu `|b−1|` trùng đáp án khi b = 0,5. `g5Ratio` k=0 (`math.js:857`): lọc nhiễu trùng.
7. **`g5Prob` / `G3_CHANCE`:** thống nhất "mặt sấp/mặt ngửa" ↔ heads/tails (`math.js:637`, `math.js:916`).
8. **Thêm vào `MATH5`:**
   - bộ sinh viết số đo bằng số thập phân (D3), có nhiễu số 0;
   - cộng trừ phân số với mẫu chung là tích (F3);
   - nhận biết loại tam giác (H1);
   - m/s và thời gian tính bằng phút trong `g5Speed`;
   - chia số đo thời gian trong `g5TimeOp`;
   - thừa số dạng 0,ab trong `g5Mul`;
   - so sánh cố ý theo kiểu shorter-is-larger và theo số 0 trong `g5Cmp`.
9. **`startMath` (`math.js:1952`)** truyền `gentle` `'teen'` cho lớp ≥ 4. Bỏ `sfx.bad` ở lớp 5 trong `pizza.js:83,92,107,119`, `aquarium.js:111`, `balance.js:134,206`, `race.js:84`. 🫙 ẩn ⭐ (`jar.js:75,107`).
10. **Lời trung tính** cho lớp 4–5: `math.js:1942`, `math.js:1948` ("Chạm các số theo thứ tự từ bé đến lớn", "Kéo số thích hợp vào ô trống"). Thang gợi ý `core.js:895` đổi lời khi `Grown.on()`.
11. **Lệch lớp trong trò Đóng vai:**
    - 🍕 `piMode` lớp 5 = `pct` (phần trăm), `equiv` về lớp 4 (đã ghi ở L4) (`pizza.js:21`);
    - 🐠 lớp 5 có `ratio` (`aquarium.js:23`);
    - 🏡 lớp 5 có khối thập phân (`village.js:26`). Việc này lớn hơn, có thể để L5-1.
12. **Test `grade5-l5-0`:**
    - 2.000 câu `g5Mental`: đáp án bằng kết quả tính bằng số nguyên;
    - `g5Round` khớp làm tròn số nguyên trên toàn miền;
    - không có câu "x ☐ x0" với x nguyên;
    - mọi câu có ≥ 3 lựa chọn khác giá trị;
    - không có "biết p% của một số" ở lớp 5;
    - chọn sai ở lớp 5 không gọi `sfx.bad`;
    - không có chữ "Bé" trong câu lớp 5.

**Nối với Chợ quê và bộ máy L4**
- **Chợ quê tầng lớp 5:**
  - cân hàng kg thập phân (D3);
  - bảng giá giảm %, thanh phần trăm;
  - sổ lãi, lỗ, tiết kiệm;
  - bản đồ chợ và làng có tỉ lệ (thước ảo);
  - thùng hàng xếp khối (thể tích), thùng nước (lít = dm³);
  - quạt tròn "hàng bán chạy";
  - xe chở hàng đi chợ (vận tốc, giờ đến).
- **Dạng bài dùng chung:**
  - sơ đồ đoạn thẳng (L2-2/L3/L4) cho tổng – tỉ, hiệu – tỉ;
  - lưới ô (L3/L4) cho đáy khối lập phương, vẽ hình thang, bình hành, thoi;
  - thước đo góc và ê-ke ảo (L4) cho loại tam giác và đường cao;
  - thẻ bước (L4) cho chia số thập phân (dịch dấu phẩy ở số chia và số bị chia);
  - tia số 🌉 thêm phóng to và phần nghìn;
  - Heo đất kiểm đếm (L4) cho tỉ số lặp lại.
  - **Dạng mới:** xếp khối 3D (lớp, xoay), gấp hình khai triển, compa ảo, tia số kép giờ – km, kéo phần vào quạt tròn.
- **Thứ tự làm:**
  - L5-0 gộp vào V0 cùng L2-0, L3-0, L4-0.
  - L5-1 (HK1 số thập phân, Chợ quê) làm sau L4-9, vì cần sơ đồ đoạn thẳng, thước ảo, thẻ bước chạy ổn ở lớp 4.
  - L5-2 (HK2 thể tích, vận tốc) làm sau L5-1.

### Gaps
- Chưa thử với trẻ thật (app chưa có người dùng thật).
- Chưa ước lượng công làm. Xếp khối 3D và gấp hình khai triển là dạng mới nặng nhất; cần thử trên iPad cũ (bộ nhớ canvas, cảm ứng) và điện thoại dọc.
- Chủ dự án cần quyết:
  - giữ hay dời `g5Word` k=1 (tỉ lệ nghịch);
  - có làm máy tính cầm tay ảo (R4) không;
  - % và tỉ số mở từ HK1 (theo Cánh Diều) hay chỉ HK2.
