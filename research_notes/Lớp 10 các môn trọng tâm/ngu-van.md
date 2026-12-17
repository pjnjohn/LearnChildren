# Ngữ văn lớp 10: năm đầu THPT (15–16 tuổi), đọc theo thể loại, viết nghị luận, báo cáo nghiên cứu, văn bản thực dụng; Bé Học Vui nên đổi gì

Ghi chú nghiên cứu ngày 18/12/2026. Chỉ đọc repo, không sửa file nào ngoài file này. Số dòng `file:dòng` lấy từ cây làm việc nhánh `feat/them-noi-dung`. `js/viet.js` và `js/lantern.js` không có thay đổi chưa commit (commit gần nhất chạm `viet.js`: `15544001`), nên số dòng khớp ghi chú lớp 6–9.

Ghi chú này **không lặp lại** những gì ghi chú lớp 6–9 đã nêu: SRSD và Pathway; danh sách đen câu thơ hiện đại trong `RHET`; lỗi thiếu `gentle` trong `startViet` (`js/viet.js:1308-1311`); lỗi `classify`; bỏ `worksQ`; luật tác quyền (đời + 50 năm, hết ngày 31/12; quyền đứng tên vô thời hạn; bản dịch được bảo hộ riêng; ngoại lệ giảng dạy chỉ trong mạng nội bộ). Các điểm này lấy từ `reports/Kiểm chứng điểm còn mở.md` mục 3. Lớp 10 kế thừa các quyết định L6-0 → L9-0.

Ràng buộc: không thêm file âm thanh; chỉ dùng nội dung tự viết; văn bản cổ hết hạn thì trích được nhưng phải ghi tên; thơ chữ Hán chỉ dùng phiên âm kèm **dịch nghĩa tự viết**; chế độ `'teen'`, lời trung tính; vỏ "thư viện dưới gốc đa".

---

## 1. Lớp 10 phải đạt gì (GDPT 2018), ba bộ sách dạy gì theo HK1/HK2, chuyên đề học tập, và đề thi tốt nghiệp THPT từ 2025

### Takeaway
Lớp 10 là năm **đọc theo thể loại "gốc"**: thần thoại, sử thi, thơ (thơ Đường luật, hai-cư, thơ hiện đại), truyện (người kể chuyện, điểm nhìn), **kịch bản chèo hoặc tuồng**, nghị luận (có *Bình Ngô đại cáo*, *Hiền tài là nguyên khí của quốc gia*), văn bản thông tin tổng hợp; cộng **một chủ đề tác gia: Nguyễn Trãi** (cả ba bộ sách). Phần viết **giống nhau ở cả ba bộ**, sáu kiểu: nghị luận xã hội; phân tích, đánh giá tác phẩm (truyện, thơ); bài luận thuyết phục người khác từ bỏ một thói quen hoặc quan niệm; **báo cáo kết quả nghiên cứu** (có trích dẫn, cước chú); **nội quy hoặc hướng dẫn nơi công cộng**; **bài luận về bản thân**. Tiếng Việt lớp 10 ít mục: **lỗi dùng từ, lỗi trật tự từ**; **chêm xen, liệt kê**; **đánh dấu tỉnh lược, trích dẫn, cước chú**; **phương tiện phi ngôn ngữ**. Ba chuyên đề học tập: nghiên cứu văn học dân gian; sân khấu hoá tác phẩm; đọc và giới thiệu một tập thơ/truyện/tiểu thuyết. Đề tốt nghiệp THPT từ 2025: 120 phút, tự luận, **Đọc hiểu 4 điểm (5 câu) + Viết 6 điểm**, ngữ liệu **ngoài SGK**.

### Cited Findings

**Chương trình (yêu cầu cần đạt).** Nguồn bản đăng lại CT Ngữ văn 2018 là [Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474). Công cụ đọc chỉ trả về các mảnh trích ≤125 kí tự, và **phần trả lời lẫn nội dung lớp 9** (song thất lục bát, truyện thơ Nôm, bi kịch, truyền kì, trinh thám, thuyết minh danh lam, phỏng vấn — đều là yêu cầu lớp 9 đã ghi ở ghi chú lớp 9). Vì vậy chỉ giữ những mảnh **khớp với SGK lớp 10** dưới đây; phần còn lại xem mục Gaps.
- Đọc văn bản văn học, hình thức (cụm nguyên văn): "Nhận biết và phân tích được một số yếu tố của **sử thi, truyện thần thoại** như: không gian, thời gian, …" — [Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474).
- Đọc nội dung: "Phân tích và đánh giá được chủ đề, tư tưởng, thông điệp mà văn bản muốn gửi đến người đọc" — cùng nguồn.
- Nghị luận: "Nhận biết và phân tích được nội dung của luận đề, luận điểm, lí lẽ và bằng chứng tiêu biểu trong văn bản" — cùng nguồn.
- Thông tin: "Biết suy luận và phân tích mối liên hệ giữa các chi tiết và vai trò của chúng" — cùng nguồn.
- Kiến thức tiếng Việt lớp 10 (theo thứ tự nguồn trả về): "Lỗi dùng từ và cách sửa"; "Lỗi về trật tự từ và cách sửa"; "Biện pháp tu từ **chêm xen, liệt kê**: đặc điểm và tác dụng"; "Lỗi về **liên kết** đoạn văn và văn bản: dấu hiệu nhận biết và cách chỉnh sửa" (**cần kiểm** có thuộc lớp 10 không); "Cách **đánh dấu phần bị tỉnh lược** trong văn bản, cách **chú thích trích dẫn và ghi cước chú**"; "**Phương tiện giao tiếp phi ngôn ngữ**: hình ảnh, số liệu, biểu đồ, sơ đồ,…" — cùng nguồn. Các mục này khớp đúng nhãn `err10`, `list10`, `cite10` mà app đã có (`js/viet.js:917-936`), nên coi là đáng tin.
- Mạch chung THPT: kiến thức về "một số thể loại, tiểu loại ít thông dụng" gồm **thần thoại, sử thi, chèo hoặc tuồng**, truyện và thơ hiện đại…; Viết: "Viết thành thạo kiểu văn bản nghị luận và thuyết minh về các đề tài gắn với đời sống và định hướng nghề nghiệp" — cùng nguồn.
- **Chuyên đề học tập lớp 10** (dành cho học sinh chọn học, 35 tiết/năm theo trí nhớ, cần kiểm): **10.1** "Tập nghiên cứu và viết báo cáo về một vấn đề văn học dân gian"; **10.2** "Sân khấu hoá tác phẩm văn học"; **10.3** "Đọc, viết và giới thiệu một tập thơ, một tập truyện ngắn hoặc một tiểu thuyết" — cùng nguồn.

**Kết nối tri thức 10** — [VietJack, mục lục Soạn văn 10 KNTT](https://vietjack.com/soan-van-lop-10-kn/index.jsp). Tác giả trong ngoặc ghi theo trí nhớ.

| Bài | Đọc | Viết; Nói và nghe |
|---|---|---|
| **HK1** 1 *Sức hấp dẫn của truyện kể* | *Truyện về các vị thần sáng tạo thế giới* (thần thoại Hy Lạp/các dân tộc), *Tản Viên từ Phán sự lục* (Nguyễn Dữ, nguyên tác chữ Hán), *Chữ người tử tù* (Nguyễn Tuân); thực hành *Tê-dê* | phân tích, đánh giá một tác phẩm truyện; giới thiệu, đánh giá một tác phẩm truyện |
| 2 *Vẻ đẹp của thơ ca* | **chùm thơ hai-cư Nhật Bản**, *Thu hứng* (Đỗ Phủ, **thơ Đường luật**), *Mùa xuân chín* (Hàn Mặc Tử), *Bản hoà âm ngôn từ trong Tiếng thu của Lưu Trọng Lư*; thực hành *Cánh đồng* | phân tích, đánh giá một tác phẩm thơ; giới thiệu, đánh giá một bài thơ |
| 3 *Nghệ thuật thuyết phục trong văn nghị luận* | **Hiền tài là nguyên khí của quốc gia** (Thân Nhân Trung), *Yêu và đồng cảm*, *Chữ bầu lên nhà thơ* (Lê Đạt); thực hành *Thế giới mạng và tôi* | **luận thuyết phục người khác từ bỏ một thói quen hay quan niệm**; thảo luận vấn đề xã hội có ý kiến khác nhau |
| 4 *Sức sống của sử thi* | **Héc-to từ biệt Ăng-đrô-mác** (*I-li-át*), **Đăm Săn đi bắt Nữ Thần Mặt Trời**; thực hành *Ra-ma buộc tội* | **báo cáo nghiên cứu về một vấn đề**; trình bày báo cáo |
| 5 *Tích trò sân khấu dân gian* | **Xúy Vân giả dại** (chèo), **Huyện đường** (tuồng/chèo hài), *Múa rối nước hiện đại soi bóng tiền nhân*; thực hành *Hồn thiêng đưa đường* | báo cáo nghiên cứu về văn hoá truyền thống; nghe và phản hồi một bài thuyết trình nghiên cứu |
| **HK2** 6 *Nguyễn Trãi – "Dành còn để trợ dân này"* | tác gia Nguyễn Trãi; **Bình Ngô đại cáo**, *Bảo kính cảnh giới* (bài 43), *Dục Thúy Sơn*; thực hành *Ngôn chí*, *Bạch Đằng hải khẩu* | nghị luận về một vấn đề xã hội; thảo luận |
| 7 *Quyền năng của người kể chuyện* | *Người cầm quyền khôi phục uy quyền* (trích *Những người khốn khổ*, Hugo), *Dưới bóng hoàng lan* (Thạch Lam), *Một chuyện đùa nho nhỏ* (Sê-khốp); thực hành *Con khướu sổ lồng* | phân tích, đánh giá một tác phẩm văn học; thảo luận vấn đề văn học |
| 8 *Thế giới đa dạng của thông tin* | *Sự sống và cái chết*, *Nghệ thuật truyền thống của người Việt*, *Phục hồi tầng ozone*; thực hành *Tính cách của cây* | **nội quy hoặc hướng dẫn nơi công cộng**; thảo luận về văn bản ấy |
| 9 *Hành trang cuộc sống* | *Về chính chúng ta*, *Con đường không chọn* (R. Frost), *Một đời như kẻ tìm đường*; thực hành *Mãi mãi tuổi hai mươi* (Nguyễn Văn Thạc) | **bài luận về bản thân**; thuyết trình vấn đề xã hội có phương tiện phi ngôn ngữ |

**Cánh Diều 10** (sách chia bài theo **thể loại**, rõ nhất) — [VietJack, Soạn văn 10 CD](https://vietjack.com/soan-van-lop-10-cd/index.jsp):
- **HK1:** B1 **Thần thoại và sử thi** (*Hê-ra-clét đi tìm táo vàng*, *Chiến thắng Mtao Mxây*, *Thần Trụ trời*, *Ra-ma buộc tội*; tự đánh giá *Nữ Oa*) — viết nghị luận xã hội; B2 **Thơ Đường luật** (*Cảm xúc mùa thu* [Thu hứng], *Tự tình*, *Câu cá mùa thu*; tự đánh giá *Tỏ lòng* [Thuật hoài]) — **báo cáo kết quả nghiên cứu**; B3 **Kịch bản chèo và tuồng** (*Xúy Vân giả dại*, *Mắc mưu Thị Hến*, *Thị Mầu lên chùa*; tự đánh giá *Xử kiện*) — luận thuyết phục từ bỏ thói quen/quan niệm; B4 **Văn bản thông tin** (*Thăng Long – Đông Đô – Hà Nội…*, *Lễ hội Đền Hùng*, lễ hội Chăm; *Ok Om Bok*) — **nội quy, hướng dẫn; bài luận về bản thân**.
- **HK2:** B5 **Thơ văn Nguyễn Trãi** (*Đại cáo bình Ngô*, *Gương báu khuyên răn*; *Thư dụ Vương Thông lần nữa*); B6 **Tiểu thuyết và truyện ngắn** (*Kiêu binh nổi loạn*, *Người ở bến sông Châu*, *Hồi trống Cổ Thành*); B7 **Thơ tự do** (*Đất nước*, *Lính đảo hát tình ca trên đảo*, *Đi trong hương tràm*, *Mùa hoa mận*; *Khoảng trời, hố bom*); B8 **Văn bản nghị luận** (*Bản sắc là hành trang*, *Gió thanh lay động cành cô trúc*, *Đừng gây tổn thương*).

**Chân trời sáng tạo 10** — [VietJack, Soạn văn 10 CTST](https://vietjack.com/soan-van-lop-10-ct/index.jsp):
- **HK1:** B1 *Tạo lập thế giới* (thần thoại: *Thần Trụ trời*, *Prô-mê-tê và loài người*, *Đi san mặt đất*); B2 *Sống cùng kí ức của cộng đồng* (sử thi: *Đăm Săn chiến thắng Mtao Mxây*, *Gặp Ka-ríp và Xi-la*); B3 *Giao cảm với thiên nhiên* (thơ: *Hương Sơn phong cảnh*, *Thơ duyên*…); B4 *Những di sản văn hoá* (thông tin; viết **báo cáo nghiên cứu có trích dẫn, cước chú và phương tiện hỗ trợ**); B5 *Nghệ thuật truyền thống* (chèo, cải lương: *Thị Mầu lên chùa*, *Huyện Trìa xử án*…; viết **nội quy hoặc hướng dẫn**).
- **HK2:** B6 *Nâng niu kỉ niệm* (trữ tình); B7 *Anh hùng và nghệ sĩ* (**Bình Ngô đại cáo**, *Thư lại dụ Vương Thông*, *Bảo kính cảnh giới 43*, *Dục Thúy Sơn*); B8 *Đất nước và con người* (tự sự, kịch); B9 *Khát vọng độc lập và tự do* (*Hịch tướng sĩ*, *Nam quốc sơn hà*, *Tôi có một giấc mơ*; viết **bài luận về bản thân**).

**Đề thi tốt nghiệp THPT (từ 2025, chương trình 2018)**
- Đề 2025: 120 phút, hai phần **Đọc hiểu (4 điểm) và Viết (6 điểm)**; đọc hiểu một ngữ liệu văn học, nghị luận hoặc thông tin, **5 câu tự luận**; ngữ liệu **ngoài SGK** (2025 trích *Những vùng trời khác nhau* của Nguyễn Minh Châu); cấu trúc theo **QĐ 764/QĐ-BGDĐT ngày 08/3/2024** — theo tóm tắt kết quả tìm kiếm từ [Báo Lào Cai](https://baolaocai.vn/cau-truc-de-thi-tot-nghiep-thpt-ap-dung-tu-nam-2025-post391990.html), [Thư viện pháp luật](https://thuvienphapluat.vn/hoi-dap-phap-luat/de-ngu-van-thpt-2025-bao-nhieu-cau-138051758.html), [VnExpress](https://vnexpress.net/de-van-thi-tot-nghiep-thpt-2025-4906247.html). Có nguồn nhấn mạnh ngữ liệu ngoài SGK phải "tương đương về nội dung và độ khó" với văn bản đã học, để chống học tủ ([Đại Đoàn Kết](https://daidoanket.vn/de-thi-van-khong-dung-ngu-lieu-trong-sgk-co-lam-kho-hoc-sinh-10297658.html)).
- Đề 2026 (thi 11/6/2026): vẫn tự luận 120 phút, **tiếp tục dùng ngữ liệu ngoài SGK**, nội dung chủ yếu lớp 12, **một số câu lớp 10 và 11**, ba mức biết – hiểu – vận dụng — [Báo Quốc tế](https://baoquocte.vn/de-ngu-van-thi-tot-nghiep-thpt-nam-2026-404601.html). Đề nghiêng về công nghệ, AI; câu "Steve Jobs Việt Nam" gây tranh luận; giáo viên đánh giá phân hoá tốt — [Tiền Phong](https://tienphong.vn/tu-steve-jobs-den-ai-de-thi-van-tot-nghiep-thpt-2026-mang-dam-hoi-tho-cong-nghe-post1850500.tpo); [Tiền Phong, giáo viên nhận xét](https://tienphong.vn/giao-vien-danh-gia-de-mon-van-thi-tot-nghiep-thpt-2026-co-tinh-phan-hoa-tot-post1850506.tpo).

### Inferences
- **Sáu kiểu viết lớp 10 giống hệt ở ba bộ sách** (nghị luận xã hội; phân tích, đánh giá tác phẩm; luận thuyết phục từ bỏ thói quen/quan niệm; báo cáo nghiên cứu; nội quy/hướng dẫn; bài luận về bản thân). Đây là bằng chứng gián tiếp mạnh rằng chương trình quy định đúng sáu kiểu này; `write10` (`js/viet.js:950-960`) đã có đủ nhãn của cả sáu, nhưng chỉ ở dạng câu hỏi "biết về".
- **Thể loại chung của cả ba bộ:** thần thoại, sử thi, thơ (CD và KNTT có Đường luật: *Thu hứng*), chèo (*Xúy Vân giả dại*, *Thị Mầu lên chùa* có ở 2/3 bộ), tuồng hoặc hài (*Huyện đường* / *Mắc mưu Thị Hến* / *Huyện Trìa xử án* — cùng tích *Nghêu, Sò, Ốc, Hến*), truyện (người kể chuyện, điểm nhìn), nghị luận (*Bình Ngô đại cáo* ở cả 3 bộ), thông tin (di sản, lễ hội, văn hoá truyền thống). **Thơ hai-cư chỉ có ở KNTT**; thơ tự do ở CD.
- **Lệch HK giữa các bộ:** Nguyễn Trãi luôn ở HK2. Báo cáo nghiên cứu ở HK1 cả ba bộ. Chèo/tuồng ở HK1 cả ba bộ. Nội quy/hướng dẫn: HK1 (CD, CTST) nhưng HK2 (KNTT) → mở cả hai kì theo quyết định lớp 7. Bài luận về bản thân: HK1 (CD) nhưng HK2 (KNTT, CTST) → mở cả hai kì.
- **Đề THPT đo "đọc văn bản lạ" + đoạn nghị luận văn học + bài nghị luận xã hội**, giống đề vào 10 nhưng dài hơn. Lớp 10 chỉ góp "một số câu", nên app lớp 10 **không cần chế độ ôn thi**; chỉ cần tiếp nối bộ thẻ chiến lược thể loại và hai xưởng dàn ý của L9-2, nâng độ dài.
- **Văn bản lớp 10 rất lợi cho tác quyền:** gần như toàn bộ thể loại trung tâm là dân gian hoặc cổ (thần thoại, sử thi, chèo, tuồng, Nguyễn Trãi, Thân Nhân Trung, Đỗ Phủ, Bashō, Homer). Nhưng **nhiều văn bản là bản dịch** (chữ Hán, Hy Lạp, Ê-đê, Nhật), nên app chỉ được **tự dịch hoặc kể lại** (theo `reports/Kiểm chứng điểm còn mở.md` mục 3).

### Gaps
- **Chưa có nguyên văn đầy đủ yêu cầu cần đạt lớp 10.** Hoatieu bị cắt; công cụ đọc lẫn nội dung lớp 9; tải bản `.doc` của Bộ qua lawnet thất bại (mạng của sandbox chặn). Cần soát với TT 32/2018 bản PDF của Bộ: (a) mục "Lỗi về liên kết đoạn văn và văn bản" là lớp 10 hay lớp 11; (b) yêu cầu đọc thơ lớp 10 (theo trí nhớ: "yếu tố thi luật của thơ Đường luật như bố cục, niêm, luật, vần, nhịp, đối"; **cần kiểm**); (c) yêu cầu chèo/tuồng (theo trí nhớ: "đề tài, tích truyện, nhân vật, lời thoại, phương thức lưu truyền"; **cần kiểm**); (d) truyện (theo trí nhớ: "người kể chuyện ngôi thứ ba hoặc thứ nhất, **điểm nhìn**, sự thay đổi điểm nhìn"; **cần kiểm**); (e) số văn bản đọc mở rộng lớp 10.
- Không đọc được câu hỏi chi tiết đề THPT 2025 và 2026 (đề là ảnh). Độ dài "đoạn khoảng 200 chữ" và "bài khoảng 600 chữ" là **theo trí nhớ**, chưa kiểm.
- Thực hành tiếng Việt từng bài của KNTT/CD/CTST: trang mục lục không ghi tên mục, chưa đối chiếu được bài nào dạy chêm xen, bài nào dạy lỗi trật tự từ.
- Chưa đọc toàn văn QĐ 764/QĐ-BGDĐT.

---

## 2. Bằng chứng cho tuổi 15–16: dạy phân tích văn học, viết nghị luận có bằng chứng, viết báo cáo nghiên cứu, đọc văn cổ qua bản dịch, đọc phản biện truyền thông

### Takeaway
- **Viết nghị luận:** dạy viết trong các môn học cho hiệu quả lớn nhất ở **văn bản nghị luận (g = 0,42, 7 nghiên cứu)**; nhóm THPT g = 0,30 (18 nghiên cứu, KTC khoảng 0,06–0,54). Đây là số từ một bảng tóm tắt thứ cấp. Độ mạnh: **vừa**.
- **Thảo luận, tranh luận có hỗ trợ máy tính** tăng kĩ năng lập luận d = 0,39 nhưng **không** tăng kiến thức (d = 0,00). Độ mạnh: **vừa**.
- **SRSD ở THPT đại trà** và **dạy cấu trúc văn bản cho tuổi thiếu niên**: như ghi chú lớp 9 (bằng chứng nhỏ; hiệu quả cấu trúc văn bản mờ dần ở bài kiểm tra trễ).
- **Báo cáo nghiên cứu, đọc văn cổ qua bản dịch, đọc phản biện truyền thông ở tuổi 15–16:** **không tìm được** nguồn thực nghiệm trong đợt này (xem Gaps).

### Cited Findings
- Graham và cộng sự (2020), phân tích gộp dạy viết trong khoa học, xã hội, toán: nhóm **văn bản nghị luận g = 0,42 (7 nghiên cứu)**; nhóm **THPT g = 0,30 (18 nghiên cứu, KTC ≈ 0,06–0,54)** — theo bảng tóm tắt của [Clearing House Unterricht, TUM](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/08/CHU_KR29_ENG_Table.pdf) (nguồn thứ cấp, chưa đọc bài gốc).
- Wecker & Fischer (2014), học hợp tác có máy tính hỗ trợ: **kĩ năng lập luận d = 0,39; kiến thức d = 0,00** — [Clearing House Unterricht](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/11/CHU_KR9_ENG_Wecker_2014.pdf).
- Luận án ĐH Barcelona: phân tích gộp 21 nghiên cứu can thiệp viết nghị luận (ngôn ngữ Rôman), hiệu quả trung bình 0,94, **dị biệt lớn**, chưa bình duyệt — [diposit.ub.edu](https://diposit.ub.edu/dspace/bitstream/2445/190441/1/HVW_PhD_THESIS.pdf). Chỉ dùng làm tín hiệu yếu.
- Phân tích gộp "Writing Treatments for Students in Grades 6–12" (DOI 10.1037/edu0000819) — [eScholarship](https://escholarship.org/uc/item/3hm2v7j8); trang không trả nội dung, chưa có hệ số.
- Dùng lại từ ghi chú lớp 9 (nguồn đã dẫn ở đó): dạy cấu trúc văn bản lớp 4–6 g = 0,25 đọc hiểu, 0,57 tóm tắt, mất ở bài kiểm tra trễ ([bản ghi RRQ 2021](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2545476694)); SRSD nghị luận THPT chỉ có thử nghiệm nhỏ n = 20 ([ASU](https://keep.lib.asu.edu/system/files/c7/182215/Ray_asu_0010E_16912.pdf)); De La Paz (2005) SRSD viết nghị luận từ nguồn lịch sử, lớp 8 ([IJRLD](https://journals.ub.uni-koeln.de/index.php/IJRLD/article/download/1845/1890)); so sánh tranh biện với bài nghị luận theo SRSD ở THCS và THPT ([MDPI 2025](https://www.mdpi.com/2227-7102/15/11/1471)).

### Inferences
- **Xưởng nghị luận lớp 10 nên có phản biện và nguồn.** Hiệu quả lớn nhất của dạy viết nằm ở nghị luận (g = 0,42); tranh luận tăng lập luận nhưng không tăng kiến thức, nên app cần **bằng chứng đi kèm** (thẻ dữ kiện tự viết có nguồn), không chỉ "ý kiến A – ý kiến B". Hai kiểu bài lớp 10 hợp nhất: "**thuyết phục người khác từ bỏ một thói quen/quan niệm**" (cần mô hình người nghe: họ tin gì, vì sao, cách nói không công kích) và "**thảo luận vấn đề có ý kiến khác nhau**".
- **Báo cáo nghiên cứu nên dạy như một chuỗi thao tác nhỏ** (câu hỏi nghiên cứu → nguồn → trích dẫn trực tiếp/gián tiếp → cước chú → kết luận có giới hạn), vì đó chính là mục tiếng Việt 3.4 và kiểu viết chung của ba bộ. Không có bằng chứng thực nghiệm riêng; đây là suy luận từ chương trình và từ hiệu quả của dạy chiến lược viết.
- **Đọc văn cổ qua bản dịch:** không có bằng chứng, nhưng có lí do thiết kế: đặt **phiên âm (gốc, hết hạn) + dịch nghĩa tự viết từng chữ + dịch thơ tự viết** cạnh nhau, và hỏi "bản dịch mất gì so với nguyên tác?". Việc này còn giải quyết đúng vấn đề tác quyền (không chép bản dịch có người dịch).
- **Đọc phản biện truyền thông** khớp với "văn bản thông tin" lớp 10 và bài *Thế giới mạng và tôi* (KNTT B3), cùng đề THPT 2026 nghiêng về AI: nên có bài "thông tin này dựa vào nguồn nào? biểu đồ có cắt trục không?". Độ mạnh: **chưa kiểm** trong đợt này.

### Gaps
- Không tìm được phân tích gộp về **viết báo cáo nghiên cứu** ở THPT.
- Không tìm được nghiên cứu về **đọc văn học cổ qua bản dịch** hay dạy thơ Đường luật/chèo ở THPT, kể cả ở Việt Nam.
- Chưa có nguồn đã kiểm cho **media literacy** ở tuổi 15–16. Theo trí nhớ có phân tích gộp Jeong, Cho & Hwang (2012, *J. Communication*, d ≈ 0,37) nhưng **chưa kiểm**, không đưa vào phần trích.
- Chưa đọc bài gốc Graham et al. (2020) để kiểm hệ số nhóm THPT.

---

## 3. App hiện có gì cho Ngữ văn lớp 10: phủ yêu cầu, tác quyền, sai lớp, hai đáp án đúng, phạt, lời trẻ con

### Takeaway
`VIET[10]` (`js/viet.js:1205`) có **23 ô**: 8 bộ dùng chung (`worksQ(10)`, `MODE`, `rhetQ`, `POEM_FORM`, `STYLE`, `ARGUE`, `GENRE`, `hanViet`) và 15 ô `VIET10_X` (`:961`): `doc10`×3, `genre10`×2, `err10`×2, `list10`×2, `cite10`×2, `author10`×2, `write10`×2.

**Điểm tốt:** nhãn `VIET10_X` khớp chương trình 2018 tốt hơn mọi lớp trước: thần thoại, sử thi, hai-cư, chèo, tuồng, người kể chuyện, điểm nhìn, chủ thể trữ tình, Đường luật, lỗi dùng từ, lỗi trật tự từ, chêm xen, liệt kê, trích dẫn, cước chú, tỉnh lược, phương tiện phi ngôn ngữ, Nguyễn Trãi, và đủ sáu kiểu viết. DOC10 là văn bản **tự viết**, không chép đoạn SGK hiện đại.

**Vấn đề:**
1. **6/23 ô (26%) là bộ dùng chung theo SGK 2006, không có trong chương trình 2018:** `MODE` (phương thức biểu đạt), `STYLE` (phong cách ngôn ngữ), `ARGUE` (thao tác lập luận), `POEM_FORM` (bài lớp 6–9), `GENRE` (phần lớn lớp 11–12), `worksQ(10)` (danh mục SGK 2006).
2. **Tác quyền:** `STYLE:236` có câu "Sương chùng chình qua ngõ / Hình như thu đã về" (*Sang thu*, Hữu Thỉnh; theo trí nhớ ông còn sống → **còn bảo hộ**), không ghi tên. `rhetQ` mang theo cả danh sách đen của lớp 6–8. DOC10:896 có câu hai-cư Bashō dịch **rất gần** bản dịch quen thuộc trong SGK (theo trí nhớ: bản Nhật Chiêu "Ao cũ / con ếch nhảy vào / vang tiếng nước xưa"; **cần kiểm**).
3. **Số liệu không nguồn** ở DOC10:894 ("Theo báo cáo…"), đúng vào năm học dạy **trích dẫn và ghi nguồn**.
4. **Câu có thể tranh cãi:** "thăm quan" bị coi là sai ở `err10:919` và `cite10:936`. Đây là cặp từ đang tranh luận trong giới ngôn ngữ, nhiều người dùng "thăm quan". Cần `why` nói rõ quy ước theo từ điển nào.
5. **Lời trẻ con trong `err10`:** *Tấm Cám*, *Thánh Gióng*, "Mẹ mua cho em chiếc áo", xưng "em" — nội dung tiểu học cho tuổi 15–16.
6. **Thiếu:** chèo/tuồng có lời thoại thật; Đường luật có thi luật (niêm, luật, đối, bố cục); **phiên âm + dịch nghĩa** *Bình Ngô đại cáo*; điểm nhìn trong đoạn văn; mọi phần viết thật (dàn ý nghị luận, báo cáo, nội quy, bài luận về bản thân); lỗi liên kết (nếu thuộc lớp 10); chuyên đề sân khấu hoá.
7. **Vẫn phạt khi sai**, không ô nào có `why` (đếm: 0 lần `why` trong `:888-961`). Lồng đèn lớp 10 hỏi **tục ngữ lớp 4**.

### Cited Findings (bằng chứng trong code)

| Mục | App hiện có (file:dòng) | Đánh giá |
|---|---|---|
| **DOC10:891** | Thần khổng lồ đội trời, đắp cột, ném đất đá thành núi, đảo | Kể lại *Thần Trụ trời* (thần thoại dân gian Việt, không tác giả) bằng lời mới → **hợp lệ**. Nên ghi "(theo thần thoại Việt *Thần Trụ trời*)" vì văn bản này có ở CD B1 và CTST B1. Nhiễu "Truyện trinh thám, tìm thủ phạm" lộ. |
| **DOC10:892** | Tù trưởng trẻ vung khiên, "một bước vượt qua con suối", "gió nổi như bão" | Lời tự viết, **gợi** cảnh múa khiên trong *Đăm Săn* nhưng không chép câu của bản dịch → hợp lệ. Câu hỏi đúng đặc điểm sử thi (phóng đại, so sánh). Nhiễu "Châm biếm", "Nói giảm nói tránh" quá lộ. Nên thêm câu về **không gian cộng đồng** (cả buôn làng kéo đến xem). |
| **DOC10:893** | Người thợ làm trống, chiếc lá rụng | Tự viết. Hỏi "tâm trạng" ổn. Nhiễu "Vui vì sắp được nghỉ ngơi" lộ. |
| **DOC10:894** | "Theo báo cáo, mỗi năm thế giới thải ra hàng trăm triệu tấn rác nhựa… Hạt vi nhựa đã được tìm thấy trong muối ăn, nước uống và cả trong cơ thể người." | **"Theo báo cáo" không nêu báo cáo nào**: chính kiểu bằng chứng mà lớp 10 dạy tránh. Theo trí nhớ, OECD *Global Plastics Outlook* (2022) ghi khoảng 353 triệu tấn rác nhựa năm 2019 (**chưa kiểm**). Sửa: ghi nguồn đã kiểm, hoặc biến thành câu "**bằng chứng này còn thiếu gì?**" (đáp án: không nêu nguồn cụ thể). Nhiễu "Quảng cáo muối ăn" lộ. |
| **DOC10:895** | "Tuổi trẻ không phải để chờ đợi, mà để bắt đầu" | Tự viết, đúng kiểu "nêu ý kiến trái chiều rồi bác bỏ". Tốt cho bài "thuyết phục từ bỏ quan niệm". Nhiễu "Chỉ kể chuyện", "Chỉ miêu tả" lộ. |
| **DOC10:896** | "Ao cũ. Con ếch nhảy vào. Vang tiếng nước." | Bashō (mất 1694) **hết hạn**, nhưng **bản dịch tiếng Việt có người dịch được bảo hộ riêng**. Câu của app rất gần bản dịch quen thuộc (theo trí nhớ, Nhật Chiêu, còn bảo hộ; **cần kiểm**). Câu ba chữ dịch sát nghĩa có thể không đủ tính sáng tạo để được bảo hộ, nhưng an toàn nhất là: in **nguyên tác phiên âm Latin** (*furu ike ya / kawazu tobikomu / mizu no oto*, hết hạn) + **dịch nghĩa từng chữ do app tự viết**, ghi "(Ma-txư-ô Ba-sô)". Hiện câu **không ghi tên Bashō**. |
| **DOC10:897** | Cô gái trong vở chèo, quạt, "hát lẳng lơ" | Tự viết, gợi Thị Mầu (*Quan Âm Thị Kính*, chèo dân gian, hết hạn). Câu hỏi về thái độ người viết tốt. Nên ghi "(gợi theo nhân vật Thị Mầu trong chèo *Quan Âm Thị Kính*)". Chưa có **lời thoại chèo** thật nào. |
| **DOC10:898** | Ông giáo già chép tên học trò | Tự viết, câu "chi tiết gợi điều gì" tốt. Nhiễu "Ông bị mỏi tay" lộ. |
| **`genre10` (`:902-916`)** | 14 câu định nghĩa | **Đúng lớp, đáp án đúng.** *Đăm Săn* – Ê-đê; *Ô-đi-xê*, *I-li-át* – Hy Lạp; *Ra-ma-ya-na* – Ấn Độ; hai-cư – Nhật Bản đều đúng. Chỉ hỏi "biết về". **Thiếu:** thi luật Đường luật (bố cục đề – thực – luận – kết của bát cú, niêm, luật bằng trắc, đối ở hai câu thực và luận, vần bằng; **cần kiểm** từng mục); so sánh **chèo và tuồng**; vai chèo (đào, kép, hề, mụ ác); **lời thoại, tích trò**; khác nhau giữa thần thoại và sử thi; **thay đổi điểm nhìn**. |
| **`err10` (`:917-920`)** | 3 nhóm × 5 câu: lặp từ, dùng từ sai nghĩa, trật tự từ | **Đúng mục 1–2.** Các câu sai nghĩa "yếu điểm" (= điểm quan trọng), "cứu cánh" (= mục đích cuối cùng), "khẳng khái… rụt rè", "bàng quang" đúng là lỗi kinh điển. **Rủi ro:** "thăm quan" (`:919`) đang tranh luận; cần `why` nêu quy ước. "Bàng quang" vừa là lỗi chính tả vừa là lỗi nghĩa → có thể hai cách gọi, cần `why`. **Lời trẻ con** (`:918`): *Tấm Cám*, *Thánh Gióng*, "bạn Nam", "em". **Thiếu cách sửa:** chương trình nói "lỗi … và cách sửa"; nên có bài kéo thả sửa câu. |
| **`list10` (`:921-923`)** | 5 chêm xen, 5 liệt kê | **Đúng mục 3.1.** Thiếu **tác dụng** (chương trình ghi "đặc điểm và tác dụng"). Chêm xen trùng hình thức với **phụ chú** của `ISOL` (lớp 8), cần `why` phân biệt "tên gọi tu từ" và "thành phần câu". |
| **`cite10` (`:924-936`)** | 12 câu: trích dẫn trực tiếp/gián tiếp, cước chú, tỉnh lược […], phi ngôn ngữ, tài liệu tham khảo | **Đúng mục 3.4 và 4.** Lạc chủ đề: 2 câu Hán Việt ("tri", "nhân") và 1 câu "tham quan" nằm trong bộ trích dẫn. Chưa có câu **nhận diện trên đoạn văn thật** (ví dụ cho một đoạn có "[…]" và hỏi phần nào đã lược). |
| **`author10` (`:937-949`)** | 12 câu Nguyễn Trãi và trung đại | Đáp án đúng: hiệu Ức Trai; *Bình Ngô đại cáo* là "bản tuyên ngôn độc lập thứ hai"; khởi nghĩa Lam Sơn; *Quốc âm thi tập* chữ Nôm; *Phú sông Bạch Đằng* – Trương Hán Siêu; *Chuyện chức phán sự đền Tản Viên* – *Truyền kì mạn lục*. Câu UNESCO (`:943`) **nên sửa lời**: năm 1980 UNESCO đưa kỉ niệm 600 năm sinh Nguyễn Trãi vào danh sách kỉ niệm; cách nói "danh nhân văn hoá thế giới" là cách gọi phổ biến (theo trí nhớ; **cần kiểm** nguyên văn nghị quyết). *Phú sông Bạch Đằng*, *Nhàn* **không có** trong ba bộ SGK 2018 lớp 10. **Thiếu:** đọc chính văn bản Nguyễn Trãi (phiên âm, dịch nghĩa tự viết). |
| **`write10` (`:950-960`)** | 10 câu lí thuyết | Đủ nhãn sáu kiểu viết của ba bộ. Nhiễu lộ ("Lời trách mắng", "Chuyện cười", "Viết như một bài thơ", "Xin lỗi vì nói dở"). **Không có phần viết thật**; `VIET_TASKS` (`:1255`) dừng ở lớp 5. |
| **`STYLE` (`:234-240`, trong `VIET[10]`)** | 6 phong cách ngôn ngữ (SGK 2006) | **Không có trong chương trình 2018 lớp 10.** **Tác quyền:** `:236` "Sương chùng chình qua ngõ / Hình như thu đã về" (*Sang thu*, Hữu Thỉnh, còn bảo hộ), không ghi tên. Câu Hồ Chí Minh ("Nước Việt Nam có quyền hưởng tự do và độc lập…") hết hạn theo báo cáo kiểm chứng, nhưng cần ghi tên. Thêm "chùng chình qua ngõ" vào danh sách đen. |
| **`MODE` (`:114-119`)** | 5 phương thức biểu đạt | Khung SGK 2006; chương trình 2018 dùng "kiểu văn bản". Bỏ khỏi lớp 10. |
| **`ARGUE` (`:242-246`)** | Giải thích, chứng minh, bác bỏ, so sánh | "Thao tác lập luận" là SGK 2006 lớp 11. Chương trình 2018 lớp 10 dạy **luận đề, luận điểm, lí lẽ, bằng chứng**. Câu "bác bỏ" vẫn dùng được nếu đổi nhãn. |
| **`POEM_FORM` (`:111-113`)** | *Lượm*, *Đêm nay Bác không ngủ*, *Đồng chí*… | Bài lớp 6–9; ở lớp 10 chỉ hỏi tên bài → thể thơ, không luyện nhận thi luật. Thiếu thất ngôn bát cú Đường luật (*Thu hứng*), hai-cư, thơ tự do. |
| **`GENRE` (`:248-252`)** | 13 tác phẩm | Đúng lớp 10: *Bình Ngô đại cáo* (Cáo), *Hịch tướng sĩ* (CTST B9). Còn lại *Chí Phèo*, *Số đỏ*, *Hồn Trương Ba*, *Người lái đò sông Đà*… là lớp 11–12. **Thiếu chèo, tuồng, sử thi, thần thoại, hai-cư.** |
| **`worksQ(10)` (`:127`, `:262`)** | 12 cặp: *Bình Ngô đại cáo*, *Phú sông Bạch Đằng*, *Thuật hoài*, *Cảnh ngày hè*, *Nhàn*, *Độc Tiểu Thanh kí*, *Chinh phụ ngâm*, *Truyện Kiều*, *Hiền tài…*, *Trao duyên*, *Tỏ lòng*, *Tựa "Trích diễm thi tập"* | Danh mục SGK 2006. Trong SGK 2018 lớp 10 chỉ còn *Bình Ngô đại cáo*, *Hiền tài…* (KNTT), *Cảnh ngày hè* = *Bảo kính cảnh giới 43* (KNTT, CTST), *Thuật hoài/Tỏ lòng* (CD, tự đánh giá). **Trùng:** *Thuật hoài* và *Tỏ lòng* là **cùng một bài** nhưng nằm hai cặp → hai câu cùng đáp án, không sai nhưng thừa. *Truyện Kiều*, *Chinh phụ ngâm* là lớp 9. Tên tác giả không phạm tác quyền, nhưng **vô ích** (đề THPT dùng ngữ liệu ngoài SGK). Bỏ như lớp 6–9. |
| **`rhetQ` (ở lớp 10)** | 9 nhãn | Lớp 10 chỉ dạy **chêm xen, liệt kê** (đã có `list10`). `rhetQ` chỉ nên là ôn, và mang theo danh sách đen lớp 6–8 (*Bếp lửa*/Minh Huệ, *Viếng lăng Bác*, *Bên kia sông Đuống*, Trần Đăng Khoa, Tố Hữu, Đỗ Trung Quân…). |
| **`hanViet` (`:98-100`, mở rộng ở `:220`)** | Yếu tố Hán Việt lớp 6–7 (*mẫu thân*, *bạch mã*) | Ôn hợp lí cho văn trung đại, nhưng mức tiểu học/THCS. Lớp 10 cần Hán Việt **trong văn bản**: *nhân nghĩa*, *điếu phạt*, *hiền tài*, *nguyên khí*. |
| **Lồng đèn (`js/lantern.js:66, 90-95`)** | `lnMode`: lớp ≥ 8 là `'rhet'`; **lớp ≥ 9 hỏi tục ngữ mỗi lượt lẻ** | Lớp 10 (`Mini.lv()` = 10) hỏi **tục ngữ lớp 4** và câu `RHET` (có câu còn bảo hộ). Nên hỏi chêm xen/liệt kê, lỗi dùng từ, hoặc thể loại (thần thoại/sử thi/chèo). Câu dự phòng `:91` "Ông trời mặc áo giáp đen ra trận" (Trần Đăng Khoa) đã nêu ở lớp 8. |
| **Phạt khi sai** | `startViet` (`:1308-1311`) không có `gentle`/`'teen'`; 0 câu `why` trong `:888-961` | Chung với L6-0. |

### Inferences
- **Lớp 10 có nhãn đúng nhất trong cả app, nhưng mọi thứ dừng ở trắc nghiệm "biết về".** Không có văn bản dài, không đoạn chèo nào có lời thoại, không phiên âm Hán Việt nào, không bài sửa câu, không dàn ý.
- **Lỗi tác quyền lớp 10 nằm ở bộ dùng chung** (`STYLE:236`, `rhetQ`) và ở **bản dịch** (DOC10:896), không ở DOC10 tự viết. Test cần bắt "chùng chình qua ngõ" và câu hai-cư không ghi "Ba-sô".
- **Khoảng 35% ô lớp 10 (8/23) không phải nội dung lớp 10** (6 bộ SGK 2006 + 2 bộ ôn lớp dưới).

### Gaps
- Tình trạng còn sống của Hữu Thỉnh và người dịch hai-cư (Nhật Chiêu) theo trí nhớ, cần kiểm. Dù còn sống hay không, *Sang thu* (1977) vẫn còn bảo hộ.
- Nguyên văn nghị quyết UNESCO 1980 về Nguyễn Trãi chưa kiểm.
- Chưa sinh 2.000 câu lớp 10 để đo tỉ lệ thật của các nhãn sai lớp.
- Chưa kiểm quy ước "tham quan / thăm quan" của Từ điển tiếng Việt (Hoàng Phê) bản mới nhất.

---

## 4. 5–8 thay đổi nên làm (độ mạnh bằng chứng), thứ tự HK1/HK2, việc nhỏ cho L10-0

### Takeaway
Lớp 10 dùng lại bộ máy lớp 6–9 (thẻ chiến lược thể loại, Xưởng viết SRSD, Phòng phân tích "chi tiết → ý nghĩa", Xưởng nghị luận có phản biện, hai xưởng dàn ý của L9-2) và thêm sáu thứ: **Sân khấu chèo dưới gốc đa**, **Bàn phiên âm – dịch nghĩa** (Nguyễn Trãi, Đỗ Phủ, Bashō), **Bàn thi luật Đường luật**, **Phòng báo cáo nghiên cứu**, **Xưởng văn bản thực dụng** (nội quy/hướng dẫn, bài luận về bản thân), **Kính điểm nhìn**. Không cần chế độ ôn thi riêng.

### Đề xuất, xếp theo độ mạnh bằng chứng
1. **Xưởng nghị luận lớp 10: thuyết phục người khác từ bỏ một thói quen/quan niệm, và thảo luận ý kiến khác nhau (VỪA: nghị luận g = 0,42, THPT g = 0,30; tranh luận d = 0,39 cho lập luận; khớp ba bộ sách).**
   - Khung kéo thẻ: quan niệm của người nghe và lí do họ tin → luận điểm → lí lẽ → **bằng chứng có nguồn** → phản đề và đáp lại → lời kêu gọi không công kích.
   - Bài "bằng chứng nào mạnh hơn?" và "**bằng chứng này còn thiếu gì?**" (dùng lại DOC10:894 sau khi sửa).
   - Nối với đoạn nghị luận văn học ~200 chữ và bài nghị luận xã hội của L9-2, nâng độ dài (độ dài cụ thể chờ kiểm đề THPT).
   - Đề trung tính: dùng điện thoại trước giờ ngủ, "học văn để làm gì", AI viết hộ bài (khớp đề THPT 2026 nghiêng về AI).
2. **Phòng báo cáo nghiên cứu (căn cứ chương trình mục 3.4 và cả ba bộ; bằng chứng chiến lược viết VỪA, không có bằng chứng riêng).**
   - Chuỗi nhỏ: chọn câu hỏi nghiên cứu → đọc 3 "phiếu nguồn" tự viết (một nguồn yếu) → đặt trích dẫn trực tiếp có ngoặc kép, gián tiếp có ghi nguồn → thêm **cước chú** → đánh dấu tỉnh lược […] → kết luận có giới hạn.
   - Đề tài văn học dân gian và văn hoá truyền thống (khớp KNTT B5 và chuyên đề 10.1): ví dụ "vì sao tích Nghêu Sò Ốc Hến còn được diễn?".
   - Studio: trình bày báo cáo 2 phút có một hình/biểu đồ (phương tiện phi ngôn ngữ), quay trong máy, không thêm file âm thanh.
3. **Sân khấu chèo dưới gốc đa (căn cứ chương trình và cả ba bộ; chuyên đề 10.2 "sân khấu hoá"; bằng chứng riêng YẾU).**
   - Một đoạn **lời thoại chèo tự viết** (hoặc kể lại tích *Xúy Vân*, *Thị Mầu*, *Nghêu Sò Ốc Hến* bằng lời mới, ghi "theo chèo cổ"; chèo cổ là dân gian, hết hạn, nhưng **văn bản SGK là bản chỉnh lí có người soạn** nên không chép).
   - Bài: nhận vai (đào, kép, hề, mụ ác); tách **lời thoại, lời hát, chỉ dẫn sân khấu**; tìm tiếng cười của chèo hài; so chèo với tuồng.
   - Sân khấu hoá: con chọn vai, kéo nhân vật lên sân khấu vẽ bằng canvas, đọc lời thoại bằng TTS trong máy (không file âm thanh mới).
4. **Bàn phiên âm – dịch nghĩa (căn cứ chương trình; giải quyết tác quyền bản dịch; bằng chứng YẾU).**
   - *Bình Ngô đại cáo* (Nguyễn Trãi, hết hạn): đặt **phiên âm Hán Việt** đoạn mở đầu "Nhân nghĩa chi cử, yếu tại an dân…" cạnh **dịch nghĩa từng chữ do app tự viết**; hỏi luận đề nhân nghĩa và cấu trúc lập luận (tiền đề → thực tiễn → kết luận). **Không chép bản dịch Ngô Tất Tố hay bản SGK** (người dịch còn trong thời hạn bảo hộ hoặc cần kiểm).
   - *Thu hứng* (Đỗ Phủ): phiên âm + dịch nghĩa tự viết; *Bảo kính cảnh giới 43* (chữ Nôm, Nguyễn Trãi): **trích nguyên văn bản phiên Nôm phổ biến, ghi tên**, không chép chú thích.
   - Hai-cư Bashō: nguyên tác Latin + dịch nghĩa tự viết.
   - Câu hỏi đặc trưng: "bản dịch thơ mất gì so với nguyên tác?" (thể thơ, nhịp, chữ nhãn).
5. **Bàn thi luật Đường luật (căn cứ chương trình theo trí nhớ, cần kiểm; dùng lại bàn vần – nhịp lớp 8).**
   - Bát cú: tô màu bằng – trắc theo hàng dọc để thấy **niêm**; chạm tiếng vần (vần bằng cuối câu 1, 2, 4, 6, 8); ghép cặp **đối** ở câu 3–4 và 5–6; kéo nhãn đề – thực – luận – kết.
   - Văn bản: thơ Nôm Đường luật hết hạn có ghi tên (*Câu cá mùa thu* của Nguyễn Khuyến, *Tự tình* của Hồ Xuân Hương; đều có ở CD B2; người soạn kiểm câu chữ bản phổ biến).
6. **Kính điểm nhìn và người kể chuyện (căn cứ chương trình và KNTT B7).**
   - Đoạn văn tự viết kể **cùng một sự việc từ hai điểm nhìn** (ngôi thứ nhất và ngôi thứ ba hạn tri); con chọn câu nào lộ điểm nhìn, chỗ nào **điểm nhìn chuyển**.
   - Thần thoại và sử thi: thẻ so sánh (thời gian nguyên thuỷ, thần linh vs. người anh hùng cộng đồng, lời kể trang trọng, phóng đại).
   - Không tóm tắt văn bản hiện đại còn bảo hộ (Nguyễn Tuân, Hàn Mặc Tử còn trong hạn? — cần kiểm: Hàn Mặc Tử mất 1940, có lẽ đã hết hạn; Nguyễn Tuân mất 1987, còn bảo hộ).
7. **Xưởng văn bản thực dụng: nội quy/hướng dẫn và bài luận về bản thân (căn cứ cả ba bộ).**
   - Nội quy thư viện dưới gốc đa: kéo thả mục, sửa câu mơ hồ ("không được làm ồn quá"), thêm biểu tượng (phi ngôn ngữ). Kiểm "dễ thực hiện chưa, có ai làm, làm khi nào?".
   - Bài luận về bản thân: dàn ý trải nghiệm → điều học được → giá trị; **lưu chỉ trong máy**, không gửi đi, không bắt buộc viết về chuyện riêng tư; lời trung tính.
8. **Tiếng Việt lớp 10 thành bài sửa câu (căn cứ chương trình mục 1–4).**
   - Lỗi dùng từ, trật tự từ: **kéo thả sửa câu**, không chỉ gọi tên lỗi; câu lấy từ văn cảnh tuổi 15–16 (CLB, dự án, mạng xã hội).
   - Chêm xen, liệt kê: thêm câu "**tác dụng**".
   - Tỉnh lược […], cước chú: nhận diện trên đoạn văn thật.
   - Phương tiện phi ngôn ngữ: biểu đồ cắt trục, hình minh hoạ lệch nội dung (nối với đọc phản biện truyền thông).

### Thứ tự HK1 / HK2 đề xuất (lấy Cánh Diều làm trục vì chia đúng theo thể loại; tên chủ đề tự đặt)
Theo quyết định lớp 7, chủ đề mà các bộ đặt ở hai kì khác nhau thì mở cả hai kì (nội quy/hướng dẫn, bài luận về bản thân).
- **HK1, tuần 1–4 · *Thuở các vị thần và người anh hùng*.** Thần thoại (*Thần Trụ trời* kể lại), sử thi (đoạn tự viết gợi *Đăm Săn*; tóm tắt *I-li-át* bằng lời mới, ghi "theo Hô-me-rơ"). Kính điểm nhìn bản đầu. Viết: nghị luận xã hội. Tiếng Việt: **lỗi dùng từ**.
- **HK1, tuần 5–8 · *Thơ Đường luật và hai-cư*.** Bàn thi luật; phiên âm *Thu hứng* + dịch nghĩa tự viết; hai-cư Bashō. Viết: **báo cáo nghiên cứu** (Phòng báo cáo). Tiếng Việt: **trích dẫn, cước chú, tỉnh lược**.
- **HK1, tuần 9–13 · *Sân khấu chèo dưới gốc đa*.** Chèo, tuồng, tích Nghêu Sò Ốc Hến. Viết: **luận thuyết phục từ bỏ thói quen/quan niệm** (Xưởng nghị luận). Nói: thảo luận ý kiến khác nhau. Tiếng Việt: **lỗi trật tự từ**.
- **HK1, tuần 14–18 · *Di sản và thông tin*.** Văn bản thông tin tự viết về lễ hội, di sản (dữ kiện phải kiểm; dùng tên 34 tỉnh, thành mới). Viết: **nội quy/hướng dẫn**; **bài luận về bản thân** (mở cả hai kì). Tiếng Việt: **phương tiện phi ngôn ngữ**.
- **HK2, tuần 19–23 · *Nguyễn Trãi – nhân nghĩa và an dân*.** Bàn phiên âm *Bình Ngô đại cáo*, *Bảo kính cảnh giới 43* (Nôm, ghi tên). Viết: nghị luận xã hội. Nói: thuyết trình có phương tiện phi ngôn ngữ.
- **HK2, tuần 24–27 · *Người kể chuyện*.** Kính điểm nhìn đầy đủ; truyện ngắn tự viết; tóm tắt Hugo, Sê-khốp bằng lời mới (nguyên tác hết hạn, bản dịch còn bảo hộ). Viết: **phân tích, đánh giá tác phẩm truyện**. Tiếng Việt: **chêm xen, liệt kê**.
- **HK2, tuần 28–31 · *Thơ hiện đại và thơ tự do*.** Thơ mẫu tự viết; thơ Thơ mới đã hết hạn nếu kiểm được. Viết: **phân tích, đánh giá tác phẩm thơ**.
- **HK2, tuần 32–35 · *Văn bản nghị luận và hành trang*.** Nghị luận tự viết; *Hiền tài là nguyên khí của quốc gia* (Thân Nhân Trung, chữ Hán: phiên âm câu đầu + dịch nghĩa tự viết). Viết: phân tích, đánh giá tác phẩm văn học; **nội quy/hướng dẫn**, **bài luận về bản thân** (mở lại). Chuyên đề tuỳ chọn: sân khấu hoá; giới thiệu một tập truyện.

### Việc nhỏ cho đợt L10-0 (gộp vào V0, sau L9-0)
1. **`'teen'` và `why` cho mọi ô `VIET10_X`** (việc `gentle` cho `startViet` nằm trong L6-0). `why` hỏi cách nghĩ, không lộ đáp án. Ví dụ: `err10` "Thử thay từ ấy bằng nghĩa từ điển: câu còn hợp lí không?"; `list10` "Bỏ phần in đậm đi: câu còn đủ ý không? Nếu còn, đó là phần chêm vào."; `genre10` "Truyện kể về thần hay về người anh hùng của cộng đồng?".
2. **`STYLE:236`:** thay "Sương chùng chình qua ngõ / Hình như thu đã về" (*Sang thu*, Hữu Thỉnh, còn bảo hộ) bằng ca dao hoặc thơ hết hạn có ghi tên; thêm "chùng chình qua ngõ" vào danh sách đen.
3. **DOC10:896:** ghi tên Bashō; thay câu dịch bằng nguyên tác Latin + dịch nghĩa tự viết khác bản SGK; hỏi đặc điểm hai-cư.
4. **DOC10:894:** bỏ "Theo báo cáo" mơ hồ — hoặc ghi nguồn đã kiểm, hoặc thêm câu hỏi thứ hai "bằng chứng nào còn thiếu?". Thay nhiễu lộ ở `:891-898` ("Truyện trinh thám, tìm thủ phạm", "Quảng cáo muối ăn", "Ông bị mỏi tay", "Châm biếm, giễu cợt").
5. **DOC10:891, :897:** thêm "(theo thần thoại Việt *Thần Trụ trời*)", "(gợi theo nhân vật Thị Mầu, chèo *Quan Âm Thị Kính*)". Thêm 3 đoạn DOC10 tự viết: **một lời thoại chèo ngắn** (hỏi vai, lời hát/lời nói), **một đoạn phiên âm + dịch nghĩa** câu mở *Bình Ngô đại cáo* (hỏi luận đề nhân nghĩa), **một đoạn có điểm nhìn chuyển**.
6. **`err10` (`:918-920`):** thay câu tiểu học (*Tấm Cám*, *Thánh Gióng*, "Mẹ mua cho em") bằng câu bối cảnh THPT; thêm `why` cho "thăm quan" nêu rõ quy ước từ điển hoặc thay bằng cặp không tranh cãi (ví dụ *bàng quan / bàng quang* giữ, *yếu điểm / điểm yếu* giữ); thêm **một bài sửa câu** dạng kéo thả vào `VIET_TASKS[10]`.
7. **`cite10` (`:933-936`):** chuyển 2 câu Hán Việt và câu "tham quan" ra khỏi bộ trích dẫn; thêm 2 câu nhận diện tỉnh lược và cước chú trên đoạn văn thật.
8. **`author10:943`:** đổi lời câu UNESCO thành "Năm 1980, UNESCO đưa kỉ niệm 600 năm sinh của Nguyễn Trãi vào danh sách…" sau khi kiểm. Thêm 2 câu từ chính văn bản: luận đề "nhân nghĩa – an dân", bố cục *Bình Ngô đại cáo*.
9. **Bỏ khỏi `VIET[10]` (`:1205`):** `worksQ(10)`, `MODE`, `STYLE`, `ARGUE`, `POEM_FORM`, `GENRE`; `rhetQ`, `hanViet` chỉ giữ làm ôn (một ô). Thay bằng:
   - **`GENRE10`**: thần thoại, sử thi, thơ Đường luật (thất ngôn bát cú/tứ tuyệt), hai-cư, chèo, tuồng, cáo, truyện ngắn, tiểu thuyết, văn bản thông tin; nhận **từ đoạn trích** chứ không từ tên bài;
   - **`POEM10`**: thi luật Đường luật trên thơ Nôm hết hạn có ghi tên (*Câu cá mùa thu*, *Tự tình*), sau khi kiểm luật;
   - **`ARGUE10`**: luận đề / luận điểm / lí lẽ / bằng chứng (dùng lại câu `ARGUE` có sẵn, đổi nhãn).
10. **`genre10`:** thêm câu chèo và tuồng khác nhau, vai chèo, thần thoại và sử thi khác nhau, điểm nhìn chuyển; thay nhiễu lộ ("Bài thơ ngắn ba dòng" cho câu sử thi; "Một điệu hò Nam Bộ").
11. **`write10`:** thay nhiễu lộ; thêm `VIET_TASKS[10]` dạng `order` cho (a) dàn ý bài thuyết phục, (b) các phần của báo cáo nghiên cứu, (c) mục của một bản nội quy.
12. **`lantern.js:93`:** lớp 10 thay `PROVERB` bằng `list10`/`err10` hoặc thể loại; đổi `lnMode` (`:66`) để lớp ≥ 10 không chỉ dùng `RHET`.
13. **Test `grade10-l10-0`:**
    - lớp 10 sai không gọi `sfx.bad`/`Mascot.oops`; mọi câu `VIET10_X` có `why`, `why` không chứa đáp án;
    - 2.000 câu lớp 10 không có nhãn "Phương thức biểu đạt", "Phong cách ngôn ngữ", "Thao tác lập luận", hay tên *Chí Phèo*, *Số đỏ*, *Hồn Trương Ba*, *Người lái đò*, *Lượm*, *Đồng chí*;
    - không chứa "chùng chình qua ngõ", "áo giáp đen", "có ai ngờ", "Tấm Cám", "Thánh Gióng";
    - mọi đoạn có "ếch nhảy" mang tên Bashō; mọi đoạn có "Nhân nghĩa chi cử" hoặc "Bình Ngô" mang tên Nguyễn Trãi;
    - không có "Bé" trong lời lớp 10;
    - `VIET[10]` có ít nhất 1 câu chèo có lời thoại, 1 câu phiên âm – dịch nghĩa, 1 câu sửa lỗi dùng từ dạng kéo thả, 1 câu tác dụng chêm xen/liệt kê.

### Gaps
- Bàn thi luật Đường luật và vai chèo dựa trên yêu cầu cần đạt **theo trí nhớ**; cần soát TT 32/2018 trước khi làm.
- Phiên âm *Bình Ngô đại cáo*, *Thu hứng*, *Bảo kính cảnh giới 43*, *Câu cá mùa thu*, *Tự tình* cần đối chiếu một bản phổ biến; dịch nghĩa phải do app viết và chủ dự án duyệt.
- Văn bản luyện tập tự viết (chèo, điểm nhìn, thông tin di sản) cần chủ dự án duyệt giọng điệu; dữ kiện văn bản thông tin cần soát như bộ Lịch sử – Địa lí.
- Tình trạng tác quyền theo trí nhớ, cần kiểm: Hàn Mặc Tử (mất 1940, có lẽ hết hạn), Nguyễn Tuân (mất 1987, còn bảo hộ), Thạch Lam (hết hạn theo báo cáo kiểm chứng), người dịch Ngô Tất Tố (mất 1954, có lẽ hết hạn từ 2005, nhưng các bản SGK có hiệu đính của người khác).
- Dạng app của Phòng báo cáo, Sân khấu chèo, Bàn phiên âm chưa có bằng chứng riêng; đây là suy luận từ chương trình, phân tích gộp viết nghị luận và ràng buộc tác quyền.
