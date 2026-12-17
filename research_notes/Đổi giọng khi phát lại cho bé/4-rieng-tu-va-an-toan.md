# Riêng tư, pháp lý và an toàn khi ghi và đổi giọng của bé (Studio: hiệu ứng DSP khi phát lại, lưu trên máy)

Thời điểm: 17/12/2026. Đây là ghi chú nghiên cứu, không phải tư vấn pháp lý.
Bối cảnh: PWA miễn phí, phần lớn người dùng ở Việt Nam, bé 3–15 tuổi. Studio quay clip có tiếng bé; mic tắt mặc định, bố mẹ bật bằng công tắc. Clip chỉ nằm trên máy, chia sẻ phải qua cổng phụ huynh. Dự định: khi phát lại có hiệu ứng giọng bằng DSP cổ điển (đổi cao độ, rô-bốt, vọng). Phần camera và khuôn mặt đã có ở `research_notes/Camera quay clip cho bé/1-an-toan-rieng-tu.md`. Ghi chú này chỉ bổ sung phần **giọng nói**.

## 1. Bản ghi giọng bé có phải dữ liệu cá nhân hay dữ liệu sinh trắc học không?

### Takeaway
Ở mọi khung luật đã xem (VN, COPPA, GDPR), bản ghi giọng một đứa trẻ cụ thể là **dữ liệu cá nhân**. Nó chỉ thành **dữ liệu sinh trắc học** khi được xử lý kỹ thuật để nhận dạng hoặc xác thực người, tức tạo voiceprint hay template giọng. Clip của Studio vốn đã có mặt bé nên đằng nào cũng là dữ liệu cá nhân. Việc cần tránh là sinh ra voiceprint, phân tích cảm xúc qua giọng, hoặc gửi âm thanh ra khỏi máy.

### Cited Findings
**Việt Nam**
- Luật BVDLCN 91/2025/QH15, Điều 2: "Dữ liệu cá nhân là dữ liệu số hoặc thông tin dưới dạng khác xác định hoặc giúp xác định một con người cụ thể". Dữ liệu đã khử nhận dạng thì không còn là dữ liệu cá nhân — [hethongphapluat Điều 2](https://hethongphapluat.com/luat-bao-ve-du-lieu-ca-nhan-2025/dieu-2) (lấy từ ghi chú Camera; lần này trang báo 503 nên chưa đọc lại)
- NĐ 356/2025/NĐ-CP, Điều 3 (dữ liệu cá nhân cơ bản): khoản 6 "Hình ảnh của cá nhân"; khoản 11 là điều khoản mở "Các thông tin khác gắn liền với một con người cụ thể hoặc giúp xác định một con người cụ thể". Điều 3 **không** nêu tên "giọng nói" hay "âm thanh" — [Kế toán An Phá – toàn văn NĐ 356](https://ketoananpha.vn/nghi-dinh-356-2025-nd-cp)
- NĐ 356, Điều 4 khoản 1 điểm đ (dữ liệu nhạy cảm): "Dữ liệu sinh trắc học, đặc điểm di truyền". Nghị định không tự định nghĩa "sinh trắc học". Điều 29 quy định riêng việc thông báo vi phạm với dữ liệu vị trí và dữ liệu sinh trắc học — [Kế toán An Phá](https://ketoananpha.vn/nghi-dinh-356-2025-nd-cp); [Thư viện pháp luật NĐ 356](https://thuvienphapluat.vn/van-ban/Quyen-dan-su/Nghi-dinh-356-2025-ND-CP-huong-dan-Luat-Bao-ve-du-lieu-ca-nhan-687428.aspx); [vbpl.moj.gov.vn (.doc)](https://vbpl.moj.gov.vn/TW/Lists/vbpq/Attachments/187276/ND.356.2025.doc)
- Bài bình luận trên Saigon Times kể sinh trắc học gồm "nhận dạng khuôn mặt, vân tay, mống mắt, giọng nói", và nêu hạn 72 giờ phải báo khi rò rỉ dữ liệu sinh trắc học. Đây là bài báo, không phải văn bản luật — [Saigon Times](https://thesaigontimes.vn/dung-dua-voi-du-lieu-sinh-trac-hoc-nguoi-dung/)
- NĐ 356 có hiệu lực từ 01/01/2026 và thay NĐ 13/2023 — [EY](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan); [PwC](https://www.pwc.com/vn/vn/publications/2026/20260128-new-rules-personal-data-protection.pdf)

**Mỹ – COPPA**
- FTC FAQ: "A photograph, video, or audio file, where such file contains a child's image or voice" là personal information — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- FAQ F.5: chỉ vì app tương tác với dữ liệu lưu trên máy thì chưa gọi là thu thập ("not collecting personal information simply because your app interacts with personal information" lưu trên thiết bị), miễn dữ liệu không bao giờ rời máy — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- Chính sách thực thi ngày 23/10/2017: FTC sẽ không xử lý nhà vận hành thu âm thanh giọng trẻ mà chưa xin đồng ý cha mẹ, **nếu** âm thanh chỉ dùng để thay chữ viết (ví dụ tìm kiếm bằng giọng nói), được đổi sang chữ rồi xoá ngay, không dùng vào việc khác, và chính sách riêng tư có nói rõ cách dùng và cách xoá. Phần còn lại của COPPA vẫn áp dụng đầy đủ — [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2017/10/ftc-provides-additional-guidance-coppa-voice-recordings); [Văn bản chính sách (PDF)](https://ftc.gov/system/files/documents/public_statements/1266473/coppa_policy_statement_audiorecordings.pdf); [Federal Register 08/12/2017](https://www.govinfo.gov/content/pkg/FR-2017-12-08/pdf/2017-26509.pdf)
- Rule COPPA sửa đổi (Federal Register 22/4/2025, hiệu lực 23/6/2025, hạn tuân thủ 22/4/2026) bổ sung "biometric identifiers" dùng được để nhận dạng tự động hoặc bán tự động. Danh sách liệt kê mở gồm fingerprints, **voiceprints**, handprints, võng mạc, mống mắt, dữ liệu gen. Bản cuối bỏ cụm "data derived from voice data, gait data, or facial data" có trong đề xuất, nhưng FTC vẫn muốn áp dụng khi hình ảnh hay đặc điểm sinh trắc được chuyển thành template nhận dạng — [Federal Register / GovInfo](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm); [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-publishes-final-coppa-rule-amendments); [Latham & Watkins](https://www.lw.com/en/insights/2025/05/ftc-publishes-updates-to-coppa-rule)

**EU/UK – GDPR**
- Hướng dẫn EDPB 02/2021 về trợ lý giọng nói (bản 2.0, thông qua 7/7/2021) nêu 4 mục đích xử lý: thực hiện yêu cầu, cải thiện mô hình, **nhận dạng sinh trắc học**, và profiling. Riêng việc nhận dạng người dùng bằng dữ liệu giọng (mục 3.4.3) là xử lý dữ liệu sinh trắc học, thuộc nhóm đặc biệt. Hướng dẫn cũng khuyên lọc để chỉ ghi giọng người dùng, không ghi người xung quanh — [EDPB Guidelines 02/2021 v2.0 (PDF)](https://www.edpb.europa.eu/system/files/2021-07/edpb_guidelines_202102_on_vva_v2.0_adopted_en.pdf); [CMS tóm tắt](https://cms.law/en/hun/legal-updates/edpb-guidelines-on-virtual-voice-assistants)
- Theo cùng logic đó, GDPR Recital 51 nói ảnh không mặc nhiên là dữ liệu đặc biệt, chỉ thành dữ liệu sinh trắc khi xử lý bằng phương tiện kỹ thuật cụ thể để nhận dạng duy nhất một người — [gdpr-info.eu Recital 51](https://gdpr-info.eu/recitals/no-51/)

### Inferences
- Tiếng bé trong clip là dữ liệu cá nhân (VN: điều khoản mở Điều 3 k11; COPPA: nêu đích danh "audio file ... child's voice"). Một bản ghi thô **không phải** voiceprint. Chỉ khi app trích đặc trưng để nhận ra "đây là bé A" (speaker embedding, x-vector) thì mới chạm vào phần "sinh trắc học" của NĐ 356 Điều 4 và COPPA 2025.
- Studio nằm trong vùng FAQ F.5 chừng nào âm thanh không rời máy. Chính sách 2017 **không** áp dụng vì Studio giữ âm thanh chứ không đổi sang chữ rồi xoá. Nên dựa vào F.5, không dựa vào chính sách 2017.
- Nếu sau này dùng nhận dạng giọng nói (ví dụ chấm phát âm) mà gửi lên máy chủ (Web Speech API của Safari dùng máy chủ Apple, xem ghi chú Camera), app sẽ ra khỏi vùng F.5.

### Gaps
- Chưa đọc được nguyên văn định nghĩa "dữ liệu sinh trắc học" trong Luật 91/2025 (thuvienphapluat báo 403, hethongphapluat báo 503). Vì vậy chưa xác nhận luật VN có nêu đích danh "giọng nói" không. Nguồn duy nhất nêu giọng nói là bài báo Saigon Times.
- Chưa đọc được nguyên văn mục 3.4.3 bản 2.0 của EDPB.

## 2. Các vụ xử lý liên quan dữ liệu giọng nói của trẻ

### Takeaway
Các vụ lớn đều có chung kiểu lỗi: **giọng trẻ được gửi lên máy chủ rồi giữ quá lâu, không xoá thật, hoặc để lộ**. Không có vụ nào nhắm vào hiệu ứng giọng chạy trên máy.

### Cited Findings
- Amazon Alexa (5/2023): Amazon chịu phạt dân sự 25 triệu USD. FTC/DOJ cáo buộc Amazon mặc định giữ bản ghi giọng trẻ vô thời hạn, trái yêu cầu COPPA chỉ giữ "as long as reasonably necessary". Theo cáo buộc, đến 9/2019 Amazon vẫn không đáp ứng yêu cầu xoá, bắt người dùng tự xoá tay, và vẫn giữ bản chép lời sau khi đã xoá âm thanh. Lệnh buộc xoá dữ liệu, cấm dùng dữ liệu đó để huấn luyện thuật toán, và yêu cầu xác nhận tuân thủ hằng năm trong 10 năm. Amazon không nhận vi phạm — [DOJ](https://www.justice.gov/opa/pr/amazon-agrees-injunctive-relief-and-25-million-civil-penalty-alleged-violations-childrens); [FTC blog "Out of the mouths of babes"](https://www.ftc.gov/business-guidance/blog/2023/05/out-mouths-babes-ftc-says-amazon-kept-kids-alexa-voice-data-forever-even-after-parents-ordered); [TechCrunch](https://techcrunch.com/2023/05/31/amazon-settles-with-ftc-for-25m-after-flouting-kids-privacy-and-deletion-requests); [Phản hồi của Amazon](https://aboutamazon.com/news/policy-news-views/amazon-response-to-ftc-settlement-regarding-alexa)
- CloudPets (2/2017): gấu bông kết nối mạng của Spiral Toys. Cơ sở dữ liệu MongoDB không đặt mật khẩu làm lộ hơn 820.000 tài khoản và **2,2 triệu bản ghi tin nhắn thoại** của trẻ và cha mẹ. Có tin tặc để lại thư đòi tiền chuộc. Hãng nói ảnh hưởng là "minimal" — [Troy Hunt](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/); [CNN Money](https://money.cnn.com/2017/02/27/technology/cloudpets-data-leak-voices-photos/index.html); [Engadget](https://www.engadget.com/2017-02-27-connected-teddy-bears-leaked-kids-voices-online.html)
- My Friend Cayla (2/2017): Bundesnetzagentur của Đức cấm bán và cấm sở hữu búp bê Cayla, coi nó là thiết bị truyền tin trái phép, có thể dùng để nghe lén. Trước đó, 12/2016, các nhóm bảo vệ quyền riêng tư đã khiếu nại lên FTC và EU — [Wikipedia – Connected toys](https://en.wikipedia.org/wiki/Connected_toys); [Troy Hunt](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/)

### Inferences
- Bài học thiết kế: (1) không có máy chủ giữ âm thanh thì không có gì để lộ; (2) nút "xoá" phải xoá thật mọi bản sao: blob gốc, bản đã xử lý, bộ nhớ đệm, và bất kỳ bản chép lời hay dữ liệu dẫn xuất nào; (3) không giữ "vô thời hạn" mà không ai biết, nên cho bố mẹ thấy dung lượng và số clip.

### Gaps
- Không tìm thấy vụ xử lý nào riêng về app đổi giọng ("talking pet", app kiểu Talking Tom) do hiệu ứng giọng. Lần tìm này chưa ra nguồn đáng tin về khiếu nại quyền riêng tư với các app đó.

## 3. Nhân bản và chuyển giọng bằng AI: rủi ro với trẻ, chính sách nền tảng, khác biệt với hiệu ứng DSP

### Takeaway
Nhân bản giọng chỉ cần vài giây âm thanh, và lừa đảo "giọng con cháu" là kiểu lừa đảo phổ biến nhất mà McAfee ghi nhận. App cho trẻ không nên tạo hay giữ mô hình giọng của bé, và không nên biến giọng bé thành giọng giống thật của người khác. Hiệu ứng DSP kiểu hoạt hình (chipmunk, rô-bốt, vọng) rõ ràng là không thật. Chúng nằm ngoài định nghĩa deepfake của EU AI Act, không thuộc diện phải gắn nhãn trên YouTube, và không phải hệ thống AI.

### Cited Findings
- McAfee (2023): chỉ khoảng 3 giây âm thanh đã đủ tạo bản sao giọng khớp 85%. Phần lớn vụ được biết là cha mẹ hoặc ông bà tin kẻ gian đã nhân bản giọng con, cháu mình. Khảo sát khoảng 7.000 người cho thấy 1/4 từng gặp hoặc biết người gặp lừa đảo giọng AI, và 77% nạn nhân mất tiền. McAfee khuyên đặt mật khẩu nói riêng trong gia đình và hạn chế để lộ dấu vết số — [McAfee report (PDF)](https://www.mcafee.com/content/dam/consumer/en-us/resources/cybersecurity/artificial-intelligence/rp-beware-the-artificial-impostor-report.pdf); [McAfee blog](https://www.mcafee.com/blogs/privacy-identity-protection/artificial-imposters-cybercriminals-turn-to-ai-voice-cloning-for-a-new-breed-of-scam/); [BusinessWire](https://www.businesswire.com/news/home/20230501005587/en). Bản tin Fox19 (1/2026) về cuộc gọi giả bắt cóc bằng giọng nhân bản nêu con số 2 giây, khác số của McAfee — [Fox19](https://www.fox19.com/2026/01/23/ai-voice-cloning-scams-target-families-with-fake-kidnapping-calls/)
- EU AI Act, Điều 3(60): deepfake là nội dung hình, **âm thanh** hoặc video do AI tạo ra hay chỉnh sửa, giống người, vật, nơi chốn hay sự kiện có thật, và khiến người xem lầm tưởng là thật. Điều 50 áp dụng từ **2/8/2026**. Bên triển khai (deployer) phải công bố deepfake rõ ràng, nhìn thấy hoặc nghe thấy được, muộn nhất là lần đầu người xem tiếp xúc. Bên cung cấp (provider) hệ thống tạo âm thanh tổng hợp phải gắn dấu máy đọc được (50(2)), trừ khi AI chỉ "assistive function for standard editing". Hệ thống đưa ra thị trường trước 2/8/2026 có hạn đến 2/12/2026 cho phần 50(2). Tác phẩm rõ là nghệ thuật, sáng tạo hay hư cấu chỉ cần công bố theo cách không cản trở việc thưởng thức. Dùng AI thuần cá nhân, không chuyên nghiệp thì nằm ngoài phạm vi Đạo luật — [EC FAQ Article 50](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act); [Orrick 8/2026](https://www.orrick.com/en/Insights/2026/08/EU-AI-Act-Transparency-OBLIGATIONS-for-AI-Generated-Content-Article-50)
- Theo các tóm tắt luật, hướng dẫn của Ủy ban coi nội dung rõ ràng không giống thật (cảnh kỳ ảo) là thường nằm ngoài định nghĩa deepfake. Các nguồn chưa thống nhất hướng dẫn đã là bản chính thức (EUR-Lex C/2026/6005, ngày 20/7/2026) hay vẫn là bản nháp — [EUR-Lex C/2026/6005](https://eur-lex.europa.eu/eli/C/2026/6005); [Greenberg Traurig 6/2026](https://www.gtlaw.com/en/insights/2026/6/deepfakes-chatbots-ai-generated-text-european-commission-details-transparency-obligations-under-the-ai-act)
- YouTube bắt buộc công bố nội dung "meaningfully altered or synthetically generated" trông như thật, kể cả khi làm người thật "appear to say or do something they didn't do". Không cần công bố: "special effects filters", nội dung rõ là không thật, "using effects to enhance previously recorded audio", "voice or audio repair", và "cloning one's own voice" để lồng tiếng. Trang này không nói gì riêng về trẻ em — [YouTube Help](https://support.google.com/youtube/answer/14328491)
- TikTok yêu cầu gắn nhãn nội dung AI trông như thật, và **cấm deepfake AI về người trẻ tuổi và người không phải nhân vật công chúng**. 11/2025 TikTok thử nghiệm watermark ẩn và C2PA — [TikTok Transparency](https://www.tiktok.com/transparency/en/supporting-responsible-transparent-ai-generated-content/); [TikTok Newsroom 11/2025](https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-generated-content?lang=en-GB). YouTube cho người bị giả mặt hoặc giọng yêu cầu gỡ nội dung, và ủng hộ dự luật NO FAKES — [YouTube blog](https://blog.youtube/news-and-events/youtube-supports-the-no-fakes-act/)

### Inferences
- **DSP cổ điển** (đổi cao độ bằng phase vocoder hay resample, ring modulator làm giọng rô-bốt, delay/reverb) là xử lý tín hiệu theo công thức cố định, không học từ dữ liệu. Nó không phải "AI system", không tạo mô hình giọng, và kết quả rõ ràng là hoạt hình. Vì vậy Điều 50 của AI Act và nghĩa vụ gắn nhãn của YouTube/TikTok gần như chắc chắn không áp dụng. Dù thế, gắn nhãn "🎭 giọng vui" trong app vẫn tốt cho trẻ (xem mục 5).
- **Chuyển giọng bằng mạng nơ-ron** (RVC, so-vits, kNN-VC, nhân bản zero-shot) thì cần trích embedding giọng của bé, mà embedding này về bản chất là một voiceprint (COPPA 2025, NĐ 356 Điều 4 điểm đ). Nếu đích đến là giọng một người thật, kết quả là deepfake âm thanh theo AI Act 3(60), và TikTok sẽ gỡ nếu đó là deepfake về trẻ. Ngoài ra mô hình nặng, trái nguyên tắc không chặn giao diện. Kết luận: **không làm** chuyển giọng hay nhân bản giọng.
- Lợi ích đáng chú ý của hiệu ứng DSP: nếu bố mẹ chia sẻ clip đã đổi giọng thay cho giọng gốc, kẻ gian có ít mẫu giọng sạch của bé hơn. Nhưng đây không phải lớp bảo vệ chắc chắn (xem mục 4), nên không được quảng cáo là "ẩn danh".

### Gaps
- Chưa có nguồn chính thức của YouTube về quy định riêng cho trẻ em với nội dung AI. Chưa có nguồn chính thức về việc YouTube coi hiệu ứng đổi giọng hoạt hình là "special effect".
- Chưa đọc nguyên văn hướng dẫn Điều 50 (C/2026/6005).

## 4. Clip đã đổi cao độ có còn là dữ liệu cá nhân, còn nhận ra được không?

### Takeaway
**Còn.** Nghiên cứu VoicePrivacy cho thấy biến đổi xử lý tín hiệu đơn giản chỉ che danh tính được một phần. Với tham số cố định, mọi câu nói ra cùng một "giọng giả", nên vẫn nối được các clip với nhau. Thêm vào đó, nội dung lời nói, cách nói, tên tự giới thiệu, và nhất là **khuôn mặt trong video** vẫn còn. Hãy coi clip đổi giọng là dữ liệu cá nhân như clip gốc.

### Cited Findings
- VoicePrivacy 2020 dùng hai baseline: B1 dựa trên x-vector và mạng nơ-ron, B2 dựa trên hệ số McAdams (xử lý tín hiệu). Bài tổng kết mô tả các mô hình tấn công, các chỉ số khách quan và chủ quan — [Tomashenko et al., VoicePrivacy 2020 Results](https://arxiv.org/abs/2109.00648)
- Patino et al.: B1 bảo vệ tốt hơn hẳn B2 và các biến thể. Hệ số α **cố định** khiến bản ghi đăng ký và bản ghi thử ra cùng một giọng giả, hoặc rất giống nhau. Chỉ khi chọn α ngẫu nhiên cho từng người thì kẻ tấn công mới phải biết đúng α. Che danh tính tốt hơn thì đổi lại độ dễ nghe giảm: WER tăng từ 8,45% lên 10,95–13,7%. Theo chỉ số ZEBRA, lượng thông tin lộ ra là 0,647 bit với giọng gốc và 0,598 bit với B2 (chỉ giảm nhẹ), so với 0,403 bit của B1 — [Patino et al., Interspeech 2021](https://www.isca-archive.org/interspeech_2021/patino21_interspeech.pdf); [arXiv 2011.01130](https://arxiv.org/abs/2011.01130)
- Tóm tắt bài McAdams: phép biến đổi ngẫu nhiên đã tối ưu có thể vượt các giải pháp khác "even in the case of a semi-informed privacy adversary". Nhưng đây là phép biến đổi được thiết kế riêng để ẩn danh, không phải hiệu ứng vui — [arXiv 2011.01130](https://arxiv.org/abs/2011.01130)
- Phân tích baseline 2020: đường F0 (cao độ) ở đầu ra B1 phần lớn vẫn khớp với đầu vào. Như vậy riêng cao độ đã là manh mối danh tính, và chỉ dịch cao độ thôi thì không xoá được các đặc trưng khác — [MLSLP 2021](https://homepages.inf.ed.ac.uk/htang2/sigml/mlslp2021/MLSLP2021_paper_13.pdf); [VoicePrivacy 2022 – F0 trajectories](https://arxiv.org/pdf/2210.17338)
- Tổng kết VoicePrivacy 2022: không có hệ thống nào đứng đầu mọi chỉ số; ẩn danh tốt hơn luôn phải đổi bằng chất lượng hoặc độ phân biệt giọng — [arXiv 2210.17338](https://arxiv.org/pdf/2210.17338)
- Luật VN chỉ coi dữ liệu là hết "cá nhân" khi đã khử nhận dạng — [hethongphapluat Điều 2](https://hethongphapluat.com/luat-bao-ve-du-lieu-ca-nhan-2025/dieu-2)

### Inferences
- Preset đổi giọng của Studio (chipmunk +5 bán cung, rô-bốt...) có tham số cố định, đúng trường hợp yếu nhất theo Patino. Người quen vẫn nhận ra bé, và kẻ tấn công vẫn có thể đảo ngược nếu biết preset. Clip vẫn có mặt bé. Vì vậy **không** ghi "giọng ẩn danh" hay "an toàn để đăng".
- Khi xuất clip, nên giữ nguyên quy trình cổng phụ huynh và lời nhắc như với clip gốc.

### Gaps
- Chưa có số EER cụ thể cho phép dịch cao độ đơn thuần (bán cung cố định) với kẻ tấn công semi-informed. Các bài tìm được dùng McAdams hoặc biến đổi F0, chưa thử đúng preset "chipmunk".

## 5. Quy tắc thiết kế cho tính năng đổi giọng khi phát lại

### Takeaway
Làm hiệu ứng DSP thuần trên máy, áp khi phát lại, không phá file gốc. Không voiceprint, không suy cảm xúc từ giọng, không AI nhân bản giọng. Có nhãn hiệu ứng, xoá thật, xuất qua cổng phụ huynh, có giới hạn âm lượng.

### Cited Findings
- EU AI Act, Điều 5(1)(f) cấm nhận diện cảm xúc ở nơi làm việc và cơ sở giáo dục, áp dụng từ 2/2025. Recital 18: chỉ phát hiện biểu hiện dễ thấy thì không phải nhận diện cảm xúc, trừ khi dùng để suy ra cảm xúc. Recital này cũng liệt kê đặc điểm giọng như nói to hay thì thầm — [AI Act Service Desk Recital 18](https://ai-act-service-desk.ec.europa.eu/en/ai-act/recital-18); [FPF](https://fpf.org/blog/red-lines-under-eu-ai-act-unpacking-the-prohibition-of-emotion-recognition-in-the-workplace-and-education-institutions/)
- ICO Children's Code: mặc định mức riêng tư cao; profiling tắt mặc định; không dùng kỹ thuật "nudge" để trẻ cho thêm dữ liệu hay tắt bảo vệ; có thông tin "just in time" — [ICO code standards](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/)
- Luật BVDLCN Điều 24: cha mẹ thực hiện quyền thay trẻ. Công bố hay tiết lộ đời tư của trẻ từ đủ 7 tuổi cần cả trẻ và cha mẹ đồng ý. Phải ngừng xử lý khi người đồng ý rút lại — [hethongphapluat Điều 24](https://hethongphapluat.com/luat-bao-ve-du-lieu-ca-nhan-2025/dieu-24). EY ghi nhận NĐ 356 yêu cầu sự đồng ý phải được lưu lại và kiểm chứng được — [EY](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan)
- Chuẩn WHO-ITU H.870 (bản 3/2022) về nghe an toàn: chế độ dành cho người nhạy cảm như trẻ em là 75 dB(A) trong 40 giờ mỗi tuần, chế độ người lớn là 80 dB. Có khoá âm lượng bằng mật khẩu cho cha mẹ và tự giảm âm lượng khi nghe to quá lâu — [WHO](https://www.who.int/publications-detail/safe-listening-devices-and-systems-a-who-itu-standard); [ITU-T H.870](https://www.itu.int/dms_pubrec/itu-t/rec/h/T-REC-H.870-202203-I!!SUM-HTM-E.htm); [NIDCD](https://noisyplanet.nidcd.nih.gov/have-you-heard/new-international-standard-personal-audio-devices-aims-your-hearing-safe)
- Amazon bị phạt vì giữ bản chép lời sau khi đã xoá âm thanh, tức dữ liệu dẫn xuất vẫn còn — [FTC blog](https://www.ftc.gov/business-guidance/blog/2023/05/out-mouths-babes-ftc-says-amazon-kept-kids-alexa-voice-data-forever-even-after-parents-ordered)

### Inferences (quy tắc đề xuất cho Studio)
1. **Chỉ trên máy.** Hiệu ứng chạy bằng Web Audio (AudioWorklet hoặc OfflineAudioContext) ngay trên máy. Không fetch hay gửi bất kỳ âm thanh nào, kể cả "để thử chất lượng". GoatCounter chỉ được đếm sự kiện ẩn danh dạng "đã dùng hiệu ứng rô-bốt", không kèm dữ liệu âm thanh hay thời lượng gắn với từng bé.
2. **Không phá file gốc.** Lưu bản gốc, hiệu ứng chỉ áp khi phát lại theo thời gian thực. Chỉ khi bố mẹ xuất clip mới render ra bản có hiệu ứng, và bản tạm đó phải thu hồi hoặc xoá sau khi chia sẻ xong. Nút "xoá clip" phải xoá cả blob gốc, mọi bản đã render và mọi bộ nhớ đệm (bài học Amazon).
3. **Không voiceprint, không nhận ra bé bằng giọng.** Không trích embedding hay x-vector, không tự gán clip vào hồ sơ theo giọng. Bố mẹ hoặc bé tự chọn hồ sơ.
4. **Không suy cảm xúc từ giọng.** Không có nhãn kiểu "bé đang buồn" hay "giọng bé run" và không ghi nhật ký cảm xúc (vùng cấm AI Act 5(1)(f) cho giáo dục). Dùng độ to hay độ cao để làm hình động nhảy theo tiếng thì được, vì đó là tín hiệu dễ thấy và không suy ra cảm xúc.
5. **Không nhân bản hay chuyển giọng bằng AI.** Không dùng mô hình nơ-ron biến giọng bé thành giọng người thật khác, hay giọng người khác thành giọng bé. Mọi preset phải nghe rõ là hoạt hình: sóc chuột, gấu trầm, rô-bốt, hang động có vọng, điện thoại cũ. Không có preset "giọng bố/mẹ" hay "giọng ca sĩ".
6. **Có nhãn.** Khi phát hoặc xuất clip có hiệu ứng, hiện huy hiệu "🎭 Giọng rô-bốt". Clip xuất ra nên có dòng chữ nhỏ ở góc. Mục đích không phải để tuân thủ AI Act (DSP không thuộc diện) mà để người xem và bé hiểu đây là hiệu ứng, cũng là một bài học nhỏ về nội dung bị chỉnh sửa.
7. **Màn đồng ý mic.** Khi bố mẹ bật mic, ghi rõ: tiếng bé chỉ lưu trên máy này; hiệu ứng giọng chạy trên máy và không làm giọng bé "ẩn danh"; xoá clip là xoá cả tiếng; app không gửi tiếng đi đâu. Lưu ngày bật (giống `settings.camConsentAt`), có thể đặt là `micConsentAt`.
8. **Xuất qua cổng phụ huynh.** Lời nhắc khi xuất: "Giọng đã đổi vẫn có thể nhận ra bé. Chỉ gửi cho người thân." Không có nút đăng công khai. Với bé từ 7 tuổi, nên hỏi "Bé có muốn gửi clip này không?" (theo tinh thần Điều 24).
9. **Giới hạn âm lượng.** Không khuếch đại tổng lên quá mức gốc (gain ≤ 1). Đặt DynamicsCompressor hoặc limiter ở cuối chuỗi để chặn đỉnh do vọng hay cộng hưởng. Không có hiệu ứng tiếng chói hay tiếng nổ bất ngờ. Nên làm nhỏ dần lúc bắt đầu và kết thúc. Web không đo được dB SPL thật trên tai nghe (xem Gaps), nên chỉ có thể tránh tăng âm và nhắc bố mẹ dùng giới hạn âm lượng của iOS.
10. **Không ghi người khác khi không cần.** Chỉ ghi khi bé bấm quay và có đèn báo mic đang ghi (EDPB khuyên tránh ghi người xung quanh).

### Gaps
- Web Audio trên Safari không biết dB SPL thực tế ở tai nghe. Không tìm thấy cách nào để PWA áp chuẩn 75 dB(A) của H.870, nên chỉ làm được ở mức "không khuếch đại, có limiter".
- Chưa kiểm chứng nguyên văn đoạn Recital 18 về đặc điểm giọng nói. Câu đó dựa trên trang AI Act Service Desk đã dùng ở ghi chú Camera; nên mở lại để đối chiếu trước khi trích dẫn chính thức.
