# Toán lớp 10 (GDPT 2018, năm đầu THPT; KNTT, CTST, Cánh Diều): chương trình, bằng chứng, kiểm tra app

Phạm vi: yêu cầu cần đạt (YCCĐ) chính thức của Toán 10, chuyên đề học tập 10, phân kì HK1/HK2 theo ba bộ sách, định dạng đề thi THPT từ 2025, bằng chứng nghiên cứu cho tuổi 15–16, và kiểm tra Toán lớp 10 trong app (`js/math.js`, rô-bốt, bể cá, cân, `grade.js`).

Cách kiểm tra mã: tôi chạy từng bộ sinh đề lớp 10 bằng node, 30.000–60.000 lần mỗi bộ, cả tiếng Việt lẫn tiếng Anh. Script nằm ở `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g10/` (`load.js` nạp `math.js` tới trước `MATH_TASKS`, `audit.js` tìm lỗi định dạng và đáp án lệch, `sem.js` kiểm tra ngữ nghĩa từng dạng). Repo chỉ được đọc, tôi không sửa gì ngoài file ghi chú này.

Nguồn chương trình: tôi đọc toàn văn Chương trình môn Toán 2018 (ban hành kèm TT 32/2018), phần "LỚP 10", bản văn bản đã tải ở `scratchpad/ct1/toan.txt`, dòng 2548–2926. Bản gốc là PDF trên Drive, đã dùng ở các đợt nghiên cứu trước: [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view). Bảng số tiết trong cùng văn bản: lớp 10 có **105 tiết/năm**, bằng lớp 11 và lớp 12; lớp 6–9 có 140 tiết.

---

## Câu 1. YCCĐ chính thức Toán 10, chuyên đề, phân kì HK1/HK2, định dạng đề thi THPT mới

### Takeaway
Toán 10 gồm ba mạch: Đại số–Giải tích (mệnh đề và tập hợp; BPT và hệ BPT bậc nhất hai ẩn; hàm số và hàm bậc hai; dấu tam thức; phương trình quy về bậc hai; đại số tổ hợp; nhị thức Newton chỉ với n = 4 hoặc 5), Hình học (hệ thức lượng 0°–180°; véc-tơ; toạ độ; đường thẳng; đường tròn; ba đường conic chỉ ở mức "nhận biết"), Thống kê–Xác suất (số gần đúng và sai số; các số đặc trưng của mẫu không ghép nhóm; xác suất cổ điển).
- Thứ tự dạy khác nhau nhiều giữa ba bộ sách. KNTT để toàn bộ hàm số, tam thức và toạ độ sang Tập 2. CTST và Cánh Diều dạy hàm bậc hai ở Tập 1.
- Đề THPT từ 2025 có ba phần: 12 câu nhiều lựa chọn, 4 câu đúng/sai (mỗi câu 4 ý), 6 câu trả lời ngắn (tô số).

### Cited Findings

**YCCĐ, trích sát văn bản (CT Toán 2018, phần Lớp 10)** — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)

*Mệnh đề và tập hợp*
- "Thiết lập và phát biểu được các mệnh đề toán học, bao gồm: mệnh đề phủ định; mệnh đề đảo; mệnh đề tương đương; mệnh đề có chứa kí hiệu ∀, ∃; điều kiện cần, điều kiện đủ, điều kiện cần và đủ."
- "Xác định được tính đúng/sai của một mệnh đề toán học trong những trường hợp đơn giản."
- "Nhận biết được các khái niệm cơ bản về tập hợp (tập con, hai tập hợp bằng nhau, tập rỗng) và biết sử dụng các kí hiệu ⊂, ⊃, ∅."
- "Thực hiện được phép toán trên các tập hợp (hợp, giao, hiệu của hai tập hợp, phần bù của một tập con) và biết dùng biểu đồ Ven…"
- "Giải quyết được một số vấn đề thực tiễn gắn với phép toán trên tập hợp (ví dụ: … đếm số phần tử của hợp các tập hợp…)."

*BPT và hệ BPT bậc nhất hai ẩn*
- "Nhận biết…"; "Biểu diễn được miền nghiệm của bất phương trình và hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng toạ độ."
- "Vận dụng… vào giải quyết bài toán thực tiễn (ví dụ: bài toán tìm cực trị của biểu thức F = ax + by trên một miền đa giác…)."

*Hàm số và đồ thị*
- "Nhận biết được những mô hình thực tế (dạng bảng, biểu đồ, công thức) dẫn đến khái niệm hàm số."
- "Mô tả được… định nghĩa hàm số, tập xác định, tập giá trị, hàm số đồng biến, hàm số nghịch biến, đồ thị của hàm số."
- "Mô tả được các đặc trưng hình học của đồ thị hàm số đồng biến, nghịch biến." Như vậy **đồng biến/nghịch biến là nội dung lớp 10**, xác nhận ghi chú lớp 9.
- Hàm cho từng khúc, ví dụ "gói cước điện thoại".

*Hàm số bậc hai*
- "Thiết lập được bảng giá trị…; Vẽ được Parabola…; Nhận biết… đỉnh, trục đối xứng; Nhận biết và giải thích được các tính chất của hàm số bậc hai thông qua đồ thị."
- Ví dụ thực tiễn: cầu, cổng hình parabol.

*Dấu tam thức bậc hai*
- "Giải thích được định lí về dấu của tam thức bậc hai từ việc quan sát đồ thị…"
- "Giải được bất phương trình bậc hai."
- Ví dụ thực tiễn: chiều cao tối đa để xe qua hầm parabol.

*Phương trình quy về bậc hai*
- "Giải được phương trình chứa căn thức có dạng: √(ax² + bx + c) = √(dx² + ex + f); √(ax² + bx + c) = dx + e."

*Đại số tổ hợp*
- Quy tắc cộng và quy tắc nhân, sơ đồ hình cây. Ví dụ: số hợp tử trong Sinh học, số trận đấu trong một giải.
- "Tính được số các hoán vị, chỉnh hợp, tổ hợp", **kể cả bằng máy tính cầm tay**.
- Nhị thức Newton: "Khai triển được nhị thức Newton (a + b)ⁿ với số mũ thấp (n = 4 hoặc n = 5) bằng cách vận dụng tổ hợp."

*Hệ thức lượng*
- Giá trị lượng giác của góc từ 0° đến 180°, tính bằng máy tính cầm tay; hệ thức giữa các góc phụ nhau, bù nhau.
- Định lí côsin, định lí sin, công thức diện tích.
- "Mô tả được cách giải tam giác và vận dụng… (… khoảng cách giữa hai địa điểm khi gặp vật cản, … chiều cao của vật khi không thể đo trực tiếp…)."

*Véc-tơ*
- Khái niệm véc-tơ, véc-tơ bằng nhau, véc-tơ-không. "Biểu thị được một số đại lượng trong thực tiễn bằng vectơ."
- Phép toán: tổng, hiệu, tích với một số, tích vô hướng. Mô tả bằng véc-tơ: ba điểm thẳng hàng, trung điểm, trọng tâm.
- Giải thích hiện tượng Vật lí và Hoá học: "lực, chuyển động"; "xác định lực tác dụng lên vật".

*Toạ độ*
- Toạ độ véc-tơ; độ dài véc-tơ khi biết hai đầu mút; biểu thức toạ độ của các phép toán; dùng toạ độ để giải tam giác.

*Đường thẳng*
- Phương trình tổng quát và phương trình tham số. Lập phương trình khi biết điểm và véc-tơ pháp tuyến, điểm và véc-tơ chỉ phương, hoặc hai điểm.
- Hai đường thẳng cắt nhau, song song, trùng nhau, vuông góc. "Thiết lập được công thức tính góc giữa hai đường thẳng." Khoảng cách từ điểm đến đường thẳng.
- Liên hệ giữa đồ thị hàm bậc nhất và đường thẳng.

*Đường tròn*
- Lập phương trình khi biết tâm và bán kính, hoặc khi biết **ba điểm**; xác định tâm và bán kính từ phương trình.
- **Phương trình tiếp tuyến tại tiếp điểm.**

*Conic*
- Phần bắt buộc chỉ có: "Nhận biết được ba đường conic bằng hình học"; "Nhận biết được phương trình chính tắc"; vấn đề thực tiễn (Quang học).
- Các yếu tố đỉnh, tiêu điểm, tiêu cự, độ dài trục, tâm sai, đường chuẩn, bán kính qua tiêu thuộc **Chuyên đề 10.3**, tức phần tự chọn.

*Số gần đúng*
- "Hiểu được khái niệm số gần đúng, sai số tuyệt đối"; số gần đúng với độ chính xác cho trước; **sai số tương đối**; **số quy tròn** với độ chính xác cho trước; máy tính cầm tay.
- "Phát hiện và lí giải được số liệu không chính xác dựa trên mối liên hệ toán học đơn giản giữa các số liệu đã được biểu diễn…"

*Các số đặc trưng (mẫu không ghép nhóm)*
- Xu thế trung tâm: số trung bình, trung vị, **tứ phân vị**, mốt.
- Độ phân tán: khoảng biến thiên, **khoảng tứ phân vị, phương sai, độ lệch chuẩn**.
- Giải thích ý nghĩa và rút ra kết luận.

*Xác suất cổ điển*
- Phép thử, không gian mẫu, biến cố là tập con, biến cố đối, định nghĩa cổ điển, **nguyên lí xác suất bé**.
- Mô tả không gian mẫu: tung đồng xu 2 hoặc 3 lần, tung xúc xắc 2 lần.
- Tính xác suất bằng tổ hợp, bằng **sơ đồ hình cây** (ví dụ "tổng số chấm… bằng 7"), xác suất biến cố đối.

*Thực hành phòng máy (nếu trường có điều kiện)*
- Vẽ parabol; biểu thị véc-tơ trong Oxy; vẽ đường thẳng, đường tròn, conic và "xem xét sự thay đổi hình dạng… khi thay đổi các yếu tố trong phương trình".

**Chuyên đề học tập 10** ("Ứng dụng toán học vào giải quyết vấn đề liên môn và thực tiễn") — [CT Toán 2018 PDF](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)
- **10.1 Quy nạp toán học, nhị thức Newton:** chứng minh quy nạp; (a + b)ⁿ tổng quát; tam giác Pascal; hệ số của xᵏ trong (ax + b)ⁿ.
- **10.2 Hệ ba phương trình bậc nhất ba ẩn:** phương pháp Gauss, máy tính cầm tay; ứng dụng điện trở, cân bằng phản ứng hoá học, nguyên phân, kế hoạch sản xuất.
- **10.3 Ba đường conic và ứng dụng:** đỉnh, tiêu điểm, tiêu cự, trục, tâm sai, đường chuẩn, bán kính qua tiêu; conic là giao của mặt phẳng với mặt nón; quỹ đạo hành tinh.

**Phân kì theo bộ sách (Tập 1 ≈ HK1, Tập 2 ≈ HK2)** — [VietJack, tổng hợp lý thuyết Toán 10](https://vietjack.com/toan-lop-10/tong-hop-ly-thuyet-toan-lop-10.jsp); [VietJack, Toán 10 Cánh diều](https://vietjack.com/toan-10-cd/index.jsp)

| Bộ sách | Tập 1 | Tập 2 |
|---|---|---|
| **KNTT** | C1 Mệnh đề và tập hợp · C2 BPT và hệ BPT bậc nhất hai ẩn · C3 Hệ thức lượng trong tam giác · C4 Véc-tơ · C5 Các số đặc trưng của mẫu không ghép nhóm | C6 Hàm số, đồ thị và ứng dụng · C7 Phương pháp toạ độ trong mặt phẳng · C8 Đại số tổ hợp · C9 Xác suất theo định nghĩa cổ điển |
| **CTST** | C1 Mệnh đề và tập hợp · C2 BPT bậc nhất hai ẩn · C3 Hàm số bậc hai và đồ thị · C4 Hệ thức lượng · C5 Véc-tơ · C6 Thống kê | C7 BPT bậc hai một ẩn · C8 Đại số tổ hợp · C9 Toạ độ · C10 Xác suất |
| **Cánh Diều** | C1 Mệnh đề toán học, tập hợp · C2 BPT bậc nhất hai ẩn · C3 Hàm số và đồ thị · C4 Hệ thức lượng trong tam giác, véc-tơ | C5 Đại số tổ hợp · C6 Một số yếu tố thống kê và xác suất · C7 Phương pháp toạ độ |

**Đề thi tốt nghiệp THPT từ 2025 (môn Toán)**
- Thời gian 90 phút. Phần I: 12 câu nhiều lựa chọn. Phần II: 4 câu đúng/sai. Phần III: 6 câu trả lời ngắn. — [Tuyển Sinh Số, kết quả tìm kiếm về cấu trúc](https://tuyensinhso.vn/tin-moi/bo-de-on-thi-tot-nghiep-thpt-2025-mon-toan-cau-truc-moi-c402876.html); [Đại biểu Nhân dân](https://daibieunhandan.vn/chi-tiet-cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-10332424.html); [Quyết định 764/QĐ-BGDĐT (LuatVietnam)](https://luatvietnam.vn/giao-duc/quyet-dinh-764-qd-bgddt-2024-cau-truc-de-thi-ky-thi-tot-nghiep-thpt-tu-2025-302643-d1.html)
- Điểm: nhiều lựa chọn 0,25 điểm mỗi câu. Đúng/sai có 4 ý: đúng 1 ý được 0,1 điểm, đúng 2 ý 0,25, đúng 3 ý 0,5, đúng cả 4 ý 1 điểm. Trả lời ngắn môn Toán 0,5 điểm mỗi câu (các môn khác 0,25). — [Tuyển Sinh Số, cách chấm](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html)
- Phiếu trả lời Phần III: "Thí sinh tô bắt đầu từ trái sang phải và bỏ trống các ô bên phải nếu không dùng đến." Ví dụ đáp án "-1,5" và "1,5", nên phiếu có ô dấu trừ và ô dấu phẩy. Phần II tô Đúng hoặc Sai cho từng ý a, b, c, d. — [Tuyển Sinh Số, hướng dẫn phiếu 2025](https://tuyensinhso.vn/ban-tin/bo-gddt-huong-dan-su-dung-phieu-tra-loi-trac-nghiem-thi-tot-nghiep-thpt-2025-c410096.html)

### Inferences
- **Mức độ "conic":** dạng tính tiêu cự và tiêu điểm (`math.js:1474–1475`) vượt phần bắt buộc, sang Chuyên đề 10.3. Tuy vậy, sách giáo khoa vẫn định nghĩa tiêu điểm và tiêu cự khi giới thiệu elip, nên dạng này không sai chương trình. Nên gắn nhãn "mở rộng/chuyên đề" hoặc giảm trọng số, không cần bỏ.
- **Nhị thức Newton:** phần bắt buộc chỉ có n = 4 hoặc 5. Dạng "(a + b)ⁿ có bao nhiêu số hạng" với n = 4…9 (`:1489`) vượt mức. Hệ số trong (ax + b)ⁿ là chuyên đề.
- **Phân kì:** vì ba bộ sách lệch nhau, app nên mở chủ đề theo kiểu "mở ở cả hai kì nếu bộ nào đó dạy ở kì đó", giống quyết định đã chốt ở lớp 9.
  - HK1 chung: mệnh đề, tập hợp; BPT hai ẩn; hệ thức lượng; véc-tơ.
  - Hàm bậc hai, tam thức: HK1 với CTST và CD; HK2 với KNTT (riêng BPT bậc hai của CTST ở HK2).
  - Thống kê: HK1 với KNTT và CTST; HK2 với CD.
  - Tổ hợp, xác suất, toạ độ: HK2 cả ba bộ.
- **Máy tính cầm tay** được nêu đích danh cho lượng giác, hoán vị/chỉnh hợp/tổ hợp và số gần đúng. Câu trả lời ngắn trong đề thường cần làm tròn, nên app cần quy ước làm tròn rõ ràng.

### Gaps
- Không mở được Quyết định 764 gốc (thuvienphapluat trả 403). Thang điểm đúng/sai lấy từ trang tin tuyển sinh, chưa đối chiếu văn bản Bộ.
- Chưa xác minh được phiếu Phần III có đúng **4 cột** hay không: hình minh hoạ không đọc được. Nhiều nguồn không chính thức nói 4 kí tự, nhưng tôi chưa thấy văn bản. Khi thiết kế nên cho tối đa 4 kí tự, gồm cả dấu "−" và dấu ",", nhưng ghi đây là giả định.
- Không có số tiết từng chương theo phân phối chương trình của từng bộ sách. Tập 1/Tập 2 chỉ xấp xỉ học kì; một số trường dạy Hình song song với Đại số.
- Chưa kiểm được đề 2026 có đổi cấu trúc so với 2025 hay không. Nguồn năm 2026 vẫn mô tả 3 phần như trên.

---

## Câu 2. Bằng chứng cho học sinh 15–16 tuổi

### Takeaway
Có ba loại lỗi bền, và mỗi loại gợi ý trực tiếp một thiết kế app:
- Véc-tơ: chỉ cộng được khi có lưới.
- Hàm số: hình dung hàm qua công thức nhiều hơn qua định nghĩa.
- Tổ hợp: sau khi học, lỗi chính chuyển từ liệt kê lộn xộn sang lỗi thứ tự, lỗi lặp và lỗi tham số.

Luyện xen kẽ và truy hồi giãn cách vẫn là hai đòn bẩy có bằng chứng mạnh nhất. Tự điều chỉnh việc học có hiệu ứng trung bình khoảng 0,69.

### Cited Findings
- **Véc-tơ.** Nguyen & Meltzer (2003, *Am. J. Phys.* 71(6):630–638): nhiều sinh viên vẫn chưa hiểu phép cộng véc-tơ hai chiều sau khoá vật lí nhập môn. Một số em cộng được khi có lưới toạ độ nhưng không làm được khi bỏ lưới. Tác giả kêu gọi dạy thêm khái niệm véc-tơ. — [ComPADRE](https://www.compadre.org/portal/items/detail.cfm?ID=2659); [Barniol & Zavala 2014, PRST-PER](https://link.aps.org/doi/10.1103/PhysRevSTPER.10.010121)
- **Tổ hợp.** Batanero, Navarro-Pelayo & Godino (1997, *Educ. Stud. Math.* 32:181–199), 720 học sinh 14–15 tuổi ở Tây Ban Nha.
  - Tỉ lệ đúng: khoảng 40,8% ở nhóm đã học, 21,5% ở nhóm chưa học.
  - "Mô hình ẩn" của bài ảnh hưởng mạnh: dạng chọn đúng 40,7%, dạng phân phối 25,1%, dạng chia nhóm 24,2%. Dạng chia nhóm gần như không tiến bộ sau khi học.
  - Lỗi trung bình mỗi em, nhóm đã học: thứ tự (nhầm tổ hợp và chỉnh hợp) 2,24; lặp 1,60; tham số (nhầm vai trò m, n) 1,30; nhớ sai công thức 0,44; hiểu sai đề 0,41.
  - Nhóm chưa học chủ yếu liệt kê không hệ thống: 4,82 lỗi mỗi em.
  - Học sinh thường không nhận ra hai bài khác mô hình nhưng cùng lời giải.
  — [Batanero et al. 1997, trang tác giả](https://www.ugr.es/~batanero/pages/ARTICULOS/Implicitmodel.htm)
- **Khái niệm hàm số.** Vinner & Dreyfus (1989, *JRME* 20(4):356–366): người học dùng "hình ảnh khái niệm" nhiều hơn định nghĩa. Hình ảnh hàm thường dựa trên công thức. Hiện tượng "ngăn ô" nghĩa là giữ hai sơ đồ mâu thuẫn cùng lúc. — [Heingraj & Shield 2002 (MERGA)](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2002%20Annual%20Conference%20Proceedings/RP_Heingraj_Shield_2002.pdf); [Viirman et al., NOMAD](https://ncm.gu.se/wp-content/uploads/2020/06/15_4_005024_viirman.pdf). Tôi không đọc được bài gốc; các kết luận lấy qua nguồn thứ cấp.
- **Luyện xen kẽ.** Thử nghiệm ngẫu nhiên theo cụm, đăng kí trước, 54 lớp 7 (787 học sinh): nhóm xen kẽ đạt 61%, nhóm theo khối 38% trong bài kiểm tra không báo trước, d = 0,83. Sách giáo khoa trung bình có khoảng 78% bài luyện theo khối. — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770); [Rohrer et al. PDF](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf). Đã dẫn ở ghi chú lớp 8 và lớp 9.
- **Truy hồi giãn cách** giảm lo âu khi làm bài kiểm tra ở học sinh THCS. — [WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/). Đã dẫn ở ghi chú lớp 9.
- **Tự điều chỉnh việc học.** Dignath & Büttner (2008, *Metacognition and Learning*): hiệu ứng trung bình 0,69 cho các can thiệp ở tiểu học và trung học. Theobald (2021) có ghi g = 0,66 cho môn toán, nhưng chưa rõ con số này thuộc nghiên cứu nào. — [Dignath & Büttner 2008](https://doi.org/10.1007/s11409-008-9029-x)

### Inferences
- **Véc-tơ:** cần chuyển dần từ có lưới sang không lưới. Rô-bốt lớp 10 bắt đầu bằng véc-tơ trên lưới (đã có), sau đó cho phép cộng véc-tơ hình học (quy tắc ba điểm, hình bình hành) **không lưới**, rồi tới hợp lực.
- Ký hiệu véc-tơ phải có mũi tên. Đáp án "AC" trơn (`:1436–1442`) dễ đọc thành đoạn thẳng, củng cố đúng nhầm lẫn mà Nguyen & Meltzer mô tả. Đây là suy luận, chưa có số liệu trong app.
- **Tổ hợp:** nên có dạng **"chọn công cụ"**: cùng bối cảnh, hỏi "có tính thứ tự không? có lặp không?" trước khi tính, để nhắm đúng lỗi thứ tự và lỗi lặp. Nên có cặp bài cùng lời giải khác mô hình (chọn, phân phối, chia nhóm). Phương án nhiễu A↔C có sẵn ở `:1853` là tốt.
- **Hàm số:** nên có dạng đọc hàm từ bảng, biểu đồ, hàm từng khúc (gói cước), không chỉ từ công thức. Hiện mọi câu hàm số trong app đều cho bằng công thức.
- **Tự điều chỉnh:** sau mỗi chủ đề có thể cho em tự đánh giá "chắc / chưa chắc" rồi xem lại, chỉ bố mẹ thấy. Bằng chứng ở mức chung, chưa có nghiên cứu riêng cho app toán.

### Gaps
- Chưa tìm được nguồn sơ cấp đọc được về **hiểu biết thống kê** của học sinh 15–16 tuổi (Gal 2002 và các nghiên cứu về trung bình và độ lệch chuẩn). Mục này chỉ là khuyến nghị theo chương trình (giải thích ý nghĩa, phát hiện số liệu sai), không có số liệu nghiên cứu.
- Chưa có nghiên cứu về định dạng đúng/sai nhiều ý hay câu trả lời ngắn trong app luyện tập tự chọn. Khuyến nghị ở Câu 5 là suy luận từ bằng chứng truy hồi và xen kẽ.
- Hiệu ứng tự điều chỉnh riêng cho toán THPT chưa xác minh.

---

## Câu 3. Kiểm tra app: độ phủ, lỗi, sai lớp, lời lẽ (file:dòng)

### Takeaway
App đã có 9 bộ sinh đề lớp 10 (`MATH10`, `math.js:1391–1505`) cùng 5 dạng cũ (`MATH[10]`, `:1847–1856`), phủ đủ tên chủ đề.
- **Lỗi thật:**
  - phương trình tham số có hai đáp án đúng (khoảng 1,3% số câu dạng đó);
  - dấu trừ gạch nối ở phương trình căn và ở toàn bộ dạng "đỉnh parabol" cũ;
  - toán lớp 10 vẫn phát âm báo sai và gọi "bé";
  - rô-bốt lớp 10 vẫn dùng chế độ của lớp 8–9.
- **Lỗ hổng lớn:** mệnh đề đảo, điều kiện cần/đủ, phần bù; hệ BPT và bài toán thực tiễn; đồ thị, tập giá trị, hàm từng khúc; PT căn dạng chuẩn; véc-tơ nhân số và ứng dụng lực; góc giữa hai đường thẳng, tiếp tuyến, đường tròn qua ba điểm; tứ phân vị, phương sai, độ lệch chuẩn, sai số tương đối, quy tròn; sơ đồ cây. Không có định dạng đúng/sai hay trả lời ngắn.

### Cited Findings (nguồn là mã trong repo; số liệu từ lần chạy node của tôi)

**Cấu trúc**
- `MATH[10]` gồm 20 hàm `MATH10` và 5 hàm cũ, tổng 25. Trọng số: tập hợp 2, BPT hai ẩn 1, hệ thức lượng 2, véc-tơ 3, thống kê 2, hàm/tam thức 3, đường thẳng/conic 3, đếm 2, xác suất 2, cộng 5 dạng cũ (đỉnh, C, A, giá trị lượng giác góc nhọn, khoảng cách) (`:1505`, `:1847`).
- `grade.js:50` lấy khoảng 1/6 câu từ lớp 9.
- `MATH_TASKS` không có khoá 10, nên lớp 10 chỉ có câu chọn 1 trong 4 (`:1891–1950`).
- `formats.js` chỉ có các kiểu drag, match, order, find, group. Không có kiểu nhập số hay chùm đúng/sai.
- `plane.js` **chưa tồn tại**: kế hoạch lớp 8/9 dự định làm ở L8-2, L8-10, L9-9.

**Lỗi đáp án và lỗi đề**
1. **Hai đáp án đúng, phương trình tham số** `math.js:1476`.
   - Khi A(x₀; y₀) cùng phương với u (ví dụ A(−4; −5), u = (4; 5)), phương án nhiễu "x = u₁ + x₀t; y = u₂ + y₀t" là cùng một đường thẳng (đều qua gốc toạ độ).
   - Đo được 68/5.299 câu (1,3%). Ví dụ: "A(−4; −5), u = (4; 5)", hai phương án "x = −4 + 4t; y = −5 + 5t" và "x = 4 − 4t; y = 5 − 5t" đều đúng.
   - Cách sửa: loại trường hợp x₀u₂ = y₀u₁, hoặc đổi phương án nhiễu đó.
2. **Dấu trừ gạch nối, √(x + a) = b** `:1460`.
   - Đáp án `b*b-a` không qua `m9`, nên khi âm hiện "-5" trong khi phương án nhiễu là "−7".
   - Khoảng 5,6% câu dạng này (942/16.722) có đáp án mang gạch nối. Đáp án lộ ra vì khác kiểu chữ với các phương án còn lại.
3. **Dạng "đỉnh parabol" cũ** `:1848–1850`.
   - Gần 100% câu có dấu trừ gạch nối ("-2x²", "(-3; 9)").
   - 11,5% câu có "+ 0x" hoặc "+ 0" (ví dụ "y = -2x² + 0x + 0").
   - Phương án "(−h; k)" trùng đáp án khi h = 0, rồi `strOpts` bù bằng cách đổi số.
   - Dạng "Khoảng cách hai điểm" `:1855` cũng in gạch nối khi toạ độ âm.
4. **Phương án sai luôn cố định**: dạng giá trị lượng giác cũ `:1854` dùng `strOpts` lấy 3 mục đầu danh sách. Ví dụ "sin 30°": phương án luôn là {1, √3/2, √2/2}. Cả dạng này là góc nhọn, nội dung lớp 9 (ôn lại, không sai lớp).
5. **Đáp án lệch:**
   - "A ∪ B" ra đúng tập {1;…;9} trong 9,5% câu (671/7.090), vì mỗi phần tử có xác suất 0,5 thuộc A hay B (`:1396`).
   - Câu định lí côsin chỉ có 3 đáp án: 7, 13, 19 (`:1421–1422`).
   - Mốt có phương án nhiễu mo + 13/15/17, nằm ngoài miền dữ liệu 2–12, ở 5% câu (`:1448`).
   - Khoảng cách điểm–đường thẳng luôn dùng 3x + 4y (`:1472`).
   - Câu véc-tơ pháp tuyến khi a = b = 1 luôn ra (1; −1).
6. `o7` (`:1029`) luôn lấy 3 phương án sai đầu tiên theo thứ tự đã viết. Lỗi này đã ghi ở kế hoạch lớp 9 (L9-0) và ảnh hưởng cả lớp 10: nhiều câu cố định luôn hiện đúng bộ 3 phương án sai.
7. **Kiểm tra chung đã qua:** không có phương án trùng nhau, không có đáp án nằm ngoài danh sách phương án, không có undefined hay NaN, ở cả hai ngôn ngữ. Tỉ lệ đề rỗng (null) 0–26%, `safe4` sinh lại. Lỗi "0x" do `audit.js` báo ở "10x", "20x" là báo nhầm.
8. **Các dạng đã kiểm tay và đúng:**
   - định lí côsin (49, 169, 361 khớp);
   - diện tích ½bc·sinA;
   - R = a/(2 sin 30°);
   - Heron (6, 24, 30, 84, 36, 42);
   - tiêu cự elip, tiêu điểm parabol y² = 2px;
   - khoảng cách = t;
   - xác suất bi (C(r,2)/C(n,2), rb/C(n,2)) và xúc xắc;
   - tam thức âm giữa hai nghiệm;
   - véc-tơ vuông góc (−bc; ac);
   - giao khoảng [a; b) ∩ (c; d] = (c; b).

**Sai lớp**
- `:1489`: số số hạng của (a + b)ⁿ với n tới 9 vượt "n ≤ 5".
- `:1474–1475`: tiêu cự, tiêu điểm thuộc Chuyên đề 10.3 (xem Câu 1).
- Không thấy nội dung lớp 11 trở lên trong `MATH10`.

**Lời lẽ và phạt**
- `startMath` (`math.js:1952–1956`) không truyền `gentle`. Vì vậy `core.js:881` gọi `sfx.bad()` và `Mascot.oops()` khi học sinh lớp 10 chọn sai.
- Câu báo `grade.js:67` là "Chưa đúng, **bé** thử lại nhé!".
- Tiếng Anh đã làm đúng (`english.js:2555`: lớp 6–12 dùng `'teen'` kèm `why`).
- Không câu nào lớp 10 có `why`.
- Rô-bốt `robot.js:126` nói "**Bé** chạm điểm rô-bốt tới nhé!". Gợi ý `robot.js:186` in "x: -1 + (-2) = -3" bằng gạch nối.

**Trò chơi ở lớp 10**
- Rô-bốt: `robot.js:24` cho `lv≥8` dùng 'trans' (véc-tơ, cộng đối xứng trục khi `lv≥9`, `:62`), nên lớp 10 giống hệt lớp 9. Kế hoạch đã chốt: véc-tơ dời sang lớp 10, đối xứng trục là nội dung lớp 9. Lớp 10 nên chỉ dùng véc-tơ, mở rộng sang cộng hai véc-tơ, nhân số, hợp lực.
- Bể cá: `aquarium.js:23` cho `lv≥8` dùng 'prob' (xác suất lớp 8), lớp 10 không có gì mới.
- Cân: `balance.js:25` cho `lv≥9` dùng 'sys' (hệ hai ẩn). Lớp 10 có thể thêm hệ ba ẩn của Chuyên đề 10.2, nhưng đó là phần tự chọn.

### Inferences
- Mức độ: các câu cố định chiếm khoảng 1/6–1/3 mỗi bộ sinh đề. Phần tính toán chủ yếu một bước. Đề thi mới nặng về bài nhiều bước có bối cảnh, làm tròn số, chùm 4 ý, nên app hiện thiếu đúng phần ấy.
- Lớp 10 nằm ngoài nhóm tuổi trọng tâm 3–15 (`QUY-TAC.md` §1), nhưng app vẫn mở lớp 10–12 (`math.js:1953`). Nên ưu tiên sửa lỗi (L10-0) trước rồi mới mở rộng.

### Gaps
- Chưa kiểm hiển thị thật trên iPad (vỡ dòng của "x = −4 + 4t;  y = …", kí hiệu ℝ, ∣, ⁿ). Chưa chạy test giao diện.
- Chưa đo xác suất `o7` chọn cùng bộ 3 phương án sai theo từng câu cố định. Biết chắc là cố định vì `slice(0,3)` không xáo trước.

---

## Câu 4. 5–8 thay đổi nên làm (có căn cứ)

### Takeaway
Thứ tự ưu tiên: sửa lỗi và lời lẽ (L10-0); thêm định dạng "chùm đúng/sai" và "trả lời ngắn" kiểu êm; lấp lỗ hổng YCCĐ theo HK; rồi tới trò chơi trực quan (véc-tơ không lưới, parabol và conic bằng `plane.js`).

### Cited Findings
Căn cứ đã dẫn ở Câu 1–3: YCCĐ — [CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view); định dạng đề — [Tuyển Sinh Số](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html); lỗi tổ hợp — [Batanero 1997](https://www.ugr.es/~batanero/pages/ARTICULOS/Implicitmodel.htm); véc-tơ — [ComPADRE](https://www.compadre.org/portal/items/detail.cfm?ID=2659); xen kẽ — [IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770).

### Inferences (đề xuất)
1. **Chùm đúng/sai 4 ý** (định dạng mới, dùng cho lớp 10–12).
   - Một bối cảnh, 4 mệnh đề a–d, em chạm Đ hoặc S từng ý.
   - Ý sai thì hiện `why` cho riêng ý đó, cho làm lại ý đó. Không tính điểm, không hiện thang 0,1/0,25/0,5/1.
   - Rất hợp với mệnh đề và điều kiện cần/đủ, dấu tam thức, véc-tơ, thống kê.
   - Căn cứ: đề Phần II; truy hồi có phản hồi.
2. **Trả lời ngắn bằng bàn phím số êm.**
   - Ô nhập tối đa 4 kí tự, có phím "−" và ",", nhắc quy ước làm tròn ngay trong đề ("làm tròn đến hàng phần mười").
   - So khớp theo giá trị số, chấp nhận "0,5" và ",5"? (cần chốt). Không đồng hồ.
   - Sai thì gợi ý theo bậc, không lộ đáp số.
   - Căn cứ: đề Phần III; máy tính cầm tay có trong YCCĐ.
3. **Tổ hợp kiểu "chọn công cụ trước, tính sau".**
   - Bước 1 hỏi "thứ tự có quan trọng không, có lặp không", bước 2 tính.
   - Có cặp bài cùng lời giải khác mô hình. Thêm sơ đồ cây (xúc xắc hai lần, tổng bằng 7).
   - Căn cứ: Batanero 1997 (lỗi thứ tự 2,24, lặp 1,60, tham số 1,30 mỗi em sau khi học).
4. **Véc-tơ có mũi tên, đi từ có lưới sang không lưới, rồi tới lực.**
   - Hiển thị véc-tơ có mũi tên (span CSS, tránh kí tự kết hợp U+20D7 trên iPad cũ).
   - Rô-bốt lớp 10: cộng hai véc-tơ, k·véc-tơ, rồi "hợp lực kéo thuyền" không lưới.
   - Căn cứ: Nguyen & Meltzer 2003; YCCĐ "lực, chuyển động".
5. **Lấp YCCĐ theo HK** (mỗi mục là một dạng sinh số ngẫu nhiên kèm `why`):
   - **HK1:** mệnh đề đảo/tương đương/điều kiện cần–đủ; phần bù và hợp hai khoảng; đếm phần tử của hợp (|A∪B| = |A| + |B| − |A∩B|); hệ BPT, miền đa giác, bài toán thực tiễn tối ưu (lãi sản xuất); giá trị lượng giác của góc bù; định lí sin tìm cạnh; giải tam giác đo chiều cao/khoảng cách; véc-tơ k·a, ba điểm thẳng hàng, góc giữa hai véc-tơ; quy tròn số, sai số tương đối; tứ phân vị, phương sai, độ lệch chuẩn, giá trị bất thường.
   - **HK2 (hoặc HK1 với CTST/CD):** bảng giá trị và đồ thị parabol; tập giá trị; hàm từng khúc (cước taxi, cước điện thoại); √(ax² + bx + c) = dx + e có thử lại nghiệm ngoại lai; góc giữa hai đường thẳng; vị trí tương đối; phương trình qua hai điểm; đường tròn qua ba điểm; tiếp tuyến tại tiếp điểm; nhận dạng phương trình chính tắc; khai triển (a + b)⁴ và (a + b)⁵ (đủ số hạng); xác suất bằng sơ đồ cây; nguyên lí xác suất bé.
6. **`plane.js` cho lớp 10:** parabol kéo thả (đỉnh, trục, dấu tam thức tô màu theo đồ thị); miền nghiệm BPT hai ẩn (tô nửa mặt phẳng, kéo đỉnh đa giác để tìm cực trị F); conic thay a, b để xem hình đổi dạng, đúng như YCCĐ "thực hành phần mềm". Chấm bằng số sau khi bắt lưới, không so điểm ảnh.
7. **Bài nhiều bước có bối cảnh** (cổng parabol, xe qua hầm, đo chiều cao tháp, gói cước), mỗi bước một câu chọn hoặc nhập số, có `why` theo bước. Dùng chung khung "bài nhiều bước" của lớp 9.
8. **Chế độ "Ôn lớp 10 nhẹ nhàng" xen kẽ theo mạch**, dùng lại L9-1: trộn ba phần (chọn, Đ/S, trả lời ngắn), sổ ôn 1/3/7 ngày, tiến bộ chỉ hiện ở trang bố mẹ, không chữ "đề thi thử". Căn cứ: Rohrer d = 0,83.

### Gaps
- Kích thước và thứ tự các bản (L10-x) cần khớp với lộ trình L8/L9, vì `plane.js` và khung bài nhiều bước chưa có.
- Quy ước so khớp số cho ô trả lời ngắn (dấu phẩy hay dấu chấm, số 0 đứng đầu, phân số) cần chủ dự án chốt.

---

## Câu 5. Hỗ trợ định dạng đề mới một cách êm

### Takeaway
Giữ đúng hình thức (4 ý Đ/S, ô số tối đa 4 kí tự có "−" và ","), nhưng bỏ hết cơ chế thi: không đồng hồ, không điểm, không thang 0,1–1, sửa từng ý ngay.

### Cited Findings
- Đề Phần II: 4 ý a–d, chấm theo số ý đúng. Phần III: tô từ trái sang phải, có số âm và số thập phân ("-1,5"). — [Tuyển Sinh Số, phiếu 2025](https://tuyensinhso.vn/ban-tin/bo-gddt-huong-dan-su-dung-phieu-tra-loi-trac-nghiem-thi-tot-nghiep-thpt-2025-c410096.html); [Tuyển Sinh Số, cách chấm](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html)
- `core.js:878–879` đã có nhánh `'teen'`: không âm báo sai, hiện dòng `why`, không gọi "bé". Chỉ cần nối Toán vào.

### Inferences
- **Chùm Đ/S:**
  - Mỗi ý là một nút đôi Đ/S lớn (từ 48 px). Chạm xong hiện ngay ✓ nhẹ, hoặc dòng `why` cho ý đó.
  - Ý đã đúng thì khoá lại, ý chưa đúng thì cho chọn lại.
  - Kết thúc bằng câu mô tả ("Cả 4 ý đã rõ"), không hiện "3/4".
  - Câu sai đưa vào sổ ôn theo **từng ý**.
  - Mỗi chùm nên có ít nhất 1 ý Đ và 1 ý S, xáo thứ tự, tránh mẫu "luôn ĐĐSS".
- **Trả lời ngắn:**
  - Bàn phím số trong app (không gọi bàn phím hệ thống, tránh nhảy bố cục trên iPad), phím − , ⌫, tối đa 4 kí tự.
  - Đề luôn nói rõ cách làm tròn.
  - So khớp theo giá trị. Nếu em nhập đúng nhưng chưa làm tròn, nhắc "làm tròn đến hàng phần mười nhé", không tính là sai.
  - Gợi ý 3 nấc (cách nghĩ, bước đầu, bàn tay chỉ phím đầu tiên), đúng như QUY-TAC §2.
- Không dựng "đề 22 câu 90 phút". Chỉ trộn ba định dạng trong lượt luyện xen kẽ thường.

### Gaps
- Chưa có nghiên cứu về chùm Đ/S trong luyện tập không điểm. Thiết kế dựa trên quy tắc dự án và bằng chứng truy hồi.

---

## Câu 6. Sửa nhỏ cho L10-0

### Takeaway
Khoảng 10 việc nhỏ, chỉ sửa và gỡ rủi ro, nên làm sau L9-0 (V0j) và dùng lại hàm dấu trừ chung và `o7` đã xáo của đợt đó.

### Cited Findings (mã trong repo; đo bằng node)
- `math.js:1476`: hai đáp án đúng khi A cùng phương với u (1,3%).
- `math.js:1460`: đáp án âm in gạch nối (5,6% câu dạng này).
- `math.js:1848–1850`: dạng đỉnh cũ in gạch nối gần 100% câu, "+ 0x"/"+ 0" 11,5%.
- `math.js:1855`: khoảng cách hai điểm in gạch nối.
- `math.js:1854`: phương án sai cố định.
- `math.js:1952–1956`, `grade.js:67`: âm báo sai và chữ "bé".
- `robot.js:24`, `:62`, `:126`, `:186`: chế độ, chữ "Bé", gạch nối.

### Inferences (danh sách L10-0)
1. `:1476`: bỏ trường hợp `x0*u2 === y0*u1`, hoặc thay phương án "x = u₁ + x₀t…" bằng phương án đổi chỗ thành phần véc-tơ chỉ phương.
2. `:1460`: bọc đáp án bằng `m9(b*b-a)`. Nên đổi sang dạng chuẩn √(ax² + bx + c) = dx + e có bước thử lại nghiệm, vì dạng hiện tại chỉ ở mức lớp 9.
3. `:1848–1856` (5 dạng cũ): dùng hàm dấu trừ chung; bỏ "+ 0x", "+ 0", "1x", "-2x²"; tránh h = 0 hoặc viết phương án riêng. Dạng lượng giác góc nhọn: xáo danh sách phương án, hoặc thay bằng góc tù hay góc bù (đúng lớp 10).
4. `:1489`: giới hạn n ∈ {4, 5}. Đổi sang "khai triển (a + b)⁴, hệ số của a²b² là?" hoặc "số hạng thứ k".
5. `:1396`: giảm xác suất mỗi phần tử thuộc A, B (ví dụ 0,4), hoặc loại trường hợp A∪B = toàn bộ quá 1/3 số lần. `:1421–1422`: thêm bộ ba côsin. Tôi đã kiểm tay: góc 60°, AB = 16, AC = 6 cho BC = 14 (256 + 36 − 96 = 196). Góc 120°, AB = 5, AC = 3 cho BC = 7 thì đã có sẵn trong code. Bộ nào thêm mới cũng phải kiểm lại trước khi dùng. `:1448`: bỏ mo + 13/15/17, thay bằng số trung bình và trung vị của dãy.
6. `:1474–1475`: giữ, nhưng giảm trọng số hoặc gắn nhãn "mở rộng". Thêm câu nhận dạng phương trình chính tắc (đúng phần bắt buộc).
7. `startMath`: truyền `gentle: g => (g==='mn'||g<=5) ? <giữ như cũ> : 'teen'`, giống `english.js:2555`. Viết `why` cho từng dạng lớp 10, gợi cách nghĩ nhưng không lộ đáp án. Ví dụ:
   - "Đường thẳng có cùng véc-tơ chỉ phương và cùng một điểm thì là một";
   - "Điểm đầu của véc-tơ thứ hai trùng điểm cuối véc-tơ thứ nhất";
   - "Thứ tự có quan trọng không?";
   - "a > 0 thì tam thức âm ở đâu so với hai nghiệm?";
   - "Bình phương hai vế rồi thử lại nghiệm vào phương trình gốc".
   `grade.js:67` bỏ chữ "bé" khi `Grown.on()`.
8. Rô-bốt: `robot.js:62` đổi thành `lv===9` cho đối xứng trục, lớp 10 chỉ dùng véc-tơ, thêm cộng hai véc-tơ ở bản sau. `:126` bỏ "Bé". `:186` dùng `rbPt` hoặc hàm dấu trừ chung.
9. Bể cá lớp 10: `aquarium.js:23` tạm giữ 'prob' và ghi rõ "ôn lớp 8". Khi bể cá lớp 9 có 'prob2', thêm dạng "bắt 2 con không thả lại = tổ hợp" cho lớp 10.
10. Test `grade10-l10-0`, chạy `MATH[10]` khoảng 20.000 lần mỗi bộ, kiểm:
    - không có "-\d" dạng gạch nối;
    - không có "+ 0x", "+ 0 ", "1x";
    - phương trình tham số không có hai đáp án đúng (kiểm bằng toạ độ);
    - n ≤ 5 ở nhị thức;
    - lớp 10 không gọi `sfx.bad`;
    - `o7` có xáo.

### Gaps
- Chưa chạy test giao diện. Mọi số liệu trên chỉ từ node.
- Bộ ba côsin nào thêm mới ngoài bộ 16-6-14 đã kiểm cũng phải tính lại trước khi đưa vào.
