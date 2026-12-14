# Cơ chế trò chơi học tập cho trẻ 9–15 tuổi và các mẫu thiết kế cần tránh (2025–2026)

Ghi chú nghiên cứu, 14/12/2026. Phạm vi: cơ chế dùng được trong PWA ngoại tuyến trên iPad, không tài khoản, không máy chủ. Quy ước: chỉ nội dung trong "Cited Findings" có nguồn đã đọc (qua kết quả tìm kiếm). Các mô tả cơ chế trò chơi kinh điển (Sokoban, nonogram, v.v.) lấy từ hiểu biết chung và được ghi ở mục "Inferences", có ghi rõ là chưa kiểm nguồn.

## 1. Những trò puzzle/logic/chiến thuật nào trẻ 9–15 đánh giá cao và chơi lại; cơ chế, độ khó, số màn, gợi ý, móc chơi lại

### Takeaway
Các trò được khen nhiều nhất chung một công thức: một luật lõi duy nhất được dạy dần qua từng màn ngắn, mỗi màn có một "mẹo" riêng, gợi ý nhiều bậc và tuỳ chọn, giao diện tối giản, phần thưởng nằm ngay trong việc giải được (không phải sao/vàng bên ngoài). Wordle chứng minh: một câu đố mỗi ngày, không quảng cáo, không thông báo đẩy, chia sẻ kết quả dạng lưới vẫn giữ người chơi lâu dài.

### Cited Findings
**Baba Is You (luật là những khối chữ người chơi đẩy để viết lại luật, ví dụ "BABA IS YOU", "WALL IS STOP")**
- Câu đố hay dùng "đánh lạc hướng": dẫn người chơi tới lời giải hiển nhiên nhưng không chạy vì một chi tiết nhỏ — [Prima Games](https://primagames.com/gaming/baba-is-you-puzzle-misdirection)
- Tác giả Arvi Teikari: một người thiết kế dễ "mù" độ khó; ông sửa màn để ngay cả lời giải phụ vẫn làm lộ ra "mẹo" chủ đích của màn — [MCV/Develop "When we made Baba Is You"](https://mcvuk.com/when-we-made-baba-is-you/)
- Teikari nói độ khó không phải phần cốt lõi, và có sự giằng co giữa hộp cát và puzzle khó — [Red Bull interview](https://www.redbull.com/ng-en/baba-is-you-interview)
- Phần lớn việc "dạy" diễn ra ở các màn đầu khi người chơi làm quen cơ chế — [GameSpot review](https://gamespot.com/reviews/baba-is-you-review-game-changer/1900-6417109/)
- Hướng dẫn phụ huynh xếp Baba Is You 10+ (một nguồn khác ghi 7+) — [Screenwise](https://screenwiseapp.com/guides/puzzle-games-that-teach-logical-thinking)

**Snakebird (con rắn chim đi trên lưới, ăn quả thì dài ra, chịu trọng lực)**
- Được khen vì màn ngắn gọn nhưng hiểm; là trò ảnh hưởng nhiều nhất tới Baba Is You — [Wikipedia: Snakebird](https://en.wikipedia.org/wiki/Snakebird_(video_game))
- Bản Snakebird Primer (bản dễ hơn) có 69 màn thường, 6 màn sao, 1 màn hố đen — [Wikipedia: Snakebird](https://en.wikipedia.org/wiki/Snakebird_(video_game))
- Phân tích từng màn: màn 1 dạy di chuyển và "quả làm dài thêm"; màn sau dạy bẫy (ăn sai thứ tự là chết); có màn mở đầu bằng mồi nhử — [Electron Dance](https://www.electrondance.com/?p=13654)

**Mini Metro (vẽ tuyến tàu nối ga hình học xuất hiện dần; tài nguyên đầu tàu/cầu có hạn; thua khi một ga quá tải)**
- Postmortem: thành công nhờ phạm vi gọn; ai biết bản đồ tàu điện nhìn một ảnh là hiểu luật — [Game Developer postmortem](https://www.gamedeveloper.com/audio/postmortem-dinosaur-polo-club-s-i-mini-metro-i-)
- Đồ hoạ và thiết kế trò là một trong trò tối giản — [Game Developer: Mini Motorways & minimalism](https://gamedeveloper.com/audio/-i-mini-motorways-i-and-the-delicate-art-of-marrying-complexity-and-minimalism)
- Nhà quy hoạch giao thông Jarrett Walker: dạy được nguyên lý mạng lưới cơ bản nhưng dễ hơn thực tế nhiều — [Human Transit](https://humantransit.org/?p=20509)
- Nhạc/âm thanh sinh theo thủ tục, gần như không tách âm thanh và nhạc — [Wikipedia: Mini Metro](https://en.wikipedia.org/wiki/Mini_Metro_(video_game))

**Wordle (đoán từ 5 chữ trong 6 lượt, ô xanh/vàng/xám)**
- Đột phá là giới hạn 1 câu/ngày, tạo sự khan hiếm, khoảng 3 phút/ngày — [Game Developer: Josh Wardle](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success)
- Wardle cố ý bỏ những thứ "phải có" của game di động: thông báo đẩy, chơi vô tận; không quảng cáo, không đòi email — [TechCrunch](https://techcrunch.com/?p=2256733); [Boston.com](https://www.boston.com/news/national-news/2022/01/04/he-made-wordle-for-his-partner-now-its-an-online-hit/)
- Lưới emoji chia sẻ được thêm vì người chơi tự gõ tay; ai cũng cùng một từ mỗi ngày nên mới lan — [NPR](https://npr.org/2022/01/12/1071840091/wordle-word-game-tips); [Wikipedia: Wordle](https://en.wikipedia.org/wiki/Wordle)

**Trò lập trình và kỹ thuật**
- Lightbot: lập trình rô-bốt đi trên lưới để bật đèn; dạy tuần tự, thủ tục, vòng lặp, điều kiện; 6–12 tuổi — [Screenwise](https://screenwiseapp.com/guides/puzzle-games-that-teach-logical-thinking)
- Human Resource Machine: lập trình kiểu hợp ngữ trong dây chuyền văn phòng; khó cả với người lớn; 10+ hoặc tuổi teen — [Screenwise](https://screenwiseapp.com/guides/puzzle-games-for-building-logic-skills)
- Poly Bridge 3: dựng cầu với ngân sách giới hạn, học độ bền kết cấu và quản lý tài nguyên; 8+ hoặc 9+ (nguồn không thống nhất) — [Screenwise](https://screenwiseapp.com/guides/games-that-teach-problem-solving-without-combat)
- Common Sense Media có các danh sách "Top Puzzle Apps", "Best Engineering Games" (cập nhật 7/2025), "Thought-Provoking Nonviolent Games for Tweens and Teens", nhưng không đọc được nội dung cụ thể từng mục — [CSM Engineering](https://www.commonsensemedia.org/lists/engineering-apps-games-and-websites); [CSM tweens/teens](https://www.commonsensemedia.org/lists/thought-provoking-nonviolent-games-for-tweens-and-teens)

**Hệ thống gợi ý**
- Professor Layton: mỗi câu đố 3 gợi ý tăng dần, mỗi gợi ý tốn 1 xu kiếm được trong trò; Myst IV có nhiều mức gợi ý để không bị lộ hết — [TV Tropes: Hint System](https://tvtropes.org/pmwiki/pmwiki.php/Main/HintSystem)
- Gợi ý nên là "cú huých tinh tế" không làm rẻ trải nghiệm — [Game Developer: Machinarium](https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium)
- Một nghiên cứu đại học: gợi ý quá trừu tượng bị đánh giá tệ hơn không có gợi ý — [TV Tropes tổng hợp / bài báo UW](https://faculty.washington.edu/weicaics/paper/papers/HaoHZC2022.pdf) (lưu ý: chỉ thấy qua tóm tắt tìm kiếm)
- Bài 2022 (UW): phát hiện người chơi "kẹt" theo thời gian thực để đưa gợi ý đúng lúc — [HaoHZC2022](https://faculty.washington.edu/weicaics/paper/papers/HaoHZC2022.pdf)

### Inferences
Danh mục cơ chế sao chép được (mô tả cơ chế lấy từ hiểu biết chung về thể loại, CHƯA kiểm nguồn trong đợt này; chỉ dùng làm ý tưởng):

| Cơ chế | Cách chơi lõi | Rèn gì | Móc chơi lại hợp PWA ngoại tuyến |
|---|---|---|---|
| Sokoban (đẩy thùng) | Đẩy, không kéo; thùng vào góc là kẹt | Lập kế hoạch nhiều bước, suy ngược | Nút hoàn tác không giới hạn, đếm bước, kỷ lục bước ít nhất |
| Viết lại luật (kiểu Baba) | Đẩy khối chữ ghép câu luật | Logic mệnh đề, ngữ pháp chủ–vị | Bản đồ màn mở nhánh, nhiều lời giải |
| Nonogram/picross | Số hàng/cột cho biết độ dài dải ô tô | Suy luận loại trừ; kết quả là hình (thưởng nội tại) | Hình ẩn hiện ra, bộ sưu tập hình |
| Sudoku biến thể (KenKen/Killer) | Lưới + ràng buộc phép tính trong lồng | Số học, phân tích ràng buộc | Sinh đề theo hạt giống ngày; kỷ lục thời gian riêng |
| Ống nước / Flow | Nối cặp điểm cùng màu, lấp kín lưới, không cắt nhau | Không gian, tìm đường | Mức lưới 5×5 → 9×9 |
| Trượt khối (Rush Hour) | Khối chỉ trượt theo trục | Lập kế hoạch, số bước tối thiểu | So với số bước tối ưu (★ nếu đạt) |
| Tangram | Ghép 7 mảnh thành bóng hình | Hình học, xoay/lật, diện tích | Bóng hình do bé tự tạo |
| Dựng cầu (kiểu Poly Bridge) | Đặt thanh với ngân sách, chạy mô phỏng tải | Lực, tam giác bền, tối ưu chi phí | Kỷ lục chi phí thấp nhất |
| Mạch điện | Đặt pin/dây/công tắc/đèn để thoả điều kiện | Mạch nối tiếp/song song, logic AND/OR | Màn hộp cát |
| Lập trình rô-bốt (kiểu Lightbot) | Kéo lệnh vào khung giới hạn ô; hàm, vòng lặp | Tư duy thuật toán, toạ độ | Thử thách "ít lệnh nhất" |
| Mô phỏng mạng lưới (kiểu Mini Metro) | Tài nguyên có hạn, nhu cầu tăng dần, thua khi quá tải | Tối ưu, hệ thống | Kỷ lục số khách/ngày sống sót |
| Câu đố từ hằng ngày (kiểu Wordle) | 6 lượt đoán, phản hồi màu | Chính tả, loại trừ | Một câu/ngày sinh từ ngày (không cần server), lưới chia sẻ văn bản |
| Câu đố cờ (mate-in-N) | Tìm nước chiếu hết trong N nước | Tính toán trước, chiến thuật | Bộ đề tăng độ khó |
| Cân bằng phương trình (kiểu DragonBox) | Thao tác hình ảnh hai bên "cân", dần thay bằng ký hiệu | Đại số | Xem mục 2 |

- Mẫu thiết kế chung rút ra: (a) một luật lõi + mỗi màn một mẹo mới (Snakebird, Baba); (b) dạy bằng màn, không bằng chữ (GameSpot về Baba); (c) gợi ý tuỳ chọn, tăng dần, không trừng phạt (Layton, Machinarium); (d) kỷ lục của chính bé thay vì xếp hạng toàn cầu (phù hợp vì không có server); (e) "hằng ngày" tạo bằng hạt giống ngày tháng nên chạy ngoại tuyến được.
- Wordle cho thấy có thể giữ chân người chơi mà không cần streak, thông báo hay quảng cáo; điều này khớp với quy tắc "không phạt, không nhắc nhở" của dự án.

### Gaps
- Không tìm được số liệu định lượng về tỷ lệ chơi lại theo độ tuổi 9–15 cho từng trò.
- Không đọc được nội dung chi tiết danh sách Common Sense Media (trang chỉ hiện phần mở đầu).
- Không có nguồn đã đọc cho cơ chế nonogram, sudoku biến thể, Rush Hour, tangram, The Witness, Monument Valley, câu đố cờ; số màn cụ thể của các trò này chưa kiểm.

## 2. Cơ chế nào khớp với chương trình phổ thông Việt Nam lớp 4–9

### Takeaway
Bằng chứng mạnh nhất cho "trò chơi dạy được môn học" là DragonBox Algebra 12+ (giải phương trình bằng thao tác hình ảnh tuân theo luật đại số), nhưng hiệu quả ở mức vừa phải và phụ thuộc bối cảnh. Các cơ chế ở mục 1 ánh xạ khá tự nhiên vào phân số, phương trình, hình học, toạ độ, mạch điện, lực.

### Cited Findings
- DragonBox 12+: người chơi di chuyển hình ảnh/ký hiệu theo đúng luật đại số, kiểu khám phá; mức thành thạo đo bằng giải đúng 3 bài liên tiếp dạng bài đại số truyền thống — [IES: From Here to There efficacy](https://ies.ed.gov/use-work/awards/efficacy-here-there-dynamic-technology-improving-algebraic-understanding?ID=2175); [From Here to There project](https://sites.google.com/view/from-here-to-there/project-overview/dragonbox)
- Nghiên cứu AERA Open 2023 với 1.850 học sinh: nhóm dùng DragonBox 12+ có điểm hậu kiểm cao hơn nhóm đối chứng tích cực — [AERA Open via DOAJ](https://doaj.org/article/28d05a10d8ea487f80d0c3b6811e3e9d)
- Nghiên cứu 267 học sinh THCS: thích DragonBox hơn hệ thống gia sư thông minh nhưng không học được nhiều hơn (tóm tắt thứ cấp) — [From Here to There project](https://sites.google.com/view/from-here-to-there/project-overview/dragonbox)
- Nghiên cứu nhỏ 11 học sinh (2020): không có hiệu ứng có ý nghĩa thống kê — [MDSOAR](https://mdsoar.org/handle/11603/19951)
- Tài liệu của Kahoot (chủ sở hữu) mang tính quảng bá, cần thận trọng — [Kahoot blog](https://kahoot.com/blog/2023/02/27/dragonbox-algebra-mitigated-learning-loss/)
- Poly Bridge dạy độ bền kết cấu và quản lý ngân sách — [Screenwise](https://screenwiseapp.com/guides/games-that-teach-problem-solving-without-combat)
- Mini Metro dạy nguyên lý mạng lưới cơ bản — [Human Transit](https://humantransit.org/?p=20509)

### Inferences
Ánh xạ đề xuất (suy luận, chưa đối chiếu từng bài trong SGK):
- Lớp 4–5 (phân số, đo lường, hình học phẳng): tangram (diện tích, ghép hình), ống nước có "chia dòng" theo phân số, KenKen nhỏ cho bốn phép tính, nonogram hình học.
- Lớp 6 (số nguyên, ước–bội, hình đối xứng): Sokoban với ô số âm/dương, câu đố đối xứng gương, sudoku biến thể ước–bội.
- Lớp 7 (tỉ lệ thức, đại lượng tỉ lệ): cân bằng/bánh răng tỉ lệ, pha màu theo tỉ lệ; cơ chế đòn bẩy (KHTN).
- Lớp 7–8 (toạ độ, hàm số bậc nhất): rô-bốt lập trình trên lưới toạ độ, "bắn" đường thẳng y=ax+b qua mục tiêu.
- Lớp 8 (phương trình bậc nhất, mạch điện, hoá học cơ bản): cân đĩa kiểu DragonBox; mạch điện nối tiếp/song song; cân bằng phương trình hoá học bằng khối nguyên tử.
- Lớp 9 (hệ phương trình, lực, hình học không gian): hai cân liên kết; dựng cầu với lực; trải hình khối.
- Địa lý/lịch sử/văn: câu đố từ hằng ngày (từ Hán Việt, địa danh), xếp mốc thời gian, ghép tỉnh–vị trí trên bản đồ. Lưu ý quy tắc dự án: mở rộng theo thứ tự lớp, chương trình mới nhất.
- Bài học DragonBox: trò chơi một mình chưa chắc đủ để học tốt hơn; nên có bước "chuyển sang ký hiệu thật" ở cuối mỗi chuỗi màn.

### Gaps
- Chưa đối chiếu với chương trình GDPT 2018 / văn bản cập nhật cụ thể theo từng lớp.
- Không tìm được nghiên cứu về trò chơi tương tự tại Việt Nam.

## 3. Điều gì khiến trẻ lớn thấy trò "trẻ con" và bỏ; điều gì khiến trò có vẻ "đáng nể"

### Takeaway
Trẻ lớn nhận ra và chán "kẹo bọc bông cải": bài tập khoác vỏ trò chơi với phần thưởng bên ngoài (sao vàng). Cái được tôn trọng là khi học chính là lõi của trò (giải được mới tiến), giao diện tối giản, thử thách thật, tự chủ và chia sẻ thành quả. Bằng chứng thực nghiệm riêng về "babyish" ở tuổi teen rất ít.

### Cited Findings
- "Chocolate-covered broccoli": sản phẩm khoác vẻ ngoài trò chơi lên nội dung học khô khan; thuật ngữ được truy về Bruckman (1999) — [Meaningful Play 2014](https://meaningfulplay.msu.edu/proceedings2014/mp2014_submission_20.pdf); [Edutopia](https://www.edutopia.org/blog/serious-games-not-chocolate-broccoli-matthew-farber/)
- Habgood & Ainsworth (qua KQED): trò thất bại vì dựa vào phần thưởng bên ngoài (sao vàng) thay vì làm cho việc học tự thân hấp dẫn — [KQED MindShift](https://www.kqed.org/mindshift/20765/whats-the-secret-sauce-to-a-great-educational-game)
- "Trẻ không bị lừa": edutainment là lớp trò mỏng trên phiếu bài tập số — [Education Next](https://www.educationnext.org/?p=49701757)
- Với tuổi teen, trò giáo dục thường cảm thấy "xúc phạm" (nguồn hướng dẫn phụ huynh, không phải nghiên cứu) — [Screenwise](https://screenwiseapp.com/guides/when-kids-resist-educational-content)
- Teen xử lý được tư duy hệ thống mức cao như Human Resource Machine — [Screenwise](https://screenwiseapp.com/guides/puzzle-games-for-building-logic-skills)
- Mini Metro, Wordle được khen nhờ tối giản, giao diện trực quan, không pop-up — [Wikipedia: Mini Metro](https://en.wikipedia.org/wiki/Mini_Metro_(video_game)); [TechCrunch](https://techcrunch.com/?p=2256733)

### Inferences
- Dấu hiệu "trẻ con" cần tránh với nhóm 9–15: linh vật nói nhiều, giọng đọc vui quá mức, pháo hoa sau mỗi câu đúng, chữ to tròn, phần thưởng sao/sticker không gắn với nội dung, câu hỏi trắc nghiệm đội lốt.
- Dấu hiệu "đáng nể": giao diện phẳng tối giản (Mini Metro), độ khó thật và màn tuỳ chọn khó hơn (màn sao Snakebird), nhiều lời giải, số liệu cá nhân (ít bước nhất, kỷ lục), chế độ tự tạo màn và chia sẻ dạng mã/chuỗi văn bản (không cần server), đặt tên trò như trò thật thay vì "Bé học…".
- Gợi ý cho dự án: một "chế độ lớn" hoặc kiểu dáng riêng cho cửa trò dành cho lớp 4–9, bạn đồng hành ít lời hơn, vẫn giữ màu pastel dịu.

### Gaps
- Không tìm được nghiên cứu thực nghiệm đo trực tiếp cảm nhận "babyish" của trẻ 9–15 với trò học tập.

## 4. Mẫu thiết kế thao túng và quy định 2024–2026; ý nghĩa với ứng dụng

### Takeaway
Xu hướng quy định 2025–2026 thống nhất: tắt mặc định các tính năng kích thích dùng cưỡng bách (streak, thông báo đẩy, autoplay, phần thưởng ngẫu nhiên), không quảng cáo nhắm mục tiêu, không loot box/tiền ảo trả phí, hạn chế thu thập dữ liệu trẻ. Một PWA ngoại tuyến, không tài khoản, không quảng cáo, không thu dữ liệu cá nhân về cơ bản đã ở vùng an toàn; rủi ro còn lại là telemetry và các cơ chế streak/thưởng ngẫu nhiên.

### Cited Findings
**EU – Hướng dẫn bảo vệ trẻ vị thành niên theo Điều 28 DSA**
- Ủy ban châu Âu công bố ngày 14/7/2025; mang tính tự nguyện nhưng là thước đo đánh giá tuân thủ Điều 28(1) — [European Commission](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors)
- Tính năng thúc đẩy dùng cưỡng bách như streak, autoplay, thông báo đẩy, xác nhận đã đọc phải tắt mặc định cho trẻ; loot box trả phí và tiền ảo được nêu là ví dụ gây chi tiêu quá mức; phạm vi "nền tảng trẻ có thể truy cập" hiểu rộng — [IRIS Merlin 10383](https://merlin.obs.coe.int/article/10383); [Taylor Wessing](https://www.taylorwessing.com/en/insights-and-events/insights/2025/07/rd-european-commission-guidelines-on-protection-of-minors-under-the-digital-services-act) (lưu ý: thông tin qua tóm tắt tìm kiếm, cả hai trang trả 403 khi mở; cần đối chiếu văn bản gốc)
- Bản dự thảo 13/5/2025; góp ý tham vấn có nhiều nội dung về tiền ảo trung gian, loot box và phần thưởng ngẫu nhiên — [NYU Stern Working Group feedback](https://bhr.stern.nyu.edu/wp-content/uploads/2025/06/Working-Group-on-Gaming-and-Regulation-Feedback-on-draft-DSA-guidelines-15-June-2025.pdf)
- Lưu ý: DSA áp dụng cho "nền tảng trực tuyến" (dịch vụ lưu trữ phổ biến nội dung người dùng); một PWA tĩnh không có nội dung người dùng có thể không thuộc phạm vi trực tiếp — suy luận, xem Inferences.

**Mỹ – Sửa đổi Quy tắc COPPA của FTC**
- Đăng Công báo Liên bang 22/4/2025, hiệu lực 23/6/2025, hạn tuân thủ chung 22/4/2026 — [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)
- FTC chưa chốt các sửa đổi liên quan ed tech/vai trò nhà trường — [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)
- Tóm tắt các điểm mới (đồng ý riêng của phụ huynh cho việc chia sẻ dữ liệu với bên thứ ba như quảng cáo, chương trình an ninh thông tin, chính sách lưu giữ dữ liệu) — [White & Case](https://www.whitecase.com/insight-alert/unpacking-ftcs-coppa-amendments-what-you-need-know); [Latham & Watkins](https://www.lw.com/en/insights/2025/05/ftc-publishes-updates-to-coppa-rule) (chi tiết điểm mới chưa đọc trực tiếp, cần kiểm)

**Anh – Children's Code (Age Appropriate Design Code), ICO**
- Hướng dẫn cho nhà làm game (2/2023): không dùng nudge để dẫn trẻ tới lựa chọn riêng tư kém; đánh giá và ghi lại rủi ro của ưu đãi giới hạn thời gian/một lần; nudge chỉ dùng có lợi cho trẻ (ví dụ cài đặt riêng tư cao) — [ICO top tips for games designers](https://ico.org.uk/for-organisations/childrens-code-hub/top-tips-for-games-designers-how-to-comply-with-the-children-s-code)
- Khuyến khích nghỉ giải lao qua "checkpoint" hoặc lời nhắc phù hợp tuổi; hồ sơ hành vi cho tiếp thị tắt mặc định; đánh giá xem trò có hấp dẫn trẻ không ngay cả khi không nhắm tới trẻ — [ICO news 2/2023](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/02/new-guidance-to-industry-issued-for-game-developers-on-protecting-children)
- Các mẹo không ràng buộc, nhưng Bộ quy tắc thì ràng buộc — [Macfarlanes](https://www.macfarlanes.com/insights/102i8l9/road-blocks-to-roblox-new-data-protection-guidance-for-game-developers)
- Trang hướng dẫn game của ICO đang được rà soát do Data (Use and Access) Act 2025 (hiệu lực 19/6/2025) — [ICO top tips](https://ico.org.uk/for-organisations/childrens-code-hub/top-tips-for-games-designers-how-to-comply-with-the-children-s-code)

**AAP – Tuyên bố chính sách 2026**
- "Digital Ecosystems, Children, and Adolescents", Pediatrics số 2/2026 (online 20/1/2026), thay thế hướng dẫn truyền thông trước đây; nhận định đa số nền tảng thiết kế để tối đa tương tác và lợi nhuận, không vì sự phát triển của trẻ; đề xuất mặc định tắt autoplay, không quảng cáo nhắm mục tiêu cho trẻ, cho tắt thuật toán đề xuất — [AAP news release 2026](https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-calls-for-creating-a-child-friendly-digital-world/); [HealthyChildren.org](https://www.healthychildren.org/English/family-life/Media/Pages/helping-kids-thrive-in-a-digital-world-AAP-Policy-Explained.aspx)
- Theo EPIC: AAP nêu tính năng rủi ro cao gồm cuộn vô tận, thông báo đẩy mặc định dày đặc, phần thưởng biến thiên ngắt quãng, thuật toán tối đa thời gian dùng — [EPIC](https://epic.org/?p=44512) (nguồn thứ cấp)

**Việt Nam – Nghị định 147/2024/NĐ-CP**
- Hiệu lực 25/12/2024; người dưới 18 tuổi: không quá 60 phút/một trò/ngày và không quá 180 phút/ngày cho tất cả trò của một nhà phát hành — [Lao Động](https://news.laodong.vn/cong-nghe/nguoi-duoi-18-tuoi-khong-duoc-choi-game-qua-180-phut-1420478.ldo); [LSVN](https://lsvn.vn/nguoi-duoi-18-tuoi-khong-duoc-choi-mot-game-qua-60-phut-ngay-a149774.html); [VietnamNet](https://vietnamnet.vn/en/vietnam-introduces-stricter-gaming-limits-for-minors-to-combat-addiction-2344250.html)
- Có dự thảo sửa đổi đề xuất dưới 16 tuổi chỉ 60 phút/ngày và gắn nhãn độ tuổi; chưa xác nhận đã ban hành — [Tiền Phong](https://tienphong.vn/de-xuat-nguoi-duoi-16-tuoi-chi-duoc-choi-game-60-phutngay-game-phai-gan-nhan-do-tuoi-post1862173.tpo)
- Giới hạn 180 phút vốn có từ Nghị định 27/2018 cho game G1 (chạy trên máy chủ nhà phát hành) — [Người Quan Sát](https://nguoiquansat.vn/cam-choi-game-qua-180-phut-se-giam-nghien-game-pham-toi-o-nguoi-tre-178767.html)

**Việt Nam – Luật Bảo vệ dữ liệu cá nhân 2025**
- Luật số 91/2025/QH15, thông qua 26/6/2025, hiệu lực 1/1/2026; Nghị định 356/2025/NĐ-CP hướng dẫn, thay Nghị định 13/2023 — [EY Vietnam](https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-july-2025-personal-data-protection-law); [PwC Vietnam](https://www.pwc.com/vn/en/publications/legal-news-brief/250811-personal-data-protection-law.html)
- Chỉ yêu cầu đồng ý của cả trẻ (từ 7 tuổi) và người đại diện khi xử lý nhằm công khai đời tư/bí mật của trẻ; khác Nghị định 13 vốn đòi đồng ý kép cho mọi xử lý dữ liệu trẻ em — [Tilleke & Gibbins](https://www.tilleke.com/insights/vietnams-new-personal-data-protection-law-a-closer-look/2/); [CMS](https://cms.law/en/int/legal-updates/demystifying-vietnam-s-new-laws-regulating-data-and-navigating-key-compliance-for-businesses)

**Mẫu thao túng trong game**
- ICO lo ngại nudge quanh kiếm tiền khiến trẻ cung cấp thêm dữ liệu (thông tin thanh toán) — [Macfarlanes](https://www.macfarlanes.com/insights/102i8l9/road-blocks-to-roblox-new-data-protection-guidance-for-game-developers)
- Wardle chủ động bỏ thông báo đẩy và chơi vô tận — [Game Developer](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success)

### Inferences
Danh sách "tránh" cho ứng dụng (tổng hợp từ các nguồn trên):
1. Loot box, vòng quay may mắn, rương ngẫu nhiên, kể cả không trả tiền: là "phần thưởng biến thiên ngắt quãng" (AAP/EPIC) và bị EU nêu tên. Thay bằng phần thưởng xác định, biết trước.
2. Streak (chuỗi ngày): EU yêu cầu tắt mặc định với trẻ. Nếu có, chỉ là thống kê tích luỹ ("đã chơi 12 ngày"), không mất khi nghỉ, không nhắc.
3. Thông báo đẩy: không dùng (EU, AAP, Wordle).
4. Autoplay/tự chuyển trò vô tận: AAP và EU khuyến nghị tắt. Lưu ý xung đột nhẹ với quy tắc dự án "màn kết thúc tự tiếp sau 2,5 giây": nên chỉ tự chuyển trong cùng một trò, có điểm dừng tự nhiên (hết bộ màn) và lời nhắc nghỉ (ICO checkpoint).
5. Khẩn cấp giả, ưu đãi giới hạn thời gian, sự kiện "chỉ hôm nay": ICO yêu cầu đánh giá rủi ro; nên bỏ hẳn. "Câu đố hằng ngày" kiểu Wordle chấp nhận được nếu bé chơi bù được các ngày cũ và không có phạt.
6. Quảng cáo, tiền ảo, mua trong ứng dụng: không có.
7. Dữ liệu: không tài khoản, lưu cục bộ (localStorage/IndexedDB), telemetry ẩn danh không định danh, không lưu IP/ID thiết bị. Theo Luật BVDLCN 2025 và COPPA, giảm thiểu dữ liệu là cách an toàn nhất; cần kiểm cấu hình GoatCounter và Google Form (biểu mẫu góp ý có thể thu dữ liệu cá nhân nếu có ô tự do).
8. Thời gian chơi: Nghị định 147 áp cho nhà cung cấp trò chơi điện tử trực tuyến có giấy phép; một PWA học tập miễn phí ngoại tuyến có thể không thuộc diện, nhưng nên có lời nhắc nghỉ mềm (ví dụ sau 30–45 phút) để đi trước quy định và đúng tinh thần ICO.
9. Phạm vi DSA/COPPA: ứng dụng không có nội dung người dùng, không thu dữ liệu cá nhân thì nghĩa vụ trực tiếp rất ít; giá trị chính của các văn bản này là chuẩn thiết kế tốt.

### Gaps
- Không đọc được văn bản gốc hướng dẫn DSA (trang trả 403); các chi tiết về streak/loot box dựa trên tóm tắt.
- Không đọc toàn văn tuyên bố AAP 2026; danh sách tính năng rủi ro đến từ EPIC (thứ cấp).
- Không có nguồn về quy định riêng cho trẻ dưới 7 tuổi trong Luật BVDLCN 2025 (cần đọc Điều luật và Nghị định 356/2025).
- Chưa xác nhận dự thảo sửa Nghị định 147 (giới hạn 60 phút cho dưới 16 tuổi) đã ban hành chưa.
- Chưa có văn bản ICO 2024–2026 mới cho game; trang hiện tại đang rà soát.
- Chưa kiểm phán quyết/luật cụ thể về loot box ở từng nước (Bỉ, Hà Lan, Anh) trong đợt này.
