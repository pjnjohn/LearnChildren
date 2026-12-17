# Tiếng Việt lớp 1 – bé 6 tuổi học đọc, viết nhanh thế nào, và Bé Học Vui nên đổi gì

Ghi chú nghiên cứu, ngày 17/12/2026. Chỉ đọc repo, không sửa file nào. Bằng chứng trong code ghi dạng `file:dòng`. Ý nào không tìm được nguồn đã kiểm tra thì để ở mục "Chỗ còn thiếu".

## 1. Chương trình chính thức lớp 1 hiện nay (GDPT 2018, có Thông tư 101/2026) và app còn thiếu yêu cầu cần đạt nào

### Ý chính
Thông tư 101/2026 không thấy sửa gì phần Tiếng Việt lớp 1. Thay đổi nổi bật của nó là Tiếng Anh bắt buộc từ lớp 1. Vì vậy chuẩn Tiếng Việt lớp 1 vẫn là chuẩn của chương trình 2018: đọc đúng âm, vần, tiếng; đọc trơn khoảng 40–60 tiếng/phút cuối năm; viết chữ thường; chính tả c/k, g/gh, ng/ngh. Hiện app đã làm tốt phần nhận biết âm, vần, thanh. Còn thiếu hoặc làm yếu: (a) hơn một nửa số vần, (b) đọc trơn câu và đoạn có đo tốc độ, (c) truyện tự đọc được (chỉ dùng âm, vần đã học), (d) tập viết chữ thường, (e) chính tả nghe – viết. Ngoài ra trò Tiếng Việt cho mầm non và lớp 1 vẫn kêu âm báo sai.

### Nguồn đã tìm
- Thông tư 101/2026/TT-BGDĐT ban hành 30/11/2026, có hiệu lực từ 15/1/2027. Thông tư sửa, bổ sung một số nội dung của Chương trình GDPT. Các bài báo về thông tư chỉ nói tới Tiếng Anh: bắt buộc từ lớp 1, 70 tiết/năm ở lớp 1–2, áp dụng cho lớp 1 từ năm học 2028–2029 — [hethongphapluat.com](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html); [giaoduc.net.vn](https://giaoduc.net.vn/tu-nam-hoc-2028-2029-trien-khai-day-tieng-anh-bat-buoc-voi-lop-1-post264475.gd); [VietnamPlus](https://www.vietnamplus.vn/nam-2027-tieng-anh-chinh-thuc-tro-thanh-mon-hoc-bat-buoc-tu-lop-1-post1152170.vnp). Không bài nào nhắc tới thay đổi của Tiếng Việt lớp 1. Code trong app cũng ghi "TT 101/2026 không đổi" cho Tiếng Việt lớp 2 (`js/viet.js:366`).
- Chương trình chỉ quy định **yêu cầu cần đạt** về đọc, viết, nói và nghe cho từng lớp, không quy định chi tiết nội dung dạy. Nên mỗi bộ sách có cách dạy và thứ tự riêng — [giaoduc.net.vn](https://giaoduc.net.vn/buc-xuc-ve-tieng-viet-lop-1-moi-phai-chang-do-nham-chuong-trinh-sach-giao-khoa-post212868.gd); [Zing: các bộ sách có thể đánh vần khác nhau](https://news.zing.vn/sach-giao-khoa-chuong-trinh-moi-co-the-dung-cach-danh-van-khac-nhau-post872683.html).
- **Yêu cầu đọc cuối lớp 1:** đọc đúng âm, vần, tiếng, từ, câu; đọc rõ ràng đoạn văn hay văn bản ngắn; ngắt nghỉ ở dấu câu; bước đầu đọc thầm; **tốc độ khoảng 40–60 tiếng/phút** — [tài liệu tập huấn giáo viên Tiếng Việt 1](https://sachdientu.sachthietbigiaoduc.vn/upload/tai-lieu-tap-huan-sgk-lop-1/tieng-viet/tai-lieu-tap-huan-giao-vien-tieng-viet-1.pdf?v=1.0.4); [hướng dẫn đánh giá, Hoatieu](https://hoatieu.vn/huong-dan-danh-gia-kiem-tra-ket-qua-hoc-tap-sach-tieng-viet-lop-1-moi-202729).
  - Có giáo án tuần 27 ghi 40–50 tiếng/phút, "đọc trơn, không phải đánh vần" — cùng nguồn Hoatieu.
  - Pham & Snow ghi chuẩn quốc gia là 40–50 từ/phút cuối lớp 1 — [Pham & Snow 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7963025).
  - Như vậy các nguồn chênh nhau ở cận trên. Chọn mục tiêu an toàn là **40 tiếng/phút**.
- **Bài kiểm tra đọc hiểu:** đoạn khoảng 60–80 chữ ở học kỳ 1 và 90–130 chữ ở học kỳ 2 — [Hoatieu](https://hoatieu.vn/huong-dan-danh-gia-kiem-tra-ket-qua-hoc-tap-sach-tieng-viet-lop-1-moi-202729).
- **Bộ Kết nối tri thức (KNTT):**
  - Tập 1 là phần âm, vần, và dấu thanh được dạy ngay cùng chữ từ đầu: Bài 1 A a, Bài 2 B b dấu huyền, Bài 3 C c dấu sắc, Bài 4 E e Ê ê, Bài 5 Ôn tập và kể chuyện, Bài 6 O o dấu hỏi, Bài 7 Ô ô dấu chấm — [VietJack mục lục KNTT](https://vietjack.com/tieng-viet-1-kn/index.jsp); [giáo án Bài 7](https://vietjack.com/giao-an-tieng-viet-1/bai-7-o-o-kntt.jsp).
  - Tập 2 (từ tuần 19) học theo **chủ điểm đọc**: Tôi và các bạn, Mái ấm gia đình, Mái trường mến yêu, Điều em cần biết, Bài học từ cuộc sống, Thiên nhiên kì thú, Thế giới trong mắt em, Đất nước và con người, rồi Ôn tập và đánh giá. Mỗi chủ điểm có 5–7 bài đọc và một bài ôn — [VietJack](https://vietjack.com/tieng-viet-1-kn/index.jsp). (Chỉ ghi tên chủ điểm, không chép nội dung bài.)
- **Sách Tiếng Việt 1 trước 2020** có 103 bài học vần, tiếp theo là 13 tuần luyện tập tổng hợp. Mỗi bài giới thiệu một cặp âm, rồi cặp vần, cho tới hết các vần. Mỗi bài luyện nhận ra, đọc, viết vần, ghép với âm đầu thành từ, rồi đọc đoạn ngắn. Mầm non không dạy chữ chính thức — [Pham & Snow 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7963025).
- **Tranh cãi năm 2020 về Tiếng Việt 1 bộ Cánh Diều:**
  - Dư luận chê nhiều nội dung không hợp với học sinh lớp 1. Đại biểu Quốc hội Phạm Tất Thắng nói nhiều ý kiến cho rằng sách "nặng, có nhiều nội dung chưa phù hợp".
  - Bộ GD&ĐT yêu cầu Hội đồng thẩm định quốc gia rà soát. Hội đồng thống nhất sửa sách: thêm bài đọc thay thế, đổi từ khó hoặc từ địa phương ("nhá", "nom", "chén"…), tránh truyện ngụ ngôn nhiều nghĩa. Phương án sửa phải duyệt trước 15/11/2020 — [VOV 16/10/2020](https://vov.vn/xa-hoi/sgk-tieng-viet-lop-1-duoc-chinh-sua-phu-huynh-co-bot-lo-786467.vov).
  - Tài liệu sửa có 11 bài đọc thay cho 11 bài bị cho là không hợp, và đổi một số từ, ví dụ "dưa đỏ" thành "quả dưa" — [giaoduc.net.vn](https://giaoduc.net.vn/toan-bo-noi-dung-chinh-sua-sach-giao-khoa-tieng-viet-1-bo-canh-dieu-post213644.gd); [Báo Quốc tế](https://baoquocte.vn/sach-tieng-viet-lop-1-canh-dieu-se-chinh-sua-nhung-noi-dung-nao-126342.html).
  - Giáo viên và chuyên gia vẫn cho rằng sửa chưa trọn vẹn. Bản tái bản 2021 vẫn bị chê nhiều lỗi — [Znews](https://znews.vn/sach-tieng-viet-1-bo-canh-dieu-duoc-chinh-sua-chua-tron-ven-post1154162.html); [LSVN](https://lsvn.vn/sgk-canh-dieu-tieng-viet-lop-1-vo-so-sai-sot-sau-chinh-ly-va-tai-ban1621922663.html).
  - Có ý kiến cho rằng phần lớn bức xúc đến từ việc **nhầm chương trình với sách giáo khoa** — [giaoduc.net.vn](https://giaoduc.net.vn/phai-chang-van-co-su-nham-lan-giua-chuong-trinh-va-sach-giao-khoa-post253731.gd).
- **Tranh cãi năm 2018 về Tiếng Việt 1 Công nghệ giáo dục (GS Hồ Ngọc Đại):**
  - Sách dùng ô vuông, tam giác để làm mô hình tiếng, và đánh vần trên tiếng không có nghĩa. Cách này bị phản đối mạnh. Khoảng 800 nghìn học sinh đang học bộ này.
  - Chủ tịch Hội đồng thẩm định, PGS Bùi Mạnh Hùng, nói tài liệu gây tranh cãi nhưng thực tế phương pháp giúp học sinh phát triển "khá hiệu quả" kỹ năng đọc thành tiếng — [RFA](https://www.rfa.org/vietnamese/in_depth/pupils-parents-denounce-new-spelling-method-in-the-first-grade-text-book-09042018123514.html/sendto_form); [SGGP](https://www.sggp.org.vn/danh-van-tieng-viet-theo-sach-cong-nghe-giao-duc-vi-sao-gay-tranh-cai-post490449.html); [VTC](https://vtcnews.vn/hoc-sinh-doc-tho-bang-o-vuong-tam-giac-dan-mang-tranh-cai-gay-gat-ar424653.html).
  - Năm 2019, bộ sách lớp 1 mới của nhóm GS Hồ Ngọc Đại bị đánh giá "Không đạt" ở vòng thẩm định đầu tiên — [RFA 2019](https://www.rfa.org/vietnamese/in_depth/vietnamese-textbooks-education-technology-are-eliminated-from-the-first-round-09122019135102.html).

### Đối chiếu app với yêu cầu lớp 1 (bằng chứng trong code)

| Yêu cầu lớp 1 | App hiện có | Đánh giá |
|---|---|---|
| Nhận biết chữ cái và âm | `LETTERS_VI` có 29 chữ, mỗi chữ có cách đọc theo âm ("bờ", "cờ") và một từ ví dụ (`js/data.js:17-27`). Trò Chữ cái và Tập tô dùng giọng thu sẵn (`js/basic.js:330`). | Tốt. Lỗi nhỏ: chữ **Ư** lấy ví dụ "Sư tử", mà tiếng này không bắt đầu bằng ư (`js/data.js:25`). |
| Chữ ghép làm âm đầu (ch nh ng ngh gh th tr kh ph qu gi) | `DIG1`, `digOf`, `digFind` (`js/viet.js:330-347`) | Đủ 11 chữ ghép. Thiếu **gi đọc "di"** và **q đọc "quờ"** trong bảng đánh vần `SPELL_ONSET` (`js/viet.js:1229`). Bảng này cũng thiếu p, gh, ngh, gi, qu. |
| Vần | `VAN1` có **55 vần** (`js/viet.js:267-322`), dùng chung cho Tàu vần (`js/rhyme.js:10`) và tô vần (`js/trace.js:8`) | **Thiếu khoảng 74 vần** của lớp 1. Thiếu hẳn nhóm -p (ap ăp âp op ôp ơp ep êp ip up iêp ươp) và nhóm -c (ac ăc âc oc ôc uc ưc iêc uôc ươc). Thiếu cả vần cơ bản: oi, ia, on ôn ơn en ên in un, ưng, iêng, om, iêu yêu ưu ươu, ot et êt it ưt, iêt uôt ươt, iêm yêm uôm ươm, yên uôn. Thiếu vần khó (vần có âm đệm): uê oai oay uây oan oăn oang oăng oanh oac oach oat oăt uân uât uyêt uynh uych uya oong ooc. Có chỗ lệch dữ liệu: vần "ai" khai "oi" là vần dễ lẫn nhưng không có mục "oi" (`js/viet.js:271`), trong khi `SPELL_WORDS` lại dùng vần "oi" cho tiếng "voi" (`js/viet.js:1224`). |
| 6 thanh, dấu thanh | `TONES`, `toneQ`, thêm bài kéo vào giỏ theo thanh (`js/viet.js:23-25`, `VIET_TASKS[1]`) | Có, nhưng chỉ ở dạng gọi tên thanh. Chưa có bài **nghe phân biệt thanh khi chỉ khác thanh** (ma, má, mà, mả, mã, mạ). Chưa làm kỹ hỏi/ngã, mà đây là hai thanh trẻ nắm muộn nhất (xem mục 2). |
| Đánh vần và ghép tiếng | `vSpell`: kéo âm đầu + vần + dấu vào ô, 29 tiếng (`js/viet.js:1221-1243`, `js/formats.js:205-226`). Mỗi thẻ đọc tên âm, ghép xong đọc cả tiếng. | Có ghép, nhưng **không có câu đánh vần trọn vẹn** "bờ – a – ba – huyền – bà" và không có bước nghe hai phần tự nhập lại thành một tiếng. Chỉ 29 tiếng. Chưa có tiếng không nghĩa. |
| Đọc trơn câu, đoạn; tốc độ 40–60 tiếng/phút | `countWords`, `doc1` (10 đoạn khoảng 20 tiếng, `js/viet.js:349-361`), xếp tiếng thành câu `vSent(SENT1,5)` | **Thiếu.** Không có chỗ bé tự đọc to, không đọc lại nhiều lần, không có thước đo tốc độ nào kể cả chỉ bố mẹ thấy. Đoạn `doc1` dùng chữ chưa học, ví dụ "mướp", "sưởi", "bưởi", "lừng" (`js/viet.js:350-352`), nên không phải đoạn tự đọc được. |
| Truyện, đoạn chỉ dùng âm, vần đã học | Truyện dân gian đọc cho nghe, chữ sáng theo giọng đọc, chạm vào tiếng thì đổi màu tiếng cùng vần (`js/stories.js:191-211`). Có 14 truyện nhóm vn (`js/stories-vn.js`, `js/stories-vn2.js`). | Rất tốt cho **nghe hiểu và vốn từ**, nhưng đây là truyện đọc cho nghe, không phải sách bé tự giải mã được. Chưa có "sách nhỏ" theo từng bài vần. |
| Viết chữ thường cỡ vừa và nhỏ, chữ số | Tập tô có chữ số, **chữ in hoa** (nét ghi trong `js/strokes.js:3-5`, chỉ có A–Z, Ă Â Ê Ô Ơ Ư Đ), và vần (dùng font, không có thứ tự nét). | **Thiếu.** Không có chữ thường viết tay theo mẫu chữ tiểu học, không có dòng kẻ ô li, không có thứ tự nét cho chữ thường. Lớp 1 viết chủ yếu chữ thường; chữ hoa chỉ học tô. |
| Chính tả c/k, g/gh, ng/ngh | `CT_RULES`, `ctFill`, `ctRight`, và bài kéo chữ (`js/viet.js:6-21`) | Có, tốt. |
| Chính tả nhìn – viết, nghe – viết | Không có | **Thiếu.** Có thể làm "nghe rồi ghép chữ": bé nghe một tiếng, kéo các thẻ âm, vần, dấu cho đúng. Không cần nhận chữ viết tay. |
| Nói và nghe | Gấu hỏi giữa truyện (`js/storyask.js`), gợi ý câu hỏi cho bố mẹ (`js/talk.js`), bé thu giọng đọc theo trong Truyện cười và Đồng dao (`js/kidrec.js:3`) | Tốt. Có thể dùng KidRec để bé thu giọng đọc bài trơn. |
| Bài sai lớp | Lớp 1 có `wordKind2` (từ chỉ sự vật, hoạt động, đặc điểm) (`js/viet.js:1196`). Đây là nội dung lớp 2, chương trình 2018. | Nên bỏ khỏi lớp 1. |
| Âm báo sai, điểm số | `startViet` không truyền `gentle` (`js/viet.js:1308-1311`). Vì vậy khi sai, trò chạy `sfx.bad()` và `Mascot.oops()` (`js/core.js:879`), kèm câu "Chưa đúng, bé thử lại nhé!" (`js/grade.js:65`). Tiếng Anh mầm non – lớp 5 đã bỏ âm báo sai và mặt buồn từ bản 181/183, còn Tiếng Việt thì chưa. Màn hết truyện hiện ⭐☆ theo số câu đúng (`js/stories.js:170`). Tàu vần cho "sao và rương" (`js/rhyme.js:6`). | Nên bật `gentle` cho Tiếng Việt mầm non – lớp 3. Nên bỏ ⭐☆ theo số câu đúng. |
| Mầm non | `VIET_MN`: âm đầu, câu đố, đồng dao, nghe hiểu, trái nghĩa, lời lịch sự, từ chỉ hoạt động, kể chuyện theo tranh (`js/viet.js:1123-1193`, `VIET_TASKS.mn`) | Hợp độ tuổi. Nhưng `mnAmDau` hỏi "bắt đầu bằng **chữ** gì" và đáp án là chữ in hoa (`js/viet.js:1126`), nghĩa là đòi trẻ 5 tuổi biết chữ. Mầm non nên thiên về nghe âm: "tiếng nào cùng âm đầu", ghép tranh với tranh. |

### Suy luận
- Lỗ lớn nhất là **bước nối từ ghép vần sang đọc trơn có tốc độ**. App dạy được bé nhận ra vần, nhưng không có chỗ bé tự đọc to một câu, một đoạn chỉ gồm chữ đã học, rồi đọc lại cho nhanh hơn.
- Trò Tiếng Việt vẫn kêu âm báo sai với bé 5–6 tuổi. Điều này lệch QUY-TAC.md §2 về tinh thần, và lệch hướng tiếng Anh đã chốt. Sửa chỉ cần một dòng: thêm `gentle:g=>g==='mn'||g<=3` trong `startViet`.

### Chỗ còn thiếu
- Không lấy được toàn văn yêu cầu cần đạt phần **Viết** lớp 1 (các file của lawnet và dienbien không mở được). Từ trí nhớ: viết chữ thường cỡ vừa và nhỏ; tô chữ hoa; chính tả nhìn – viết, nghe – viết đoạn khoảng 30–35 chữ, tốc độ khoảng 30–35 chữ trong 15 phút. Các con số này **chưa xác minh**, cần tra văn bản gốc (Thông tư 32/2018 phụ lục Ngữ văn, trên moet.gov.vn hoặc thuvienphapluat.vn) trước khi đưa vào app.
- Chưa xác minh thời lượng Tiếng Việt lớp 1 (nhớ là 420 tiết/năm), và chưa có toàn văn Thông tư 101/2026.
- Không có thứ tự đầy đủ của âm, vần trong KNTT, Chân trời sáng tạo, Cánh Diều (trang mục lục chỉ hiện 7 bài đầu của KNTT). Cái chắc chắn: cả ba bộ đều dạy âm, chữ trước, vần sau, dấu thanh đi kèm từ rất sớm, và học kỳ 2 chuyển sang đọc theo chủ điểm. Thứ tự chi tiết của Chân trời sáng tạo và Cánh Diều cần xem mục lục sách thật.

## 2. Nghiên cứu nói gì về 5–8 thay đổi giúp bé giải mã và đọc trơn nhanh nhất

### Ý chính
Chữ Việt thuộc loại chữ minh bạch: mỗi chữ ứng với một âm khá ổn định. Ở các hệ chữ như vậy, phần lớn trẻ đọc đúng sau khoảng một năm học. Trẻ Việt cuối lớp 1 đọc từ thật gần như tuyệt đối. Chỗ phân hoá là **đọc tiếng không nghĩa** (đo khả năng giải mã) và **đọc trơn đoạn văn**. Thứ dự báo tốt nhất là nhận thức âm vị và tốc độ gọi tên nhanh; đọc hiểu thì phụ thuộc đọc trơn và vốn từ. Vì vậy nên ưu tiên: dạy ghép âm có hệ thống, luyện nhận thức âm (có thanh điệu), sách nhỏ tự đọc được, đọc lại nhiều lần để lên tốc độ, và gắn viết với đọc. App chỉ nên là phần bổ trợ.

### Nguồn đã tìm
- **Seymour, Aro & Erskine (2003)**, *British Journal of Psychology* 94(2), 143–174: so sánh tiếng Anh với 12 hệ chữ châu Âu khác. Ở hầu hết các hệ chữ, trẻ đọc đúng và trôi chảy ở mức nền tảng **ngay trong năm học đầu**. Tiếng Anh chậm hơn trên hai lần. Nguyên nhân là độ phức tạp của âm tiết và độ "sâu" của hệ chữ, không phải tuổi bắt đầu hay số chữ cái đã biết — [Dundee](https://discovery.dundee.ac.uk/en/publications/foundation-literacy-acquisition-in-european-orthographies/); [PDF Pitt](https://sites.pitt.edu/~perfetti/PDF/Seymour.pdf).
- **Pham & Snow (2021)**, *Reading and Writing* 34, 139–169: theo dõi 82 trẻ Hà Nội từ mẫu giáo (5 tuổi 8 tháng) tới cuối lớp 1 — [PMC7963025](https://pmc.ncbi.nlm.nih.gov/articles/PMC7963025).
  - "Vietnamese children became accurate and efficient decoders after one year of instruction" (sau một năm học, trẻ giải mã đúng và hiệu quả).
  - Đọc từ thật: trung bình **48/50 từ/phút**, chạm trần.
  - Đọc tiếng không nghĩa: trung bình **35,6/phút**, độ lệch chuẩn 13,5, dải 5–50. Đây là chỗ trẻ khác nhau nhiều nhất.
  - Đọc đoạn: 144/190; đoạn khó chỉ đạt 87/130.
  - Nhận thức âm vị đo bằng: ghép âm đầu với vần, **phát hiện thanh**, tách và bỏ âm đầu, phát hiện vần.
  - Nhận thức âm vị ở mẫu giáo giải thích riêng 10% khác biệt về giải mã và 14% về đọc trơn đoạn. Tốc độ gọi tên nhanh: 4% và 7%. Vốn từ diễn đạt: 8% của đọc trơn đoạn.
  - Đọc hiểu lớp 1: đọc trơn đoạn giải thích riêng **47%**. Vốn từ mẫu giáo là yếu tố mẫu giáo duy nhất còn ý nghĩa (4%), và vốn từ khác nhau theo học vấn của mẹ.
- **Trẻ nắm thanh điệu khi nói:** nghiên cứu 195 trẻ miền Bắc 2–5 tuổi. Thanh 1, 2, 5, 6 trẻ nhỏ nhất đã nắm. **Thanh 3 (ngã) và thanh 4 (hỏi) chưa đạt 90% đúng ngay cả ở nhóm lớn nhất** — [JSLHR 2019](https://pubs.asha.org/doi/10.1044/2019_JSLHR-S-17-0405). Đây là số liệu về phát âm, không phải về đọc.
- **EEF Toolkit:** dạy ghép âm cho trung bình **+5 tháng tiến bộ**, chi phí rất thấp, bằng chứng rất rộng. Ghép âm tổng hợp (từ âm lên tiếng) hiệu quả hơn phân tích từ tiếng xuống. Cách học dựa trên công nghệ số "tend to be less successful" (thường kém hơn) cách do giáo viên dẫn — [EEF Phonics](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/phonics); [Evidence for Learning](https://evidenceforlearning.org.au/education-evidence/teaching-learning-toolkit/phonics).
- **Phần mềm cụ thể:**
  - Lexia Core5 giúp học sinh đọc yếu thêm khoảng 2 tháng; EEF xếp loại "promising" (có triển vọng) — [EEF Lexia](https://educationendowmentfoundation.org.uk/projects-and-evaluation/promising-programmes/lexia-reading-core5).
  - ABRA cho +2 tháng (bản trực tuyến) và +3 tháng (bản giấy), nhưng do trợ giảng đã tập huấn dẫn nhóm nhỏ — [EEF ABRA](https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/abracadabra-abra-pilot/).

### Đề xuất 5–8 thay đổi, xếp theo độ mạnh của bằng chứng
1. **Bảng vần đủ và có hệ thống, ghép âm tổng hợp.** Bằng chứng mạnh (EEF, Seymour). Thêm khoảng 74 vần còn thiếu và sắp theo thứ tự sách (xem mục 4). Mỗi vần có 3–5 tiếng có hình, cộng 2–3 tiếng không nghĩa chỉ dùng để luyện giải mã. Tiếng không nghĩa đo đúng chỗ trẻ Việt phân hoá (Pham & Snow), nhưng chỉ đưa vào dạng trò "tiếng của người ngoài hành tinh" để tránh lặp lại tranh cãi về tiếng không nghĩa của sách Công nghệ giáo dục.
2. **Trò nghe, chưa cần chữ: ghép âm, tách âm, bỏ âm đầu, phát hiện thanh.** Bằng chứng mạnh cho tiếng Việt: nhận thức âm vị dự báo cả giải mã lẫn đọc trơn. Ví dụ: "bờ… a → ?" (ghép), "bà bỏ bờ còn gì?" (bỏ âm), bộ sáu tiếng chỉ khác thanh. Ưu tiên **hỏi/ngã** và bài phân biệt tai nghe theo phương ngữ (các tỉnh phía Nam ít phân biệt hỏi/ngã khi nói). Bài thanh điệu dựa trên số liệu phát âm (JSLHR 2019), chưa có nghiên cứu nối thẳng thanh điệu với đọc, nên ghi bằng chứng mức vừa.
3. **Sách nhỏ tự đọc được.** Bằng chứng vừa đến mạnh (Share; NRP). Mỗi bài vần có một truyện 3–5 trang, chỉ dùng âm, vần đã học cộng vài từ hay gặp được đánh dấu. Dùng lại khung truyện có chữ sáng theo giọng và chạm tiếng (`js/stories.js`). Cần công cụ kiểm tra tự động ("mọi tiếng trong truyện phải giải mã được bằng âm, vần đã mở"), giống `tools/en_check.mjs`.
4. **Đọc lại nhiều lần để lên tốc độ, chỉ bố mẹ thấy số.** Bằng chứng mạnh cho việc đọc to lặp lại có phản hồi (NRP). Mỗi đoạn: lần 1 gấu đọc mẫu, chữ sáng theo; lần 2 bé đọc cùng; lần 3 bé tự đọc và thu bằng KidRec, nghe lại. Bé chỉ nghe lời mô tả ("Lần này con đọc tới cuối đoạn!"), không có số. Trang bố mẹ hiện số tiếng đã đọc và thời gian. Nếu không nhận dạng được tiếng nói tiếng Việt trên máy, bố mẹ tự bấm số tiếng đọc sai, hoặc chỉ hiện "tiếng/phút theo đồng hồ".
5. **Đánh vần thành tiếng rồi rút dần.** Bằng chứng vừa. Học kỳ 1 dùng câu đánh vần trọn vẹn "bờ – a – ba – huyền – bà", có hình miệng và chữ sáng từng phần. Khi bé đã quen một vần, chuyển sang "đọc thầm đánh vần rồi đọc to". Học kỳ 2 chỉ đọc trơn, chạm vào tiếng thì mới nghe đánh vần. Cách này khớp yêu cầu "đọc trơn, không phải đánh vần" của tuần 27.
6. **Viết chữ thường có thứ tự nét, gắn với chữ vừa đọc.** Bằng chứng vừa (viết tay giúp nhớ mặt chữ). Thêm nét chữ thường vào `STROKES`, có dòng kẻ ô li và cỡ vừa, nhỏ. Sau mỗi bài vần, bé tô tiếng vừa ghép.
7. **Chính tả nghe rồi ghép chữ.** Bằng chứng vừa (viết chính tả củng cố giải mã). Bé nghe một tiếng hay cụm 2 tiếng, kéo thẻ âm đầu, vần, dấu. Dùng lại khung `FORMATS.spell` nhưng giấu hình và giấu chữ.
8. **Sai không phạt, học lại cách quãng.** Đây là quy tắc của dự án, không phải kết luận từ bằng chứng. Bật `gentle`; giữ hàng "hỏi lại sau 2 lượt" đã có (`js/core.js` onWrong).

### Suy luận
- Vì đọc từ thật chạm trần cuối lớp 1, "đúng" không còn là mục tiêu đủ. Mục tiêu nên là **tự động hoá**: tốc độ đọc trơn đoạn và đọc tiếng không nghĩa. App nên đo những cái này, nhưng chỉ cho bố mẹ xem.
- EEF cho thấy app tự chạy yếu hơn người lớn dẫn. Vậy mỗi bài nên có phần "10 phút cùng con" như tiếng Anh: bố mẹ nghe bé đọc 1 đoạn.

### Chỗ còn thiếu
- Chưa mở và trích trực tiếp được National Reading Panel (2000), Share (1995, thuyết tự học), và Ehri (2005, các pha nhận diện từ). Chỉ dùng kết luận phổ biến của chúng; cần trích nguồn gốc trước khi đưa vào báo cáo cuối.
- Không tìm thấy thử nghiệm có đối chứng nào về **app đọc tiếng Việt** (chưa thấy bản GraphoGame tiếng Việt được công bố).
- Không tìm thấy nghiên cứu nối **nhận thức thanh điệu** với kết quả đọc ở trẻ Việt (Pham & Snow chỉ báo tổng điểm nhận thức âm vị).

## 3. Dạy đánh vần → đọc trơn bằng giọng thu sẵn, không cần thu file cho mọi tiếng

### Ý chính
Trò Tiếng Việt hiện **không dùng giọng thu sẵn**: nó đọc bằng giọng máy từ đầu tới cuối. App đã có cơ chế **ghép mảnh** (Pack.split) cho câu có số. Có thể mở rộng cơ chế này cho đánh vần, vì tiếng Việt đánh vần được bằng một bộ mảnh có hạn: khoảng 25 âm đầu ("bờ", "cờ", "quờ", "di"…), khoảng 130–150 vần, 6 tên thanh, cộng các tiếng đích của chương trình lớp 1 (khoảng 1–2 nghìn tiếng).

### Bằng chứng trong code
- Chỉ trò có `packVoice:true` mới đọc giọng thu, hiện là Đếm số, Chữ cái, Tập tô (`js/basic.js:329-330`, `js/trace.js:196`). Khi mở trò, `main.js:223` đặt `Pack.tts=!g.packVoice`. Trò `viet` không có `packVoice` (`js/viet.js:1313`), nên luôn đọc bằng giọng máy (Linh trên iPad).
- `speakText` thử file nguyên câu trước, sau đó thử ghép mảnh (`Pack.split`). Chỉ cần một câu không phát được là từ đó tới hết trò chuyển hẳn sang giọng máy (`js/core.js:533-552`). Theo `TAI-LIEU-DU-AN.md` §6, ghép mảnh hiện chỉ dùng cho câu có số (152 mảnh phủ khoảng 5.600 câu), và câu có 2 số liền nhau thì không ghép.
- Giọng thu sẵn đã có "vần X" cho 55 vần và "Bé tô vần X nhé!" (`tools/core_voice.mjs:50-66`). Chữ cái có cách đọc theo âm (`js/data.js:17-27`).
- Giọng thu giữ tốc độ gốc; chỉ giọng máy đổi được tốc độ (`TAI-LIEU-DU-AN.md` §23).

### Cách làm đề xuất
1. **Thu một bộ mảnh đánh vần cố định:** âm đầu (đọc theo âm), mọi vần lớp 1, "huyền / sắc / hỏi / ngã / nặng", và tiếng đích của bảng từ lớp 1. Bộ này chỉ thu một lần và lớn lên theo bảng từ. Công cụ `collect_sentences` → `make_voice.py` đã sẵn; chú ý không chạy `make_voice` với danh sách nhỏ hơn (quy tắc ở §6).
2. **Ghép một câu đánh vần thành chuỗi clip:** "bờ" + "a" + "ba" + "huyền" + "bà", có khoảng nghỉ 250–400 ms giữa các mảnh và chữ sáng theo từng mảnh. Không nối liền tiếng như ghép số; khoảng nghỉ chính là nhịp đánh vần.
3. **Tiếng chưa có file thì đọc cả câu đánh vần bằng giọng máy, không trộn**, đúng quy tắc "một trò một giọng". Hoặc đặt riêng cho trò đánh vần một chế độ được trộn, trong đó tiếng đích lấy từ giọng máy. Cần thử trên iPad xem giọng Linh đọc "bờ", "ươu" một mình có rõ không.
4. **Mảnh rời sẽ nghe khác giọng nói liền**, nhất là âm đầu đọc một mình. Cần chủ dự án nghe duyệt 20 mảnh mẫu trước khi thu cả bộ.
5. **Đọc trơn đoạn** (học kỳ 2) đọc nguyên câu. Vì sách nhỏ do mình viết và có số lượng hạn chế, có thể thu nguyên câu. Nếu không, dùng giọng máy với tốc độ `learnRate`.

### Suy luận
- Kích thước: khoảng 180 mảnh đánh vần cộng khoảng 1.500 tiếng, mỗi file khoảng 5–10 KB, tổng khoảng 10–15 MB mỗi giọng. Con số này chưa đo; cần thử `make_voice` rồi đếm thật.
- Giải pháp này vẫn hợp quy tắc "không tải chặn màn hình": dùng tải ngầm đã có.

### Chỗ còn thiếu
- Chưa kiểm tra edge-tts HoaiMy/NamMinh đọc âm rời ("bờ", "quờ", "di") và vần rời ("oăng", "uych") có tự nhiên không. Cần nghe thử.
- Chưa biết giọng Linh của iOS có bị đổi cách đọc tiếng một âm tiết không. Từng thấy "bé" bị đọc thành "bớ" (`js/core.js` callBe).

## 4. Thứ tự nên dạy ở học kỳ 1 và học kỳ 2

### Ý chính
Đi theo khung chung của các bộ sách: học kỳ 1 dạy âm, chữ (kèm dấu thanh ngay từ tuần đầu) rồi chuyển sang vần; cuối học kỳ 1 hoặc đầu học kỳ 2 là vần khó; học kỳ 2 đọc theo chủ điểm, luyện đọc trơn có tốc độ, chính tả nghe – viết. App nên mở dần từng bài theo thứ tự này, không đưa cả bảng vần ra cùng lúc.

### Nguồn đã tìm
- KNTT: Tập 1 bắt đầu A, B + dấu huyền, C + dấu sắc, E Ê, Ôn tập, O + dấu hỏi, Ô + dấu nặng (bài 7 có "dấu chấm"). Tập 2 (từ tuần 19) gồm 8 chủ điểm đọc cộng ôn tập — [VietJack](https://vietjack.com/tieng-viet-1-kn/index.jsp); [giáo án Bài 1](https://vietjack.com/giao-an-tieng-viet-1/bai-1-a-a-kntt.jsp).
- Sách trước 2020: cặp âm, rồi cặp vần, tới hết vần (103 bài); sau đó 13 tuần luyện tổng hợp — [Pham & Snow 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7963025).
- Học kỳ 2: đọc trơn không đánh vần, 40–50 hoặc 40–60 tiếng/phút; đoạn kiểm tra 90–130 chữ — [Hoatieu](https://hoatieu.vn/huong-dan-danh-gia-kiem-tra-ket-qua-hoc-tap-sach-tieng-viet-lop-1-moi-202729).

### Đề xuất thứ tự cho app (khung chung của các bộ sách, không theo riêng bộ nào)
- **Học kỳ 1, tuần 1–8: âm và chữ đơn.**
  - Thứ tự: a, b, c, e ê, o ô ơ, d đ, i, h, l, k, n m, u ư, g, s, x, v, r, t, p q…
  - Dấu thanh đi kèm sớm: huyền, sắc, hỏi, nặng, ngã.
  - Chữ ghép: ch, nh, ng ngh, gh, th, tr, kh, ph, qu, gi.
  - Mỗi bài có 4 phần: nghe âm, ghép tiếng, sách nhỏ 3 trang, tô chữ thường.
  - Quy tắc c/k, g/gh, ng/ngh dạy ngay lúc gặp k, gh, ngh.
- **Học kỳ 1, tuần 9–18: vần.** Thứ tự:
  1. Vần không có âm cuối: ia ua ưa.
  2. Vần kết thúc bằng i/y, o/u: oi ôi ơi ai ay ây ui ưi uôi ươi, ao eo au âu êu iu ưu iêu yêu ươu.
  3. Vần mũi: n, ng/nh, m.
  4. Vần tắc: t, c/ch, p.
  5. Vần có nguyên âm đôi.
  - Cứ khoảng 5 bài có một bài ôn kèm sách nhỏ dài hơn.
  - Lúc này bắt đầu đọc lại để lên tốc độ, ở mức câu.
- **Cuối học kỳ 1, đầu học kỳ 2: vần có âm đệm** (oa oe uê uy, oai oay uây, oan oăn oang oăng oanh, oat oăt oac oach, uân uât uyên uyêt uynh uych uya) và vần ít gặp (oong ooc).
- **Học kỳ 2: đọc theo chủ điểm**, tương ứng với chủ điểm của sách (gia đình, trường, an toàn, thiên nhiên, đất nước) nhưng **truyện tự viết**.
  - Đọc lại để lên tốc độ ở mức đoạn: 60–80 chữ rồi tăng lên 90–130 chữ.
  - Chính tả nghe – ghép theo cụm từ.
  - Viết chữ thường cỡ nhỏ; tô chữ hoa.
  - Mục tiêu cho bố mẹ: 40 tiếng/phút cuối năm.
- **Mầm non (5–6 tuổi):** chỉ nghe và chơi âm: vần điệu, tiếng cùng âm đầu, vỗ tay đếm tiếng, phân biệt thanh bằng tai, nhận ra một số chữ trong tên bé. Không ép đọc. Mầm non không dạy chữ chính thức (Pham & Snow), nhưng nhận thức âm vị ở mầm non dự báo đọc lớp 1.

### Suy luận
- Trong app nên có lựa chọn "Bộ sách ở trường: KNTT / Chân trời / Cánh Diều" để xếp lại thứ tự âm, giống chỗ bố mẹ chọn Unit tiếng Anh ở bản 185. Việc này chỉ làm được khi có mục lục đầy đủ của từng bộ.
- `VAN1` cần thêm trường `term` và `order` để Tàu vần, Tập tô, Ghép vần chỉ mở những vần đã tới.

### Chỗ còn thiếu
- Chưa có thứ tự âm và vần chính xác của Chân trời sáng tạo và Cánh Diều; thứ tự của KNTT chỉ có 7 bài đầu. Cần tra mục lục sách thật, chỉ lấy tên bài làm nhãn chủ đề, không chép nội dung.
- Ranh giới học kỳ 1 / học kỳ 2 cho phần vần có âm đệm khác nhau giữa các bộ; chưa xác minh.
