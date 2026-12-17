# Toán lớp 11 và lớp 12 (GDPT 2018; KNTT, CTST, Cánh Diều; đề tốt nghiệp THPT từ 2025): chương trình, bằng chứng, kiểm tra app

Phạm vi: YCCĐ chính thức Toán 11 và Toán 12, chuyên đề, phân kì theo sách, cấu trúc đề tốt nghiệp 2025/2026, bằng chứng nghiên cứu cho tuổi 16–18, kiểm tra `MATH11`, `MATH12`, `MATH[11]`, `MATH[12]` và các trò chơi ở lớp 11–12, đề xuất cho L11-0/L12-0, chế độ "Ôn tốt nghiệp nhẹ nhàng", hình không gian trên iPad và cây tần số tự nhiên cho Bayes.

Cách kiểm tra mã: tôi chạy từng bộ sinh đề bằng node, 30.000–200.000 lần mỗi bộ, cả tiếng Việt lẫn tiếng Anh. Script nằm ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g11/`:
- `load.js` nạp `math.js` tới trước `MATH_TASKS`;
- `audit.js` tìm lỗi định dạng, câu luôn ra cùng đáp án, phương án trùng;
- `sem.js` và `sem2.js` kiểm tra ngữ nghĩa: phương án song song với véc-tơ pháp tuyến hay chỉ phương, điểm nằm trên đường thẳng, độ dài đáp án.

Repo chỉ được đọc. Tôi không sửa gì ngoài file ghi chú này.

Nguồn chương trình: toàn văn Chương trình môn Toán 2018 (TT 32/2018), bản văn bản ở `scratchpad/ct1/toan.txt`: Lớp 11 ở dòng 2927–3519, chuyên đề 11 từ dòng 3462, Lớp 12 ở dòng 3520–3768, chuyên đề 12 từ dòng 3769. Bản gốc: [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view). Lớp 11 và lớp 12 mỗi lớp 105 tiết/năm (ghi chú lớp 10).

---

## Câu 1. YCCĐ Toán 11 và Toán 12, phân kì HK1/HK2, chuyên đề, đề tốt nghiệp THPT 2025/2026

### Takeaway
- **Toán 11** có 5 mạch: lượng giác (góc, công thức, hàm số, phương trình cơ bản); dãy số, cấp số cộng, cấp số nhân; giới hạn và liên tục; mũ, lôgarit và đạo hàm (gồm đạo hàm cấp hai); hình không gian (song song, vuông góc, khoảng cách, góc nhị diện, thể tích, chóp cụt đều); thống kê ghép nhóm (chỉ số đo **xu thế trung tâm**); xác suất (biến cố hợp, giao, độc lập, công thức cộng, công thức nhân, sơ đồ cây).
- **Toán 12** có: khảo sát hàm số (bậc ba, phân thức bậc nhất/bậc nhất, phân thức bậc hai/bậc nhất, tiệm cận xiên); nguyên hàm và tích phân (diện tích, thể tích); véc-tơ và toạ độ Oxyz; mặt phẳng, đường thẳng, mặt cầu, các công thức góc; số đo **độ phân tán** của mẫu ghép nhóm; xác suất có điều kiện, xác suất toàn phần và Bayes **"thông qua bảng 2×2 và sơ đồ hình cây"**.
- Đề tốt nghiệp 2026 giữ nguyên cấu trúc 2025 (12 câu chọn, 4 chùm Đ/S, 6 câu trả lời ngắn, 90 phút). Nội dung **chủ yếu lớp 12, có một phần lớp 10 và 11**. Chưa có văn bản Bộ nêu tỉ lệ theo lớp.

### Cited Findings

**YCCĐ Toán 11, trích sát văn bản** — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view) (bản văn bản `toan.txt` dòng 2927–3460)

*Lượng giác*
- Góc lượng giác, "hệ thức Chasles", đường tròn lượng giác. Giá trị lượng giác của các góc "bù nhau, phụ nhau, đối nhau, hơn kém nhau π". Dùng máy tính cầm tay.
- Công thức cộng, góc nhân đôi, **biến đổi tích thành tổng và tổng thành tích**.
- Hàm số: chẵn, lẻ, tuần hoàn; vẽ đồ thị 4 hàm; "tập xác định; tập giá trị; tính chất chẵn, lẻ; tính tuần hoàn; chu kì; **khoảng đồng biến, nghịch biến**… dựa vào đồ thị"; dao động điều hoà.
- Phương trình: công thức nghiệm của sin x = m, cos x = m, tan x = m, cot x = m "bằng cách vận dụng đồ thị".
  - "Tính được **nghiệm gần đúng**… bằng máy tính cầm tay."
  - Giải dạng vận dụng trực tiếp, ví dụ "**sin 2x = sin 3x, sin x = cos 3x**".
  - Bài toán thực tiễn: dao động điều hoà.

*Dãy số, cấp số*
- Dãy hữu hạn và vô hạn. Cho dãy bằng liệt kê, công thức, **hệ thức truy hồi**, mô tả. Tăng, giảm, bị chặn.
- Cấp số cộng, cấp số nhân: số hạng tổng quát, tổng n số hạng, bài toán thực tiễn (Sinh học, dân số).

*Giới hạn, liên tục*
- lim 1/nᵏ = 0, lim qⁿ = 0 (|q| < 1), ví dụ lim (2n + 1)/n và lim √(4n² + 1)/n.
- Tổng cấp số nhân lùi vô hạn, có tình huống thực tiễn.
- Giới hạn hàm số: hữu hạn, **một phía**, tại vô cực; giới hạn vô cực một phía 1/(x − a).
- Liên tục tại một điểm, trên khoảng, trên đoạn; liên tục của tổng, hiệu, tích, thương.

*Mũ và lôgarit*
- Luỹ thừa với số mũ nguyên, hữu tỉ, thực. Lôgarit và các tính chất. Máy tính cầm tay. Lãi suất, tăng trưởng.
- Hàm số mũ và hàm số lôgarit: nhận dạng đồ thị, tính chất.
- Phương trình, bất phương trình đơn giản, ví dụ: "2^(x+1) = 1/4; 2^(x+1) = 2^(3x+5); log₂(x + 1) = 3; log₃(x + 1) = log₃(x² − 1)". Bài toán "độ pH, độ rung chấn".

*Đạo hàm*
- Bài toán dẫn tới đạo hàm: "vận tốc tức thời của một vật chuyển động không đều, xác định **tốc độ thay đổi của nhiệt độ**".
- "Tính được đạo hàm của một số hàm đơn giản **bằng định nghĩa**." Ý nghĩa hình học. Phương trình tiếp tuyến tại một điểm.
- "Nhận biết được **số e** thông qua bài toán mô hình hoá lãi suất ngân hàng."
- Đạo hàm của các hàm sơ cấp (đa thức, căn, lượng giác, mũ, lôgarit); tổng, hiệu, tích, thương, hàm hợp.
- Đạo hàm cấp hai: "xác định gia tốc từ đồ thị vận tốc…".

*Hình không gian*
- Ba cách xác định mặt phẳng; giao tuyến, giao điểm; hình chóp, tứ diện.
- Hai đường thẳng (trùng, song song, cắt, chéo). Đường thẳng song song mặt phẳng. Hai mặt phẳng song song. **Định lí Thalès trong không gian**. Lăng trụ, hình hộp.
- **Phép chiếu song song**, "vẽ được hình biểu diễn của một số hình khối đơn giản".
- Góc giữa hai đường thẳng; đường thẳng vuông góc mặt phẳng; **định lí ba đường vuông góc**; phép chiếu vuông góc; "thể tích của hình chóp, hình lăng trụ, hình hộp… (ví dụ: nhận biết được đường cao và diện tích mặt đáy)".
- Hai mặt phẳng vuông góc; lăng trụ đứng, lăng trụ đều, hộp đứng, hộp chữ nhật, lập phương, chóp đều.
- Khoảng cách: điểm–đường thẳng, điểm–mặt phẳng, các cặp song song. **Đường vuông góc chung, khoảng cách hai đường chéo nhau** "(ví dụ: có một đường thẳng vuông góc với mặt phẳng chứa đường thẳng còn lại)".
- **Góc giữa đường thẳng và mặt phẳng; góc nhị diện, góc phẳng nhị diện.**
- **Hình chóp cụt đều và thể tích.**
- Phòng máy: "tạo hình trong không gian, xác định hình biểu diễn".

*Thống kê và xác suất*
- Mẫu ghép nhóm: "Tính được… số trung bình…, **trung vị, tứ phân vị, mốt**", tức là tính giá trị, không chỉ nhận ra nhóm chứa nó. Hiểu ý nghĩa, rút ra kết luận.
- Xác suất: hợp, giao, độc lập; công thức cộng; công thức nhân "(cho trường hợp biến cố độc lập)"; phương pháp tổ hợp; sơ đồ hình cây (`toan.txt:3444`).

**Chuyên đề 11** (`toan.txt:3462–3519`) — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- **11.1 Phép biến hình phẳng:** dời hình, đối xứng trục, đối xứng tâm, tịnh tiến, quay, vị tự, đồng dạng; ứng dụng tạo hoa văn.
- **11.2 Vẽ kĩ thuật:** hình biểu diễn, đọc và vẽ bản vẽ kĩ thuật đơn giản (chiếu song song, chiếu vuông góc).
- **11.3 Lí thuyết đồ thị:** đường đi Euler, Hamilton, đường đi ngắn nhất.

**YCCĐ Toán 12, trích sát văn bản** (`toan.txt:3520–3768`) — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- **Đơn điệu, cực trị** dựa vào dấu của y′, thể hiện "trong **bảng biến thiên**". "Nhận biết… điểm cực trị, giá trị cực trị… thông qua bảng biến thiên hoặc **thông qua hình ảnh hình học của đồ thị**."
- **GTLN, GTNN** bằng đạo hàm, trường hợp đơn giản.
- **Tiệm cận** ngang, đứng, **xiên**. Sơ đồ khảo sát. Ba họ hàm: y = ax³ + bx² + cx + d; y = (ax + b)/(cx + d); y = (ax² + bx + c)/(mx + n). Tính đối xứng của đồ thị (trục, tâm). Bài toán thực tiễn.
- **Nguyên hàm:** bảng nguyên hàm của xᵅ, 1/x, sin x, cos x, **1/cos²x, 1/sin²x, aˣ**, eˣ.
- **Tích phân:** định nghĩa, tính chất; "**diện tích** của một số hình phẳng, **thể tích** của một số hình khối"; bài toán thực tiễn. Phòng máy: "khối tròn xoay".
- **Toạ độ Oxyz:**
  - Véc-tơ: tổng, hiệu, nhân số, tích vô hướng, biểu thức toạ độ, độ dài.
  - Mặt phẳng: qua một điểm và véc-tơ pháp tuyến; qua một điểm và "**cặp vectơ chỉ phương** (suy ra vectơ pháp tuyến nhờ… tìm vectơ vuông góc với cặp vectơ chỉ phương)"; **qua ba điểm**. Điều kiện song song, vuông góc. Khoảng cách điểm–mặt phẳng.
  - Đường thẳng: chính tắc, tham số; qua điểm và véc-tơ chỉ phương hoặc qua hai điểm; vị trí tương đối chéo, cắt, song song, vuông góc. "Thiết lập được công thức tính **góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, giữa hai mặt phẳng**."
  - Mặt cầu: tâm, bán kính, lập phương trình.
- **Thống kê:** "khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn" của mẫu ghép nhóm; ý nghĩa, kết luận.
- **Xác suất:** khái niệm và ý nghĩa của xác suất có điều kiện. "Mô tả được công thức xác suất toàn phần, công thức Bayes **thông qua bảng dữ liệu thống kê 2x2 và sơ đồ hình cây**." Dùng Bayes trong bài thực tiễn. "Sử dụng được sơ đồ hình cây để tính xác suất có điều kiện trong một số bài toán thực tiễn liên quan tới thống kê" (`toan.txt:3751`).

**Chuyên đề 12** (`toan.txt:3769+`) — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- **12.1 Biến ngẫu nhiên rời rạc:** kì vọng, phương sai; Bernoulli, phân bố nhị thức.
- **12.2 Tối ưu:** quy hoạch tuyến tính; đạo hàm trong bài toán kinh tế (chi phí, lợi nhuận).
- **12.3 Tài chính:** lãi suất, lạm phát, thẻ tín dụng, vay nợ, kế hoạch tài chính cá nhân.

**Phân kì theo sách**
- **Toán 11 KNTT.** Tập 1: C1 Hàm số lượng giác và PT lượng giác · C2 Dãy số, CSC, CSN · C3 Số đặc trưng đo xu thế trung tâm của mẫu ghép nhóm · C4 Quan hệ song song · C5 Giới hạn, hàm số liên tục. Tập 2: C6 Hàm số mũ và lôgarit · C7 Quan hệ vuông góc · C8 Các quy tắc tính xác suất · C9 Đạo hàm. — [Loigiaihay, SGK Toán 11 KNTT](https://loigiaihay.com/sgk-toan-11-ket-noi-tri-thuc-c1370.html)
- **Toán 12 KNTT.** Tập 1: C1 Ứng dụng đạo hàm để khảo sát hàm số · C2 Véc-tơ và hệ trục toạ độ trong không gian · C3 Số đo độ phân tán của mẫu ghép nhóm. Tập 2: C4 Nguyên hàm và tích phân · C5 Phương pháp toạ độ trong không gian · C6 Xác suất có điều kiện. — [Loigiaihay, SGK Toán 12 KNTT](https://loigiaihay.com/sgk-toan-12-ket-noi-tri-thuc-c1783.html)

**Đề tốt nghiệp THPT**
- 2026: thi ngày 11/6/2026, "3 phần với tổng cộng 34 ý hỏi, 90 phút", "cấu trúc và định dạng giống đề thi chính thức năm 2025".
  - Phần 1 gồm 12 câu ở mức nhận biết và thông hiểu. Phần 2 gồm 4 chùm Đ/S, đi từ nhận biết tới vận dụng. Phần 3 gồm 6 câu trả lời ngắn, **đều ở mức vận dụng**.
  - Nội dung chủ yếu lớp 12, có một số phần lớp 10 và 11. Nhiều bối cảnh thực tiễn (sức khoẻ, kinh tế, kĩ thuật), tập trung ở Phần 2 và Phần 3.
  - Đề "không xuất hiện những bài toán biến đổi phức tạp" nhưng đòi "chọn đúng mô hình giải".
  — [Nhân Dân](https://nhandan.vn/de-thi-toan-co-tinh-phan-hoa-ro-net-he-thong-cau-hoi-da-dang-ve-dang-thuc-va-cap-do-tu-duy-post968642.html)
- 2026: các chùm Đ/S "tập trung kiến thức lớp 12". Hai câu trả lời ngắn về **đếm và xác suất tổ hợp**, dùng để phân loại 9–10 điểm. Phổ điểm dự kiến 6–6,5. — [VietnamPlus](https://www.vietnamplus.vn/giao-vien-nhan-dinh-de-toan-tpht-2026-khong-kho-pho-diem-du-kien-trong-khoang-6-65-diem-post1116029.vnp)
- Bộ không công bố đề minh hoạ 2026 (thông báo 05/02/2026). Đây là thông tin từ bản tóm tắt kết quả tìm kiếm, chưa mở văn bản gốc. — [Thư viện pháp luật](https://thuvienphapluat.vn/hoi-dap-phap-luat/de-thi-minh-hoa-tot-nghiep-thpt-2026-mon-toan-day-du-moi-nhat-the-nao-138080165.html)
- 2025: điểm trung bình Toán **4,78**, hơn 56% thí sinh dưới 5, đỉnh phổ quanh 4,0–4,5, 513 điểm 10. — [Thanh Tra](https://thanhtra.com.vn/giao-duc-A6BAEB6CD/pho-diem-mon-toan-hon-56-thi-sinh-diem-duoi-trung-binh-02398ea56.html); [Tiền Phong](https://tienphong.vn/bo-gddt-cong-bo-pho-diem-mon-toan-co-513-thi-sinh-dat-diem-10-post1760212.tpo). Một nguồn khác ghi 4,75.
- Tỉ lệ lớp 10 : 11 : 12 = "1 + 2 + 7" chỉ thấy ở trang tuyển sinh, không dẫn văn bản Bộ. Hocmai ghi mức độ Biết 40%, Hiểu 30%, Vận dụng 30%. — [Tuyển Sinh Số](https://tuyensinhso.vn/tin-moi/bo-de-thi-thu-tot-nghiep-thpt-2025-mon-toan-cua-cac-truong-co-dap-an-c405702.html); [Hocmai](https://huongnghiep.hocmai.vn/?p=20882). **Chưa xác minh.**
- Cách chấm và phiếu Phần III (ô "−" và ","): xem ghi chú lớp 10 — [Tuyển Sinh Số](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html)

### Inferences
- **Trọng số cho chế độ ôn:** tạm dùng khoảng 70% lớp 12, 20% lớp 11, 10% lớp 10, ghi rõ là giả định. Lớp 11 nên ưu tiên các mạch thường vào đề: **xác suất (công thức cộng, nhân, tổ hợp)**, đạo hàm, mũ–lôgarit, hình không gian (khoảng cách, góc). Đề 2026 dùng xác suất tổ hợp để phân loại.
- **Phần III đều ở mức vận dụng và có bối cảnh.** App hiện chủ yếu là câu một bước, không bối cảnh, nên khoảng cách lớn nhất nằm ở bài nhiều bước có bối cảnh với đáp số cần làm tròn.
- **Phân kì:** KNTT 11 dạy xác suất và đạo hàm ở HK2. KNTT 12 dạy tích phân, Oxyz (phương trình) và Bayes ở HK2. Theo quy ước đã chốt ở lớp 9–10: chủ đề nào các bộ sách lệch kì thì mở ở cả hai kì.
- **Mức độ:** thống kê lớp 11 chỉ có xu thế trung tâm; lớp 12 mới có phân tán. Xác suất lớp 11 chỉ dùng công thức nhân cho biến cố độc lập; P(AB) = P(A)·P(B|A) là lớp 12.

### Gaps
- Không có văn bản Bộ về tỉ lệ nội dung theo lớp trong đề 2025/2026. Ma trận đề chỉ có ở các trang luyện thi.
- Chưa lấy được mục lục CTST và Cánh Diều lớp 11–12 (không đủ lượt tìm kiếm), nên phân kì của hai bộ này chưa xác minh.
- Chưa xác minh phiếu Phần III có đúng 4 ô kí tự hay không (đã ghi ở lớp 10).
- CT 2018 không gọi tên "tích có hướng". Chưa kiểm sách giáo khoa lớp 12 có dạy tích có hướng như công cụ tìm véc-tơ pháp tuyến hay không.

---

## Câu 2. Bằng chứng cho học sinh 16–18 tuổi

### Takeaway
- **Tần số tự nhiên** giúp lập luận Bayes tốt hơn rõ rệt (khoảng 24% so với 4% trả lời đúng). Nhưng gần một nửa người học vẫn quay lại tính bằng xác suất, kể cả khi đề cho tần số. Vì vậy cây tần số phải giữ người học ở dạng **đếm** suốt bài.
- **Kĩ năng không gian luyện được** (g = 0,47, bền theo thời gian, chuyển sang được bài chưa luyện). Đây là căn cứ cho trò xoay hình 3D.
- **Truy hồi thường xuyên:** 72% học sinh THCS–THPT tự báo bớt căng thẳng trước kiểm tra (khảo sát, không phải thực nghiệm). Xen kẽ cho d = 0,83 (đã dẫn ở lớp 10).

### Cited Findings
- **Tần số tự nhiên.** McDowell & Jacobs (2017, *Psychological Bulletin* 143:1273–1312): trình bày bằng tần số đưa tỉ lệ giải đúng bài Bayes lên khoảng 24%, so với 4% khi trình bày bằng xác suất. — [Weber, Binder & Krauss 2018, Frontiers (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/); hội nghị: [SMDM abstract](https://smdm.confex.com/smdm/16BEC/webprogram/Paper9915.html)
- **"Sợ tần số".** Weber et al. 2018, N = 180 sinh viên:
  - 49% người nhận đề dạng tần số vẫn tính bằng xác suất;
  - chỉ 18% người nhận đề dạng xác suất tự đổi sang tần số;
  - bài "heroin" đúng 61% khi cả đề lẫn cách tính đều bằng tần số, nhưng chỉ 13% khi cả hai đều bằng xác suất;
  - một số người điền xác suất vào cây tần số, nên hình vẽ cây không tự ngăn được việc quay lại xác suất.
  — [PMC6194348](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/)
- **Kĩ năng không gian.** Uttal et al. (2013, *Psychological Bulletin* 139(2):352–402), 217 nghiên cứu: g = 0,47 (SE 0,04) so với nhóm đối chứng. Hiệu ứng ổn định qua thời gian và chuyển sang bài không gian chưa luyện. — [PubMed 22663761](https://pubmed.ncbi.nlm.nih.gov/22663761/)
- **Truy hồi và lo âu.** Agarwal et al. (2014, *J. Applied Research in Memory and Cognition*), khoảng 1.408 học sinh THCS–THPT: 92% nói truy hồi giúp học, 72% nói bớt lo trước kiểm tra. Đây là dữ liệu tự báo cáo. — [WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/); [retrievalpractice.org](https://www.retrievalpractice.org/strategies/reduce-anxiety)
- Nghiên cứu năm 2024 cho thấy lo âu và mức độ quan trọng của bài thi làm học sinh **ít tự kiểm tra hơn**. — [Educational Psychology Review 2024](https://link.springer.com/article/10.1007/s10648-023-09801-w)
- **Bối cảnh Việt Nam:** năm 2025 hơn 56% thí sinh dưới 5 điểm Toán. Đây là áp lực thật cho học sinh lớp 12. — [Thanh Tra](https://thanhtra.com.vn/giao-duc-A6BAEB6CD/pho-diem-mon-toan-hon-56-thi-sinh-diem-duoi-trung-binh-02398ea56.html)
- **Luyện xen kẽ** d = 0,83 (lớp 7, thử nghiệm ngẫu nhiên). — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770) (đã dẫn ở ghi chú lớp 10)

### Inferences
- **Bayes:** cây và bảng 2×2 phải **mặc định hiện số đếm** (ví dụ "1000 sản phẩm → 600 của dây chuyền I → 18 lỗi"). Em điền số đếm trước, xác suất chỉ hiện ở bước cuối là phép chia "18/(18 + 16)". Phương án nhiễu nên nhắm đúng lỗi bỏ qua tỉ lệ nền: app đã có `fr(e1, e1+e2)` ở `math.js:1786`, là phương án tốt.
- **Hình không gian:** cho em tự xoay hình thì đúng hướng có bằng chứng luyện được. Nên đi từ xoay tự do, sang "dừng ở góc nhìn của sách" (hình biểu diễn kiểu chiếu song song), rồi tới câu hỏi.
- **Ôn thi:** truy hồi ít áp lực có liên quan tới giảm lo âu tự báo, còn áp lực cao làm em né tự kiểm tra. Vì vậy chế độ ôn phải "nhỏ, không điểm, không đồng hồ", đúng QUY-TAC §2.
- **Giải tích:** YCCĐ nhấn "tốc độ thay đổi của nhiệt độ", "gia tốc từ đồ thị vận tốc". App nên có câu đọc đạo hàm như **tốc độ** trên đồ thị và bảng số, không chỉ dùng quy tắc ký hiệu.

### Gaps
- Chưa mở được nguồn sơ cấp về **quan niệm sai về giới hạn và đạo hàm** (Tall & Vinner 1981, "concept image"; Thompson về suy luận đồng biến thiên). Không có số liệu dẫn được. Đề xuất ở Câu 4 về giới hạn và đạo hàm chỉ dựa vào YCCĐ.
- Chưa có nghiên cứu về chùm Đ/S hay câu trả lời ngắn trong luyện tập không điểm.
- Không đọc được phân tích gộp của UCL về bài kiểm tra luyện tập và lo âu (403). Kết luận gộp chưa rõ.
- Chưa tìm nghiên cứu về viết cảm xúc trước kì thi (Ramirez & Beilock 2011). Không đưa vào khuyến nghị.

---

## Câu 3. Kiểm tra app Toán 11 và Toán 12 (file:dòng)

### Takeaway
- **Cấu trúc:** `MATH11` có 23 suất / 10 hàm (`math.js:1683`), `MATH12` có 20 suất / 7 hàm (`:1794`). Cộng thêm 5 dạng cũ cho mỗi lớp (`:1857–1873`). Tên chủ đề phủ khá đủ.
- **Lỗi thật:**
  - đường thẳng Oxyz có **hai đáp án đúng** (khoảng 0,3%), câu véc-tơ pháp tuyến có hai đáp án đúng (khoảng 0,1%);
  - "y = 0 + 4t" ở 29,7% câu đường thẳng;
  - "x¹" ở nguyên hàm;
  - toàn bộ dạng cũ in gạch nối, "1x²", "+ 0x";
  - lớp 12 còn câu xác suất lớp 6.
- **Lời lẽ:** Toán lớp 11–12 vẫn phát âm báo sai, gọi "bé", không có `why`.
- **Lỗ hổng lớn:**
  - lớp 11: PT lượng giác dạng vận dụng, tích thành tổng, hệ thức truy hồi, giới hạn một phía và tại vô cực của hàm số, đạo hàm bằng định nghĩa, PT/BPT lôgarit, bài toán pH/lãi kép, góc nhị diện, khoảng cách hai đường chéo nhau, chóp cụt đều, **tính giá trị** trung vị/tứ phân vị/mốt ghép nhóm, sơ đồ cây;
  - lớp 12: **đọc bảng biến thiên và đồ thị** (dạng đề rất hay ra), hàm phân thức bậc hai/bậc nhất, nguyên hàm aˣ và 1/cos²x, diện tích giữa hai đường, thể tích theo S(x), mặt phẳng qua ba điểm, các công thức góc, vị trí tương đối, bảng 2×2.
  - Không có chùm Đ/S, không có trả lời ngắn, không có hình.

### Cited Findings (nguồn là mã trong repo; số liệu từ lần chạy node của tôi)

**Cấu trúc và lời lẽ**
- `startMath` (`math.js:1952–1956`) không truyền `gentle`, nên `core.js:880` gọi `sfx.bad(); Mascot.oops()` khi em lớp 11–12 chọn sai. `grade.js:67`: "Chưa đúng, **bé** thử lại nhé!".
- Nhánh `'teen'` đã có sẵn ở `core.js:878–879`: không âm báo sai, hiện `target.why`. Tiếng Anh đã dùng nhánh này (`english.js:2555`). Không câu Toán 11–12 nào có `why`, chỉ một số có `ex` (hiện sau khi đúng).
- `grade.js:50` (khoảng 1/6 số câu ôn lớp dưới) vẫn chạy. Lớp 12 sẽ kéo câu lớp 11, như vậy là tốt cho ôn thi.
- **Trò chơi ở 11–12:**
  - rô-bốt `robot.js:24` cho `lv>8` dùng 'trans', và `:62` thêm đối xứng trục khi `lv>=9`;
  - bể cá `aquarium.js:23` dùng 'prob' (xác suất lớp 8);
  - cân `balance.js:25` dùng 'sys' (hệ hai ẩn).
  Như vậy lớp 11–12 giống hệt lớp 9. Không có trò nào cho hình không gian, đồ thị hay giải tích.

**Lỗi đáp án và lỗi đề**
1. **Hai đáp án đúng, đường thẳng Oxyz** `math.js:1769–1770`.
   - Câu "đi qua điểm nào": phương án `v12(a+x0+1, b+y0+2, c+z0+3)` nằm trên d khi (a; b; c) ∥ (1; 2; 3). Phương án `v12(a,b,c)` nằm trên d khi (x₀; y₀; z₀) ∥ (a; b; c), mà code chỉ loại trường hợp bằng nhau.
   - Đo được 35/12.304 câu (0,28%). Ví dụ: "d: x = −2 − t, y = 4 + 2t, z = 4 + 2t đi qua điểm nào: (−2; 4; 4) | **(−1; 2; 2)** | …", trong đó (−1; 2; 2) ứng với t = 1.
   - Câu "véc-tơ chỉ phương": phương án (x₀; y₀; z₀) hoặc các phương án đổi số có thể cùng phương với u. Đo được 33/17.236 câu (0,19%) không tính véc-tơ 0. Ngoài ra có phương án **(0; 0; 0)** ở 0,26% câu.
2. **Hai đáp án đúng, véc-tơ pháp tuyến** `:1762`.
   - Phương án `v12(b,c,d)` cùng phương với (a; b; c) khi b = ka, c = kb, d = kc.
   - Đo được 21/24.657 câu (0,09%). Ví dụ: "−3x + 3y − 3z + 3 = 0: (−3; 3; −3) | (3; −3; 3) …".
3. **"= 0 + kt"** `:1769`: `P(v,p,u)` in `m9(p)` cả khi p = 0, ví dụ "y = 0 + 4t". Gặp ở **29,7%** câu đường thẳng.
4. **"x¹"** `:1749`: phương án `${a*n}x${SUP6(n-1)}` khi n = 2 in "6x¹ + C" (3,5% câu `g12Int`).
5. **Dạng cũ `MATH[11]`, `MATH[12]`** (`:1857–1873`):
   - in gạch nối ("d = -1", "-6", "log₁₀ 1/100 = ? || -2");
   - "f(x) = 1x² − 6x − 7", "−1x²", "+ 0x", "+ 0" (`:1861`, `:1872`), "(8x + 0) dx" (`:1865`);
   - "u13" ở bản tiếng Anh chỉ thay lần xuất hiện đầu (`:1858`, dùng `.replace` một lần);
   - "A(-2; -1; 0)" ở dạng khoảng cách (`:1871`).
6. **Sai lớp ở `MATH[12]`:**
   - `:1866–1869`: "Gieo xúc xắc, xác suất ra mặt 6", "Tung 2 đồng xu"... là xác suất lớp 6–10;
   - `:1872`: min của tam thức bậc hai là nội dung lớp 10 (dù có ghi f′).
7. **Lỗi trình bày nhỏ:**
   - `:1707`: khi c = 0 thì in hai dấu cách "y = −x² + 4x  là" (903/16.675 câu dạng này);
   - `g11Prob` k=5 `:1675`: `ex` dùng tích r/t · (r − 1)/(t − 1), tức là công thức nhân xác suất có điều kiện của lớp 12. Ở lớp 11 nên giải thích bằng tổ hợp C(r, 2)/C(t, 2).
8. **Câu cố định:**
   - `g11Par` có 3/4 số câu là 13 câu cố định (`:1620–1632`); `g11Trig` có 3/5 là 14 câu cố định (`:1535–1548`). Các hàm khác khoảng 1/5–1/8.
   - Đáp án **dài nhất hẳn** so với 3 phương án kia: `g11Par` 36%, `g11Trig` 28%, `g12Max` 15%, `g12Plane` 11% (các hàm khác 2–10%). Đây là gợi ý lộ đáp án, ví dụ "x = π/6 + k2π hoặc x = 5π/6 + k2π".
   - Các câu thể tích khối tròn xoay (`:1752`) chỉ ra 2–3 đáp án (9π hoặc 72π; 2π, 8π hoặc 18π).
9. **Kiểm tra chung đã qua:** không phương án trùng, không đáp án nằm ngoài danh sách, không NaN hay undefined, cả hai ngôn ngữ. Tỉ lệ đề rỗng 0–19% (`safe4` sinh lại). Các cảnh báo "0x" ở "20x³" và "10x²" là báo nhầm.
10. **Các dạng đã kiểm tay và đúng:**
    - cos 2α = 1 − 2sin²α (mọi cặp p/q cho giá trị dương);
    - góc phần tư II;
    - chu kì 2π/n;
    - GTLN/GTNN của a sin x + b;
    - tổng cấp số cộng (luôn là số nguyên) và cấp số nhân;
    - các giới hạn;
    - luỹ thừa hữu tỉ;
    - đạo hàm hàm hợp và f″;
    - số mặt, cạnh, đỉnh của chóp và lăng trụ;
    - các bộ đường chéo hộp chữ nhật (2-10-11-15, 6-6-7-11…);
    - góc SC với đáy (tan = 1, √3, √3/3);
    - trung bình, nhóm chứa mốt, nhóm chứa trung vị;
    - xạ thủ "ít nhất một" = 1 − (1 − p)(1 − q);
    - x³ − 3a²x: khoảng đơn điệu, cực trị, GTLN trên [0; 2a] = 2a³;
    - số cực trị của trùng phương;
    - tiệm cận đứng, ngang, xiên;
    - độ dài véc-tơ, a ⊥ b (m duy nhất vì q ≠ 0);
    - khoảng cách điểm–mặt phẳng (các bộ 3, 3, 7, 9, 11, 9 đều đúng);
    - phương sai 2aw²/n;
    - tích phân, diện tích, quãng đường;
    - P(A|B), xác suất toàn phần, Bayes.

**Độ phủ so với YCCĐ** (✓ có, ~ một phần, ✗ chưa có)
- **Lớp 11**
  - ✓ radian, giá trị góc đặc biệt, công thức cộng, góc nhân đôi, tập xác định, chu kì, PT cơ bản với giá trị đặc biệt;
  - ✗ tích ↔ tổng, PT dạng sin 2x = sin 3x, nghiệm gần đúng, đồng biến/nghịch biến của hàm lượng giác, dao động điều hoà;
  - ✓ cấp số cộng, cấp số nhân; ✗ truy hồi, bài toán thực tiễn;
  - ✓ lim dãy, cấp số nhân lùi vô hạn, liên tục; ~ giới hạn hàm số (chỉ thay số và 0/0 đơn giản); ✗ giới hạn một phía của phân thức, giới hạn tại ±∞ của phân thức theo x;
  - ✓ mũ, log cơ bản; ✗ log₂(x + 1) = 3, log₃(x + 1) = log₃(x² − 1) có điều kiện xác định, lãi kép, pH;
  - ✓ quy tắc tính đạo hàm, tiếp tuyến (hệ số góc), f″, vận tốc; ✗ định nghĩa đạo hàm, viết phương trình tiếp tuyến bằng số, (ln x)′ và (aˣ)′ (chỉ có ở dạng cũ), gia tốc từ đồ thị;
  - ~ song song (toàn câu cố định); ~ vuông góc (thể tích, SA); ✗ góc nhị diện, khoảng cách hai đường chéo nhau, điểm–đường thẳng, chóp cụt đều, ba đường vuông góc;
  - ~ ghép nhóm (nhóm chứa, chưa tính giá trị theo công thức nội suy);
  - ✓ cộng, nhân xác suất; ✗ sơ đồ cây.
- **Lớp 12**
  - ✓ đơn điệu, cực trị, GTLN/GTNN, tiệm cận cho công thức cố định x³ − 3a²x; ✗ đọc bảng biến thiên và đồ thị, hàm bậc ba tổng quát, phân thức bậc hai/bậc nhất, tâm đối xứng, bài toán tối ưu thực tiễn ngoài mảnh vườn;
  - ✓ nguyên hàm cơ bản, tích phân, diện tích, khối tròn xoay; ✗ 1/cos²x, aˣ, diện tích giữa hai đường cong, thể tích theo S(x), tích phân của |f|;
  - ✓ véc-tơ Oxyz;
  - ~ mặt phẳng (thiếu qua ba điểm và cặp véc-tơ chỉ phương); ~ đường thẳng (thiếu hai điểm, vị trí tương đối, góc); ✓ mặt cầu (tâm, bán kính); ✗ lập phương trình mặt cầu;
  - ✓ các số đo phân tán (khoảng biến thiên, IQR khi đã cho Q₁ và Q₃, phương sai bộ đối xứng); ✗ tính Q₁ và Q₃ ghép nhóm;
  - ✓ xác suất có điều kiện, toàn phần, Bayes (chỉ bằng chữ); ✗ bảng 2×2, cây tần số.

### Inferences
- Phần sinh đề đã khá tốt và gần như không có lỗi sai toán. Rủi ro chính là **hai đáp án đúng trong Oxyz**, lỗi định dạng và lời lẽ.
- Khoảng cách với đề thật là: chưa có định dạng Đ/S và trả lời ngắn, chưa có hình (bảng biến thiên, đồ thị, hình không gian), chưa có bài nhiều bước có bối cảnh.
- `g12Mono`/`g12Max` chỉ dùng một họ hàm x³ − 3a²x. Em có thể học thuộc mẫu "đồng biến trên (a; +∞)" mà không hiểu dấu của y′. Nên đổi sang **đọc dấu y′ trên bảng biến thiên**.

### Gaps
- Chưa chạy test giao diện. Chưa kiểm vỡ dòng của các chuỗi dài trên iPad, ví dụ "Hai đầu mút và các điểm thuộc (a; b) mà đạo hàm bằng 0…" (`:1710`) và các phương trình đường thẳng.
- Chưa đo `o7` có xáo phương án sai hay không ở lớp 11–12. Kế hoạch L9-0/L10-0 đã ghi `o7` lấy `slice(0,3)`, còn lớp 11 dùng `sh11` để xáo một phần.

---

## Câu 4. 5–8 thay đổi cho mỗi lớp (có căn cứ)

### Takeaway
Thứ tự đề xuất:
1. Sửa lỗi và lời lẽ (L11-0, L12-0).
2. Dùng định dạng Đ/S và trả lời ngắn của L10-2 cho lớp 11–12.
3. Lấp các YCCĐ hay vào đề.
4. Thêm hình: `space3d.js` (hình không gian xoay bằng kéo), bảng biến thiên và đồ thị dùng lại `plane.js`, cây tần số.
5. Chế độ "Ôn tốt nghiệp nhẹ nhàng".

### Cited Findings
Căn cứ đã dẫn ở Câu 1–3: YCCĐ — [CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view); đề 2026 — [Nhân Dân](https://nhandan.vn/de-thi-toan-co-tinh-phan-hoa-ro-net-he-thong-cau-hoi-da-dang-ve-dang-thuc-va-cap-do-tu-duy-post968642.html), [VietnamPlus](https://www.vietnamplus.vn/giao-vien-nhan-dinh-de-toan-tpht-2026-khong-kho-pho-diem-du-kien-trong-khoang-6-65-diem-post1116029.vnp); không gian — [Uttal 2013](https://pubmed.ncbi.nlm.nih.gov/22663761/); tần số — [PMC6194348](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/); xen kẽ — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770).

### Inferences

**Lớp 11 (L11-1 → L11-7)**
1. **Phương trình lượng giác dạng vận dụng và nghiệm trên đường tròn.**
   - Dạng sin ax = sin bx, sin x = cos bx, cos x = m với m không đặc biệt (nghiệm gần đúng, trả lời ngắn "làm tròn đến hàng phần trăm theo radian").
   - Bài dao động điều hoà: "h(t) = 2 + 0,5 sin(πt/6); khi nào h = 2,25?".
   - Kéo điểm trên đường tròn lượng giác để thấy hai họ nghiệm. Căn cứ: YCCĐ "vận dụng đồ thị", "sin 2x = sin 3x".
2. **Tích ↔ tổng và giá trị lượng giác của góc liên quan** (π − α, π/2 − α, π + α), dạng số. Bỏ các câu công thức thuộc lòng làm lộ đáp án qua độ dài, chuyển chúng sang chùm Đ/S: 4 phát biểu công thức, có ý đúng có ý sai.
3. **Dãy số truy hồi và cấp số có bối cảnh** (tăng dân số, lương bậc thang, tế bào phân chia), trả lời ngắn. Thêm "u₁ = 2, uₙ₊₁ = 3uₙ − 1, u₄ = ?".
4. **Giới hạn hàm số đầy đủ hơn:** một phía của 1/(x − a), tại ±∞ của phân thức, và **"thấy giới hạn"**: bảng giá trị x → 2 với f(x) tiến tới một số; đồ thị có lỗ hổng để nói về liên tục. Đạo hàm bằng định nghĩa: "(f(2 + h) − f(2))/h khi h → 0" bằng bảng số. Căn cứ: YCCĐ "bằng định nghĩa", "tốc độ thay đổi của nhiệt độ".
5. **Mũ–lôgarit thực tiễn:** log₂(x + 1) = 3; log₃(x + 1) = log₃(x² − 1) có bước loại nghiệm theo điều kiện; lãi kép "gửi 100 triệu, 6%/năm, sau 5 năm" (trả lời ngắn, làm tròn); pH = −log[H⁺]; số e.
6. **Hình không gian lớp 11 trên `space3d.js`** (xem Câu 6):
   - góc giữa SC và đáy, góc nhị diện [S, BC, A], khoảng cách từ A đến (SBC) trong chóp có SA ⊥ đáy;
   - khoảng cách hai đường chéo nhau (dạng YCCĐ: một đường vuông góc mặt phẳng chứa đường kia);
   - thể tích chóp cụt đều V = h(S + S′ + √(SS′))/3;
   - giao tuyến bằng cách chạm hai điểm chung.
7. **Thống kê ghép nhóm tính giá trị:** Mₑ = a + ((n/2 − C)/f)·h, Q₁, Q₃, mốt theo công thức nội suy, trả lời ngắn có làm tròn. **Sơ đồ cây** cho xác suất (lấy hai lần, xạ thủ). Xác suất tổ hợp có bối cảnh, vì đề 2026 dùng loại này để phân loại.

**Lớp 12 (L12-1 → L12-8)**
1. **Đọc bảng biến thiên và đồ thị.**
   - Một bảng biến thiên (HTML/CSS, không cần thư viện) hoặc đồ thị trên `plane.js`. Hỏi: khoảng đồng biến, giá trị cực đại, số nghiệm của f(x) = m, tiệm cận.
   - Đây là dạng chiếm nhiều câu Phần I và Phần II. Căn cứ: YCCĐ "thông qua bảng biến thiên hoặc… đồ thị".
2. **Đủ ba họ hàm:** bậc ba tổng quát (y′ có hai nghiệm nguyên), (ax + b)/(cx + d), (ax² + bx + c)/(mx + n) (tiệm cận xiên bằng chia đa thức), tâm đối xứng. Bỏ việc chỉ dùng một mẫu x³ − 3a²x.
3. **Tối ưu thực tiễn** (hộp không nắp cắt góc, chi phí, lợi nhuận, quãng đường): trả lời ngắn, nhiều bước có `why` cho từng bước. Căn cứ: Phần III ở mức vận dụng.
4. **Tích phân ứng dụng:** diện tích giữa hai đường (parabol và đường thẳng), thể tích vật thể theo S(x), quãng đường từ đồ thị vận tốc, bảng nguyên hàm có 1/cos²x và aˣ.
5. **Oxyz đủ YCCĐ:** mặt phẳng qua ba điểm (véc-tơ vuông góc với hai véc-tơ chỉ phương), đường thẳng qua hai điểm, vị trí tương đối, các công thức góc, lập phương trình mặt cầu, bài thực tiễn (toạ độ máy bay không người lái, ăng-ten). Hiện trên `space3d.js` có trục Oxyz xoay được.
6. **Phân tán ghép nhóm tính đầy đủ:** Q₁, Q₃ theo công thức, phương sai từ bảng tổng quát, so sánh hai lớp, giá trị bất thường. Trả lời ngắn làm tròn đến hàng phần trăm.
7. **Bayes bằng cây tần số và bảng 2×2** (xem Câu 7): xét nghiệm y tế, sản phẩm lỗi, thư rác; em điền số đếm. Căn cứ: YCCĐ nêu đích danh "bảng 2x2 và sơ đồ hình cây"; McDowell & Jacobs 2017.
8. **Chế độ "Ôn tốt nghiệp nhẹ nhàng"** (xem Câu 5).

**Trò chơi:**
- rô-bốt lớp 11 dùng phép biến hình (Chuyên đề 11.1: quay, vị tự), chỉ khi em chọn chuyên đề;
- bể cá lớp 11 dùng sơ đồ cây (bắt hai con), lớp 12 dùng cây tần số;
- cân lớp 12 dùng hệ ba ẩn hoặc quy hoạch tuyến tính (Chuyên đề 12.2), tuỳ chọn.

### Gaps
- Thứ tự bản và kích thước từng bản phải khớp với L10-2 (`formats.js` Đ/S và trả lời ngắn) và `plane.js` (L8/L9/L10-9). Các bản này chưa có trong repo.
- Chưa có nghiên cứu cụ thể về "đọc bảng biến thiên". Ưu tiên dựa vào YCCĐ và cấu trúc đề.

---

## Câu 5. Chế độ "Ôn tốt nghiệp nhẹ nhàng" với ba định dạng

### Takeaway
Giữ đúng **hình thức** của đề (câu chọn 4 phương án; chùm 4 ý Đ/S; ô số tối đa 4 kí tự có "−" và ","), nhưng bỏ **cơ chế thi**: không đồng hồ, không điểm, không thang 0,1/0,25/0,5/1, không "đề 22 câu". Mỗi buổi là một **"gói nhỏ" em tự chọn**, xen kẽ các mạch, có sổ ôn 1/3/7 ngày.

### Cited Findings
- Đề có 12 câu chọn, 4 chùm Đ/S, 6 câu trả lời ngắn; Phần III ở mức vận dụng, có bối cảnh. — [Nhân Dân](https://nhandan.vn/de-thi-toan-co-tinh-phan-hoa-ro-net-he-thong-cau-hoi-da-dang-ve-dang-thuc-va-cap-do-tu-duy-post968642.html)
- Truy hồi giúp học sinh tự báo bớt lo (72%). Áp lực cao làm em né tự kiểm tra. — [WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/); [EPR 2024](https://link.springer.com/article/10.1007/s10648-023-09801-w)
- Quy tắc đã chốt ở L10-2:
  - mỗi chùm có ít nhất 1 ý Đ và 1 ý S;
  - ý nào sai thì hiện `why` của riêng ý đó và cho chọn lại;
  - trả lời ngắn so khớp theo giá trị; nhập đúng mà chưa làm tròn thì nhắc làm tròn, không tính là sai.
  — `docs/superpowers/plans/2026-12-18-lop-10-cac-mon.md`
- `core.js:878–879` đã có nhánh `'teen'`. `Review` (sổ ôn) đã ghi câu sai theo chủ đề (`core.js` `Review.miss`).

### Inferences (thiết kế)
- **Gói nhỏ khoảng 10 phút** = 3 câu chọn + 1 chùm Đ/S + 1–2 câu trả lời ngắn. Tỉ lệ này gần 12 : 4 : 6 của đề, thu nhỏ. Em chọn "Gói nhỏ", "Chỉ chùm Đ/S" hay "Chỉ bài có bối cảnh". Xong gói thì có màn chào kết, **không tự mở gói tiếp** (giống Thẻ học, QUY-TAC §5b).
- **Chọn nội dung:**
  - khoảng 70% lớp 12, 20% lớp 11, 10% lớp 10 (giả định, Câu 1);
  - xen kẽ mạch: không hai câu liền cùng chủ đề;
  - câu sai quay lại sau 1, 3, 7 ngày theo **từng ý** của chùm Đ/S;
  - mạch nào em đánh dấu "chưa chắc" thì tăng nhẹ.
- **Chùm Đ/S:**
  - một bối cảnh (ví dụ đồ thị f′ và 4 phát biểu về đơn điệu, cực trị, GTLN, số nghiệm);
  - chạm Đ/S từng ý, ý đúng khoá lại với dấu ✓ nhẹ, ý sai hiện `why` cho ý đó;
  - kết thúc bằng câu mô tả "Cả 4 ý đã rõ", không có "3/4";
  - **các ý xếp từ dễ tới khó**, giống đề thật (nhận biết rồi tới vận dụng).
- **Trả lời ngắn:**
  - bàn phím số của app (không bật bàn phím iPad), phím − , ⌫;
  - đề luôn ghi cách làm tròn;
  - gợi ý 3 nấc: cách nghĩ, bước đầu, bàn tay chỉ phím đầu (QUY-TAC §2);
  - đáp số 4 kí tự như "0,43" hoặc "−1,5" vừa với ô.
- **Bài nhiều bước:** chia Phần III thành 2–3 bước nhỏ có thể mở dần ("Xem bước 1"). Mở bước không bị trừ gì.
- **Lời lẽ:** không dùng "đề thi thử", "điểm dự kiến", "còn X ngày". Dùng "Hôm nay ôn: đạo hàm · Oxyz · xác suất". Trang bố mẹ chỉ hiện các mạch đã ôn và mạch hay nhầm, không xếp hạng, không chuỗi ngày.
- **Không đồng hồ.** Tuỳ chọn duy nhất là "tập ước lượng thời gian" để em tự bấm giờ cho chính mình, mặc định tắt và không lưu. Đây là đề xuất, cần chủ dự án duyệt.

### Gaps
- Chưa có nghiên cứu trực tiếp cho chùm Đ/S hay "gói nhỏ" trong app không điểm.
- Tỉ lệ 70/20/10 chưa có văn bản Bộ.

---

## Câu 6. Hình không gian trên iPad không cần thư viện nặng

### Takeaway
Dùng **canvas 2D**, tự viết khoảng 150 dòng: phép chiếu trực giao hoặc phối cảnh nhẹ, ma trận xoay quanh 2 trục, kéo ngón tay để xoay, thả ra thì **bắt về góc nhìn của sách** (hình biểu diễn kiểu chiếu song song). Không cần WebGL hay three.js, chạy được trên iPad cũ.

### Cited Findings
- YCCĐ lớp 11: "Vẽ được hình biểu diễn của một số hình khối đơn giản"; phòng máy: "tạo hình trong không gian, xác định hình biểu diễn". YCCĐ lớp 12, phòng máy: "biểu thị điểm, vectơ… trong hệ trục toạ độ Oxyz", "vẽ đường thẳng, mặt phẳng, mặt cầu… xem xét sự thay đổi hình dạng". — [CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- Luyện không gian có hiệu ứng g = 0,47 và chuyển sang được bài chưa luyện. — [Uttal 2013](https://pubmed.ncbi.nlm.nih.gov/22663761/)
- QUY-TAC §3, §5: canvas theo DPR, không đứng hình, giải phóng canvas cũ, chuyển động chậm, tắt khi bật "giảm chuyển động".

### Inferences (thiết kế `space3d.js`)
- **Dữ liệu:**
  - mỗi hình là danh sách đỉnh có tên (S, A, B, C, D, A′…) với toạ độ 3D, các cạnh và các mặt (để tô nhạt);
  - mẫu dựng sẵn: tứ diện, chóp tứ giác có SA ⊥ đáy, chóp đều, lăng trụ, hộp, lập phương, chóp cụt đều, hệ trục Oxyz.
- **Vẽ:**
  - xoay theo góc ngang và góc dọc (yaw, pitch), chiếu (x, y, z) → (u, v);
  - **cạnh khuất vẽ nét đứt** theo quy ước SGK: xét pháp tuyến các mặt theo hướng nhìn, cạnh chỉ thuộc mặt quay ra sau là cạnh khuất;
  - nhãn đỉnh đặt lệch ra ngoài tâm hình;
  - nét vẽ theo DPR.
- **Tương tác:**
  - kéo một ngón để xoay (pointer events, `touch-action:none` trên canvas), có quán tính nhẹ;
  - nút "Góc nhìn của sách" đặt lại (yaw −30°, pitch 20°, hoặc phép chiếu xiên);
  - chạm hai đỉnh để tô sáng đoạn thẳng; chạm ba đỉnh để tô mặt phẳng;
  - với góc và khoảng cách, hiện tam giác vuông cần dùng tách ra 2D bên cạnh (ví dụ tam giác SAC phẳng có góc ở C).
- **Câu hỏi:**
  - "Chạm vào hình chiếu của S trên (ABCD)";
  - "Chọn góc giữa SC và đáy: ∠SCA, ∠SCB hay ∠CSA";
  - "Chạm hai điểm chung của (SAB) và (SCD)".
  - Chấm bằng tên đỉnh, không so điểm ảnh.
  - Rồi mới tới câu tính số (trả lời ngắn).
- **Hiệu năng:** chỉ vẽ lại khi đang kéo hoặc đang có quán tính (requestAnimationFrame dừng khi đứng yên). Mỗi hình dưới 30 cạnh, nên vẽ rất nhẹ.
- **Oxyz lớp 12:** vẽ trục có mũi tên, lưới mờ trên mặt (Oxy), điểm và véc-tơ, mặt phẳng là hình bình hành cắt bởi hộp nhìn, mặt cầu là hình tròn có viền xích đạo nét đứt.

### Gaps
- Chưa thử hiệu năng thật trên iPad đời cũ.
- Thuật toán cạnh khuất theo pháp tuyến mặt chỉ đúng với khối lồi. Mọi mẫu trong chương trình đều là khối lồi, nên đủ dùng.

---

## Câu 7. Cây tần số tự nhiên cho Bayes

### Takeaway
Bắt đầu bằng **một nhóm số tròn** (1000 người hoặc 1000 sản phẩm). Em điền số đếm vào cây hai tầng hoặc bảng 2×2. Xác suất chỉ xuất hiện ở bước cuối dưới dạng "số ca thoả ÷ tổng số ca của nhánh đã biết". Có nút tuỳ chọn "xem dạng công thức Bayes" để nối với SGK.

### Cited Findings
- YCCĐ 12: "Mô tả được công thức xác suất toàn phần, công thức Bayes thông qua bảng dữ liệu thống kê 2x2 và sơ đồ hình cây". — [CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- Trình bày bằng tần số cho khoảng 24% giải đúng, trình bày bằng xác suất khoảng 4%. Tính bằng tần số cho 61% đúng, tính bằng xác suất 13%. 49% người vẫn quay về xác suất, và một số điền xác suất vào cây tần số. — [PMC6194348](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/)

### Inferences (thiết kế)
- **Ví dụ tự viết:** "1000 sản phẩm: 600 của dây chuyền I, 400 của dây chuyền II. Dây chuyền I lỗi 3%, dây chuyền II lỗi 4%."
  - Bước 1: em kéo 600/400 vào tầng 1.
  - Bước 2: em điền 18 và 16 vào tầng 2. Gợi ý: "3% của 600 là bao nhiêu sản phẩm?".
  - Bước 3: "Có tất cả bao nhiêu sản phẩm lỗi?" (34, chính là xác suất toàn phần 3,4%).
  - Bước 4: "Trong 34 sản phẩm lỗi, bao nhiêu của dây chuyền I?" (18/34 ≈ 0,53, trả lời ngắn).
- **Giữ em ở dạng đếm:** ô trong cây chỉ nhận số nguyên ở các bước 1–3. Chọn số gốc để mọi nhánh ra số nguyên (code hiện có `s1·e1` với s1 là bội của 10, nên gốc 1000 luôn cho số nguyên).
- **Bảng 2×2 song song với cây.** Chạm vào một ô của bảng thì nhánh tương ứng trên cây sáng lên, để em thấy hai cách là một.
- **Phương án nhiễu nhắm lỗi bỏ qua tỉ lệ nền:** 3/(3 + 4) (đã có `fr(e1,e1+e2)` ở `:1786`); 0,6 (tỉ lệ nền); 0,03 (nhầm P(A|B) với P(B|A)).
- **`why` gợi cách nghĩ:** "Ta đã biết sản phẩm bị lỗi, vậy chỉ đếm trong nhóm lỗi."
- **Bối cảnh xét nghiệm y tế** (dương tính giả) rất giàu ý nghĩa nhưng nhạy cảm. Chọn bối cảnh trung tính (kiểm tra chất lượng, lọc thư rác, dự báo mưa). Nếu dùng y tế thì để chủ dự án duyệt.

### Gaps
- Bằng chứng chủ yếu từ người lớn và sinh viên. Chưa có số liệu riêng cho học sinh 17 tuổi Việt Nam.
- Chưa đọc trực tiếp McDowell & Jacobs (2017), chỉ qua trích dẫn của Weber et al. 2018.

---

## Câu 8. Sửa nhỏ cho L11-0 và L12-0

### Takeaway
Khoảng 12 việc, chỉ sửa và gỡ rủi ro. Nên làm cùng hoặc ngay sau L10-0 và dùng chung hàm dấu trừ, `o7` đã xáo và `gentle:'teen'`.

### Cited Findings
Mã trong repo, đo bằng node (Câu 3).

### Inferences (danh sách)

**Chung cho 11 và 12**
1. `startMath` (`math.js:1952`): thêm `gentle: g => (g==='mn'||g<=5) ? <giữ như cũ> : 'teen'`, giống `english.js:2555`. Viết `why` cho từng dạng, gợi cách nghĩ nhưng không lộ đáp án. Ví dụ:
   - "Cơ số nhỏ hơn 1 thì bất phương trình đổi chiều";
   - "Dấu của y′ cho biết hàm tăng hay giảm";
   - "Chia tử và mẫu cho luỹ thừa cao nhất của n";
   - "Thử xem véc-tơ này có phải k lần véc-tơ kia không";
   - "Đã biết điều kiện nào? Chỉ đếm trong nhóm đó".
   `grade.js:67` bỏ chữ "bé" khi `Grown.on()`.
2. Dạng cũ (`:1857–1873`):
   - dùng `m9` hoặc hàm dấu trừ chung cho mọi số;
   - bỏ "1x²", "−1x²", "+ 0x", "+ 0" (thay bằng `cf11`, `tx8`, `sg8` như các dạng mới);
   - `:1858`: dùng `.replace(/u(\d+)/g, …)` hoặc viết thẳng `u<sub>n</sub>`.
3. Giảm việc lộ đáp án qua độ dài ở `g11Par`, `g11Trig` (`:1535–1548`, `:1620–1632`): viết phương án nhiễu dài tương đương, hoặc chuyển các câu thuộc lòng sang chùm Đ/S khi L10-2 có.

**L11-0**

4. `g11Prob` k=5 (`:1675`): đổi `ex` thành "C(r,2)/C(t,2)", đúng mức lớp 11.
5. Tăng phần số ngẫu nhiên cho `g11Par` (hiện 3/4 là câu cố định). Ví dụ đếm giao tuyến, hoặc "M, N trung điểm, MN = ½·BC = ?" (đường trung bình, Thalès trong không gian).
6. `g11Stat`: thêm dạng tính trung vị ghép nhóm theo công thức. Kiểm tay trước khi đưa vào, ví dụ nhóm [10; 20): 3 · [20; 30): 5 · [30; 40): 2, n = 10, Mₑ = 20 + ((5 − 3)/5)·10 = 24.

**L12-0**

7. `g12Plane` k=5 (`:1769–1770`):
   - loại khi (x₀; y₀; z₀) ∥ (a; b; c), kể cả x₀ = y₀ = z₀ = 0;
   - loại khi (a; b; c) ∥ (1; 2; 3) với phương án `+1, +2, +3`;
   - câu véc-tơ chỉ phương: lọc mọi phương án cùng phương với u (tích có hướng bằng 0) và véc-tơ 0;
   - `P(v,p,u)`: p = 0 thì in "y = 4t" (bỏ "0 +").
8. `g12Plane` k=0 (`:1762`): lọc phương án cùng phương với (a; b; c), dùng chung hàm `par3`.
9. `g12Int` k=0 (`:1749`): với n = 2 in "6x + C" thay "6x¹", hoặc dùng hàm mũ chung bỏ "¹".
10. `g12Max` k=2 (`:1707`): bỏ khoảng trắng thừa khi c = 0.
11. `MATH[12]` (`:1866–1869`, `:1872`): bỏ câu xác suất lớp 6–10 và câu min tam thức. Thay bằng "Xác suất có điều kiện từ bảng 2×2" (số nguyên) và "GTNN trên đoạn của hàm bậc ba".
12. `g12Int` k=3 (`:1752`): thêm b ∈ {1, 2, 3, 4, 5} cho y = x (πb³/3 chỉ nhận khi chia hết) và các hàm y = 2x, y = √(2x), để có nhiều đáp án hơn.

**Test `grade11-12-l0`**
- Chạy mỗi bộ khoảng 20.000 lần.
- Không có gạch nối "-\d", không có "1x", "+ 0x", "+ 0 ", "x¹", "= 0 +", không có hai dấu cách.
- Đường thẳng và mặt phẳng: không phương án nào cùng phương với đáp án; không điểm nào khác đáp án nằm trên d (kiểm bằng tích có hướng).
- Lớp 11–12 không gọi `sfx.bad`, không có chữ "bé".
- `MATH[12]` không còn chủ đề "Xác suất" lớp 6.

### Gaps
- Chưa chạy test giao diện. Mọi số liệu chỉ từ node.
- Công thức mới (trung vị ghép nhóm, chóp cụt đều, Bayes) phải tính tay lại khi đưa vào.
