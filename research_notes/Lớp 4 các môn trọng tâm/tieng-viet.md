# Tiếng Việt lớp 4: bé 9–10 tuổi đọc hiểu sâu hơn, mở vốn từ và ngữ pháp, viết bài nhiều đoạn; Bé Học Vui nên đổi gì

Ghi chú nghiên cứu ngày 18/12/2026. Chỉ đọc repo, không sửa file nào ngoài file này. Bằng chứng trong code ghi `file:dòng`, đối chiếu cây làm việc trên nhánh `feat/them-noi-dung`; `js/viet.js` không có thay đổi chưa commit.

Ràng buộc:
- Không thêm file âm thanh. Chỉ dùng giọng máy trên thiết bị và bản ghi HoaiMy/NamMinh đã có.
- Chỉ dùng nội dung tự viết. Không chép bài SGK hay thơ có tác quyền.

Ghi chú này **không lặp** phần lớp 2–3 đã có: đọc lại 3 lần, Xưởng viết SRSD, chính tả theo vùng, "Sáo đọc cùng bé", `vi_check --grade 3`, đợt L3-0. Ở đây chỉ thêm phần riêng của lớp 4 và cách nối tiếp bộ máy đó.

Lưu ý: `vi_check` **chưa có trong repo**. `find` không thấy file nào tên `vi_check*`; thư mục `tools/` chỉ có `en_check.mjs`. Nó vẫn là công cụ dự kiến.

## 1. Lớp 4 phải đạt gì (GDPT 2018; TT 101/2026 không đổi), và ba bộ sách dạy theo chủ điểm nào

### Takeaway
Đã đối chiếu bản đăng lại của chương trình. Các con số chốt:
- Đọc **80–90 tiếng/phút**.
- Thuộc lòng **≥ 10 đoạn hoặc bài, mỗi đoạn khoảng 80 chữ**. Đọc mở rộng **35 văn bản văn học + 18 văn bản thông tin** mỗi năm.
- Độ dài ngữ liệu: truyện và kịch **280–330 chữ**, bài miêu tả **200–250 chữ**, thơ **100–120 chữ**, văn bản thông tin **150–180 chữ**.
- Lớp 4 **không còn chỉ tiêu tốc độ nghe – viết** (lớp 1–3 có).

Điểm mới so với lớp 3:
- **Đọc hiểu:** chủ đề; **tóm tắt**; nhân vật qua hình dáng, điệu bộ, hành động, lời thoại; trình tự **nhân quả**; quan hệ nhân vật qua **cách xưng hô**; hình ảnh trong thơ; **lời thoại trong kịch**; **tác dụng của nhân hoá**.
- **Kiến thức:** **yếu tố Hán Việt thông dụng**, **thành ngữ dễ hiểu**, **tác dụng của việc chọn từ**; danh từ, động từ, tính từ; danh từ chung và riêng; thành phần chính của câu; trạng ngữ; **dấu gạch nối** (mới) cùng gạch ngang, ngoặc kép, ngoặc đơn; câu chủ đề; bố cục 3 phần; viết tên cơ quan, tổ chức.
- **Viết:** chuyển từ "đoạn" lên **"bài văn"**: thuật việc, kể lại chuyện (kể cả đoạn tưởng tượng), tả con vật và cây cối **có dùng nhân hoá**. Thêm đoạn nêu tình cảm, đoạn nêu lí do thích một câu chuyện, hướng dẫn 2–3 bước, báo cáo thảo luận nhóm, **đơn theo mẫu**, thư.
- Khác lớp 3: lớp 4 **có đơn**.

### Cited Findings
- **Kĩ thuật đọc:**
  - Đọc đúng và diễn cảm truyện, kịch, thơ, bài miêu tả; nhấn giọng, thể hiện cảm xúc.
  - Tốc độ **80–90 tiếng/phút**.
  - Đọc thầm nhanh hơn lớp 3; **dùng từ điển học sinh** để tra từ mới; ghi chép vắn tắt ý quan trọng.
  - Nguồn: [Hoatieu, Chương trình GDPT môn Ngữ văn (bản đăng lại)](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)
- **Đọc hiểu văn bản văn học** ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)):
  - *Nội dung:* nhận biết chi tiết, nội dung chính, **chủ đề**; hiểu điều tác giả muốn nói (có gợi ý); **tóm tắt truyện đơn giản**.
  - *Hình thức:* đặc điểm nhân vật qua **hình dáng, điệu bộ, hành động, lời thoại**; trình tự sự việc theo **quan hệ nhân quả**; quan hệ giữa các nhân vật qua **cách xưng hô**; **hình ảnh trong thơ**; **lời thoại trong kịch**; **tác dụng của nhân hoá**.
  - *Liên hệ:* nêu tình cảm, suy nghĩ sau khi đọc; nêu truyện hoặc bài thơ yêu thích kèm lí do; nêu cách ứng xử nếu gặp tình huống tương tự.
  - *Đọc mở rộng:* ≥ **35** văn bản văn học/năm; **thuộc lòng ≥ 10 đoạn thơ, bài thơ hoặc đoạn văn, mỗi đoạn khoảng 80 chữ**.
- **Đọc hiểu văn bản thông tin** ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)):
  - Nhận biết thông tin chính và **tóm tắt**.
  - Các loại: chỉ dẫn các bước; thư thăm hỏi, cảm ơn, xin lỗi; đơn; giấy mời; báo cáo công việc. Nhận biết **bố cục 3 phần**.
  - Đọc thông tin qua hình ảnh, số liệu; đọc mở rộng ≥ **18** văn bản/năm.
- **Viết** ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)):
  - *Kĩ thuật:* viết đúng tên riêng của cơ quan, tổ chức. Trang không ghi chỉ tiêu chữ/15 phút cho lớp 4.
  - *Quy trình:* xác định nội dung → **quan sát, tìm tư liệu** → **hình thành ý chính** → viết → chỉnh sửa bố cục, từ, câu, chính tả.
  - *Các kiểu bài:*
    - Bài văn thuật lại sự việc đã chứng kiến hoặc tham gia, kèm suy nghĩ, tình cảm.
    - Bài văn kể lại câu chuyện đã đọc hoặc nghe, hoặc **đoạn văn tưởng tượng** dựa trên câu chuyện.
    - Bài văn **tả con vật, cây cối, có dùng nhân hoá**.
    - Đoạn nêu tình cảm về một nhân vật văn học hoặc người thân.
    - **Đoạn nêu lí do thích một câu chuyện.**
    - **Hướng dẫn các bước (2–3 bước)**; **báo cáo thảo luận nhóm**; **đơn theo mẫu**; thư cho người thân hoặc bạn bè.
- **Nói và nghe** ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)):
  - Nói về một đề tài có tranh ảnh hoặc sơ đồ hỗ trợ; kể việc đã tham gia và chia sẻ cảm xúc; **đưa lí lẽ để củng cố ý kiến**.
  - Nghe nắm chủ đề và chi tiết quan trọng; ghi nội dung chính.
  - Thảo luận: luân phiên lượt lời, bám sát vấn đề.
- **Kiến thức tiếng Việt** ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)):
  - Quy tắc viết tên cơ quan, tổ chức.
  - Vốn từ theo chủ điểm; từ điển; **nghĩa một số thành ngữ dễ hiểu và yếu tố Hán Việt thông dụng**; **tác dụng của việc lựa chọn từ ngữ**.
  - Danh từ, động từ, tính từ; danh từ riêng và danh từ chung.
  - Câu và thành phần chính; **trạng ngữ** (bổ sung thông tin).
  - Công dụng của **dấu gạch ngang, dấu gạch nối, dấu ngoặc kép, dấu ngoặc đơn**.
  - **Nhân hoá**; **câu chủ đề**; cấu trúc 3 phần của văn bản; thông tin bằng hình ảnh, số liệu.
  - Kiến thức văn học: chủ đề, đặc điểm nhân vật, hình ảnh trong thơ, lời thoại trong kịch bản.
- **Ngữ liệu lớp 4:**
  - Văn học: truyện cổ, truyện ngắn, bài miêu tả, thơ, đồng dao, ca dao, **tục ngữ**, **kịch bản văn học**.
  - Độ dài: truyện và kịch **280–330 chữ**, miêu tả **200–250**, thơ **100–120**, văn bản thông tin **150–180**.
  - Nguồn: [Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)
- **TT 101/2026:** chỉ sửa kế hoạch giáo dục cấp tiểu học (số tiết) và môn Ngoại ngữ, không sửa yêu cầu Tiếng Việt — [hethongphapluat](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html). Kết luận này lấy từ báo cáo lớp 1–3; phiên này không mở lại văn bản.
- **Kết nối tri thức (KNTT) lớp 4:**
  - HK1 có 4 chủ điểm: *Mỗi người một vẻ* (tuần 1–4), *Trải nghiệm và khám phá* (tuần 5–8/9), *Niềm vui sáng tạo* (tuần 10–13), *Chắp cánh ước mơ* (tuần 14–18) — [VietJack TV4 tập 1](https://vietjack.com/tieng-viet-lop-4/tieng-viet-4-tap-1.jsp); [VJOL](https://vjol.info.vn/tckh-truongdaihochoalu/article/download/131513/107989)
  - Thứ tự Luyện từ và câu (LTVC) / Viết ở HK1, theo tiêu đề bài:
    - Tuần 1–4: danh từ; danh từ chung và riêng; luyện danh từ; quy tắc viết tên cơ quan, tổ chức. Viết: câu chủ đề, **đoạn nêu ý kiến** (tìm ý → viết → trả bài), **báo cáo thảo luận nhóm**.
    - Tuần 5–8: động từ (3 tuần), từ điển. Viết: **bài văn thuật lại sự việc**, **bài văn kể chuyện**, mở bài và kết bài.
    - Tuần 10: **nhân hoá**; **đoạn văn tưởng tượng**.
    - Nguồn: [Loigiaihay TV4 KNTT](https://loigiaihay.com/tieng-viet-4-ket-noi-tri-thuc-c1424.html)
  - HK2 có 4 chủ điểm: *Sống để yêu thương* (tuần 19–22), *Uống nước nhớ nguồn* (tuần 23–27), *Quê hương trong tôi* (tuần 28–31), *Vì một thế giới bình yên* — [VietJack TV4 tập 2](https://vietjack.com/tieng-viet-lop-4/tieng-viet-4-tap-2.jsp)
- **Cánh Diều lớp 4:** bài 1 là "Chân dung của em"; tập 2 có bài 16 "Tuổi nhỏ chí lớn" (mở rộng vốn từ "Ý chí") — [VietJack CD4](https://khoahoc.vietjack.com/thi-online/soan-tieng-viet-4-canh-dieu-bai-1-chan-dung-cua-em-co-dap-an); [Hoatieu](https://hoatieu.vn/viet-doan-van-neu-cam-nghi-cua-em-ve-mot-nhan-vat-tuoi-nho-chi-lon-224815)
- **Hán Việt trong SGK:** theo một khảo sát, từ lớp 4 học sinh mới được giới thiệu chủ động một số từ Hán Việt dễ hiểu, nằm trong phần Mở rộng vốn từ của LTVC — [js.vnu.edu.vn (Đỗ Thị Kim Cương và cộng sự)](https://js.vnu.edu.vn/ER/article/view/4877/4091) (đọc qua tóm tắt tìm kiếm). Có một thử nghiệm "sổ tay điện tử từ Hán Việt cho lớp 4" đăng trên Tạp chí Giáo dục 2026 — [tapchigiaoduc](https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/view/4507) (chưa đọc kết quả).

### Inferences
- **Lớp 4 là năm chuyển từ "đoạn" sang "bài".**
  - Bài đọc dài khoảng 1,3 lần lớp 3 (truyện 280–330 so với 200–250). Bài viết chuyển từ đoạn sang bài văn 3 phần.
  - Vì vậy hai bộ máy cần nâng nhiều nhất là **"Sáo đọc cùng bé"** (thêm *chủ đề*, *tóm tắt*, *nhân quả*, *nhân vật qua lời thoại*) và **Xưởng viết** (từ khung một đoạn lên **dàn ý 3 phần**: mở bài, thân bài nhiều đoạn, kết bài).
- **Ba thứ lớp 4 có mà app chưa có dạng nào:**
  - **Kịch bản văn học**, tức đọc theo vai. Máy đọc lại theo vai của L3 dùng lại được.
  - **Văn bản hướng dẫn 2–3 bước**. Có thể dùng `FORMATS.order`.
  - **Yếu tố Hán Việt**: bộ `hanViet` hiện chỉ có ở lớp 6 (theo ghi chú lớp 3, `js/viet.js:1202`).
- **Khung chủ điểm chung (tự đặt tên, không chép bài):**
  - HK1: *Em là duy nhất* · *Trải nghiệm – khám phá* · *Sáng tạo* · *Ước mơ*.
  - HK2: *Yêu thương* · *Biết ơn – nguồn cội* · *Quê hương* · *Hoà bình – Trái Đất*.
  - Khung này khớp với các tên KNTT đã xác minh và với "Chân dung của em", "Tuổi nhỏ chí lớn" của Cánh Diều.

### Gaps
- Chưa mở được file gốc TT 32/2018 trên moet.gov.vn; các số lấy từ bản đăng lại trên Hoatieu, cùng nguồn với ghi chú lớp 2–3.
- Chưa có thứ tự LTVC từ tuần 11 trở đi của KNTT (trạng ngữ, tính từ, dấu gạch nối, Hán Việt rơi vào tuần nào). Trang Loigiaihay chỉ đọc được tới tuần 10.
- **Chân trời sáng tạo lớp 4:** không tìm được tên chủ điểm. Cánh Diều chỉ xác minh được 2 tên bài.
- Chưa đọc toàn văn hai bài về dạy Hán Việt lớp 4 (phương pháp, kết quả).

## 2. Nghiên cứu nói gì về bé 9–10 tuổi: ngữ pháp trong ngữ cảnh, ghép câu, hình vị và Hán Việt, thành ngữ, lập dàn ý, đọc hiểu, "sụt lớp 4"

### Takeaway
- **Ngữ pháp dạy tách rời** (gọi tên từ loại, phân tích câu) **không** cải thiện bài viết, thậm chí hiệu ứng âm. Graham & Perin ghi **−0,32**; ba phân tích gộp đều âm.
- **Ghép câu (sentence combining)** có hiệu ứng **+0,50**.
- **Ngữ pháp gắn vào việc viết** (Myhill) có hiệu ứng nhỏ, **e = 0,21**. Nhưng bản EEF quy mô lớn ở năm 6 (Anh) **không thấy** tác dụng.
- **Dạy chiến lược viết** cho tiểu học có hiệu ứng lớn: **1,02**; riêng SRSD **1,17**. **Dạy cấu trúc văn bản** khi viết: **0,59**.
- **Dạy cấu trúc văn bản** khi đọc văn bản thông tin: **ES 0,96** (1 nguồn thứ cấp). Phân tích gộp riêng lớp 4–6 thấy hiệu ứng vừa, nhưng **không bền** theo thời gian.
- **Thành ngữ:** đến **9 tuổi** trẻ mới dùng được độ "trong suốt" của thành ngữ để đoán nghĩa (7 tuổi chưa). Ngữ cảnh giúp nhiều; trẻ đọc hiểu kém gặp khó hơn.
- **"Sụt lớp 4"** (Chall): kĩ năng tụt đầu tiên và mạnh nhất là **nghĩa từ**. Động lực đọc cũng giảm khi vào lớp 4, nhưng nguồn chỉ thứ cấp.

### Cited Findings
- **Graham & Perin (2007), *Writing Next*:** ghép câu **0,50**; dạy ngữ pháp **−0,32** (thấp nhất trong 11 biện pháp) — [Oregon ODE synopsis](https://www.oregon.gov/ode/educator-resources/essentialskills/Documents/essentialskillwriting_hs_level2_writing_next_synopsis.pdf). Wyse và cộng sự (UCL, 2025) gọi kết quả này là "tác động âm có ý nghĩa thống kê" — [UCL 2025](https://discovery.ucl.ac.uk/id/eprint/10219086/1/Wyse%20et%20al%20JoWR%202025.pdf). Lưu ý: số liệu này là của học sinh **lớp 4–12**.
- **Graham, McKeown, Kiuhara & Harris (2012)**, phân tích gộp 115 nghiên cứu tiểu học:
  - Dạy chiến lược viết **1,02** (20 nghiên cứu); SRSD **1,17** (14 nghiên cứu) — [Texas LD Center](https://texasldcenter.org/?p=311)
  - Dạy cấu trúc văn bản **0,59**. Mọi biện pháp đều có ý nghĩa thống kê, **trừ dạy ngữ pháp** — [Dialnet abstract](https://dialnet.unirioja.es/servlet/articulo?codigo=4170978)
  - Một bài tổng hợp sau đó: ba phân tích gộp đều thấy ngữ pháp có tác động **âm** lên chất lượng bài (khoảng −0,29 trở xuống) — [PMC9390887](https://pmc.ncbi.nlm.nih.gov/articles/PMC9390887)
- **Ngữ pháp trong ngữ cảnh viết:**
  - Jones, Myhill & Bailey (2013), *Reading and Writing* 26(8), RCT kết hợp phương pháp định tính: hiệu ứng dương **e = 0,21** — [core.ac.uk](https://core.ac.uk/download/12826081.pdf)
  - Thử nghiệm EEF "Grammar for Writing" với **155 trường**: **không** có bằng chứng tăng điểm viết năm 6 — [Dundee](https://discovery.dundee.ac.uk/ws/files/30655109/Grammar_for_Writing.pdf)
  - RCT Englicious (1.246 trẻ 6–7 tuổi): không tác dụng lên viết truyện. Phần đặt câu có hiệu ứng đáng chú ý nhưng **không** có ý nghĩa thống kê. Tác giả cho rằng thao tác với từ, cụm, câu kèm viết có thể có ích — [JoWR](https://www.jowr.org/jowr/article/view/1346)
- **Ghép câu:** được xác lập là cách hiệu quả để phát triển năng lực câu cho trẻ 5–18 tuổi, hiệu ứng vừa đến lớn — [Springer, Reading and Writing 2021](https://link.springer.com/article/10.1007/s11145-021-10135-8)
- **Cấu trúc văn bản thông tin khi đọc:**
  - Hebert và cộng sự (2016), *J. Educ. Psych.* 108(5), lớp 1–12: **ES = 0,96** (theo tóm tắt ASHA, chưa đọc bản gốc) — [ASHA evidence map](https://apps.asha.org/EvidenceMaps/Articles/ArticleSummary/61fb58ef-54ff-4a0f-a6f3-ae318f6ea0d5)
  - Bogaerds-Hazenberg, Evers-Vermeul & van den Bergh (2020/21), *RRQ*, **lớp 4–6**, 44 nghiên cứu: hiệu ứng vừa ở nhiều kết quả, nhưng **không duy trì** — [tóm tắt kết quả tìm kiếm; trang UU](https://dspace.library.uu.nl/handle/1874/408174) (trang trả 403; tên tác giả ghi theo trí nhớ, cần kiểm)
- **Chiến lược đọc hiểu và tóm tắt:** IES K–3 xếp mức mạnh; EEF ước tính **+7 tháng**. Đã trích ở ghi chú lớp 3; lớp 4 dùng chung.
- **Thành ngữ:**
  - Levorato & Cacciari (1999): **9 tuổi** dùng được độ trong suốt của thành ngữ để hiểu nghĩa khi không có ngữ cảnh; **7 tuổi thì chưa**.
  - Cain, Towse & Knight (2009): so sánh 7–8 và 9–10 tuổi. Cả nhóm nhỏ cũng phân tích nghĩa được với thành ngữ trong suốt; khả năng suy từ ngữ cảnh tăng theo tuổi.
  - Cain, Lemmon & Oakhill (2005): khả năng hiểu thành ngữ của trẻ 9 tuổi gắn với mức đọc hiểu.
  - Oakhill, Cain & Nesi (2016): trẻ 8–10 tuổi nhỏ hơn kém hơn khi chọn nghĩa bóng hay nghĩa đen theo ngữ cảnh.
  - Nguồn: [Cain, Towse & Knight 2009 (Lancaster)](https://eprints.lancs.ac.uk/id/eprint/26616/7/CainTowseKnight2009.pdf); [Oakhill, Cain & Nesi 2016](https://eprints.lancs.ac.uk/75501/1/Oakhill_Cain_Nesi_SSR_FINAL_ACCEPTED.pdf)
- **Hình vị:** Goodwin & Ahn (2013), **d ≈ 0,32**, trẻ nhỏ hưởng lợi nhiều hơn (đã trích ở ghi chú lớp 3). Nhận thức hình vị từ ghép đóng góp vào đọc hiểu của trẻ Trung Quốc chủ yếu ở lớp 5–6 — [Frontiers 2019](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.00054/pdf). Đây là ngôn ngữ gần nhất với Hán Việt có dữ liệu.
- **"Sụt lớp 4":**
  - Thuật ngữ của Jeanne Chall, xảy ra khi việc dạy chuyển từ giải mã sang đọc trơn và đọc hiểu.
  - Kĩ năng tụt **đầu tiên và mạnh nhất là nghĩa từ**. Tình trạng nặng hơn ở trẻ nghèo, ít tiếp xúc môi trường giàu từ.
  - Nguồn: [EdWeek 2007](https://www.edweek.org/leadership/experts-eye-solutions-to-4th-grade-slump/2007/09); [Colorín Colorado](https://www.colorincolorado.org/node/56304)
  - Terry và cộng sự (2023) thấy xu hướng giảm từ lớp 1 đến lớp 4, nhưng **ngăn được hoặc đảo ngược được** — [Elementary School Journal](https://www.journals.uchicago.edu/doi/10.1086/723371)
  - Động lực đọc giảm khi vào lớp 4 (McKenna, Kear & Ellsworth 1995). Nguồn này chỉ được trích lại qua một luận án — [core.ac.uk](https://core.ac.uk/download/226775916.pdf)

### Inferences
- **Ngữ pháp lớp 4 trong app nên chuyển từ "gọi tên" sang "dùng":**
  - *Gắn trạng ngữ vào câu* để câu rõ hơn.
  - *Ghép hai câu ngắn* thành một câu có trạng ngữ hoặc quan hệ từ.
  - *Chọn tính từ hay hơn* (đúng mục "tác dụng của việc lựa chọn từ ngữ").
  - *Thêm nhân hoá vào câu tả*.
  - Ghép câu có bằng chứng **vừa–mạnh** (0,50). Gọi tên từ loại tách rời có bằng chứng **âm**, nhưng chương trình đòi biết danh, động, tính từ, nên vẫn giữ ở mức nhận biết, ít ô.
  - Myhill e = 0,21 so với EEF null: đặt kì vọng **thấp**, chỉ coi là cách dạy cho đỡ vô ích.
- **Viết bài nhiều đoạn:** bằng chứng **mạnh nhất** trong mục này (SRSD 1,17; cấu trúc văn bản 0,59). Xưởng viết lớp 4 nên là SRSD + **dàn ý 3 phần** theo kiểu bài:
  - kể chuyện: mở đầu, diễn biến, kết thúc;
  - tả con vật: hình dáng, hoạt động;
  - tả cây: bao quát, bộ phận, hoặc theo mùa.
- **Đọc văn bản thông tin:** dạy **cấu trúc** (bước 1–2–3, nguyên nhân → kết quả, mục chính → chi tiết) kèm **tóm tắt**. Bằng chứng vừa–mạnh nhưng hiệu ứng mờ dần, nên cần **ôn rải** (hàng ôn `Review` sẵn có).
- **Thành ngữ:** 9–10 tuổi là đúng tuổi. Nên dạy **trong câu chuyện hoặc tình huống ngắn** (ngữ cảnh), đi từ thành ngữ **trong suốt** ("Có công mài sắt…") tới thành ngữ **mờ** ("Đẽo cày giữa đường"). Không hỏi nghĩa tách rời một chiều.
- **Hán Việt:** chương trình bắt đầu ở lớp 4. Bằng chứng hình vị là **vừa** (d khoảng 0,32), dữ liệu tiếng Trung cho thấy lợi ích rõ hơn ở lớp 5–6. Vì vậy lớp 4 làm **nhẹ**: 10–15 yếu tố thật thông dụng (*hải* biển, *sơn* núi, *nhân* người, *gia* nhà, *học* học, *quốc* nước, *thuỷ* nước, *hoả* lửa…), dạng **cây họ từ** nối với từ thuần Việt.
- **Chống "sụt lớp 4":** đây là lí do mạnh để ưu tiên **vốn từ** (nghĩa từ tụt trước tiên) và **động lực** (kệ tự chọn, truyện hay, bé được chọn chủ đề; QUY-TAC đã có). Bằng chứng nhân quả cho từng biện pháp trong app thì **chưa có**.

### Gaps
- Không đọc được bản gốc Hebert 2016 và bản phân tích gộp lớp 4–6; ES 0,96 chỉ có từ một nguồn thứ cấp.
- Chưa có con số ngữ pháp riêng của Graham 2012 (chỉ biết "không có ý nghĩa thống kê" và "âm").
- Không có RCT nào về dạy Hán Việt hay thành ngữ tiếng Việt cho lớp 4 có số hiệu quả. Không có nghiên cứu app tiếng Việt lớp 4.
- Nghiên cứu động lực McKenna 1995 chỉ được trích qua nguồn thứ cấp.

## 3. App hiện có gì cho Tiếng Việt lớp 4: phủ yêu cầu tới đâu, lỗ hổng, bài sai lớp, câu nhiễu hỏng, chỗ còn phạt, tác quyền

### Takeaway
`VIET[4]` có **26 ô** (`js/viet.js:1199`): 11 bộ sinh câu chung cộng 15 ô `VIET4_X` (`js/viet.js:541`). Thêm 3 bài kéo thả (`js/viet.js:1296-1300`). Phần kiến thức phủ khá: danh từ chung/riêng, vị ngữ, trạng ngữ 5 loại, gạch ngang, ngoặc kép, ngoặc đơn, tên cơ quan, câu chủ đề, từ điển, thành ngữ.

Nhưng có **ba vấn đề lớn**:
1. **Tác quyền:** cả 12 đoạn `DOC4` (`js/viet.js:479-491`) đều là đoạn trích hoặc chuyển thể từ bài tập đọc **SGK Tiếng Việt 4 cũ (chương trình 2006)** và từ tác phẩm có tác giả. Điều này trái quy tắc "chỉ nội dung tự viết".
2. **Không có phần "làm" của lớp 4:**
   - đoạn đọc chỉ khoảng 30–60 chữ, so với chuẩn 280–330;
   - không chủ đề, không tóm tắt, không kịch, không thơ thuộc lòng, không văn bản hướng dẫn;
   - không viết bài văn, không Hán Việt, không dấu gạch nối.
3. **Câu nhiễu tạo hai đáp án đúng** ở thành ngữ, và còn phạt khi sai (không có `gentle`).

### Cited Findings (bằng chứng trong code)

| Yêu cầu lớp 4 | App hiện có | Đánh giá |
|---|---|---|
| Đọc 80–90 tiếng/phút, đọc diễn cảm truyện, kịch, thơ | `DOC4`: 12 đoạn khoảng 30–60 chữ (`js/viet.js:479-491`). Chỉ là câu trắc nghiệm đọc thầm. `say` chỉ đọc to câu hỏi cho lớp ≤ 3 (`js/viet.js:1309`), nên lớp 4 không có hỗ trợ nghe. Studio "Bé đọc to": `band()` xếp lớp 3–5 vào `'mid'` (`js/studio-cards.js:34`); `STUDIO_READ.mid` gồm 4 câu khoảng 8–9 tiếng (`js/studio-cards.js:29`). | **Thiếu nặng.** Không có bài 200–330 chữ, không lời thoại kịch theo vai, không mục tiêu 80–90 tiếng/phút cho bố mẹ. |
| **Tác quyền ngữ liệu** | Các đoạn trong `DOC4`, theo trí nhớ về SGK TV4 bản 2006 (người soạn nên tự kiểm từng đoạn): dòng 480 "Tre giữ làng, giữ nước…" (Thép Mới, *Cây tre Việt Nam*); 481 và 486 (*Ông Trạng thả diều*); 482 (*Mưa rào*, Tô Hoài); 483 (*Vua tàu thuỷ Bạch Thái Bưởi*); 484 (*Cánh diều tuổi thơ*, Tạ Duy Anh); 485 (*Ga-vrốt ngoài chiến luỹ*, chuyển thể Hugo); 487 (*Hoa học trò*, Xuân Diệu); 488 (*Hơn một nghìn ngày vòng quanh Trái Đất*); 489 (*Con chuồn chuồn nước*, Nguyễn Thế Hội). `COMPARE_S` có câu thơ có tác giả ("Bà như quả ngọt chín rồi", "Những ngôi sao thức ngoài kia…") (`js/viet.js:202`); bộ sinh này nằm trong `VIET[4]` qua `findCompare`. Dòng 214 có câu thơ "Ông trăng tròn sáng…" trong `RHET` (lớp trên). | **Phải thay** bằng bài tự viết. Ga-vrốt (dòng 485) còn có chi tiết "nhặt đạn của lính chết", nặng với bé 9 tuổi trong app vui. |
| Đọc hiểu: chủ đề, tóm tắt, nhân quả, nhân vật qua lời thoại và xưng hô, hình ảnh thơ, tác dụng nhân hoá | `doc4`: mỗi đoạn 1 câu (`js/viet.js:492-493`). Câu tìm chi tiết hoặc nhận lại nguyên văn: dòng 482, 484, 486, 488, 489, 491 (6/12). Có 1 câu chủ đề (dòng 480) và 1 câu nhận xét tính cách qua hành động (dòng 485, Ga-vrốt → "Dũng cảm"). Câu nhiễu rất lộ ("Ngủ ngon hơn / Chạy nhanh hơn / Ăn khoẻ hơn", dòng 490). Truyện nghe là truyện tranh mầm non – lớp 2, câu hỏi sau truyện chọn emoji (`js/stories-quiz.js:3-…`). `storyask` có 4 loại câu (`js/storyask.js:10-31`). | **Thiếu** tóm tắt, chủ đề có lí do, nhân quả, lời thoại, xưng hô, kịch, tác dụng nhân hoá. Câu nhiễu loại được bằng thường thức, không cần đọc. |
| Thuộc lòng ≥ 10 đoạn khoảng 80 chữ; thơ 100–120 chữ | Không có thơ lớp 4. | **Thiếu hẳn.** |
| Văn bản thông tin: hướng dẫn các bước, thư, đơn, giấy mời, báo cáo; bố cục 3 phần; tóm tắt | Không có bài đọc thông tin kiểu này. `write4` có 2 câu lí thuyết về thư và đơn (`js/viet.js:538-539`). | **Thiếu.** Câu đơn ở dòng 539 **đúng lớp** (lớp 4 có "đơn theo mẫu"), khác với lớp 3. |
| Viết bài văn kể chuyện, thuật việc, tả con vật và cây cối có nhân hoá; đoạn ý kiến; đoạn tưởng tượng; hướng dẫn; báo cáo nhóm | `write4` có 13 câu hỏi **lí thuyết** (câu chủ đề, 3 phần, mở bài gián tiếp, kết bài mở rộng, trình tự tả cây, thân bài tả con vật, từ điển, thư, đơn) (`js/viet.js:527-539`). Bài kéo lớp 4 chỉ là xếp từ thành câu ≤ 6 từ từ `SUBJ` (`js/viet.js:1299`). | **Thiếu hẳn phần viết.** App hỏi *về* bài văn nhưng bé không lập dàn ý, không viết đoạn. Dạng này chính là thứ có bằng chứng âm hoặc yếu (mục 2). |
| Danh từ, động từ, tính từ | `wordKind4` dùng lại đúng 3 kho 12 từ của lớp 2 (`js/viet.js:37-41`). Giỏ kéo lớp 4 cũng dùng các kho đó (`js/viet.js:1297-1298`). | Lặp lớp 2. Kho có **cụm từ** chứ không phải từ: 'con mèo', 'cái bút', 'quét nhà', 'tưới cây', 'đá bóng', 'nấu cơm' (dòng 37-38). Hỏi "'quét nhà' là từ loại gì" là sai khái niệm ở lớp 4. 'nhanh' (dòng 39) có thể là phụ từ hoặc tính từ tuỳ câu, nên nhận biết từ loại ngoài ngữ cảnh dễ gây tranh cãi. |
| Danh từ chung / riêng | `noun4`: 14 + 14 từ (`js/viet.js:494-496`). | Tốt. "sông Hồng" là cụm chứa danh từ riêng "Hồng", nhưng chấp nhận được. |
| Thành phần chính của câu | `subjQ` (`js/viet.js:72-73`); `pred4` (`js/viet.js:499-502`). | **Câu nhiễu hỏng:** `subjQ` ghép `S.split(' ')[0]+' '+w[0]`, ra cụm vô nghĩa như "Đàn bay", "Mẹ là", "Bạn đang". `pred4` dòng 500 ghép `${S cuối} ${w[0]}`, ra "mèo đang", "Long nhô"… Câu nhiễu vô nghĩa không luyện được gì. Phần "vị ngữ dùng để làm gì" phân loại bằng regex động từ đầu (dòng 501). Với 12 câu hiện có thì đúng, nhưng thêm câu là dễ sai. |
| Trạng ngữ | `ADVERB` 5 loại (`js/viet.js:179-185`). | Có, đúng lớp. **Mơ hồ:** "**Vì Tổ quốc,** các chú bộ đội…" xếp vào *mục đích* (dòng 183), trong khi "**Vì trời mưa to,**" là *nguyên nhân* (dòng 182). Bé 9 tuổi học "vì = nguyên nhân" sẽ chọn sai mà không có lỗi. Chỉ có dạng gọi tên, không có bài **thêm trạng ngữ** vào câu. |
| Nhân hoá và tác dụng | `findPerson` (`js/viet.js:64`), `PERSON_S` 11 câu (dòng 62, 203). | Chỉ nhận biết. Thiếu **tác dụng** (chương trình đòi) và thiếu bài **tự tạo câu nhân hoá** trong đoạn tả con vật, cây cối. |
| Dấu gạch ngang, gạch nối, ngoặc kép, ngoặc đơn | `punct4`: 8 câu (`js/viet.js:504-512`). | Có 3/4 dấu. **Thiếu dấu gạch nối** (nối tiếng phiên âm, ví dụ "Ma-gien-lăng", "Ga-vrốt" ngay trong `DOC4`). Câu dòng 511 hỏi định nghĩa thuần. |
| Viết tên cơ quan, tổ chức | `org4`: 8 tên (`js/viet.js:513-517`). | Tốt, đúng quy tắc. |
| Vốn từ theo chủ điểm | `theme4`: 5 nhóm (`js/viet.js:518-523`). | **Tên chủ điểm là của SGK 2006** (Nhân hậu – Đoàn kết, Trung thực – Tự trọng, Ý chí – Nghị lực, Ước mơ, Dũng cảm), không theo SGK 2018. Từ chồng nghĩa giữa nhóm: 'kiên nhẫn' và 'bền chí' (Ý chí) gần 'gan góc' (Dũng cảm); 'quyết tâm' và 'quyết chí' đều thuộc ý chí. Không có từ Hán Việt có giải nghĩa. |
| Thành ngữ, tục ngữ | `PROVERB` 9 + 12 câu (`js/viet.js:66-68`, `197-200`). `proverbQ` dùng `pairs`, lấy câu nhiễu từ các nghĩa khác, chỉ loại **trùng chuỗi y hệt** (`js/grade.js:20-23`). Bài nối `vMatch(PROVERB,3)` (`js/viet.js:1298`); `fMatch` cũng chỉ loại trùng chuỗi (`js/formats.js:427-429`). | **Lỗi hai đáp án đúng**, cùng kiểu `syn3`. Các nhãn nghĩa chồng nhau: 'Đoàn kết' (dòng 67) với 'Đoàn kết, thương yêu nhau' (dòng 197, 200); 'Lòng biết ơn' với 'Biết ơn, kính trọng thầy cô'; 'Đùm bọc, giúp đỡ nhau' với 'Yêu thương con người'. Ví dụ hỏi "Một cây làm chẳng nên non…" có thể có cả "Đoàn kết" và "Đoàn kết, thương yêu nhau". Trong bài nối 3 cặp, hai câu cùng chủ đề sẽ nối được chéo. Nhãn sai hoặc gượng: "Thất bại là mẹ thành công" → "Kiên trì, nhẫn nại" (dòng 199); "Tôn sư trọng đạo" là thành ngữ Hán Việt mờ nghĩa. Chỉ hỏi nghĩa tách rời, không có ngữ cảnh (trái với bằng chứng ở mục 2). |
| Yếu tố Hán Việt | Không có ở lớp 4. `hanViet` chỉ ở `VIET[6]` (theo ghi chú lớp 3). | **Thiếu** (yêu cầu mới của lớp 4). |
| Từ điển | `write4` có 3 câu (dòng 535-537). | Chỉ lí thuyết. Có thể làm bài "xếp 4 từ theo thứ tự từ điển". |
| Chính tả | `spellInit`, `hoiNga` trong `VIET[4]` (dòng 1199). | Lặp lớp 2–3. Lớp 4 không còn chỉ tiêu nghe – viết, nên để 2/26 ô là vừa. |
| Ôn lớp 3 trong `VIET[4]` | `findCompare`, `SENT34`, `properQ`, `antoQ`. | Chấp nhận làm ôn. Nhưng `findCompare` kéo theo câu thơ có tác giả. |
| Nói và nghe | Studio 🎤 "Bé giới thiệu" từ lớp 4, nói 30 giây về tranh (`js/studio-cards.js:15`). | Khớp mục "nói có phương tiện hỗ trợ". Thiếu "đưa lí lẽ cho ý kiến" và đọc kịch theo vai. |
| Phạt khi sai | `startViet` không truyền `gentle` (`js/viet.js:1308-1311`), nên lớp 4 vẫn chạy `sfx.bad(); Mascot.oops()` (`js/core.js:882`). Chế độ `'teen'` (gợi ý, không âm báo) chỉ bật khi game truyền `gentle` (`js/core.js:877-879`). Kế hoạch TG0 ghi "lớp 4+ dùng gợi ý nhẹ như bản 187" (`docs/superpowers/plans/2026-12-17-the-gioi-mon-hoc.md:33`), nhưng L3-0 chỉ bật cho lớp 3 (`docs/superpowers/plans/2026-12-18-lop-3-cac-mon.md:44`). Cuối truyện vẫn hiện ⭐☆ (`js/stories.js:170`). | Lệch QUY-TAC (không phạt). Cần cho lớp 4–5 trả về `'teen'` hoặc `true`. |

### Inferences
- Lớp 4 lặp bệnh của lớp 2–3 và nặng hơn: **26 ô gần như toàn "biết về"**. Có 13 câu lí thuyết về cách viết bài văn, nhưng bé không viết dòng nào. Kho đọc lại là văn có tác quyền.
- **Ba sửa bắt buộc trước khi thêm gì mới:**
  - thay `DOC4` và các câu thơ có tác giả;
  - sửa câu nhiễu thành ngữ và chủ ngữ/vị ngữ;
  - bật chế độ nhẹ cho lớp 4.

### Gaps
- Nhận định nguồn gốc từng đoạn `DOC4` dựa trên trí nhớ về SGK TV4 bản 2006, chưa đối chiếu bản sách. Người soạn L4-0 nên kiểm lại; dù vậy, các đoạn này hiển nhiên không phải nội dung tự viết.
- Chưa chạy app để đo tần suất ra từng ô. Chưa sinh 2.000 câu `proverbQ` để đếm tỉ lệ bị hai đáp án đúng.
- Chưa kiểm `studio-plan.js` có kịch bản riêng cho lớp 4 không. File `studio-cards.js` đang có thay đổi chưa commit của phiên khác.

## 4. 5–8 thay đổi nên làm (kèm độ mạnh bằng chứng), thứ tự HK1/HK2, ghép vào Gốc đa và bộ máy L3, việc nhỏ cho đợt L4-0

### Takeaway
Lớp 4 **không cần bộ máy mới**. Chỉ cần nâng ba bộ máy của L3:
- **"Sáo đọc cùng bé"**: thêm chủ đề, tóm tắt, nhân quả, nhân vật qua lời thoại; bài 200–330 chữ.
- **Xưởng viết**: từ đoạn lên **bài 3 phần có dàn ý**; thêm tả con vật, cây cối có nhân hoá, đoạn tưởng tượng, hướng dẫn 3 bước.
- **Đọc lại / thơ thuộc lòng**: thêm **kịch đọc theo vai**; 10 bài khoảng 80 chữ.

Thêm hai bài nhỏ dựa trên bằng chứng: **ghép câu và thêm trạng ngữ** (thay dần câu gọi tên), và **cây họ từ Hán Việt**. Mọi thứ ở trong Gốc đa (Sáo 🐦).

### Đề xuất, xếp theo độ mạnh bằng chứng
1. **Xưởng viết lớp 4: bài văn 3 phần theo SRSD (bằng chứng MẠNH: chiến lược viết 1,02, SRSD 1,17; cấu trúc văn bản 0,59).**
   - Dùng lại 5 bước của L2-3/L3. Thêm bước **dàn ý**: bé chọn 1 thẻ mở bài (trực tiếp hoặc gián tiếp) → 2–3 thẻ ý thân bài theo khung kiểu bài → 1 thẻ kết bài (thường hoặc mở rộng).
   - Mỗi ý thân bài thành một đoạn: bé chọn hoặc ghép 2–3 câu.
   - Các kiểu bài: kể lại chuyện; thuật việc đã làm; **tả con vật** (hình dáng → hoạt động → tình cảm); **tả cây** (bao quát → bộ phận, hoặc theo mùa); có ô "thêm một câu nhân hoá".
   - Thêm **đoạn nêu lí do thích một câu chuyện**: dùng lại khung ý kiến lớp 3.
   - Thêm **đoạn tưởng tượng**: "Nếu em là nhân vật…", tiếp nối thẻ "Nếu em là…" của L3.
   - Không chấm chất lượng. Sáo đọc lại cả bài bằng giọng máy. Bài vào tủ sách gốc đa.
   - Khi thêm Xưởng viết thì **bỏ phần lớn câu lí thuyết `write4`** (bằng chứng: hỏi về cách viết mà không viết thì không giúp gì).
2. **"Sáo đọc cùng bé" lớp 4 (bằng chứng MẠNH cho dạy chiến lược; VỪA–MẠNH cho cấu trúc văn bản thông tin, ES 0,59–0,96, hiệu ứng mờ nên cần ôn rải).**
   - Bài tự viết 200–330 chữ, 4–5 đoạn.
   - Chiến lược mới, Sáo làm mẫu rồi trao dần cho bé:
     - **chủ đề**: chọn 1 trong 3 câu "truyện muốn nói…", rồi chạm vào chi tiết chứng minh;
     - **tóm tắt**: chọn 3 thẻ ý chính trong 5 thẻ, xếp thứ tự;
     - **nhân quả**: nối "vì… → nên…";
     - **nhân vật qua lời thoại và xưng hô**: đọc một câu nói, chọn tính cách, chạm từ xưng hô.
   - **Văn bản thông tin**: hướng dẫn 3 bước (gói bánh, trồng cây đậu…), giấy mời của lớp Sáo, thư cảm ơn. Bé tìm thông tin chính và bố cục 3 phần.
   - Câu nhiễu phải hợp lí với người chưa đọc bài, không loại được bằng thường thức. `vi_check` kiểm được bằng heuristic: câu nhiễu cùng trường nghĩa với bài.
3. **Ghép câu và ngữ pháp trong ngữ cảnh (bằng chứng VỪA–MẠNH cho ghép câu, 0,50; YẾU cho ngữ pháp trong ngữ cảnh, e = 0,21 với EEF null; ÂM cho gọi tên tách rời).**
   - "**Ghép hai câu**": *Mưa tạnh. Đàn sẻ ra sân.* → kéo thẻ "Khi mưa vừa tạnh," → một câu có trạng ngữ. Mọi cách ghép hợp lí đều nhận.
   - "**Thêm trạng ngữ**" (khi nào, ở đâu, vì sao, để làm gì, bằng gì) vào câu trơn. "**Chọn tính từ hay hơn**" ("con mèo *đẹp*" → "*mượt như nhung*").
   - Ô gọi tên từ loại và trạng ngữ giảm còn khoảng 1/3 lượt. Câu luyện viết lấy từ chính đoạn văn trong Xưởng viết.
   - Đây cũng là chỗ dạy **dấu gạch nối, ngoặc kép, ngoặc đơn** đặt vào câu thật.
4. **Thơ và kịch đọc lại để thuộc (bằng chứng VỪA cho đọc lặp lại, YẾU cho thơ; chương trình đòi 10 bài khoảng 80 chữ và đọc kịch).**
   - Mỗi chủ điểm: 1 bài thơ tự viết khoảng 80–120 chữ, hoặc 1 **cảnh kịch ngắn** 2–3 vai.
   - Lời vai dùng giọng máy đổi `pitch`/`rate` như L3. Bé chọn vai, KidRec thu.
   - Lần 4 che dần chữ để thuộc (như L3). "Sổ thơ em thuộc" có 10 ô lớp 4. Chỉ bố mẹ thấy số bài; mục tiêu 80–90 tiếng/phút để tham khảo.
5. **Thành ngữ trong ngữ cảnh (bằng chứng VỪA: 9 tuổi là ngưỡng dùng độ trong suốt; ngữ cảnh giúp hiểu nghĩa bóng; Cain/Oakhill).**
   - Mỗi câu thành ngữ đi kèm **tình huống ngắn tự viết** (2–3 câu). Bé chọn câu tục ngữ hợp tình huống, hoặc chọn nghĩa.
   - Đi từ thành ngữ trong suốt tới thành ngữ mờ. Có bước "nghĩa đen hay nghĩa bóng" (hình minh hoạ vui cho nghĩa đen).
   - Sửa kho: mỗi câu chỉ một nhãn nghĩa; nhãn thuộc một bộ chủ đề **không chồng nhau**; câu nhiễu lấy từ nhãn khác nhóm.
6. **Vốn từ, có cây họ từ Hán Việt (bằng chứng VỪA: hình vị d khoảng 0,32; chương trình mới đưa Hán Việt vào lớp 4; "sụt lớp 4" khởi đầu ở nghĩa từ).**
   - 10–15 yếu tố thông dụng: *hải, sơn, thuỷ, hoả, nhân, gia, quốc, học, thiên, địa, mẫu, phụ, tử*.
   - Bài cây họ từ: "*hải*" → hải quân, hải đảo, hải cảng. Máy đọc từng từ; nối nghĩa với từ thuần Việt.
   - `theme4` đổi sang chủ điểm tự đặt theo khung 2018 ở mục 1; bỏ các từ chồng nhóm.
   - Ghép với Ô chữ hoặc "từ của ngày" nếu có (hiện `wordday.js` chỉ có tiếng Anh).
7. **Từ loại đúng khái niệm và đúng lớp (căn cứ: chương trình; không cần nghiên cứu).**
   - Kho `W_SV/W_HD/W_DD` riêng cho lớp 4, chỉ gồm **từ** (bỏ "quét nhà", "con mèo"), khoảng 40 từ mỗi loại theo chủ điểm.
   - Nhận biết từ loại **trong câu** (in đậm một từ trong câu), tránh từ đa loại như 'nhanh'.
8. **Nói và nghe lớp 4 trong Studio (căn cứ: chương trình; QUY-TAC thẻ không chấm).**
   - `band()` có dải lớp 4–5 dùng đoạn 60–80 chữ hoặc thơ đã học, thay câu 8 tiếng.
   - Thẻ "**Em nghĩ… vì…**": nói ý kiến kèm 2 lí lẽ trong 30–45 giây.
   - Đọc kịch theo vai với Sáo.

**L4-0: việc nhỏ (gộp vào V0/TG0 như L2-0, L3-0):**
1. **Bật chế độ nhẹ cho lớp 4** trong `startViet` (`js/viet.js:1308-1311`): `gentle: g => g<=3 ? true : g<=5 ? true : 'teen'`. Lớp 4–5 có thể dùng `true` hoặc `'teen'`; cần chủ dự án chọn, vì 'teen' bỏ chữ "bé". Bỏ ⭐☆ (`js/stories.js:170`) nếu L3-0 chưa làm.
2. **Thay toàn bộ `DOC4`** (`js/viet.js:479-491`) bằng 12 đoạn tự viết 60–120 chữ, theo 8 chủ điểm tự đặt. Mỗi đoạn 2 câu hỏi, ít nhất 1 câu suy luận hoặc chủ đề. Bỏ đoạn Ga-vrốt (bạo lực).
3. **Thay câu thơ có tác giả** trong `COMPARE_S` (`js/viet.js:202`); kiểm cả `RHET` dòng 214 cho lớp trên.
4. **Sửa câu nhiễu thành ngữ** (`js/viet.js:66-68`, `197-200`): gộp nhãn về một bộ không chồng ("Đoàn kết", "Biết ơn", "Kiên trì", "Giúp đỡ, đùm bọc", "Phẩm chất hơn vẻ ngoài", "Cẩn thận lời nói", "Ảnh hưởng của môi trường"…). Hoặc dùng `bank` với câu nhiễu soạn tay. Bỏ hoặc đổi nhãn "Thất bại là mẹ thành công". Bài nối `vMatch(PROVERB,3)` chỉ chọn câu khác nhãn.
5. **Sửa câu nhiễu chủ ngữ/vị ngữ** (`js/viet.js:73`, `500`): thay cụm ghép vô nghĩa ("Đàn bay", "mèo đang") bằng các cách cắt câu sai nhưng là cụm có nghĩa (ví dụ "Đàn chim bay", "bay về").
6. **Sửa trạng ngữ mơ hồ** "Vì Tổ quốc," (`js/viet.js:183`), đổi thành "Để giữ bình yên cho đất nước,".
7. **Kho từ loại lớp 4 chỉ gồm từ** (`js/viet.js:37-41`, `1297`), hoặc ít nhất lọc cụm 2 tiếng là cụm động từ hay danh từ có loại từ.
8. **Thêm dấu gạch nối** vào `punct4` (2–3 câu tự viết với tên phiên âm).
9. **Test `grade4-l4-0`:**
   - Lớp 4 chọn sai không gọi `sfx.bad`/`Mascot.oops`.
   - Sinh 2.000 câu `proverbQ`: không câu nào có câu nhiễu cùng nhóm nghĩa với đáp án.
   - `subjQ`/`pred4`: mọi câu nhiễu là chuỗi con liên tục của câu.
   - `DOC4` không chứa chuỗi trong danh sách đen (tên bài SGK, câu thơ có tác giả).

### Thứ tự HK1 / HK2 đề xuất (khung chung, nội dung tự viết)
- **HK1, tuần 1–4: Em là duy nhất.**
  - Đọc: truyện khoảng 200 chữ. Chiến lược: nhân vật qua hình dáng, lời nói.
  - LTVC: danh từ, danh từ chung và riêng (trong câu); tên cơ quan, tổ chức.
  - Viết: câu chủ đề; **đoạn nêu ý kiến** (dùng lại khung lớp 3); báo cáo nhóm dạng thẻ.
  - Thơ 1 bài.
- **HK1, tuần 5–9: Trải nghiệm – khám phá.**
  - LTVC: động từ (đã, đang, sẽ đặt trong câu); từ điển (xếp thứ tự chữ cái).
  - Viết: **bài thuật việc** và **bài kể chuyện 3 phần** (mở bài, kết bài).
  - Đọc: trình tự nhân quả; văn bản hướng dẫn 3 bước.
- **HK1, tuần 10–18: Sáng tạo · Ước mơ.**
  - LTVC: **nhân hoá** (nhận biết → tác dụng → tự tạo); tính từ, chọn từ hay hơn; ghép câu.
  - Viết: **đoạn tưởng tượng**; thư.
  - Đọc: **chủ đề**; tóm tắt. Thơ 2–3 bài; kịch 1 cảnh.
- **HK2, tuần 19–27: Yêu thương · Biết ơn – nguồn cội.**
  - LTVC: **trạng ngữ** (thêm vào câu, ghép câu); thành ngữ trong ngữ cảnh; **Hán Việt** đợt 1 (nhân, gia, mẫu, phụ, tử).
  - Viết: **tả con vật** có nhân hoá; đoạn nêu tình cảm với người thân hoặc nhân vật; đoạn nêu lí do thích một câu chuyện.
  - Đọc: lời thoại, xưng hô; giấy mời, thư cảm ơn.
- **HK2, tuần 28–35: Quê hương · Hoà bình – Trái Đất.**
  - LTVC: dấu gạch ngang, **gạch nối**, ngoặc kép, ngoặc đơn trong câu thật; Hán Việt đợt 2 (hải, sơn, thuỷ, hoả, quốc, thiên, địa).
  - Viết: **tả cây cối** (theo bộ phận hoặc theo mùa); **đơn theo mẫu** (thẻ, không dữ liệu thật); hướng dẫn 3 bước.
  - Đọc: trộn mọi chiến lược; thông tin qua số liệu. Đủ 10 bài thuộc. Bố mẹ xem mục tiêu 80–90 tiếng/phút.

### Ghép vào Gốc đa và bộ máy L3
- **Gốc đa** (`docs/superpowers/plans/2026-12-17-the-gioi-mon-hoc.md`): lớp 4 chỉ thêm chủ điểm `term`/`order` vào cùng thế giới.
  - Cửa Nghe: "Sáo đọc cùng bé" với bài dài.
  - Cửa Chơi: `VIET[4]` lọc theo chủ điểm bằng `only`.
  - Cửa Nói-Đọc: thơ, kịch theo vai, "Em nghĩ… vì…".
  - ✍️ Xưởng viết giữ nguyên lối vào, thêm kiểu `essay3` (dàn ý 3 phần) và `describe` (con vật, cây cối).
  - Học xong thì thế giới đổi: mỗi bài văn bé viết thành một "trang sách lá đa" treo trên cây; cây họ từ Hán Việt mọc nhánh. Đây là đề xuất, cần chủ dự án duyệt.
- **Bộ máy đọc lại (V5/L2-3/L3):**
  - (a) chia bài 200–330 chữ theo đoạn;
  - (b) chế độ **kịch** gồm nhiều vai, bé chọn vai, giọng máy đọc vai còn lại;
  - (c) thuộc lòng 10 bài.
  - Không thêm file âm thanh.
- **`vi_check --grade 4`** (công cụ chưa có, cần tạo theo kế hoạch):
  - truyện 200–330 chữ, miêu tả 200–250, thơ 80–120, văn bản thông tin 150–180;
  - câu ≤ 25 tiếng;
  - mỗi bài có ít nhất 1 câu suy luận, chủ đề hoặc tóm tắt;
  - danh sách đen tên bài SGK (cả bản 2006) và câu thơ có tác giả;
  - nhãn nghĩa thành ngữ không chồng; câu nhiễu chủ ngữ/vị ngữ là chuỗi con liên tục.
- **Xưởng viết (L2-3/L3):** thêm bước dàn ý và đoạn nối đoạn. Phần còn lại giữ: không chấm, không bàn phím (thẻ chữ).
- **Đặt đợt theo quy tắc đi theo lớp:**
  - **L4-0** (sửa nhỏ ở trên) gộp vào V0/TG0.
  - Nội dung lớp 4 chỉ làm sau L3-6: **L4-TV1** (HK1), **L4-TV2** (HK2).
  - Riêng việc thay `DOC4` có tác quyền nên làm ngay trong L4-0, vì đây là rủi ro pháp lí chứ không phải thiếu nội dung.

### Gaps
- Chưa có nghiên cứu cho dạng app của "dàn ý bằng thẻ", "kịch theo vai với giọng máy", "cây họ từ Hán Việt". Đây là suy luận từ bằng chứng dạy trên lớp.
- Chưa kiểm giọng máy trên iPad đọc từ Hán Việt và tên phiên âm có gạch nối ("Ma-gien-lăng") có đúng không.
- Chọn `true` hay `'teen'` cho lớp 4–5 là quyết định của chủ dự án; chưa có dữ liệu trẻ thật (xem ghi nhớ "No real users yet").
