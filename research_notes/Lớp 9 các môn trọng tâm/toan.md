# Toán lớp 9 (14–15 tuổi, năm cuối THCS, thi vào lớp 10): chương trình, bằng chứng, kiểm tra app Bé Học Vui

Phạm vi:
- Toán lớp 9 theo CT GDPT 2018: yêu cầu cần đạt, thứ tự HK1/HK2 của KNTT, CTST, Cánh Diều.
- Kì thi vào lớp 10 năm 2026–2027 (đã thi tháng 6/2026) và hướng 2027–2028.
- Bằng chứng nghiên cứu: phương trình bậc hai, căn thức, lượng giác, đường tròn, ôn thi không lo âu, học xen kẽ.
- Kiểm tra mã: `js/math.js` (MATH9, dòng 1268–1390, và 4 câu thêm trong `MATH[9]` dòng 1838–1845), `grade.js`, `robot.js`, `balance.js`, `aquarium.js`, `review.js`, `parent.js`.

Cách kiểm tra mã: chạy từng bộ sinh đề bằng node, 30.000 lần mỗi dạng, cả tiếng Việt và tiếng Anh. Script nằm ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g9/`:
- `load.js` nạp `math.js` (tới trước `MATH_TASKS`);
- `audit.js` tìm chữ hỏng, đáp án không đổi, phương án trùng, đáp án không nằm trong phương án;
- `en.js` kiểm tra bản tiếng Anh và độ đa dạng phương án nhiễu.

Ghi chú này không sửa gì trong repo. Đã đọc trước: `QUY-TAC.md`, `reports/Lớp 8 các môn trọng tâm.md`, `research_notes/Lớp 8 các môn trọng tâm/toan.md`, `docs/superpowers/plans/2026-12-18-lop-8-cac-mon.md`.

Số dòng trong ghi chú là số dòng thật của `js/math.js` tại thời điểm 2026-12-18 (nhánh `feat/them-noi-dung`, có thay đổi chưa commit của phiên khác ở các file khác).

---

## Câu 0 – Yêu cầu cần đạt Toán 9 (GDPT 2018) và thứ tự HK1/HK2

### Takeaway
Toán 9 có:
- **Đại số:** phương trình quy về bậc nhất (phương trình tích, chứa ẩn ở mẫu), phương trình và hệ hai phương trình bậc nhất hai ẩn, bất đẳng thức, bất phương trình bậc nhất một ẩn, căn bậc hai, căn bậc ba, căn thức của biểu thức đại số (biến đổi, trục căn ở mẫu), hàm số y = ax², phương trình bậc hai, định lí Viète (nhẩm nghiệm, tìm hai số biết tổng và tích).
- **Hình học:** tỉ số lượng giác góc nhọn (sin, côsin, tang, **côtang**), hệ thức cạnh – góc, đường tròn (dây, vị trí tương đối của đường thẳng và đường tròn, **của hai đường tròn**, tiếp tuyến, hai tiếp tuyến cắt nhau), góc ở tâm, góc nội tiếp, đường tròn ngoại tiếp và nội tiếp tam giác, tứ giác nội tiếp, độ dài cung, diện tích hình quạt và **hình vành khuyên**, đa giác đều và **phép quay**, hình trụ, nón, cầu.
- **Thống kê:** bảng và biểu đồ tần số, tần số tương đối, **ghép nhóm và histogram**.
- **Xác suất:** phép thử ngẫu nhiên, không gian mẫu, xác suất bằng đếm kết quả thuận lợi.

**Không có** "góc tạo bởi tiếp tuyến và dây cung" (bị bỏ so với CT cũ).

Thứ tự trong năm:
- **HK1 (cả ba bộ):** hệ phương trình, bất phương trình, căn thức, hệ thức lượng, đường tròn.
- **HK2 (cả ba bộ):** y = ax² và phương trình bậc hai, Viète, thống kê, xác suất, tứ giác nội tiếp, đa giác đều, hình khối.
- **Khác nhau:** góc nội tiếp. **CTST dạy ở HK1** (Ch5 B3). **KNTT dạy ở HK2** (Ch9 B27).

### Cited Findings
**Yêu cầu cần đạt lớp 9** (bản chép CT trên hoatieu.vn). Công cụ đọc trang chỉ cho trích ngắn, nên phần lớn dưới đây là **tóm tắt sát nghĩa**. Câu nào trong ngoặc kép là nguyên văn.
- Căn thức:
  - Căn bậc hai của số thực không âm, căn bậc ba của số thực.
  - "Tính được giá trị (đúng hoặc gần đúng) căn bậc hai, căn bậc ba của một số hữu tỉ bằng máy tính cầm tay."
  - Căn thức bậc hai, bậc ba của biểu thức đại số; biến đổi đơn giản; trục căn thức ở mẫu.
  — [hoatieu.vn, CT môn Toán](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Phương trình:
  - Phương trình tích, chứa ẩn ở mẫu quy về bậc nhất.
  - Phương trình và hệ hai phương trình bậc nhất hai ẩn; giải hệ; tính nghiệm bằng máy tính cầm tay.
  - Vấn đề thực tiễn, ví dụ **cân bằng phản ứng Hoá học**.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Bất đẳng thức:
  - Thứ tự trên tập số thực, bất đẳng thức và tính chất (bắc cầu, liên hệ với phép cộng và phép nhân).
  - Bất phương trình bậc nhất một ẩn và cách giải.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Hàm số y = ax² (a ≠ 0):
  - Lập bảng giá trị, vẽ đồ thị, nhận biết tính đối xứng (trục đối xứng).
  - Thực tiễn, ví dụ chuyển động trong Vật lí.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Phương trình bậc hai và Viète:
  - Giải phương trình bậc hai; tính nghiệm bằng máy tính.
  - Giải thích định lí Viète; ứng dụng: tính nhẩm nghiệm, **tìm hai số khi biết tổng và tích**; bài toán thực tiễn.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Lượng giác:
  - Nhận biết sin, côsin, tang, côtang của góc nhọn.
  - Giải thích giá trị ở góc đặc biệt 30°, 45°, 60° và của hai góc phụ nhau.
  - Tính bằng máy tính cầm tay; đo độ dài và góc trong thực tiễn.
  - Hệ thức: cạnh góc vuông = cạnh huyền × sin góc đối (hoặc × côsin góc kề); = cạnh góc vuông kia × tang góc đối (hoặc × côtang góc kề).
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Đường tròn:
  - Tâm đối xứng, trục đối xứng; so sánh đường kính và dây.
  - **Ba vị trí tương đối của hai đường tròn**; ba vị trí tương đối của đường thẳng và đường tròn.
  - "Giải thích được dấu hiệu nhận biết tiếp tuyến của đường tròn và tính chất của hai tiếp tuyến cắt nhau."
  - Góc ở tâm, góc nội tiếp; quan hệ giữa số đo cung, góc ở tâm, góc nội tiếp.
  - Đường tròn ngoại tiếp tam giác (xác định tâm và bán kính cho **tam giác vuông, tam giác đều**); đường tròn nội tiếp (tam giác đều).
  - Tứ giác nội tiếp, tổng hai góc đối 180°; tâm và bán kính đường tròn ngoại tiếp hình chữ nhật, hình vuông.
  - Độ dài cung, diện tích hình quạt tròn và **hình vành khuyên**.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Đa giác đều:
  - Nhận dạng đa giác đều.
  - Nhận biết phép quay và **phép quay giữ nguyên hình đa giác đều**.
  - Vẻ đẹp của hình đều trong tự nhiên, nghệ thuật, kiến trúc.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Hình khối:
  - Mô tả, tạo lập hình trụ, nón, cầu; phần chung của mặt phẳng và hình cầu.
  - Diện tích xung quanh, diện tích mặt cầu, thể tích; vấn đề thực tiễn.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Thống kê:
  - Bảng, biểu đồ cột, quạt, đoạn thẳng; chuyển đổi giữa các dạng; phát hiện số liệu không chính xác.
  - Bảng và biểu đồ tần số, tần số tương đối; **bảng ghép nhóm, biểu đồ tần số tương đối ghép nhóm (histogram)**.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Xác suất:
  - "Nhận biết được phép thử ngẫu nhiên và không gian mẫu."
  - Xác suất của biến cố bằng kiểm đếm trường hợp có thể và thuận lợi.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Hoạt động trải nghiệm lớp 9:
  - Tài chính: kế hoạch đầu tư cá nhân, bảo hiểm, bài toán tăng trưởng.
  - Liên môn: hệ phương trình để **cân bằng phương trình hoá học**; xác suất cho **kết quả đời con của phép lai**.
  - Ngoài giờ: đo khoảng cách có vật cản bằng tỉ số lượng giác; tính diện tích, thể tích các hình trong sân trường; làm video về đường tròn, đa giác đều, phép quay.
  — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Công cụ tóm tắt xác nhận cụm "góc tạo bởi tiếp tuyến và dây" **không xuất hiện** trong phần lớp 9 — [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

**Thứ tự chương**

*KNTT* — [loigiaihay, SGK Toán 9 KNTT](https://loigiaihay.com/sgk-toan-9-ket-noi-tri-thuc-c1748.html)
- **Tập 1 (HK1):**
  - Ch1 Phương trình và hệ hai phương trình bậc nhất hai ẩn (B1–3, B3 là giải bài toán bằng cách lập hệ).
  - Ch2 Phương trình và bất phương trình bậc nhất một ẩn (B4 quy về bậc nhất, B5 bất đẳng thức, B6 bất phương trình).
  - Ch3 Căn bậc hai và căn bậc ba (B7–10, B9 là rút gọn biểu thức chứa căn).
  - Ch4 Hệ thức lượng trong tam giác vuông (B11–12).
  - Ch5 Đường tròn (B13–17: cung và dây, cung và quạt, **vành khuyên**, vị trí tương đối với đường thẳng, **với đường tròn**).
  - Trải nghiệm: pha chế dung dịch theo nồng độ.
- **Tập 2 (HK2):**
  - Ch6 y = ax², phương trình bậc hai (B18–21, B21 là lập phương trình).
  - Ch7 Tần số và tần số tương đối (B22–24, B24 là ghép nhóm).
  - Ch8 Xác suất (B25–26).
  - Ch9 Đường tròn ngoại tiếp và nội tiếp (**B27 góc nội tiếp**, B28, B29 tứ giác nội tiếp, B30 đa giác đều).
  - Ch10 Hình khối (B31 trụ và nón, B32 cầu).
  - Trải nghiệm: GeoGebra giải phương trình, vẽ đồ thị; Excel vẽ biểu đồ; "Gene trội trong các thế hệ lai"; ôn tập cuối năm.

*CTST* — [loigiaihay, SGK Toán 9 CTST](https://loigiaihay.com/sgk-toan-9-chan-troi-sang-tao-c1749.html)
- **Tập 1:**
  - Ch1 Phương trình và hệ phương trình (bậc nhất một ẩn quy về, hệ hai ẩn).
  - Ch2 Bất đẳng thức, bất phương trình.
  - Ch3 Căn thức.
  - Ch4 Hệ thức lượng.
  - Ch5 Đường tròn: B2 tiếp tuyến, **B3 góc ở tâm, góc nội tiếp**, B4 hình quạt và vành khuyên.
  - Trải nghiệm: vẽ đường tròn bằng GeoGebra.
- **Tập 2:**
  - Ch6 y = ax², phương trình bậc hai, Viète.
  - Ch7 Thống kê (có ghép nhóm).
  - Ch8 Xác suất.
  - Ch9 Tứ giác nội tiếp, đa giác đều (ngoại tiếp/nội tiếp tam giác, tứ giác nội tiếp, **đa giác đều và phép quay**).
  - Ch10 Hình khối (trụ, nón, cầu).
  - Trải nghiệm: đồ thị bậc hai bằng GeoGebra; **cắt đa giác đều làm vòng quay may mắn**.

*Cánh Diều* (xác nhận một phần):
- Kết quả tìm kiếm xác nhận một số chương: Ch3 Căn thức (có bài "Căn bậc hai và căn bậc ba của số thực", "Một số phép biến đổi căn thức bậc hai của biểu thức đại số"), Ch5 Đường tròn, Ch7 có bài "Phương trình bậc hai một ẩn", có bài "Tứ giác nội tiếp đường tròn", Ch9 Đa giác đều.
- Phần còn lại người nghiên cứu nhớ lại, chưa kiểm chứng: Tập 1 có Ch1 phương trình và hệ, Ch2 bất phương trình, Ch3 căn thức, Ch4 hệ thức lượng, Ch5 đường tròn. Tập 2 có Ch6 thống kê và xác suất, Ch7 y = ax² và phương trình bậc hai, Ch8 đường tròn ngoại tiếp và nội tiếp, Ch9 đa giác đều, Ch10 hình học trực quan.
— [loigiaihay: Bài 2 Phương trình bậc hai một ẩn, Toán 9 CD](https://loigiaihay.com/bai-2-phuong-trinh-bac-hai-mot-an-toan-9-canh-dieu-e35180/2.html); [loigiaihay: Tứ giác nội tiếp, Toán 9 CD](https://loigiaihay.com/bai-2-tu-giac-noi-tiep-duong-tron-toan-9-canh-dieu-e35184/2.html); [vietjack: SBT Toán 9 CD Chương 9 Đa giác đều](https://vietjack.com/sbt-toan-9-cd/chuong-9-da-giac-deu.jsp)

### Inferences
- Khác với lớp 8, ba bộ sách lớp 9 xếp gần như giống nhau. Chỉ cần **một lịch HK1/HK2**. Ngoại lệ là góc nội tiếp: mở ở cả hai kì, như quyết định lớp 8 đã làm cho Pythagore, Thalès.
- Đề thi vào 10 lấy toàn bộ lớp 9, nên HK2 cũng là giai đoạn ôn thi. Chế độ ôn (Câu 4) phải gồm cả nội dung HK1.
- Bộ sinh đề hiện có (Câu 2) phủ đủ tên chủ đề. Thiếu các mục mới của CT 2018 mà CT cũ không có: **vành khuyên, vị trí tương đối hai đường tròn (đủ ba loại), phép quay** (đã có một câu), **histogram ghép nhóm**, côtang (đã có). Thiếu cả các dạng hay ra đề: **tìm hai số biết tổng và tích**, **rút gọn biểu thức chứa căn**.

### Gaps
- Không chép được nguyên văn toàn bộ yêu cầu cần đạt lớp 9 vì công cụ chỉ cho trích ngắn. Phiên làm mã cần nguyên văn để làm nhãn chủ đề thì mở bản PDF CT (bản navi.edu.vn lớp 8 có cấu trúc tương tự; chưa tìm bản lớp 9).
- Chưa có mục lục Cánh Diều đầy đủ từ nguồn sơ cấp.

---

## Câu 1 – Kì thi vào lớp 10: thể thức 2026–2027 và hướng 2027–2028

### Takeaway
- Quy chế Bộ hiện hành: thi **Toán, Ngữ văn bắt buộc**, cộng **môn thứ ba hoặc bài thi tổ hợp do Sở chọn**. Sở công bố sau HK1, **chậm nhất 31/3**. Năm 2026 phần lớn tỉnh chọn Ngoại ngữ (Hà Nội, TP.HCM, Thanh Hóa, Nghệ An, Cần Thơ). Một số tỉnh chọn khác, ví dụ Tuyên Quang chọn KHTN trắc nghiệm 90 phút.
- **Đề Toán vẫn là tự luận, 120 phút**, có tình huống thực tế. Hà Nội 2026 có 5 bài. TP.HCM 2026 có 7 câu, mỗi câu tách nhiều ý nhỏ, tỉ lệ câu vận dụng thực tế giảm từ 40% xuống 30%.
- Cho năm 2027–2028, Hà Nội và TP.HCM mới **nghiên cứu** hướng giảm áp lực (TP.HCM: kết hợp xét tuyển và thi tuyển). Chưa có văn bản chốt (tính tới các nguồn tìm được).

### Cited Findings
- Bộ quy định hai môn bắt buộc Toán, Ngữ văn và môn thứ ba hoặc bài thi tổ hợp do Sở quyết. Sở công bố sau HK1, chậm nhất 31/3. Tháng 3/2026 đã có 26 tỉnh, thành công bố. — [Tiền Phong](https://tienphong.vn/nhieu-dia-phuong-da-cong-bo-mon-thi-thu-ba-vao-lop-10-ha-noi-bao-gio-post1815581.html); [Báo Lào Cai](https://baolaocai.vn/26-dia-phuong-cong-bo-mon-thi-thu-ba-lop-10-nam-2026-nhieu-noi-du-kien-lich-thi-post895130.html)
- Thanh Hóa chọn Tiếng Anh; Nghệ An thi Ngữ văn, Toán, Ngoại ngữ; Cần Thơ thi Ngoại ngữ; Tuyên Quang chọn KHTN (trắc nghiệm 90 phút). Thông tin từ đoạn trích kết quả tìm kiếm. — [Đại biểu Nhân dân](https://daibieunhandan.vn/thanh-hoa-cong-bo-mon-thi-thu-ba-vao-lop-10-la-tieng-anh-10403974.html); [Thư viện pháp luật, Nghệ An](https://thuvienphapluat.vn/hoi-dap-phap-luat/mon-thi-thu-3-vao-lop-10-nam-hoc-2026-2027-tinh-nghe-an-la-mon-gi-138077617.html); [Thư viện pháp luật, Cần Thơ](https://thuvienphapluat.vn/hoi-dap-phap-luat/mon-thi-thu-3-vao-lop-10-nam-20262027-can-tho-la-mon-gi-138078423.html)
- **TP.HCM 2026–2027** (bài ngày 01/12/2025):
  - Lần thi đầu sau sáp nhập. Ba bài: Toán, Ngữ văn, Ngoại ngữ.
  - Toán **hoàn toàn tự luận, 7 câu**, gồm ba mạch Hình học – Đo lường, Số – Đại số, Thống kê – Xác suất.
  - Tập trung vận dụng vào thực tiễn, đọc và phân tích tình huống. Tỉ lệ câu vận dụng thực tế **giảm từ 40% xuống 30%**.
  - Mỗi câu tách nhiều ý có điểm riêng.
  - Đề tham khảo công bố cuối tháng 10/2025.
  — [SGGP](https://www.sggp.org.vn/ky-thi-tuyen-sinh-lop-10-cong-lap-nam-hoc-2026-2027-tai-tphcm-giup-hoc-sinh-thich-ung-tot-voi-diem-moi-trong-de-thi-post826311.html)
- **Hà Nội 2026** (bài ngày 31/05/2026):
  - 120 phút, "5 bài toán lớn với nhiều ý nhỏ", xếp theo mức nhận biết, thông hiểu, vận dụng.
  - Bài I: Thống kê và Xác suất (tình huống thực tế quen thuộc).
  - Bài II: biến đổi, rút gọn biểu thức (dễ lấy điểm).
  - Bài III: ba ý, hai ý gắn thực tiễn; ý cuối là **phương trình bậc hai và hệ thức Viète** (khó nhất bài).
  - Bài IV: hình học phẳng và không gian trong bối cảnh thực tế (phân loại nhất).
  - Bài V: **tối ưu bằng bất đẳng thức** trong bối cảnh kinh tế, sản xuất.
  — [Báo Đầu tư](https://baodautu.vn/giu-cau-truc-on-dinh-de-toan-vao-lop-10-ha-noi-van-du-suc-phan-loai-thi-sinh-d608469.html)
- Kế hoạch 2027–2028: Hà Nội nghiên cứu phương án tuyển sinh theo hướng giảm áp lực; TP.HCM dự kiến kết hợp xét tuyển và thi tuyển. Thông tin từ đoạn trích kết quả tìm kiếm. — [luatminhkhue (tổng hợp)](https://luatminhkhue.vn/cap-nhat-lich-thi-vao-lop-10-nam-hoc-2026-2027-cua-34-tinh-thanh-tren-ca-nuoc.aspx); [Kế hoạch TS10 2026–2027 Hà Nội (PDF)](https://sovhtt.hanoi.gov.vn/wp-content/uploads/2026/03/2-ke-hoach-ts10-2026-2027-banhanh.pdf)

### Inferences
- Đề Toán vào 10 cấu trúc theo **mạch** (Thống kê – Xác suất, Số – Đại số, Hình học – Đo lường), không theo chương. Mỗi bài tách thành **chuỗi ý nhỏ từ dễ đến khó**, có bối cảnh thực tế.
- App làm được hai việc. (1) Luyện xen kẽ theo mạch. (2) "Bài nhiều bước" có bối cảnh, mỗi bước một câu chọn hoặc kéo. Không cần đề thi mô phỏng có giờ.
- Đề là tự luận nên **trình bày lời giải** quan trọng. Trắc nghiệm không luyện được việc này. Gần nhất là thẻ sắp xếp bước giải, tìm bước sai, tự giải thích (Câu 3).
- Câu tối ưu bằng bất đẳng thức (Hà Nội Bài V) và câu thống kê thực tế (Bài I) chưa có dạng nào trong app.

### Gaps
- Không tìm được văn bản Bộ sửa quy chế cho 2027. Kế hoạch 2027–2028 của từng Sở có thể công bố trong HK1 năm học 2026–2027 (tức đúng lúc này) → nên kiểm lại khi làm L9.
- Chưa xác nhận số hiệu, ngày của thông tư quy chế tuyển sinh THCS–THPT hiện hành.

---

## Câu 2 – Kiểm tra app: lỗi, lỗ hổng, sai lớp, lời lẽ (file:dòng)

### Takeaway
MATH9 không có đáp án sai về toán, không có phương án trùng, không có câu mà đáp án nằm ngoài phương án (30.000 lần mỗi dạng).

Lỗi nằm ở bốn chỗ:
- **(a)** 4 câu thêm trong `MATH[9]` (`:1839–1845`): dùng gạch nối "-" làm dấu trừ, "1x", "+ 0", "− 0x". Câu căn còn sinh ra "−1√2", "2√−1".
- **(b)** Khoảng 40% số dạng câu là **câu thuộc lòng có đáp án cố định**.
- **(c)** Phân bố đáp án lệch: vị trí đường thẳng – đường tròn ra "Không giao nhau" 57%; hai đường tròn không bao giờ ra "Cắt nhau".
- **(d)** Trò ngoài lớp 9 sai lớp hoặc lời lẽ trẻ con. Rô-bốt lớp 9 dạy véc-tơ và đối xứng qua trục toạ độ, không có trong CT lớp 9. Bể cá lớp 9 chỉ là xác suất lớp 7. Toán theo lớp lớp 9 **chưa bật `gentle:'teen'`** và chưa có `why`.

Không có chế độ ôn thi vào 10. Đã có sẵn đủ "xương sống" để làm: sổ ôn 1/3/7 ngày, ôn lớp dưới xen kẽ, đường học "▶️ Học tiếp", trang bố mẹ có điểm yếu.

### Cited Findings (nguồn là mã trong repo; số liệu từ lần chạy node của tôi)

**A. Lỗi định dạng (bắt buộc sửa ở L9-0)**
- `math.js:1839` (phương trình bậc hai, câu thêm):
  - Phương án dùng "-" thường: "x = -7; 5".
  - Khi p hoặc q bằng 0, đề có "+ 0": "x² − 3x + 0 = 0".
  - Khi |s| = 1, đề có "1x": "x² − 1x − 12 = 0".
  - Phương án nhiễu `x = ${s}; ${m}` lấy tổng và tích làm nghiệm, ví dụ "x = −2; −35". Phương án này lộ ý đồ và không giống lỗi thật của học sinh.
- `math.js:1843` (hệ x + y, x − y): cả đề và phương án dùng "-": "x − y = -3", "(-3; 6)".
- `math.js:1844` (√(a²b)):
  - Khi a = b, phương án `${b}√${a}` trùng đáp án, `strOpts` phải bù.
  - Phần bù đổi một số trong đáp án nên sinh ra **"−1√2", "0√2", "2√−1" (căn của số âm)**.
  - Đã thấy "√8 = ? → 2√2 | 4√2 | 2√4 | -1√2".
- `math.js:1845` (Viète):
  - Đề có "1x" ("x² + 1x − 56 = 0").
  - Khi s = 0, đề có "x² − 0x − 16" (`s>=0?'−'` không bỏ hạng tử 0x).
  - Phương án dùng "-".
- MATH9 dùng `m9` (`:1272`) và `.replace('-','−')` rải rác. `.replace` chỉ thay lần đầu, nên an toàn chỉ vì mỗi chuỗi có một số âm, rất dễ vỡ khi sửa. Ví dụ `:1292` và `:1302`.
- Nên dùng **hàm định dạng dấu trừ chung** đã lên kế hoạch ở V0a/L7-0/L8-0 (`sg8`/`tx8` `:1162–1163` hiện dùng cho lớp 8–12).

**B. Phân bố đáp án lệch, phương án nhiễu cố định**
- `:1342` (đường thẳng – đường tròn): R lấy 3–9, d lấy 1–14, nên "Không giao nhau" chiếm **57%**, "Tiếp xúc" chỉ khoảng 1/9.
- `:1346` (hai đường tròn):
  - Chỉ ra ba đáp án: tiếp xúc ngoài, tiếp xúc trong, ở ngoài nhau.
  - **Không bao giờ ra "Cắt nhau" hay "Đựng nhau"**, dù CT yêu cầu ba vị trí tương đối.
  - "Cắt nhau" chỉ xuất hiện làm phương án nhiễu, nên học sinh có thể học mẹo "không bao giờ chọn cắt nhau".
- `:1373` thể tích cầu: chỉ có R ∈ {3, 6}, đáp án chỉ là 36π hoặc 288π, dễ thuộc lòng.
- `o7` (`:1029`): lấy **3 phương án sai đầu tiên** trong danh sách, không xáo trộn. Ví dụ `g9Sys` k0 (`:1274`) luôn có cùng ba kiểu nhiễu (y; x), (x+1; y−a), (−x; −y); phương án thứ 4 và 5 viết ra nhưng **không bao giờ được dùng**. Lỗi cùng kiểu ở nhiều dạng.
- `:1345` có `.filter(v=>… || true)`: mã chết, bộ lọc không có tác dụng.

**C. Câu thuộc lòng có đáp án cố định** (tỉ lệ trong từng bộ sinh đề, theo lần chạy)
- `g9Sys` `:1279–1283`: 5 câu cố định, khoảng 20% số câu của dạng.
- `g9Ineq` `:1295–1299`: 5 câu, khoảng 20%.
- `g9Quad`:
  - `:1314`: Δ → số nghiệm, 3 biến thể;
  - `:1316–1320`: 5 câu cố định.
  - Cộng lại khoảng 33%.
- `g9Trig` `:1333–1337`: 5 câu, khoảng 20%.
- `g9Circle` `:1348–1353`: 6 câu, khoảng 14%.
- `g9Cyclic`:
  - `:1360–1365`: 6 câu;
  - `:1357`: góc đa giác đều có 8 giá trị cố định.
  - Gần như cả dạng là thuộc lòng.
- `g9Stat`:
  - `:1378–1383`: 5 câu đồng xu, xúc xắc cố định;
  - `:1384–1389`: 5 câu định nghĩa.
  - Khoảng 40%.
- Câu thuộc lòng không sai. Nhưng với lớp 9 nó chiếm chỗ của các dạng đề thi cần luyện. Sổ ôn (`review.js`) sẽ lưu và hỏi lại đúng câu đó, nên học sinh nhớ chữ chứ không nhớ cách làm.

**D. Đúng toán nhưng cần xem lại**
- `:1327` (góc phụ nhau): phương án nhiễu "cos (180 − α)°" là góc tù, tỉ số lượng giác góc tù là nội dung **lớp 10**. Không sai, nhưng là phương án học sinh lớp 9 không có cách nào loại một cách có lí. Nên đổi thành "sin (90 − α)°" hoặc "tan (90 − α)°".
- `:1317` "Đồ thị y = ax² với a > 0 nằm ở đâu? → Phía trên trục hoành" cùng phương án nhiễu "Trên trục hoành": hơi mập mờ vì đỉnh O nằm trên trục hoành. SGK viết "nằm phía trên trục hoành, O là điểm thấp nhất". Nên ghi đủ vế sau.
- `:1312` (tích nghiệm): khi p = q thì phương trình có nghiệm kép, nhưng đề vẫn viết "có hai nghiệm x₁, x₂". Chấp nhận được, nhưng nên tránh p = q.
- Không phát hiện câu lớp 10 trở lên **trong MATH9**.
- Tuy nhiên `grade.js:51` lấy khoảng 1/6 số câu từ lớp 8 (`mixPrev`). Lớp 8 còn câu đồng biến/nghịch biến (lớp 10) cho tới khi L8-0 sửa `:1229–1230`. Nên L9-0 phải làm **sau** L8-0.

**E. Lỗ hổng so với CT và đề thi**
Chưa có dạng nào cho:
- Rút gọn biểu thức chứa căn nhiều bước, có điều kiện xác định (Hà Nội Bài II).
- Hàm y = ax²:
  - Tìm a khi đồ thị đi qua một điểm;
  - Điểm có thuộc đồ thị không;
  - Bảng giá trị;
  - **Không có hình đồ thị nào**.
- Giải phương trình bậc hai bằng công thức nghiệm với Δ không chính phương (nghiệm có căn). Chỉ có Δ, tích nghiệm, a + b + c = 0.
- **Tìm hai số biết tổng và tích** (CT ghi đích danh).
- Giải bài toán bằng cách lập phương trình bậc hai (KNTT B21).
- Bất đẳng thức tối ưu thực tế (Hà Nội Bài V).
- Giải tam giác vuông bằng số, có làm tròn (cần máy tính cầm tay, CT có yêu cầu); hệ thức với côtang.
- Bài thực tế đo chiều cao có vật cản (`:1328–1332` chỉ có 3 tình huống với góc đặc biệt).
- Hình vành khuyên.
- Tâm và bán kính đường tròn ngoại tiếp tam giác đều, nội tiếp tam giác đều (R = a√3/3, r = a√3/6).
- Hai tiếp tuyến cắt nhau: tính độ dài (chỉ có câu định nghĩa `:1351`).
- Chứng minh tứ giác nội tiếp (đề thi luôn có); góc nội tiếp **tính bằng hình**. Mọi câu đường tròn chỉ là chữ, **không có hình vẽ nào**.
- Phép quay có `:1359` nhưng không có hình.
- Hình khối thực tế: bể nước, ly kem nón + nửa cầu, diện tích tôn cần dùng.
- Thống kê:
  - Đọc bảng ghép nhóm, histogram (chỉ có 1 câu định nghĩa `:1387`);
  - Bảng tần số từ dữ liệu thô;
  - Tần số tương đối từ biểu đồ.
- Xác suất có liệt kê không gian mẫu (rút 2 thẻ, chọn 2 bạn). Dạng này có trong đề Hà Nội Bài I.

**F. Trò khác ở lớp 9**
- `robot.js:24` `rbMode` có `lv>=9` → 'trans'. `:62`: lớp 9 tịnh tiến theo véc-tơ (**lớp 10**) và 50% đối xứng qua Ox/Oy. Phép đối xứng qua trục toạ độ không có trong yêu cầu cần đạt lớp 9. Chú thích ở `:10` ghi "lớp 9 thêm đối xứng qua trục Ox, Oy".
- `balance.js:25` lớp 9 = 'sys': hai cân, ax + y = s1 và x + y = s2, bớt cân B khỏi A (`:44`, `:139–169`). **Đúng lớp**, mô hình tốt cho phương pháp thế/cộng. Giới hạn: chỉ có hệ số 1 ở y, nghiệm dương nhỏ (s1 ≤ 14).
- `aquarium.js:23` lớp 8+ = 'prob': "bắt một con, xác suất là cá đỏ". Ở lớp 9 là **dưới lớp** (mức lớp 7). Lớp 9 cần không gian mẫu hai bước (bắt 2 con, gieo 2 lần).
- Lời lẽ và âm báo sai (giống lớp 8, plan L8-0 đã liệt kê): `robot.js:126/145/163/179/199/204/207`, `balance.js:134/152/159/169/170/175/206/211`, `aquarium.js:111/133/136`. Các dòng này có `sfx.bad()` hoặc chữ "Bé…", "Giỏi quá!". Câu hoàn thành ở `balance.js:211` là "Bé cân xong hết rồi! Giỏi quá!".
- `grade.js:67`: `wrongText` = "Chưa đúng, bé thử lại nhé!" cho mọi lớp.
- `math.js:1952–1956`: `startMath` **không truyền `gentle`**. Chỉ `english.js:2555` có `gentle: … 'teen'`. Cơ chế `teen` ở `core.js:876–878` đọc `target.why`, nhưng MATH9 chưa câu nào có `why`.

**G. Hạ tầng sẵn có cho "ôn thi" (đọc mã)**
- `review.js:1–15`: câu sai được hỏi lại sau 1, 3, 7 ngày; mỗi lượt chen tối đa 2 câu tới hạn; thống kê đúng/sai theo chủ đề → mục "Điểm yếu" ở trang bố mẹ (14 ngày).
- `grade.js:50–51`: "Ôn lớp dưới", khoảng 1/6 số câu lấy từ lớp ngay dưới, có nhãn 🔁, bố mẹ tắt được (`settings.mixPrev`).
- `parent.js:108–119`: "▶️ Học tiếp" chọn bài theo thứ tự: câu ôn tới hạn → chủ đề yếu → chủ đề kế tiếp. "Vững" khi đúng 4 câu liền hoặc ≥ 90%. `parent.js:370–380`: chọn bài đang học ở trường thì chủ đề tương ứng có 🏫 và lên đầu.
- `parent.js:340–345`: điểm yếu theo chủ đề; bấm "Luyện chủ đề này" mở đúng môn, đúng lớp.

### Inferences
- Lỗi A là loại đã gặp ở lớp 8. Sửa bằng hàm định dạng chung rồi chạy lại kiểm tra cho lớp 8–12 (theo plan L8-0).
- Lỗi C (câu thuộc lòng) không phải lỗi đúng sai, nhưng nên giảm trọng số ở lớp 9. Ưu tiên bài có số ngẫu nhiên và bài nhiều bước.
- Rô-bốt lớp 9 nên dùng chế độ đồ thị (y = ax + b từ lớp 8 hoặc parabol y = ax² qua `plane.js`) thay cho véc-tơ.
- Bể cá lớp 9 nên làm không gian mẫu hai bước.
- Mọi hạ tầng cho một chế độ ôn thi **không đồng hồ, không điểm** đã có. Thiếu ba thứ: (1) bộ trộn theo mạch kiến thức của đề thi; (2) bài nhiều bước; (3) màn tổng quan cho bố mẹ theo mạch.

### Gaps
- Chưa chạy trò rô-bốt, cân, bể cá trên trình duyệt. Chỉ đọc mã.
- Chưa kiểm tra `MATH_TASKS[9]` (bài kéo thả, `:1889+`) có bài lớp 9 hay không.

---

## Câu 3 – Bằng chứng nghiên cứu (5–8 thay đổi có căn cứ)

### Takeaway
- **Học xen kẽ** các dạng toán có hiệu quả lớn trong thử nghiệm ngẫu nhiên ở lớp học thật (d = 0,83).
- **Truy hồi (luyện nhớ lại)** có lợi cho trí nhớ. 72% học sinh THCS–THPT tự báo cáo là bớt lo khi thi.
- **Viết ra nỗi lo 10 phút trước khi thi** và **coi hồi hộp là có ích (reappraisal)** cải thiện điểm, nhất là ở học sinh hay lo âu. Tuy vậy có nghiên cứu lặp lại không thấy hiệu quả.
- Phương trình bậc hai: lỗi điển hình là **dùng tích bằng 0 khi vế phải khác 0**, học thuộc thủ tục không hiểu vì sao, mang tư duy tuyến tính sang.
- Lượng giác: chỉ học theo tỉ số trong tam giác thì thiên về thủ tục.

### Cited Findings
- **Học xen kẽ (Rohrer, Dedrick, Hartwig, Cheung 2020, J. Educ. Psych. 112(1):40–52):**
  - Thử nghiệm ngẫu nhiên theo lớp: 787 học sinh lớp 7, 54 lớp.
  - Bài luyện giống hệt nhau, chỉ khác thứ tự (xen kẽ hay theo khối).
  - Kiểm tra sau một tháng: **61% so với 38%**, d = 0,83.
  - Giáo viên cho biết bài xen kẽ tốn thời gian hơn.
  — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770); [IES award](https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice); [Rohrer & Hartwig, tóm tắt UNH](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf)
- **Truy hồi và lo âu (Agarwal và cộng sự 2014, JARMAC 3):**
  - Khảo sát 1.408 học sinh THCS và THPT.
  - **72%** nói truy hồi giúp bớt lo trước bài kiểm tra.
  - Đây là tự báo cáo, không đo lo âu trước và sau.
  - Liu và cộng sự (2024): học sinh lo âu cao đôi khi né truy hồi.
  — [WUSTL profile](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/); [retrievalpractice.org](https://retrievalpractice.org/strategies/reduce-anxiety); [Springer 2023/2024](https://link.springer.com/article/10.1007/s10648-023-09801-w)
- **Viết ra nỗi lo (Ramirez & Beilock 2011, Science):**
  - Viết khoảng 10 phút về nỗi lo ngay trước kì thi quan trọng làm điểm tăng rõ, **nhất là ở học sinh hay lo âu**.
  - Có thử nghiệm trong phòng thí nghiệm và trong lớp học thật. Các bài báo phổ biến mô tả mẫu khác nhau (sinh viên làm bài toán; học sinh lớp 9 thi Sinh).
  - Một nghiên cứu sau ở lớp đại học năm trên **không thấy hiệu quả**.
  — [PubMed 21233387](https://pubmed.ncbi.nlm.nih.gov/21233387/); [UChicago News](https://news.uchicago.edu/story/writing-about-worries-eases-anxiety-and-improves-test-performance); [PMC8192598, nghiên cứu không lặp lại được](https://pmc.ncbi.nlm.nih.gov/articles/PMC8192598)
- **Coi hồi hộp là có ích (Jamieson, Mendes, Blackstock, Schmader 2010, JESP):**
  - Sinh viên được bảo "hồi hộp có thể giúp mình làm tốt" đạt điểm GRE-Toán cao hơn nhóm đối chứng, cả ở điểm GRE thật 1–3 tháng sau.
  - Nghiên cứu sau với 93 sinh viên toán cao đẳng cộng đồng: nhóm can thiệp thấy có nhiều nguồn lực đối phó hơn và bớt lo khi bị đánh giá môn toán.
  — [Harvard DASH](https://dash.harvard.edu/handle/1/4214916); [PDF Jamieson 2010](https://ehplab.squarespace.com/s/Jamieson2010GRE.pdf); [PsyPost](https://www.psypost.org/reconceptualizing-stress-as-a-coping-tool-improves-students-performance-on-upcoming-math-exam/)
- **Phương trình bậc hai:**
  - Lỗi "phân tích nhân tử khi vế phải khác 0": không dùng được tính chất tích bằng 0.
  - Nghiên cứu Úc mô tả các quan niệm sai về luật thừa số 0 và về bản chất phương trình bậc hai.
  - Nhiều học sinh học thuộc thủ tục giải mà không biết vì sao nó đúng.
  - Kết quả học phần này kém và không tăng nhiều sau giảng dạy chi tiết. Một nguyên nhân là kĩ năng phân số, căn yếu nên phải dựa vào phân tích nhân tử.
  - Học sinh mang hiểu biết về hàm bậc nhất sang khi giải và vẽ đồ thị hàm bậc hai.
  — [Springer, Math Ed Research Journal (s13394-022-00434-w)](https://link.springer.com/article/10.1007/s13394-022-00434-w); [Mr Barton, Probing Questions](https://mrbartonmaths.com/?p=5644); [Luận án ĐH Washington](https://digital.lib.washington.edu/server/api/core/bitstreams/b0c64436-9e62-40ce-a785-7eb65527d5e1/content); [dergipark](https://dergipark.org.tr/en/download/article-file/294312)
- **Lượng giác:**
  - Weber (2005, Mathematics Teacher) tổng hợp: chỉ dạy theo tỉ số thì thiên về kĩ năng thủ tục. Khóa học thử nghiệm tiến bộ khi học sinh tự dựng đường tròn đơn vị.
  - Chương trình học thường tách lượng giác tam giác và lượng giác đường tròn đơn vị thành hai thứ ít liên quan.
  - Các nguồn này là thứ cấp; chưa đọc bản gốc.
  — [Weber 2005, bản ghi thư viện](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_204629855); [Heck, "A new learning trajectory for trigonometric functions"](https://staff.fnwi.uva.nl/a.j.p.heck/Research/art/ICTMT11.pdf); [ERIC EJ1279498](https://files.eric.ed.gov/fulltext/EJ1279498.pdf)

### Inferences – 8 thay đổi đề xuất (đánh số theo ưu tiên)
1. **Sửa định dạng và gentle (L9-0).** Lí do ở Câu 2 A, F. Căn cứ: QUY-TAC §2 và quy tắc teen.
2. **"Ôn thi nhẹ" theo mạch, xen kẽ** (Câu 4). Căn cứ: học xen kẽ (Rohrer 2020) và truy hồi giãn cách (Agarwal 2014). Không đồng hồ, không điểm.
3. **Bài nhiều bước có bối cảnh** (bể nước hình trụ, cổng parabol, mua bán lập hệ). Mỗi bước là một câu chọn, gợi ý `why` theo từng bước. Lí do: đề Hà Nội, TP.HCM tách ý nhỏ theo bậc khó.
4. **Thẻ "Tìm bước sai" và "Sắp xếp bước giải"** cho rút gọn căn, giải phương trình bậc hai, chứng minh tứ giác nội tiếp. Dùng lại thẻ chứng minh của lớp 7–8. Lí do: đề thi là tự luận; học sinh hay học thuộc thủ tục không hiểu vì sao. Có câu nhắm thẳng lỗi "(x − 2)(x − 3) = 6 ⇒ x = 8; x = 9".
5. **Parabol kéo thả bằng `plane.js`**:
   - kéo a để thấy parabol mở rộng hoặc hẹp, úp hoặc ngửa;
   - chạm điểm để kiểm tra điểm có thuộc đồ thị;
   - giao điểm parabol với đường thẳng ứng với nghiệm phương trình.
   Lí do: tư duy tuyến tính bị mang sang hàm bậc hai; thiếu hình (Câu 2 E).
6. **Xưởng đường tròn** (mở rộng Xưởng gạch hoa): kéo điểm trên đường tròn, góc nội tiếp giữ nguyên, góc ở tâm luôn gấp đôi; kéo tứ giác ra khỏi đường tròn thì tổng góc đối khác 180°. Lí do: CT có hoạt động GeoGebra; chưa có câu đường tròn nào có hình.
7. **Lượng giác bằng tam giác thước trượt:** kéo cạnh huyền, tỉ số giữ nguyên khi góc giữ nguyên (nối với đồng dạng lớp 8). Thêm bài đo chiều cao có vật cản, góc không đặc biệt, kết quả làm tròn bằng **hàm làm tròn chung**. Không dạy đường tròn đơn vị (để lớp 10), chỉ gieo ý "tỉ số không phụ thuộc kích thước".
8. **Góc "trước giờ thi"** dành cho tuần thi, bố mẹ bật:
   - viết 5–10 phút về điều lo, chỉ lưu trong máy, có nút xoá ngay;
   - một câu nói lại về hồi hộp ("tim đập nhanh là cơ thể đang chuẩn bị");
   - một lượt ôn nhẹ 5 câu dễ.
   Lí do: Ramirez & Beilock 2011, Jamieson 2010. Bằng chứng chưa chắc (có nghiên cứu lặp lại thất bại), nên **chỉ đưa vào như lựa chọn**, ghi rõ cho bố mẹ, không tự bật.

### Gaps
- Không tìm được tổng hợp bài bản (meta-analysis) về phần mềm hình học động cho định lí đường tròn (đã tìm một lần, không có kết quả). Khuyến nghị số 6 dựa trên yêu cầu CT và chủ trương dùng GeoGebra của SGK, không dựa trên số liệu hiệu quả.
- Chưa tìm được nghiên cứu riêng về quan niệm sai với căn thức (ví dụ √(a + b) = √a + √b). Lỗi này được biết rộng rãi nhưng chưa có nguồn trích.
- Kendal & Stacey (so sánh cách dạy lượng giác) không tìm thấy trong kết quả tìm kiếm.

---

## Câu 4 – Chế độ "ôn thi vào 10" không đồng hồ, không điểm; lịch HK1/HK2; việc nhỏ L9-0

### Takeaway
Gợi ý chế độ **"🧭 Ôn lớp 9 nhẹ nhàng"**:
- Mỗi buổi khoảng 10 câu, **trộn ba mạch theo tỉ lệ đề thi**, lấy từ các chủ đề đã mở.
- Câu sai đưa vào sổ ôn 1/3/7 ngày (đã có).
- Sau mỗi câu đúng ở bài nhiều bước, hỏi thêm "vì sao bước này đúng?" (tự giải thích, chọn một trong ba lí do).
- Không đồng hồ, không điểm, không ⭐.
- Cuối buổi chỉ có câu mô tả ("Hôm nay con ôn 3 mạch, có 2 câu hẹn gặp lại thứ Năm").
- **Tiến bộ chỉ hiện ở trang bố mẹ**, theo mạch, theo chủ đề "vững / đang luyện".

### Cited Findings
- Hạ tầng sẵn có: `review.js:1–15` (sổ ôn 1/3/7 ngày, chen 2 câu mỗi lượt, điểm yếu 14 ngày), `grade.js:50–51` (ôn lớp dưới 1/6), `parent.js:108–119` ("Học tiếp", mức "vững"), `parent.js:370–380` (bài đang học ở trường → 🏫), `core.js:876–878` (cơ chế `teen` + `why`). — mã repo
- Quy tắc chủ dự án:
  - không phạt;
  - không bảng xếp hạng, chuỗi ngày;
  - màn "xong" tự chơi tiếp sau 2,5 s;
  - lớp 4–9 dùng `Grown.on()`: lời khen ngắn, không pháo hoa;
  - mọi bảng tự bật phải có công tắc của bố mẹ, mặc định tắt.
  — `QUY-TAC.md` §2, §4
- Đề thi tách ba mạch và chuỗi ý dễ → khó. — [SGGP](https://www.sggp.org.vn/ky-thi-tuyen-sinh-lop-10-cong-lap-nam-hoc-2026-2027-tai-tphcm-giup-hoc-sinh-thich-ung-tot-voi-diem-moi-trong-de-thi-post826311.html); [Báo Đầu tư](https://baodautu.vn/giu-cau-truc-on-dinh-de-toan-vao-lop-10-ha-noi-van-du-suc-phan-loai-thi-sinh-d608469.html)
- Xen kẽ và truy hồi giãn cách. — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770); [WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/)

### Inferences

**Thiết kế "Ôn lớp 9 nhẹ nhàng"**
- **Vào từ đâu:** một thẻ trong Toán theo lớp khi chọn lớp 9, hoặc mục trong trang bố mẹ. Không phải trò mới ở cửa Đóng vai.
- **Bộ trộn:** khoảng 30% Số – Đại số (căn, hệ, phương trình bậc hai, Viète), 40% Hình học – Đo lường, 20% Thống kê – Xác suất, 10% bất đẳng thức / tối ưu. Chỉ lấy chủ đề mà bài ở trường (🏫) đã qua. **HK1 không hỏi bậc hai.**
- **Ưu tiên:** câu sổ ôn tới hạn → chủ đề yếu → câu xen kẽ mới. Không lặp hai câu cùng chủ đề liền nhau (xen kẽ thật sự).
- **Tự giải thích:** với bài nhiều bước, sau bước đúng thỉnh thoảng hỏi "Vì sao?", có ba lựa chọn lí do. Chọn sai lí do thì chỉ hiện lí do đúng, không tính gì.
- **Không đồng hồ, không điểm:** không có "đề 120 phút", không có thang 10. Bố mẹ muốn thi thử thì dùng đề giấy của trường. App có thể gợi ý điều này bằng một dòng chữ cho bố mẹ, không có liên kết ra ngoài.
- **Trang bố mẹ:** thanh "vững" theo **3 mạch** (dùng lại `pathbar`), danh sách "câu hẹn gặp lại tuần này", gợi ý một câu bố mẹ có thể hỏi con lúc ăn cơm ("Con giải thích giúp bố vì sao góc nội tiếp bằng nửa góc ở tâm?"). Không gửi đi đâu.
- **Tuần thi (tùy chọn, bố mẹ bật):** góc "trước giờ thi" như thay đổi số 8 ở Câu 3.

**Lịch HK1/HK2 (cho phiên làm mã)**
- **HK1 (tháng 9–1):** hệ phương trình (cân hai đĩa), bất phương trình, căn thức (thẻ tìm bước sai), lượng giác (tam giác trượt), đường tròn (vị trí tương đối, tiếp tuyến, cung, quạt, vành khuyên), góc nội tiếp (mở luôn ở HK1 vì CTST).
- **HK2 (tháng 1–5):** y = ax² (parabol `plane.js`), phương trình bậc hai, Viète, lập phương trình, thống kê ghép nhóm, xác suất hai bước, tứ giác nội tiếp, đa giác đều, phép quay, hình khối.
- **Tháng 3–6:** bật bộ trộn ôn thi với toàn bộ chủ đề.

**L9-0 – việc nhỏ (làm sau L8-0)**
1. `math.js:1839/1843/1844/1845`: dùng hàm định dạng dấu trừ chung. Bỏ "1x", "+ 0", "− 0x". Bỏ phương án "x = s; m". Câu √(a²b): loại a = b hoặc tự viết 3 phương án nhiễu (b√a, a²√b, a√(ab)) để không gọi phần bù của `strOpts`.
2. `:1342`: cân bằng ba trường hợp (chọn trường hợp trước rồi mới sinh d). `:1346`: thêm "Cắt nhau" (R − r < d < R + r) và "Đựng nhau" (d < R − r) làm đáp án. `:1373`: thêm R ∈ {3, 6, 9} hoặc đáp án dạng phân số π.
3. `o7` `:1029`: xáo phương án sai trước `slice(0,3)`. **Hàm này dùng chung cho lớp 7–9**, nên sau khi sửa phải chạy lại kiểm tra cho lớp 7–12.
4. `:1327`: thay "cos(180 − α)°" bằng phương án lớp 9. `:1317`: ghi rõ "O là điểm thấp nhất". `:1345`: bỏ `|| true`.
5. `startMath` (`:1953`): truyền `gentle: g => g>=6 ? 'teen' : …` (khớp `english.js:2555`). Viết `why` cho mỗi dạng lớp 9, gợi cách nghĩ, không lộ đáp án. Ví dụ:
   - hệ phương trình: "Thử thế cặp số vào **cả hai** phương trình."
   - Δ: "Nhớ bình phương b trước, rồi trừ 4 lần a nhân c."
   - góc nội tiếp: "So với góc ở tâm cùng chắn cung đó, góc nội tiếp lớn hơn hay nhỏ hơn?"
   `grade.js:67` đổi "bé" thành câu trung tính khi `Grown.on()`.
6. Rô-bốt lớp 9 (`robot.js:24,62`, chú thích `:10`): bỏ véc-tơ và đối xứng trục. Tạm dùng chế độ 'plane' cho tới khi `plane.js` có parabol.
7. Bể cá lớp 9 (`aquarium.js:23`): thêm 'prob2', bắt 2 con có thả lại hoặc không. Liệt kê không gian mẫu bằng lưới. Nếu chưa làm kịp thì để chung 'prob' nhưng ghi rõ là ôn lớp 8.
8. Giảm trọng số câu thuộc lòng ở lớp 9 (ví dụ chỉ 1 trên 4 lần vào nhánh static). Thêm 3 dạng số ngẫu nhiên ngắn:
   - tìm hai số biết tổng S và tích P;
   - tìm a khi parabol đi qua (x₀; y₀);
   - diện tích vành khuyên π(R² − r²).
9. Test `grade9-l9-0`:
   - không có "-" làm dấu trừ, "1x", "+ 0", "0x" (trừ "10x");
   - không có "√−";
   - hai đường tròn đủ 4 đáp án;
   - "Không giao nhau" < 45%;
   - lớp 9 không gọi `sfx.bad`;
   - rô-bốt lớp 9 không có véc-tơ;
   - mỗi câu MATH9 có `why`.
   Sau đó chạy lại kiểm tra hàm định dạng cho lớp 7–12.

### Gaps
- Tỉ lệ ba mạch (30/40/20/10) là suy từ cấu trúc đề Hà Nội (5 bài) và TP.HCM (7 câu), không phải con số chính thức. Có thể chỉnh khi Sở công bố cấu trúc 2027.
- Chưa có nghiên cứu đo trực tiếp "tự giải thích trong app toán lớp 9". Khuyến nghị dựa trên bằng chứng chung về truy hồi và xen kẽ ở trên.
