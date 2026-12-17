# Toán lớp 6: trẻ 11–12 tuổi qua cửa tiểu học → THCS thế nào, app Bé Học Vui cần đổi gì

(Ghi chú nghiên cứu, 2026-12-18. Phần kiểm tra app chỉ đọc mã, không sửa file nào của repo. `file:dòng` lấy từ nhánh `feat/them-noi-dung` lúc ghi. Bộ sinh câu đã **chạy thật bằng node**: 29 hàm của `MATH[6]`, mỗi hàm 20.000–50.000 câu, cộng quét toàn miền cho bài làm tròn. Script tạm ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g6/` (`load.js` nạp `js/math.js` tới trước `MATH_TASKS`, `audit.js`, `t2.js`, `t3.js`). Không nhắc lại nguồn đã có trong ghi chú lớp 2–5 (Siegler, Fraction Face-Off, Steinle & Stacey, SBI/WWC 90011, Durkin & Rittle-Johnson…), chỉ dẫn lại khi cần.)

## Câu 0 – Yêu cầu cần đạt Toán lớp 6 (GDPT 2018) và thứ tự HK1/HK2 của ba bộ sách

### Takeaway
Đã chép nguyên văn bảng yêu cầu lớp 6 (bản đăng lại của CT 2018 trên hoatieu.vn). Mọi mục đề bài nêu đều thuộc lớp 6. Những điểm app phải theo, nhiều điểm app đang thiếu:
1. **Có "chữ số La Mã từ 1 đến 30"** và **"phép chia có dư, định lí về phép chia có dư"** ở lớp 6.
2. **ƯCLN, BCNN "của hai hoặc ba số"**, và CT gắn thẳng chúng với **phân số tối giản** và **cộng, trừ phân số bằng ƯCLN/BCNN**. Đây là ràng buộc thứ tự: chia hết đi trước phân số.
3. **Số nguyên:** có "ý nghĩa của số nguyên âm trong bài toán thực tiễn", **ước và bội trong tập số nguyên**, "tính lỗ lãi khi buôn bán".
4. **Phân số:** tử hoặc mẫu là số nguyên âm, hai tính chất cơ bản, số đối, **hỗn số dương**. Có cả "tính giá trị phân số của một số" và "**một số biết giá trị phân số của số đó**".
5. **Số thập phân:** số thập phân âm, số đối, ước lượng và làm tròn. **Tỉ số %** có đủ ba dạng, **kể cả "tìm một số biết giá trị phần trăm của số đó"** (dạng đã bỏ khỏi lớp 5). Ví dụ thực tiễn: lãi suất tín dụng.
6. **Hình học trực quan:** tam giác đều, hình vuông, lục giác đều. Mô tả cạnh, góc, đường chéo. **Vẽ** tam giác đều, hình vuông, hình chữ nhật, hình thoi, hình bình hành bằng dụng cụ. **Ghép lục giác đều từ tam giác đều.** Chu vi, diện tích trong thực tiễn.
7. **Đối xứng:** nhận biết trục, tâm đối xứng, kể cả trên **hình ảnh 2 chiều của tự nhiên**. Có vai trò của đối xứng trong nghệ thuật, kiến trúc. Trải nghiệm: **gấp giấy** tạo hình đối xứng.
8. **Hình học phẳng:** điểm thuộc/không thuộc đường thẳng, tiên đề hai điểm, cắt nhau/song song, ba điểm thẳng hàng, điểm nằm giữa, tia, đoạn thẳng, trung điểm, góc (không có góc lõm), góc đặc biệt, số đo góc.
9. **Thống kê:** thu thập, phân loại, **tính hợp lí của dữ liệu**, đọc và **lựa chọn, biểu diễn** vào bảng, **biểu đồ tranh**, **cột/cột kép**. Tìm quy luật, nối với Lịch sử – Địa lí, KHTN.
10. **Xác suất:** mô hình xác suất trong trò chơi (đồng xu có hai khả năng). **Dùng phân số mô tả xác suất thực nghiệm "thông qua kiểm đếm số lần lặp lại".**
11. **Trải nghiệm tài chính:** tiết kiệm, vay vốn, **lỗ lãi, dư nợ, lãi suất**, trả tiền theo hoá đơn, tính tiền thừa, **ghi chép thu chi**.
12. **Không có ở lớp 6:** mặt phẳng toạ độ, phương trình chính thức (chỉ có "tìm x" trong SGK). Ghi chú ở mục Gaps.

**Thứ tự trong năm.** Ba bộ cùng một khung:
- **HK1:** số tự nhiên (tập hợp, lũy thừa, thứ tự phép tính) → chia hết, số nguyên tố, ƯCLN, BCNN → **số nguyên** → hình phẳng trong thực tiễn (tam giác đều … chu vi, diện tích).
- **HK2:** **phân số** (có số âm) → **số thập phân, tỉ số %** → điểm, đường thẳng, tia, đoạn thẳng, góc → xác suất thực nghiệm.

**Lệch kỳ giữa các bộ:**
- **Đối xứng:** KNTT và CD ở HK1, CTST ở HK2.
- **Thống kê:** CTST ở HK1, KNTT và CD ở HK2.

### Cited Findings
- **Yêu cầu cần đạt lớp 6, nguyên văn.** Nguồn: [hoatieu.vn – Chương trình GDPT môn Toán (bản đăng lại CT 2018, TT 32/2018)](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480). Mã ở đầu dòng do tôi đặt để dùng ở Câu 2.
  - **Số tự nhiên – tập hợp, thứ tự**
    - **N1** "Sử dụng được thuật ngữ tập hợp, phần tử thuộc (không thuộc) một tập hợp; sử dụng được cách cho tập hợp." "Nhận biết được tập hợp các số tự nhiên."
    - **N2** "Biểu diễn được số tự nhiên trong hệ thập phân." "**Biểu diễn được các số tự nhiên từ 1 đến 30 bằng cách sử dụng các chữ số La Mã.**"
    - **N3** "Nhận biết được (quan hệ) thứ tự trong tập hợp các số tự nhiên; so sánh được hai số tự nhiên cho trước."
  - **Số tự nhiên – phép tính, lũy thừa**
    - **N4** "Thực hiện được các phép tính: cộng, trừ, nhân, chia trong tập hợp số tự nhiên." "Vận dụng được các tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng trong tính toán."
    - **N5** "Thực hiện được phép tính luỹ thừa với số mũ tự nhiên; thực hiện được các phép nhân và phép chia hai luỹ thừa cùng cơ số với số mũ tự nhiên."
    - **N6** "Nhận biết được thứ tự thực hiện các phép tính." "Vận dụng được các tính chất của phép tính (kể cả phép tính luỹ thừa với số mũ tự nhiên) để tính nhẩm, tính nhanh một cách hợp lí."
    - **N7** Bài toán thực tiễn "(ví dụ: tính tiền mua sắm, tính lượng hàng mua được từ số tiền đã có,...)".
  - **Tính chia hết, số nguyên tố, ước chung, bội chung**
    - **D1** "Nhận biết được quan hệ chia hết, khái niệm ước và bội."
    - **D2** "Vận dụng được dấu hiệu chia hết cho 2, 5, 9, 3 để xác định một số đã cho có chia hết cho 2, 5, 9, 3 hay không."
    - **D3** "Nhận biết được khái niệm số nguyên tố, hợp số." "Thực hiện được việc phân tích một số tự nhiên lớn hơn 1 thành tích của các thừa số nguyên tố trong những trường hợp đơn giản."
    - **D4** "Xác định được ước chung, ước chung lớn nhất; xác định được bội chung, bội chung nhỏ nhất của **hai hoặc ba số** tự nhiên; nhận biết được **phân số tối giản**; thực hiện được **phép cộng, phép trừ phân số bằng cách sử dụng ước chung lớn nhất, bội chung nhỏ nhất**."
    - **D5** "**Nhận biết được phép chia có dư, định lí về phép chia có dư.**"
    - **D6** Vận dụng thực tiễn "(ví dụ: tính toán tiền hay lượng hàng hoá khi mua sắm, xác định số đồ vật cần thiết để sắp xếp chúng theo những quy tắc cho trước,...)".
  - **Số nguyên**
    - **Z1** "Nhận biết được số nguyên âm, tập hợp các số nguyên." "Biểu diễn được số nguyên trên trục số." "Nhận biết được số đối của một số nguyên."
    - **Z2** "Nhận biết được thứ tự trong tập hợp các số nguyên. So sánh được hai số nguyên cho trước."
    - **Z3** "**Nhận biết được ý nghĩa của số nguyên âm trong một số bài toán thực tiễn.**"
    - **Z4** "Thực hiện được các phép tính: cộng, trừ, nhân, chia (chia hết) trong tập hợp các số nguyên." Tính chất phép tính và "quy tắc dấu ngoặc trong tập hợp các số nguyên trong tính toán (tính viết và tính nhẩm, tính nhanh một cách hợp lí)."
    - **Z5** "Nhận biết được quan hệ chia hết, khái niệm **ước và bội trong tập hợp các số nguyên**."
    - **Z6** Thực tiễn "(ví dụ: **tính lỗ lãi khi buôn bán**,...)".
  - **Phân số**
    - **F1** "Nhận biết được phân số với tử số hoặc mẫu số là số nguyên âm." "Nhận biết được khái niệm hai phân số bằng nhau và nhận biết được quy tắc bằng nhau của hai phân số." "Nêu được hai tính chất cơ bản của phân số."
    - **F2** "So sánh được hai phân số cho trước." "Nhận biết được số đối của một phân số." "Nhận biết được **hỗn số dương**."
    - **F3** "Thực hiện được các phép tính cộng, trừ, nhân, chia với phân số." Tính chất phép tính và quy tắc dấu ngoặc với phân số.
    - **F4** "Tính được giá trị phân số của một số cho trước và tính được một số biết giá trị phân số của số đó."
    - **F5** Thực tiễn "(ví dụ: các bài toán liên quan đến chuyển động trong Vật lí,...)".
  - **Số thập phân, tỉ số %**
    - **S1** "Nhận biết được **số thập phân âm, số đối** của một số thập phân." "So sánh được hai số thập phân cho trước."
    - **S2** "Thực hiện được các phép tính cộng, trừ, nhân, chia với số thập phân." Tính chất phép tính và quy tắc dấu ngoặc.
    - **S3** "Thực hiện được **ước lượng và làm tròn** số thập phân."
    - **S4** "Tính được tỉ số và tỉ số phần trăm của hai đại lượng." "Tính được giá trị phần trăm của một số cho trước và **tính được một số biết giá trị phần trăm của số đó**."
    - **S5** Thực tiễn "(ví dụ: các bài toán liên quan đến **lãi suất tín dụng**, liên quan đến thành phần các chất trong Hoá học,...)".
  - **Hình học trực quan**
    - **H1** "Nhận dạng được tam giác đều, hình vuông, lục giác đều." "Mô tả được một số yếu tố cơ bản (cạnh, góc, đường chéo) của: tam giác đều (ví dụ: ba cạnh bằng nhau, ba góc bằng nhau); hình vuông (ví dụ: bốn cạnh bằng nhau, mỗi góc là góc vuông, hai đường chéo bằng nhau); lục giác đều (ví dụ: sáu cạnh bằng nhau, sáu góc bằng nhau, ba đường chéo chính bằng nhau)."
    - **H2** "**Vẽ được tam giác đều, hình vuông bằng dụng cụ học tập.**" "**Tạo lập được lục giác đều thông qua việc lắp ghép các tam giác đều.**"
    - **H3** "Mô tả được một số yếu tố cơ bản (cạnh, góc, đường chéo) của hình chữ nhật, hình thoi, hình bình hành, hình thang cân." "**Vẽ được hình chữ nhật, hình thoi, hình bình hành bằng các dụng cụ học tập.**"
    - **H4** Chu vi, diện tích "của một số đối tượng có dạng đặc biệt nói trên".
  - **Đối xứng**
    - **SY1** "Nhận biết được trục đối xứng của một hình phẳng." "Nhận biết được những hình phẳng trong tự nhiên có trục đối xứng (**khi quan sát trên hình ảnh 2 chiều**)."
    - **SY2** "Nhận biết được tâm đối xứng của một hình phẳng." Hình trong thế giới tự nhiên có tâm đối xứng (trên hình ảnh 2 chiều).
    - **SY3** "Nhận biết được tính đối xứng trong Toán học, tự nhiên, nghệ thuật, kiến trúc, công nghệ chế tạo,..." "Nhận biết được vẻ đẹp của thế giới tự nhiên biểu hiện qua tính đối xứng (ví dụ: … thực vật, động vật …)."
  - **Hình học phẳng**
    - **G1** "điểm thuộc đường thẳng, điểm không thuộc đường thẳng; tiên đề về đường thẳng đi qua hai điểm phân biệt." "hai đường thẳng cắt nhau, song song." "ba điểm thẳng hàng, ba điểm không thẳng hàng." "điểm nằm giữa hai điểm." "Nhận biết được khái niệm tia."
    - **G2** "Nhận biết được khái niệm đoạn thẳng, trung điểm của đoạn thẳng, độ dài đoạn thẳng."
    - **G3** "Nhận biết được khái niệm góc, điểm trong của góc (không đề cập đến góc lõm)." "Nhận biết được các góc đặc biệt (góc vuông, góc nhọn, góc tù, góc bẹt)." "Nhận biết được khái niệm số đo góc."
    - Phần mềm (nếu có điều kiện): "vẽ hình và thiết kế đồ hoạ liên quan đến … hình đối xứng."
  - **Thống kê**
    - **T1** "Thực hiện được việc thu thập, phân loại dữ liệu theo các tiêu chí cho trước từ những nguồn: bảng biểu, kiến thức trong các môn học khác." "**Nhận biết được tính hợp lí của dữ liệu** theo các tiêu chí đơn giản."
    - **T2** "Đọc và mô tả thành thạo các dữ liệu ở dạng: bảng thống kê; **biểu đồ tranh**; biểu đồ dạng cột/cột kép." "**Lựa chọn và biểu diễn được** dữ liệu vào bảng, biểu đồ thích hợp …"
    - **T3** "Nhận ra được vấn đề hoặc quy luật đơn giản …" Giải quyết vấn đề đơn giản. Liên hệ "Lịch sử và Địa lí lớp 6, Khoa học tự nhiên lớp 6 … khí hậu, giá cả thị trường".
  - **Xác suất**
    - **X1** "Làm quen với mô hình xác suất trong một số trò chơi, thí nghiệm đơn giản (ví dụ: ở trò chơi tung đồng xu thì mô hình xác suất gồm hai khả năng ứng với mặt xuất hiện của đồng xu,...)."
    - **X2** "Sử dụng được phân số để mô tả xác suất (thực nghiệm) của khả năng xảy ra nhiều lần **thông qua kiểm đếm số lần lặp lại** của khả năng đó trong một số mô hình xác suất đơn giản."
  - **Thực hành – trải nghiệm**
    - Tài chính: "gửi tiền tiết kiệm và vay vốn ngân hàng; tính lỗ, lãi và dư nợ; thực hành tính lãi suất…"; "Trả số tiền đúng theo hoá đơn hoặc tính tiền thừa khi mua hàng; thực hành ghi chép thu nhập và chi tiêu…"
    - Nhiệt độ địa phương trong một tuần.
    - "gấp giấy tạo dựng các hình có trục đối xứng hoặc tâm đối xứng; sưu tầm các hình trong tự nhiên…"
    - Trồng cây thẳng hàng.
- **TT 101/2026** chỉ sửa kế hoạch giáo dục tiểu học và môn Ngoại ngữ, không sửa Toán. Dẫn lại từ ghi chú lớp 3–5: [hethongphapluat – TT 101/2026](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html). Trang hoatieu đặt tiêu đề "…môn Toán 2026" nhưng nội dung vẫn là CT 2018, không nêu thay đổi nào (theo kết quả đọc trang).
- **KNTT Toán 6** ([VietJack – Toán 6 KNTT](https://vietjack.com/toan-6-ket-noi/index.jsp)):
  - **Tập 1:**
    - Ch1 Tập hợp các số tự nhiên (B1–7, gồm B6 Lũy thừa, B7 Thứ tự thực hiện các phép tính).
    - Ch2 Tính chia hết (B8 Quan hệ chia hết, B9 Dấu hiệu chia hết, B10 Số nguyên tố, B11 ƯC – ƯCLN, B12 BC – BCNN).
    - Ch3 Số nguyên (B13–17, gồm B15 Quy tắc dấu ngoặc, B17 Phép chia hết, ước và bội của số nguyên).
    - Ch4 Một số hình phẳng trong thực tiễn (B18–20).
    - Ch5 Tính đối xứng (B21 trục, B22 tâm).
    - Trải nghiệm: GeoGebra, máy tính cầm tay.
  - **Tập 2:**
    - Ch6 Phân số (B23 Mở rộng phân số, B24 So sánh, hỗn số dương, B25–26 bốn phép tính, B27 Hai bài toán về phân số).
    - Ch7 Số thập phân (B28–31, gồm B30 Làm tròn và ước lượng, B31 Tỉ số và tỉ số %).
    - Ch8 Những hình học cơ bản (B32–37: điểm, đường thẳng, điểm nằm giữa, tia, đoạn thẳng, trung điểm, góc, số đo góc).
    - Ch9 Dữ liệu và xác suất thực nghiệm (B38–43: thu thập, biểu đồ tranh, cột, **cột kép**, kết quả có thể và sự kiện, xác suất thực nghiệm).
    - Trải nghiệm: "Kế hoạch chi tiêu cá nhân và gia đình".
- **CTST Toán 6** ([VietJack – Toán 6 CTST](https://vietjack.com/toan-6-chan-troi/index.jsp)):
  - **Tập 1:**
    - Ch1 Số tự nhiên (B1–14, gồm lũy thừa, thứ tự phép tính, chia hết, dấu hiệu 2, 5 và 3, 9, ước và bội, số nguyên tố, phân tích thừa số, ƯCLN, BCNN).
    - Ch2 Số nguyên (B1–5).
    - Ch3 Hình học trực quan và hình phẳng trong thực tiễn.
    - **Ch4 Một số yếu tố thống kê** (thu thập, bảng, biểu đồ tranh, cột, cột kép, nhiệt độ trong tuần).
  - **Tập 2:**
    - Ch5 Phân số (tử, mẫu là số nguyên; tính chất; so sánh; bốn phép tính; giá trị phân số của một số; hỗn số).
    - Ch6 Số thập phân (gồm làm tròn, ước lượng, tỉ số %, bài toán tỉ số %).
    - **Ch7 Hình học trực quan: đối xứng** (gồm "Vai trò của tính đối xứng trong thế giới tự nhiên").
    - Ch8 Hình học phẳng.
    - Ch9 Một số yếu tố xác suất.
- **Cánh Diều Toán 6** ([VietJack – Toán 6 Cánh Diều](https://vietjack.com/toan-6-canh-dieu/index.jsp)):
  - **Tập 1:**
    - Ch1 Số tự nhiên (B1–13).
    - Ch2 Số nguyên (B1–6).
    - Ch3 Hình học trực quan: tam giác đều … hình thang cân, **trục và tâm đối xứng, đối xứng trong thực tiễn**.
  - **Tập 2:**
    - **Ch4 Thống kê và xác suất** (cột kép, mô hình xác suất, xác suất thực nghiệm).
    - Ch5 Phân số và số thập phân (B1–10, gồm ước lượng, làm tròn, tỉ số, tỉ số %, hai bài toán về phân số; trải nghiệm BMI).
    - Ch6 Hình học phẳng (điểm, đường thẳng, cắt nhau – song song, đoạn thẳng, tia, góc).

### Inferences
- **Lộ trình chung (coi Tập 1 ≈ HK1, Tập 2 ≈ HK2):**
  - **HK1:** tập hợp → phép tính, lũy thừa → thứ tự thực hiện phép tính → chia hết, dấu hiệu 2, 5, 3, 9 → ước, bội, số nguyên tố, phân tích thừa số → ƯCLN, BCNN → số nguyên (trục số, so sánh, cộng, trừ, dấu ngoặc, nhân, chia hết, ước và bội trong ℤ) → tam giác đều … hình thang cân, chu vi, diện tích.
  - **HK2:** phân số (âm, bằng nhau, so sánh, hỗn số dương, bốn phép tính, hai bài toán về phân số) → số thập phân (âm, phép tính, làm tròn, ước lượng, tỉ số %) → điểm, đường thẳng, tia, đoạn thẳng, trung điểm, góc → xác suất thực nghiệm.
  - **Mở cả hai kỳ:** đối xứng và thống kê (bảng, tranh, cột kép).
- **Ràng buộc cứng về thứ tự:**
  - Lũy thừa đi trước thứ tự thực hiện phép tính và phân tích ra thừa số nguyên tố.
  - Số nguyên tố đi trước ƯCLN và BCNN, và hai thứ này đi trước cộng phân số. CT ghi điều này ngay trong D4.
  - Số nguyên đi trước phân số âm và số thập phân âm.
  - Phân số và số thập phân đi trước tỉ số %.
  - Xác suất thực nghiệm (cần phân số) ở HK2 trong cả ba bộ.

### Gaps
- Bản CT dùng là bản đăng lại trên hoatieu.vn, không phải PDF Bộ ký. Công cụ đọc trang giới hạn 125 ký tự mỗi đoạn trích, nên vài dòng dài bị cắt thành nhiều đoạn liền nhau. Nội dung khớp mục lục ba bộ sách.
- Chưa xác minh bằng nguồn rằng mặt phẳng toạ độ thuộc lớp 8 (không phải lớp 6–7). Theo hiểu biết của tôi, CT 2018 đặt "mặt phẳng toạ độ" ở chủ đề Hàm số và đồ thị lớp 8, và bảng lớp 6 trên không có dòng nào về toạ độ. Cần mở bảng lớp 7–8 để chắc.
- Không có phân phối tiết, chỉ có thứ tự bài. Coi Tập 1 là HK1 là suy luận thông thường, không có văn bản xác nhận.

## Câu 1 – Bằng chứng: chuyển cấp, số âm, số nguyên tố, thứ tự phép tính, đối xứng, luyện xen kẽ

### Takeaway
1. **Có "dip" khi chuyển cấp nhưng nhỏ.**
   - Mỹ: điểm Toán giảm khoảng **0,15 SD** khi vào trường cấp hai (NYC). Alspaugh 1998 cũng thấy giảm, giảm nhiều hơn khi gộp nhiều trường tiểu học vào một trường.
   - Anh (nghiên cứu dọc TEDS, 753 em): **quỹ đạo lo âu và thành tích qua giai đoạn chuyển cấp** dự báo lo âu Toán lúc 18 tuổi, nhưng **hiệu ứng nhỏ**.
   - Tương quan lo âu – thành tích khoảng −0,27 ở tiểu học và −0,36 ở THCS (đọc qua tóm tắt).
   - Ý nghĩa cho app: lớp 6 cần **cầu nối ôn lại lớp 5** và một giọng điệu không đe doạ. Không cần "chương trình chống lo âu" riêng.
   - Bằng chứng: **Vừa** (dọc lớn, quan sát, không phải RCT).
2. **Số âm: trẻ lấy quy tắc số tự nhiên để hiểu số âm**, rồi phần đông mới chuyển sang mô hình đúng.
   - Bofferding 2014: phỏng vấn 61 em lớp 1 về giá trị, thứ tự và hướng của số âm.
   - **Mô hình hạt (chip) "gãy" ở phép trừ** (Vig, Murray & Star 2014). Không mô hình nào phủ hết, nên cần **hai mô hình bổ sung nhau**:
     - **cặp số đối triệt tiêu** (chip/zero pair) cho cộng;
     - **trục số có hướng** cho thứ tự và trừ.
   - Bằng chứng: **Vừa** (nghiên cứu nhận thức và phân tích lý thuyết, không có RCT so sánh mô hình).
3. **Số nguyên tố và phân tích thừa số:** ngay cả giáo viên tương lai cũng **ít dùng tính duy nhất của phân tích thừa số** để suy ra ước, mà **chia thử**. Họ còn tin "số hợp số lớn phải có ước nguyên tố nhỏ" (Zazkis & Campbell 1996a, 1996b). Có báo cáo rằng chuỗi bài khám phá quan hệ phân tích – ước cải thiện được việc này. Bằng chứng: **Vừa** (định tính, người lớn).
4. **Thứ tự thực hiện phép tính:**
   - Chỉ **16% người lớn** hiểu đủ. Gần **50%** hiểu acronym (PEMDAS/BODMAS) **theo nghĩa đen**, hoặc làm sai trái-sang-phải.
   - **Thói quen làm từ trái sang phải dù trái quy ước dự báo ngược mức sẵn sàng học đại số.**
   - Lỗi điển hình: nhân trước chia dù chia đứng trước; cộng trước trừ.
   - Bằng chứng: **Vừa**.
5. **Đối xứng:**
   - Lỗi phổ biến nhất là **coi đường chéo của hình bình hành và hình chữ nhật không vuông là trục đối xứng**.
   - Lẫn trục với tâm đối xứng.
   - Học sinh lớp 8 chỉ đúng khi hình không chạm trục. Hình cắt qua trục thì sai nhiều.
   - Gợi ý sửa: quay lại định nghĩa "gấp/lật".
   - Bằng chứng: **Yếu đến Vừa** (tài liệu giáo viên, một nghiên cứu Thổ Nhĩ Kỳ).
6. **Luyện xen kẽ và giãn cách:** RCT theo lớp, **787 học sinh lớp 7** (54 lớp). Cùng bộ bài nhưng xếp **xen kẽ** thì điểm kiểm tra bất ngờ sau ít nhất một tháng là **61% so với 38%, d = 0,83**. WWC xếp "hiệu quả dương, có ý nghĩa". Bằng chứng: **Mạnh**, đúng tuổi.

### Cited Findings
- **Chuyển cấp, thành tích:**
  - Alspaugh 1998 (*J. Educational Research* 92(1)): giảm thành tích có ý nghĩa khi vào trường cấp hai bắt đầu từ lớp 6, so với trường K–8. Giảm nhiều hơn khi nhiều trường tiểu học dồn vào một trường. Thiết kế ex post facto, 3 nhóm × 16 học khu ở Missouri. Nguồn: [IES REL West – Ask A REL](https://ies.ed.gov/ncee/edlabs/regions/west/Ask/Details/53); [chỉ mục bài báo](https://acnpsearch.tweb-dev.unibo.it/singlejournalindex/59682035) (qua tóm tắt tìm kiếm)
  - Rockoff & Lockwood (NYC): khoảng **0,15 SD** giảm ở Toán và tiếng Anh khi vào middle school — [Rockoff & Lockwood, JPubE (bản thảo)](https://www0.gsb.columbia.edu/cfusion/faculty/jrockoff/papers/Rockoff%20Lockwood%20JPubE%202nd%20Revision%20June%202010.pdf) (số liệu qua tóm tắt tìm kiếm)
- **Chuyển cấp, lo âu:**
  - Field, Evans, Bloniewski & Kovas 2019 (*Royal Society Open Science*): TEDS, 753 em. Thành tích, lo âu và mức thay đổi qua chuyển cấp dự báo lo âu Toán lúc 18 tuổi. "the effects were small". Nguồn: [PMC6894589](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894589)
  - Evans, Gaysina & Field 2020: ALSPAC, 7–16 tuổi. Triệu chứng hướng nội và trí nhớ làm việc dự báo quỹ đạo thành tích qua chuyển cấp, hiệu ứng "very weak". Nguồn: [PMC7277270](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7277270/)
  - Tổng quan hệ thống 1990–2020 về chuyển cấp Toán và Khoa học — [Kaur, McLoughlin & Grimes 2022, IJ STEM Ed](https://link.springer.com/article/10.1186/s40594-022-00328-0)
  - r = −0,27 (tiểu học), −0,36 (THCS) giữa lo âu và thành tích: lấy qua tóm tắt tìm kiếm, **chưa xác định được bài gốc**. Theo trí nhớ của tôi là meta-analysis Namkung và cộng sự 2019; cần kiểm.
- **Số âm:**
  - Bofferding 2014 (*JRME* 45(2)): 61 em lớp 1. Ban đầu dựa vào "various combinations of whole-number principles", sau đó "a significant number of students later developed formal mental models". Nguồn: [NCTM JRME 45(2)](https://nctm.org/Publications/journal-for-research-in-mathematics-education/2014/Vol45/Issue2/Negative-Integer-Understanding_-Characterizing-First-Graders_-Mental-Models); [luận án Stanford](https://purl.stanford.edu/hk239ky7693)
  - Vig, Murray & Star 2014, "Model breaking points conceptualized" (*Educational Psychology Review*): phân tích chỗ gãy của mô hình chip với phép trừ số nguyên. "Breaking is inevitable", và tìm ra chỗ gãy giúp thấy ưu, nhược của mô hình. Nguồn: [Harvard DASH](https://dash.harvard.edu/bitstream/handle/1/11591712/STAR%20EPR%20Special%20Issue.pdf?sequence=1)
  - Không tìm được RCT so sánh trực tiếp mô hình chip với trục số cho trẻ 11–12 tuổi. Không đọc được bài Vlassis 2004 (mô hình cân).
- **Số nguyên tố:**
  - Zazkis & Campbell 1996b (*J. Mathematical Behavior* 15(2)): "if the concepts of prime and composite numbers have not been adequately constructed, this will likely inhibit any meaningful conceptualization of prime decomposition". Đa số giáo viên tương lai **chia thử** kể cả khi số đã ở dạng phân tích. Họ tin số hợp số lớn phải có ước nguyên tố nhỏ.
  - Zazkis & Campbell 1996a (*JRME* 27(5)): ít dùng tính duy nhất của phân tích thừa số.
  - Nguồn: [Springer (trích lại)](https://link.springer.com/article/10.1023/A:1023682216523); [Roscoe & Feldman 2016, NCTM RP](https://nctm.confex.com/nctm/2016RP/webprogram/Manuscript/Session42256/RoscoeFeldman2016.pdf); [Cambridge Maths Espresso 43](https://www.cambridgemaths.org/Images/espresso_43_factors_multiples_and_prime_numbers.pdf) (qua tóm tắt)
- **Thứ tự phép tính:**
  - Nghiên cứu 76 và 130 người lớn: chỉ 16% hiểu đủ; gần 50% có hiểu sai "literal" và "left-to-right" về acronym. Nhắc lại quy tắc giảm hiểu sai nhưng không giúp dùng tính kết hợp. Nguồn: [Univ. Portsmouth – Misconceptions of the order of operations and associativity use](https://researchportal.port.ac.uk/en/publications/misconceptions-of-the-order-of-operations-and-associativity-use/)
  - Ở nhiều nền văn hoá, học sinh làm từ trái sang phải dù trái quy ước. Việc này phản ánh hiểu sai về tính tương đương và "negatively predicts their later algebra readiness". Nguồn: [NSF PAR 10591633](https://par.nsf.gov/servlets/purl/10591633) (qua tóm tắt)
  - Tài liệu dạy học: acronym làm "nhân" có vẻ đứng trên "chia"; quy tắc đúng là nhân, chia ngang hàng, làm từ trái sang phải — [Wikipedia – Order of operations](https://Www.Wikipedia.org/wiki/PEMDAS); [onemathematicalcat](https://onemathematicalcat.org/algebra_book/online_problems/pemdasMistake.htm)
- **Đối xứng:**
  - Lỗi vẽ trục theo đường chéo hình bình hành; lẫn trục với tâm — [Virginia DOE](https://www.doe.virginia.gov/home/showpublisheddocument/75315/639027783720970000)
  - "any line that divides the area of a figure in half, like a diagonal of a non-square rectangle"; hình bình hành không phải hình thoi thì không có trục — [Illustrative Mathematics HS Geo 1.15](https://curriculum.illustrativemathematics.org/HS/teachers/2/1/15/index.html)
  - Köse 2012 (lớp 8, Thổ Nhĩ Kỳ): đúng khi hình không cắt trục, sai nhiều trong mọi trường hợp khác — [IEJEE](https://www.iejee.com/index.php/IEJEE/article/download/300/292)
- **Xen kẽ:**
  - Rohrer, Dedrick, Hartwig & Cheung 2020 (*J. Educational Psychology* 112(1)): 787 học sinh lớp 7, 54 lớp, 5 trường, RCT theo lớp. 61% so với 38%, d = 0,83 (KTC 95% ~0,68–0,97), độ trễ ≥ 1 tháng.
  - WWC: hiệu quả dương có ý nghĩa, chỉ số 62,17 so với 37,60.
  - Nguồn: [WWC Study 88770](https://ies.ed.gov/ncee/wwc/Study/88770); [Rohrer et al. (PDF 2019)](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf); [IES award](https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice)

### Inferences
- **Chuyển cấp:**
  - Hai tuần đầu "lớp 6" trong app nên là **cầu nối**: số tự nhiên, phân số, số thập phân của lớp 5 với giao diện mới, chưa vào số âm.
  - Giọng trung tính. Không đếm sao, không âm báo sai (đúng quy tắc chủ dự án).
  - Vì hiệu ứng lo âu nhỏ, đầu tư chính vẫn là **nội dung đúng và có hình**, không phải lời động viên.
- **Số âm, hai mô hình:**
  - (a) **Cặp số đối triệt tiêu:** 🫙 `jar.js` lớp 6+ đã có "hai số đối cộng lại bằng 0" (`jar.js:8,19`). Mở rộng thành hạt +/− cho phép cộng, với "thêm cặp 0" khi trừ.
  - (b) **Trục số có hướng:** 🌉 `numline.js` lớp 6 đã đặt số nguyên −10…10 (`numline.js:23,50`). Thêm "đi" trên trục: cộng là đi phải, trừ là quay đầu.
  - Ngữ cảnh thực của Z3: nhiệt độ, độ cao so với mực nước biển, lỗ lãi (Z6), tầng hầm.
- **Số nguyên tố:**
  - Dạy phân tích thừa số bằng **cây thừa số** (nhiều cây khác nhau cho cùng một kết quả, để thấy tính duy nhất).
  - Hỏi "36 = 2²·3², vậy 9 có phải là ước không?" để bé suy từ phân tích ra ước, không chia thử.
  - Có câu "91 có phải số nguyên tố?" để đánh vào niềm tin "hợp số phải có ước nhỏ".
- **Thứ tự phép tính:** câu cố ý có "chia trước nhân" (48 : 4 · 2) và "trừ trước cộng" (20 − 5 + 3). Sai thì hiện từng bước gạch chân.
- **Đối xứng:** gấp giấy ảo hoặc lật hình. Bé thử đường chéo hình chữ nhật, hình bình hành và thấy hai nửa không trùng. Ảnh 2D của lá, bướm, hoa, kiến trúc (SY1–SY3).
- **Luyện xen kẽ:**
  - App đã trộn chủ đề ngẫu nhiên và có ôn cách quãng 1/3/7 ngày (`review.js:3-6`). Đây là điểm mạnh nên giữ.
  - Nhưng việc trộn hiện chưa theo kỳ: phân số âm ra ngay tháng 9. Nên **xen kẽ trong phạm vi những gì đã học tới kỳ đó**.

### Gaps
- Không tìm được nghiên cứu Việt Nam đọc được về khó khăn số nguyên lớp 6 (bài trên vjol chỉ tải về dạng PDF nhị phân, không đọc được).
- Không có RCT so sánh mô hình chip với trục số, chưa đọc Vlassis 2004.
- Không tìm riêng được nghiên cứu về phép tính phân số có số âm ở lớp 6.
- Chưa tìm nguồn về tư duy đại số sớm (dấu bằng; Knuth và cộng sự 2006). Chỉ có nguồn NSF nói thói quen trái-sang-phải gắn với hiểu sai về tương đương.
- Nhiều số liệu lấy qua tóm tắt tìm kiếm, chưa đọc toàn văn (Alspaugh, Rockoff, Zazkis).

## Câu 2 – App đang có gì cho Toán lớp 6: thiếu, lỗi đáp án, câu nhiễu hỏng, phạt, trò Đóng vai (kiểm tra mã, đã chạy node)

### Takeaway
`MATH[6]` (`math.js:1816-1823`) có 29 hàm: 23 trong `MATH6` (`math.js:1025`) và 6 hàm nội tuyến. Tất cả là câu trắc nghiệm chữ. **Không có `MATH_TASKS[6]`**, nên lớp 6 không có bài kéo thả, xếp thứ tự hay nối nào.

Chạy 20.000 câu mỗi hàm, cộng quét toàn miền:
1. **Chỉ có một lỗi ra đáp án sai:** `g6Dec` k=1 làm tròn bằng số thực, **cùng lỗi với `g5Round`**.
   - Sai ở **568/297.000** điểm của miền, tất cả ở "làm tròn đến hàng phần trăm" với chữ số 5 đứng sau. Ví dụ 1,005 → 1 thay vì 1,01; 2,135 → 2,13.
   - Tính riêng các số có chữ số 5 ở hàng phần nghìn: 568/9.900 = **5,7%** sai. Đây đúng là loại câu bé cần luyện nhất.
2. **Không có câu "hai đáp án đúng"** (đã so giá trị số của mọi lựa chọn). Không có câu thiếu đáp án đúng trong danh sách lựa chọn.
3. **Nhiều câu nhiễu vô nghĩa, câu luôn cùng đáp án, đề không tự nhiên:**
   - Hỗn số có lựa chọn "2 4/1", "5 7/1" (khoảng 7% số câu `g6Frac`, gần một nửa số câu hỗn số).
   - "Số … là số nguyên tố hay hợp số?" **luôn là "Hợp số"**.
   - Hàm "Cộng phân số khác mẫu" ra hai mẫu bằng nhau ở 12,4% số câu.
   - ƯCLN, BCNN của hai số bằng nhau (12,6% và 9,3%).
   - Phân số đề bài có giá trị nguyên, kiểu "−2/2 : (−4/4)" (15% số câu `g6Frac`).
4. **Thiếu cả mảng CT** (Câu 2 bảng dưới):
   - La Mã 1–30, chia có dư, ƯCLN/BCNN của ba số, cộng phân số bằng BCNN, ước và bội trong ℤ;
   - **tìm một số biết giá trị %**;
   - số thập phân âm (so sánh, nhân, chia);
   - **thứ tự phép tính "chia trước nhân"**;
   - biểu đồ tranh, **biểu đồ cột kép thật** (hiện chỉ có bảng);
   - vẽ hình, ghép lục giác;
   - đối xứng **có hình**; tia, điểm thẳng hàng;
   - thí nghiệm xác suất thật; tài chính.
5. **Không có hình nào** ở các mục CT bắt nhìn hoặc thao tác (H2, H3, SY1–SY3, G1–G3, T2).
6. **Không chia kỳ** (không có `term`/`order` trong `grade.js`). Phân số âm, góc, xác suất ra ngay từ đầu năm.
7. **Phạt:** `startMath` (`math.js:1952-1957`) không truyền `gentle`, nên lớp 6 sai vẫn kêu `sfx.bad()` và gấu buồn `Mascot.oops()` (`core.js:881`).
   - Nhánh `'teen'` đã có (`core.js:878-880`) và Tiếng Anh đã dùng (`english.js:2555`).
   - Trò Đóng vai lớp 6 còn `sfx.bad`.
   - Gợi ý `teen` đọc `target.why`, nhưng câu Toán chỉ có `ex`, và `ex` chỉ hiện **khi đúng** (`grade.js:63`). Vì vậy bật `teen` cho Toán thì bé chỉ thấy "Chưa khớp – xem gợi ý nhé." mà không có gợi ý nào.
8. **Lời "Bé":** câu lớp 6 trong `math.js` không có chữ "Bé". Nhưng thang gợi ý `core.js:895` ("Bé xem bàn tay…") và lời trong các trò Đóng vai lớp 6 vẫn gọi "bé".

### Cited Findings (mã nguồn của app; số liệu từ script node trong scratchpad)

**Lỗi đáp án sai**
- **`g6Dec` k=1 (`math.js:978-979`)**
  - Mã: `r=Math.round(n*f)/f` với `n=randInt(1000,99999)/1000`.
  - Quét toàn miền × f ∈ {10, 100, 1}: **568 sai, chỉ ở f = 100**. Ví dụ "1.005 f=100 app=1 đúng=1.01", "1.255 → app 1.25, đúng 1.26".
  - Tỉ lệ trong các số có chữ số 5 ở hàng phần nghìn: 568/9.900.
  - Câu nhiễu `Math.floor(n*f)/f`, `Math.ceil(n*f)/f` cũng tính bằng số thực.
  - Khi n có ít chữ số thập phân hơn hàng cần làm tròn (ví dụ 12,5 làm tròn đến hàng phần trăm), floor = ceil = đáp án. Câu vẫn đủ lựa chọn nhờ `r±1/f`, nhưng là câu vô nghĩa.

**Câu nhiễu, đề và phân bố đáp án (không sai đáp án nhưng nên sửa)**

| Hàm | `math.js` | Phát hiện (đã chạy) |
|---|---|---|
| `g6Set` | 927-931 | k=3 là một câu cố định ("ℕ* là gì?"), chiếm 25% câu của hàm. k=0, k=2 dễ đoán (n phần tử ↔ x < n). Không có tập con, không có phần tử thuộc/không thuộc dạng mô tả tính chất ngoài k=1 |
| `g6Pow` | 933-937 | Đúng. Nhiễu "5⁴⁰" (`M*n`) và "1³" quá xa, không theo lỗi thật (lỗi thật là nhân cơ số với số mũ, ví dụ 3² = 6, thì đã có ở k=0) |
| `g6Order` | 939-941 | Chỉ 3 khuôn: `a + b²·c`, `d·(a+b) − c`, `{100 − [a·(x+b−b)]}`. Khuôn thứ ba luôn có `(x+b) − b = x`, tầm thường. **Không có câu chia – nhân, trừ – cộng cùng cấp** (lỗi PEMDAS trái-sang-phải). Hàm nội tuyến `a + b × c` (`math.js:1822`) lặp lại cùng ý |
| `g6Div` | 943-947 | Đúng (vòng lặp bảo đảm đúng một số chia hết). k=2 chỉ hỏi chia hết cho 9, bỏ trường hợp * = 0 hoặc 9 (`ok.length!==1`). Không có dấu hiệu "chia hết cho cả 2 và 5", "cho 3 nhưng không cho 9", tính chất chia hết của tổng |
| `g6Prime` | 949-954 | **k=3 luôn có đáp án "Hợp số"** (danh sách `[9,15,21,25,27,33,35,49,51,57,91]` toàn hợp số; 25% câu của hàm). k=2 là câu cố định "số nguyên tố nhỏ nhất" (25%). 25% câu chỉ có 3 lựa chọn. Có 91 = 7·13 là tốt, nhưng vì luôn là "hợp số" nên mất tác dụng |
| `g6GcdWord` | 956-958 | Đúng. 15,5% câu chỉ có 3 lựa chọn (ví dụ "4; 2; 8") |
| `g6Int` | 960-966 | Đúng. k=0 so sánh: "=" là lựa chọn nhưng **không bao giờ đúng**. Khoảng 26% cặp toàn số không âm (không có số âm để so). Không có cộng số nguyên (nằm ở hàm nội tuyến), số đối, giá trị trong thực tế ngoài nhiệt độ, ước và bội trong ℤ (Z5), lỗ lãi (Z6). Dấu âm in là "-" (gạch nối), không phải "−" như SGK và 🌉 |
| `g6Frac` | 967-975 | Đúng đáp án. **k=4 hỗn số**: nhiễu `${w} ${d}/${m}` luôn là phần phân số lớn hơn 1, hiện "2 4/1", "5 7/1" (khoảng 7% câu `g6Frac`). Đề có phân số giá trị nguyên hoặc n/n (15,3%, ví dụ "4/3 − 2/2", "−2/2 : (−4/4)", "8/2 ☐ 7/7"). k=1 so sánh: "=" chỉ đúng ở 0,15%. Không có số đối, hai phân số bằng nhau theo quy tắc a·d = b·c, cộng phân số âm có quy đồng bằng BCNN |
| `g6Dec` | 976-981 | Lỗi làm tròn ở trên. Phần % chỉ có "tỉ số % của hai số" và "số tiền giảm". **Thiếu "tìm một số biết giá trị %"** (S4). Không có so sánh hay nhân chia số thập phân âm, số đối (S1, S2) |
| `g6Shape` | 983-1001 | Đúng. Không có hình. "Mỗi góc của tam giác đều 60°" vượt nhẹ CT (CT chỉ ghi "ba góc bằng nhau"; tổng ba góc tam giác là lớp 7) |
| `G6_SYM` | 1002 (bank 10 câu) | Đúng nhưng **10 câu cố định, toàn chữ**. Không có ảnh tự nhiên, không bẫy "đường chéo hình chữ nhật/hình bình hành" |
| `g6Geo` | 1003-1010 | Đúng. Đếm đường thẳng qua n điểm, góc đồng hồ: tốt. **Không có tia, ba điểm thẳng hàng, điểm thuộc/không thuộc, hai đường thẳng song song/cắt nhau** bằng hình (G1) |
| `g6Stat` | 1011-1018 | Chủ đề ghi "biểu đồ cột kép" nhưng **chỉ có bảng HTML, không có biểu đồ**. Không có biểu đồ tranh, không có "chọn cách biểu diễn", không có dữ liệu bất hợp lí (T1) |
| `g6Prob` | 1019-1024 | Đúng dạng X2 (phân số). Chỉ đọc số đã cho, **không tung, gieo thật để kiểm đếm** |
| Nội tuyến: cộng, nhân số nguyên, ƯCLN, BCNN, cộng phân số, thứ tự phép tính | 1817-1822 | ƯCLN(32, 32), BCNN(9, 9): 12,6% và 9,3%. **"Cộng phân số khác mẫu" có mẫu bằng nhau** (12,4%, ví dụ "1/2 + 1/2"). Phân số chỉ dương. `ex` của câu cộng phân số in cả bài giải (`= …/… + …/… = đáp án`): khi đổi `ex` thành gợi ý lúc sai thì phải bỏ phần đáp án. Dấu nhân "×" ở đây, "·" ở `MATH6` (SGK lớp 6 dùng dấu chấm) |

**Đối chiếu yêu cầu CT**

| Mã | Đang có | Đánh giá |
|---|---|---|
| N1–N3 tập hợp, La Mã | `g6Set` | **Thiếu La Mã 1–30** (có ở lớp 3 `g3Roman`, CT đặt lại ở lớp 6) |
| N4–N7 phép tính, lũy thừa, thứ tự | `g6Pow` ×2, `g6Order`, nội tuyến | Lũy thừa đủ. Thứ tự phép tính thiếu câu cùng cấp. Thiếu tính nhanh (tính chất phân phối) |
| D1–D3 chia hết, số nguyên tố | `g6Div`, `g6Prime` ×2 | Có, lỗi "luôn hợp số". Thiếu ước và bội (liệt kê Ư(12)), **cây thừa số** |
| D4 ƯCLN, BCNN 2–3 số, phân số tối giản, cộng phân số bằng BCNN | `g6GcdWord`, nội tuyến | **Thiếu ba số.** Thiếu nối BCNN với mẫu chung |
| D5 chia có dư | Không có | **Thiếu** |
| Z1–Z6 số nguyên | `g6Int` ×3, cộng, nhân nội tuyến | Phép tính đủ. **Thiếu số đối, ước và bội trong ℤ, lỗ lãi.** Không có trục số trong câu |
| F1–F5 phân số | `g6Frac` ×3, cộng nội tuyến | Phép tính và hai bài toán đủ. Thiếu số đối, quy tắc bằng nhau, phân số âm trong phép cộng |
| S1–S5 số thập phân, % | `g6Dec` ×2 | **Thiếu tìm một số biết %, so sánh, nhân chia số thập phân âm, lãi suất.** Lỗi làm tròn |
| H1–H4 hình | `g6Shape` ×2 | Chu vi, diện tích đủ. **Không hình, không vẽ, không ghép lục giác** |
| SY1–SY3 đối xứng | `G6_SYM` | 10 câu chữ. **Thiếu ảnh 2D, gấp giấy** |
| G1–G3 hình học phẳng | `g6Geo` ×2 | Thiếu tia, thẳng hàng, song song, điểm thuộc đường thẳng. Không có hình |
| T1–T3 thống kê | `g6Stat` | **Không có biểu đồ nào.** Thiếu biểu đồ tranh, lựa chọn biểu diễn, dữ liệu bất hợp lí |
| X1–X2 xác suất | `g6Prob` | Đọc số, không thí nghiệm |
| Tài chính | Không có | Thiếu |

**Phân bố chủ đề** (29 hàm, chọn ngẫu nhiên đều):
- số nguyên 5/29;
- phân số 4/29;
- ƯCLN, BCNN 3/29;
- thứ tự phép tính 2/29, lũy thừa 2/29, số nguyên tố 2/29;
- hình phẳng 2/29, hình học phẳng 2/29, số thập phân và % 2/29;
- tập hợp, chia hết, đối xứng, thống kê, xác suất mỗi thứ 1/29.

**Trò Đóng vai ở lớp 6**
- 🌉 `numline.js:9,23,50`: lớp 6 đặt số nguyên −10…10 trên dây (vạch −10, 0, 10, bắt về số nguyên).
  - Không phạt: sai dùng `sfx.boing`, bạn vịt gợi ý mốc giữa dây (`numline.js:81-87`).
  - Thiếu phép tính trên trục và so sánh hai điểm. Lời "Bé chạm…" (`numline.js:52,55`).
- 🫙 `jar.js:8,19`: lớp 6+ là "hai số đối cộng lại bằng 0", đúng mô hình cặp triệt tiêu. **⭐ vẫn hiện** (`jar.js:75,107,129`).
- 🍕 `pizza.js:9,21`: lớp 6+ là phần trăm và phân số của một số. Đúng lớp 6 (S4, F4). Còn `sfx.bad` ở `pizza.js:83,92,107,119` và "Bé đếm…" (`:119`).
- 🐠 `aquarium.js:10,23`: lớp 6–7 là tỉ số tối giản. Đúng lớp 6 (S4). `sfx.bad` ở `aquarium.js:111`.
- ⚖️ `balance.js:8,25`: lớp 6 là "phương trình trên cân" (x + khối). Là đại số sớm, hợp với "tìm x" trong SGK, nhưng CT lớp 6 không có phương trình. `sfx.bad` ở `balance.js:134,206`, lời "Bé…".
- 🚂 `train.js:42`: lớp 6 là dãy số nguyên (cấp số cộng có số âm). `sfx.bad` ở `train.js:114`.
- 🏡 `village.js:9,20,31`: lớp 6+ là **khối nhị phân 1, 2, 4… 32**. Đây là nội dung Tin học (biểu diễn nhị phân), không phải Toán lớp 6.
- 🤖 `robot.js:9`: lớp 6–7 là "mặt phẳng toạ độ có số âm". **Có thể vượt cấp** (xem Gaps Câu 0).
- `shapes.js` là trò mầm non (màu, hình), không liên quan lớp 6.
- Không có trò nào riêng cho đối xứng ở lớp 6. `robot.js:10` có đối xứng qua trục Ox, Oy nhưng ở lớp 9.

**Phạt, gợi ý, xưng hô**
- `startMath` (`math.js:1952-1957`) truyền `say`, `sayRight`, **không truyền `gentle`**, nên `onWrong` đi vào nhánh `sfx.bad(); Mascot.oops()` (`core.js:881`).
- `Grown.on()` bật từ lớp 4 (`core.js:594`): ẩn gấu, lời khen gọn ("Đúng.", "Chính xác.", `core.js:597`). Âm báo sai vẫn kêu.
- Nhánh `'teen'` (`core.js:878-880`): `sfx.tap`, "Chưa khớp – xem gợi ý nhé." cộng `target.why`. Câu Toán không có `why`. `ex` chỉ hiện ở `onRight` (`grade.js:63`).
- Thang gợi ý `core.js:895`: "Bé xem bàn tay rồi kéo theo nhé!", "Bé chạm vào chỗ bàn tay chỉ nhé!" cho mọi lớp (chỉ ở bài kiểu mới; lớp 6 chưa có bài kiểu mới).
- **Ôn cách quãng:** `review.js:3-6` lưu câu sai, hỏi lại sau 1, 3, 7 ngày, tối đa 2 câu mỗi lượt. Đã nối với `onWrong` (`core.js:886`).
- **Trộn câu:** chọn ngẫu nhiên trong 29 hàm, tức là xen kẽ, nhưng không giới hạn theo kỳ.

### Inferences
- Lớp 6 **ít lỗi đáp án hơn lớp 5** (một lỗi so với ba). Lỗi duy nhất lại là lỗi làm tròn số thực đã thấy ở `g5Round`: nên sửa **chung một hàm làm tròn bằng số nguyên** cho cả `g5Round` và `g6Dec`.
- Vấn đề lớn của lớp 6 là **toàn chữ, không chia kỳ, thiếu La Mã / chia có dư / tìm số biết % / số đối / biểu đồ thật / hình đối xứng**. Trò Đóng vai cũng còn âm báo sai và ⭐.
- Các trò Đóng vai lớp 6 đã có nền tốt cho số nguyên (🌉 trục số, 🫙 cặp số đối, 🚂 dãy số âm). Chỉ cần nối chúng vào lộ trình HK1.

### Gaps
- Chưa chạy app thật để đo tỉ lệ câu thật ra (`smartPick`, `lvl`, `Review` chen câu có thể làm lệch phân bố).
- Chưa kiểm cách hiển thị phân số dạng "a/b" (gạch chéo) trên iPad. SGK viết phân số dọc. 🌉 đã có `nl-fr` dọc.
- Chưa đọc SGK để biết KNTT có dùng "60°" ở bài tam giác đều không. Tôi nhớ là có, nhưng chưa kiểm.

## Câu 3 – 5–8 thay đổi giá trị nhất, thứ tự HK1/HK2, thế giới nào chứa Toán cấp hai, đợt sửa nhỏ L6-0

### Takeaway
Làm theo thứ tự:
1. **L6-0:** sửa làm tròn bằng số nguyên; bỏ âm báo sai (truyền `gentle: 'teen'` và cho Toán một gợi ý `why` lúc sai); sửa câu nhiễu hỏng; ẩn ⭐ ở 🫙.
2. Chia `term`/`order` theo khung chung của ba bộ sách.
3. **Số nguyên bằng hai mô hình** (cặp triệt tiêu ở 🫙 và đi trên trục số ở 🌉), có ngữ cảnh thật (giá trị cao nhất cho HK1).
4. Bài thứ tự phép tính và phân tích thừa số "có bước" (thẻ bước, cây thừa số).
5. Hình có thật: đối xứng (gấp, lật, ảnh tự nhiên), hình học phẳng, biểu đồ cột kép thật.
6. Phân số, số thập phân âm, % đủ ba dạng ở HK2.
7. Thí nghiệm xác suất và sổ thu chi.
8. Cầu nối lớp 5 → 6 và vỏ "lớp lớn" cho thế giới Toán.

**Nơi đặt:** Toán lớp 6 vẫn ở **🏪 Chợ quê** (khu Toán trong "sân trường" 🏫, theo kế hoạch TG), nhưng từ lớp 6 đổi sang **vỏ "Phố chợ thị trấn"**:
- giọng trung tính, tranh thật hơn, không emoji trẻ con;
- bạn đồng hành nói như bạn cùng nhóm;
- các "quầy" là những tình huống người lớn thật làm (cửa hàng sổ lãi lỗ, trạm thời tiết, xưởng gạch hoa, quầy khảo sát).
- Không thêm nơi mới trên bản đồ.

### Cited Findings
- Thứ tự và giới hạn: [CT 2018 – hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480); [KNTT](https://vietjack.com/toan-6-ket-noi/index.jsp), [CTST](https://vietjack.com/toan-6-chan-troi/index.jsp), [Cánh Diều](https://vietjack.com/toan-6-canh-dieu/index.jsp)
- Xen kẽ có hiệu quả mạnh ở tuổi này: [WWC 88770](https://ies.ed.gov/ncee/wwc/Study/88770)
- Mô hình số âm và chỗ gãy: [Bofferding 2014](https://nctm.org/Publications/journal-for-research-in-mathematics-education/2014/Vol45/Issue2/Negative-Integer-Understanding_-Characterizing-First-Graders_-Mental-Models); [Vig, Murray & Star 2014](https://dash.harvard.edu/bitstream/handle/1/11591712/STAR%20EPR%20Special%20Issue.pdf?sequence=1)
- Thứ tự phép tính: [Portsmouth](https://researchportal.port.ac.uk/en/publications/misconceptions-of-the-order-of-operations-and-associativity-use/); [NSF PAR 10591633](https://par.nsf.gov/servlets/purl/10591633)
- Số nguyên tố: [Zazkis & Campbell (trích lại)](https://link.springer.com/article/10.1023/A:1023682216523)
- Đối xứng: [Virginia DOE](https://www.doe.virginia.gov/home/showpublisheddocument/75315/639027783720970000); [Illustrative Mathematics](https://curriculum.illustrativemathematics.org/HS/teachers/2/1/15/index.html)
- Chuyển cấp: [Field et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894589); [Rockoff & Lockwood](https://www0.gsb.columbia.edu/cfusion/faculty/jrockoff/papers/Rockoff%20Lockwood%20JPubE%202nd%20Revision%20June%202010.pdf)
- Quyết định đã có trong repo:
  - `reports/Thế giới học thu hút bé.md:17,25,87`: Chợ quê là thế giới Toán, không thêm nơi mới, mở qua 🏫 "sân trường".
  - `docs/superpowers/plans/2026-12-17-the-gioi-mon-hoc.md:22,28`: tiền ở Chợ quê chỉ là nội dung học, không bao giờ là phần thưởng.
  - `english.js:2555`: lớp 6–12 dùng `'teen'`.

### Inferences

**Tám thay đổi giá trị nhất (kèm độ mạnh bằng chứng)**

1. **L6-0: bỏ phạt, cho gợi ý khi sai, sửa câu hỏng.**
   - `gentle: g=>g>=4?'teen':…`.
   - Mỗi câu Toán lớp 6 có `why` là **gợi ý cách nghĩ, không lộ đáp án**, ví dụ "Nhân, chia cùng cấp: làm từ trái sang phải" hoặc "Tìm BCNN của hai mẫu".
   - *Bằng chứng:* quy tắc chủ dự án; lo âu chuyển cấp (Vừa, hiệu ứng nhỏ).
2. **Chia kỳ và xen kẽ trong phạm vi đã học.**
   - HK1/HK2 như lộ trình dưới. Trộn ngẫu nhiên chỉ trong các chủ đề đã mở. Giữ `Review` 1/3/7 ngày.
   - *Bằng chứng: Mạnh* (Rohrer 2020, d = 0,83, lớp 7).
3. **Số nguyên bằng hai mô hình (HK1, cốt lõi).**
   - 🫙 hạt +1/−1, mỗi cặp đối nhau triệt tiêu. Phép cộng: gộp hạt. Phép trừ: "bỏ đi"; thiếu thì thêm cặp (+1, −1) rồi bỏ. Đây đúng là chỗ mô hình chip gãy, nên làm có hướng dẫn.
   - 🌉 đi trên trục: số thứ nhất là điểm xuất phát, cộng số dương thì đi phải, trừ thì quay đầu.
   - Ngữ cảnh Z3/Z6: nhiệt độ Sa Pa, độ cao so với mực nước biển, tầng hầm, sổ lãi lỗ của quầy.
   - Câu so sánh cố ý: −7 với −3 (lỗi "7 > 3 nên −7 > −3"); số đối.
   - *Bằng chứng: Vừa* (Bofferding; Vig và cộng sự). CT bắt buộc Z1–Z6.
4. **Thứ tự phép tính và phân tích thừa số có bước (HK1).**
   - Thẻ bước (dùng lại L4): bé chạm phép tính làm trước, biểu thức thu gọn dần.
   - Câu cố ý: 48 : 4 · 2, 20 − 5 + 3, 2 · 3², lũy thừa trong ngoặc.
   - Cây thừa số kéo thả: hai cây khác nhau cho cùng một kết quả (tính duy nhất). Từ phân tích suy ra ước. ƯCLN/BCNN từ phân tích, kể cả ba số.
   - Thêm chia có dư (a = b·q + r, 0 ≤ r < b) và La Mã 1–30 (đồng hồ, chương sách).
   - *Bằng chứng: Vừa* (Portsmouth, NSF; Zazkis & Campbell).
5. **Hình có thật: đối xứng, hình phẳng, hình học cơ bản (mở cả hai kỳ).**
   - Gấp, lật ảo: bé đặt trục, nửa hình lật sang. Thử đường chéo hình chữ nhật và hình bình hành để thấy không trùng.
   - Xoay 180° để kiểm tâm đối xứng.
   - Thư viện **ảnh 2D vẽ bằng canvas** (lá, bướm, hoa sen, ngói, cửa sổ đình, gạch hoa) đúng SY1–SY3. Không dùng emoji mới.
   - Ghép 6 tam giác đều thành lục giác đều (H2). Vẽ hình vuông, hình chữ nhật, hình thoi, hình bình hành trên lưới bằng thước và ê-ke ảo (L4).
   - Điểm, đường thẳng, tia, thẳng hàng bằng hình (trồng cây thẳng hàng, đúng ví dụ trải nghiệm của CT).
   - *Bằng chứng: Yếu đến Vừa* (tài liệu giáo viên; Köse 2012). CT bắt thao tác.
6. **Phân số, số thập phân âm, % đủ ba dạng (HK2).**
   - Phân số trên trục số có số âm (🌉 lớp 6 thêm −2…2).
   - Quy tắc a/b = c/d khi a·d = b·c. Số đối. Cộng phân số có mẫu chung bằng BCNN (nối D4).
   - So sánh số thập phân âm (−0,5 với −0,45: bẫy kiểu "ngắn hơn là lớn hơn" của lớp 5, nay có dấu âm).
   - **Tìm một số biết giá trị %** (chuyển từ `g5Percent` k=1 lên đây). Lãi suất tiết kiệm.
   - *Bằng chứng: Vừa* (nối Steinle & Stacey, Siegler ở ghi chú trước). CT S1–S5.
7. **Thống kê và xác suất bằng việc làm thật.**
   - Biểu đồ cột kép vẽ thật (SVG). Bé kéo cột theo bảng, đọc, so sánh hai lớp.
   - Biểu đồ tranh có biểu tượng ứng với nhiều đơn vị.
   - Câu "dữ liệu nào không hợp lí" (T1).
   - Nhiệt độ một tuần ở địa phương (nối số âm).
   - Tung đồng xu, gieo xúc xắc ảo 20–50 lần, bé kiểm đếm rồi viết phân số (X2). Dùng lại Heo đất kiểm đếm.
   - *Bằng chứng: khớp chương trình.*
8. **Cầu nối lớp 5 → 6 và vỏ "lớp lớn".**
   - Một chặng mở đầu ôn số thập phân, phân số, % lớp 5 trong giao diện mới.
   - Sổ thu chi, hoá đơn, tiền thừa, lỗ lãi ở "quầy" (trải nghiệm tài chính của CT). Tiền chỉ là nội dung.
   - *Bằng chứng: Vừa* cho việc giảm thành tích khi chuyển cấp (Alspaugh, Rockoff). *Yếu* cho thiết kế cụ thể.

**Lộ trình lớp 6 đề xuất** (bé tự đi theo tốc độ riêng; (*) là chủ đề mở ở cả hai kỳ)

*HK1:*
1. Cầu nối: ôn số tự nhiên, phân số, số thập phân lớp 5.
2. Tập hợp; ghi số, La Mã 1–30; phép tính, tính chất, tính nhanh.
3. Lũy thừa; thứ tự thực hiện phép tính.
4. Quan hệ chia hết, tính chất chia hết của tổng, dấu hiệu 2, 5, 3, 9; chia có dư.
5. Ước và bội; số nguyên tố, hợp số; phân tích thừa số (cây).
6. ƯCLN, BCNN (2–3 số), bài toán thực tiễn.
7. Số nguyên: số âm trong thực tế, trục số, số đối, so sánh → cộng, trừ (🫙, 🌉) → dấu ngoặc → nhân, chia hết → ước và bội trong ℤ.
8. Tam giác đều, hình vuông, lục giác đều (vẽ, ghép); hình chữ nhật, hình thoi, hình bình hành, hình thang cân; chu vi, diện tích.
9. (*) Đối xứng; thống kê (bảng, tranh, cột, cột kép).

*HK2:*

10. Phân số với tử, mẫu nguyên; bằng nhau; tính chất; so sánh; hỗn số dương; số đối.
11. Bốn phép tính phân số (quy đồng bằng BCNN); hai bài toán về phân số.
12. Số thập phân âm; phép tính; làm tròn, ước lượng.
13. Tỉ số, tỉ số % (ba dạng); lãi suất; sổ thu chi.
14. Điểm, đường thẳng, thẳng hàng, tia, đoạn thẳng, trung điểm; góc, số đo góc.
15. Xác suất: mô hình trong trò chơi, xác suất thực nghiệm bằng kiểm đếm.
16. (*) Đối xứng, thống kê nếu chưa làm ở HK1. Ôn cả năm xen kẽ.

**Thế giới nào chứa Toán cấp hai, và vỏ "lớp lớn"**
- Giữ **🏪 Chợ quê** làm thế giới Toán cho mọi lớp (đúng kế hoạch TG: không thêm nơi mới, mở qua 🏫). Từ lớp 6 (khi `Grown`/`teen`) đổi **vỏ**, không đổi nơi:
  - **Tên và cảnh:** "Phố chợ thị trấn" hoặc "Hợp tác xã" thay "Chợ quê" mầm non. Tranh canvas tông dịu, gần thật (theo quyết định "tranh thật" của chủ dự án). Bỏ emoji con vật làm nhân vật chính.
  - **Bạn đồng hành:** Rùa vẫn là Rùa nhưng nói như bạn cùng nhóm hoặc anh chị khoá trên, câu ngắn, không "bé ơi". Mẫu lời đã có ở `PRAISE_GROWN` và nhánh `'teen'`.
  - **Các "quầy" theo chủ đề CT:**
    - cửa hàng của bạn: sổ lãi lỗ = số nguyên; hoá đơn, tiền thừa, % giảm giá, lãi suất;
    - trạm thời tiết: nhiệt độ âm, biểu đồ cột kép;
    - xưởng gạch hoa, ngói: tam giác đều, lục giác đều, đối xứng;
    - quầy khảo sát: thu thập, biểu đồ tranh;
    - bàn trò chơi: xúc xắc, đồng xu, xác suất thực nghiệm;
    - vườn ươm: trồng cây thẳng hàng, tia, góc.
  - **Thành quả:** phố có thêm biển hiệu, mái ngói lát đối xứng… (học làm thế giới đổi khác). Không sao, không xếp hạng.
- Các trò Đóng vai lớp 6 (🌉 🫙 🍕 🐠 🚂) mở từ các quầy tương ứng. Không phải dựng trò mới cho số nguyên.
- **Vì sao không giữ nguyên Chợ quê mầm non:** trẻ 11–12 tuổi đã qua chuyển cấp, và tranh, lời "bé" trẻ con đi ngược quyết định "lớp 6+ dùng giọng trung tính".
- **Bằng chứng: Yếu.** Đây là đề xuất thiết kế, chưa có nghiên cứu đo "vỏ lớp lớn" làm học sinh quay lại. Bằng chứng gián tiếp: lo âu, thành tích qua chuyển cấp (Field 2019).

**L6-0: sửa nhỏ, gộp vào đợt sửa chung (V0 / L5-0)**
1. **`g6Dec` k=1 (`math.js:978-979`):**
   - Làm tròn bằng số nguyên: từ i = n·1000, bước s = 1000/f, `(⌊i/s⌋ + (2·(i mod s) ≥ s)) / f`.
   - Dùng chung một hàm với `g5Round` (`math.js:843-844`). Câu nhiễu floor/ceil cũng tính bằng số nguyên.
   - Bỏ câu có ít chữ số thập phân hơn hàng cần làm tròn. Thêm câu có chữ số 5 đúng chỗ.
2. **`startMath` (`math.js:1952`):**
   - Truyền `gentle: g => g==='mn'||g<=3 ? true : 'teen'`, hoặc ít nhất `'teen'` cho g ≥ 4 (đúng quyết định L4/L5).
   - Cho `teen` đọc `q.why || q.hint` và soạn `why` (gợi ý cách nghĩ, không lộ đáp án) cho mỗi hàm lớp 6.
   - Không dùng thẳng `ex` vì một số `ex` in cả đáp án (cộng phân số `math.js:1821`).
3. **`g6Prime` k=3 (`math.js:953`):** trộn số nguyên tố (53, 59, 61, 67, 71, 73, 79, 83, 89, 97) với hợp số khó (51, 57, 87, 91, 119), để đáp án không luôn là "Hợp số". Thay câu cố định k=2 bằng "Ư(12) gồm…" hoặc suy ước từ phân tích.
4. **`g6Frac` k=4 (`math.js:971`):** thay nhiễu `${w} ${d}/${m}` bằng nhiễu theo lỗi thật: `${w} ${m}/${w*d+m}`, `${w*d+m} ${m}/${d}`, `${Math.floor((w*d+m)/m)} …`, và không bao giờ có mẫu 1.
5. **`g6Frac` k=1–3:** chọn tử khác bội của mẫu, hoặc rút gọn đề trước khi hiện. Tránh "2/2", "8/2", "−4/4".
6. **Hàm nội tuyến (`math.js:1819-1821`):** ƯCLN, BCNN với a ≠ b. "Cộng phân số khác mẫu" với b ≠ d. Thêm phân số âm. Bản ƯCLN, BCNN có ba số.
7. **`g6Int` k=0 (`math.js:961`):** bảo đảm ít nhất một số âm. Trộn câu có đáp án "=" (−5 ☐ −(5)…) hoặc bỏ "=" khỏi lựa chọn. In dấu "−" (U+2212) thống nhất với 🌉.
8. **`g6Order` (`math.js:939-941`):** thêm khuôn `a : b · c`, `a − b + c`, `(a + b)²`, `a · b²`. Câu nhiễu theo lỗi "nhân trước chia", "cộng trước trừ". Bỏ khuôn tầm thường `(x+b) − b`.
9. **`g6Dec`:** thêm "tìm một số biết p% của nó là …" (dạng bỏ khỏi `g5Percent` k=1, `math.js:863`), so sánh số thập phân âm, số đối.
10. **Thêm vào `MATH6`:**
    - La Mã 1–30;
    - chia có dư;
    - số đối (số nguyên, phân số, số thập phân);
    - ước và bội trong ℤ;
    - lỗ lãi số nguyên;
    - "điểm thuộc / không thuộc", "ba điểm thẳng hàng", "tia" (chữ trước, hình ở L6-2).
11. **`G6_SYM`:** thêm câu bẫy "Đường chéo của hình chữ nhật (không vuông) có phải trục đối xứng không?" → "Không". Tương tự cho hình bình hành.
12. **`g6Shape` k=4:** câu "mỗi góc của tam giác đều" đổi thành "ba góc của tam giác đều thế nào?" → "Bằng nhau" (đúng lời CT). Hoặc giữ 60° nếu SGK có.
13. **Trò Đóng vai lớp 6:**
    - bỏ `sfx.bad` ở `pizza.js:83,92,107,119`, `aquarium.js:111`, `balance.js:134,206`, `train.js:114`;
    - 🫙 ẩn ⭐ ở lớp ≥ 4 (`jar.js:75,107,129`);
    - lời trung tính thay "Bé…" khi `Grown.on()` (`numline.js:52,55`, `pizza.js:119`, `balance.js:134,206`, `core.js:895`).
14. **Ghi chú cấp (chờ chủ dự án):**
    - 🤖 `robot.js:9` toạ độ có số âm ở lớp 6–7: có thể vượt cấp (CT lớp 6 không có toạ độ). Để là trò thêm, hoặc dời lên lớp 7–8 sau khi kiểm CT.
    - 🏡 `village.js:9` nhị phân là Tin học. Có thể giữ, nhưng ghi nhãn "Tin học", không tính là Toán lớp 6.
15. **Test `grade6-l6-0`:**
    - `g6Dec` làm tròn khớp phép tính số nguyên trên toàn miền;
    - không có lựa chọn chứa "/1" hoặc mẫu 0;
    - `g6Prime` k=3 có cả hai đáp án;
    - không có ƯCLN/BCNN(a, a);
    - "khác mẫu" có b ≠ d;
    - mọi câu có ≥ 3 lựa chọn khác giá trị số;
    - chọn sai ở lớp 6 không gọi `sfx.bad`;
    - lời sai ở lớp 6 có `why`;
    - không có chữ "Bé" trong lời Toán lớp 6.

**Thứ tự làm**
- **L6-0** gộp vào đợt sửa chung (V0, cùng L5-0).
- **L6-1** chia kỳ và cầu nối.
- **L6-2** HK1 số học: số nguyên bằng 🫙 🌉, thẻ bước, cây thừa số. Cần thẻ bước L4 và Chợ quê có vỏ lớp lớn.
- **L6-3** hình và đối xứng có hình.
- **L6-4** HK2: phân số, số thập phân, %, thống kê, xác suất, sổ thu chi.

### Gaps
- Chưa thử với trẻ thật (app chưa có người dùng thật).
- Chưa ước lượng công: gấp, lật đối xứng và biểu đồ cột kép kéo thả là dạng mới. Cây thừa số kéo thả cần thử trên iPad cũ và điện thoại dọc.
- Chủ dự án cần quyết:
  - giữ 🤖 toạ độ ở lớp 6 hay dời lên;
  - giữ ⚖️ "phương trình trên cân" ở lớp 6 (đại số sớm, ngoài CT) hay chỉ để là trò thêm;
  - tên và cảnh của vỏ "lớp lớn" cho Chợ quê;
  - giữ "60°" cho tam giác đều hay theo lời CT.
