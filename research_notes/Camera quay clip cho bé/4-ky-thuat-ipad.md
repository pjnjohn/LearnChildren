# Kỹ thuật quay clip camera + AR trong PWA trên Safari iPad/iPhone (kể cả iPad đời cũ) và độ chính xác mô hình mặt trên trẻ em

Ghi chú nghiên cứu, cập nhật 17/12/2026. Mỗi ý có nguồn. Ý nào chỉ dựa vào báo lỗi (bug report) hay diễn đàn thì có ghi rõ. Phần "Inferences" là suy luận và khuyến nghị, không phải dữ kiện đã kiểm chứng.

## 1. MediaRecorder trong Safari: phiên bản, mimeType, bitrate, timeslice, lỗi đã biết

### Takeaway
iOS 14.3+ có MediaRecorder, nhưng chỉ ghi được MP4 (H.264/AAC) cho tới Safari 18.4. Từ 18.4 mới có WebM (VP8/VP9/Opus). iPad 6 (tối đa iPadOS 17) và iPad 7 (tối đa iPadOS 18) vì thế phải dùng nhánh `video/mp4`. Nhánh MP4 có nhiều báo lỗi hồi quy (file hỏng, quay ngang, onstop không chạy), nên bắt buộc thử trên máy thật.

### Cited Findings
- WebKit bật MediaRecorder mặc định trong Safari Technology Preview 105 và bản beta Safari iOS 14.3. Lúc đó chỉ hỗ trợ MP4 với H.264 + AAC. Bài viết nói rõ **chưa có điều khiển bitrate**. Đầu vào là mọi MediaStreamTrack, kể cả track tạo từ Canvas và WebAudio. Ví dụ trong bài dùng `start(1000)` để nhận blob khoảng 1 giây một lần. — [WebKit blog: MediaRecorder API](https://webkit.org/blog/11353/mediarecorder-api/)
- Một trang hướng dẫn tương thích của bên thứ ba ghi MediaRecorder có từ Safari 14.1 (macOS) và Safari iOS 14.5. Trang này nói Safari chỉ ghi MP4 cho tới 18.4, và từ 18.4 (03/2025) có thêm WebM với Opus và VP8/VP9. Khi đó `isTypeSupported('audio/webm;codecs=opus')` trả true từ 18.4, false ở 14.1–18.3. (Nguồn thứ cấp; khớp với bug WebKit bên dưới.) — [testmuai MediaRecorder](https://www.testmuai.com/web-technologies/mediarecorder/)
- WebKit có bug 281106 (2024) về việc thêm WebM vào MediaRecorder (VP8, VP9, Opus). Bug 290223 (03/2025) báo bản ghi WebM bị xoay 90° trên iOS 18.4 beta; bug này đã đóng ở trạng thái "fixed". — [WebKit bug 281106](https://bugs.webkit.org/show_bug.cgi?id=281106); [WebKit bug 290223](https://bugs.webkit.org/show_bug.cgi?id=290223)
- Bài Safari 14.1 của WebKit chỉ nói về *phát* WebM trên macOS (VP8/VP9, Vorbis), không nói về ghi. Bài khuyên dùng H.264/HEVC để có chất lượng và hiệu quả năng lượng tốt nhất. — [WebKit: New features in Safari 14.1](https://webkit.org/blog/11648/new-webkit-features-in-safari-14-1)
- Canvas captureStream trên iOS từng ra **video đen hoặc trống**. Bug 181663 (2018) báo chạy được trên macOS nhưng hỏng trên iOS. Bug 229611 (2021) "MediaRecorder with canvas captureStream() produces blank video"; một bình luận về sau cho biết đã chạy được trên iOS 15.4. — [WebKit bug 181663](https://bugs.webkit.org/show_bug.cgi?id=181663); [WebKit bug 229611](https://bugs.webkit.org/show_bug.cgi?id=229611); [mailing list 2024-03](https://lists.webkit.org/pipermail/webkit-unassigned/2024-March/1155844.html)
- Từ iOS 14 / Safari 14, MediaRecorder từng sinh file video không hợp lệ; khi chuyển bằng ffmpeg thì bị rớt khung, giật. — [WebKit bug 216832](https://bugs.webkit.org/show_bug.cgi?id=216832)
- Ghi canvas kèm audio thì `onstop` không bao giờ được gọi (bug 232981). Có thêm một luồng diễn đàn Apple về onstop không chạy trên iOS 15. — [WebKit bug 232981](https://bugs.webkit.org/show_bug.cgi?id=232981); [Apple Forums 694207](https://developer.apple.com/forums/thread/694207)
- Các biến thể `video/mp4` của MediaRecorder chạy không đúng trên iOS 18.4 beta. — [WebKit bug 290002](https://bugs.webkit.org/show_bug.cgi?id=290002)
- iOS 26 / Safari 26 có hồi quy: file video/audio bị hỏng, mất nội dung. Người bảo trì WebKit cho biết lỗi cũng xảy ra trên macOS Safari 26 và chỉ khi ra .mp4. — [WebKit bug 299164](https://bugs.webkit.org/show_bug.cgi?id=299164)
- Trên iOS 26.6, track camera trước báo khung ngang trong khi khung vẽ ra là dọc, nên MediaRecorder ghi ra MP4 nằm ngang và không có cờ xoay (bug còn mở; ngày tháng trong báo cáo không nhất quán). — [WebKit bug 323550](https://bugs.webkit.org/show_bug.cgi?id=323550); [Apple Forums 844826](https://developer.apple.com/forums/thread/844826)
- Danh sách thư webkit-dev có bàn về hành vi timeslice của Safari 14.0.2. — [webkit-dev 2021-02](https://lists.webkit.org/pipermail/webkit-dev/2021-February/031680.html)
- **Chrome / WebM thiếu duration:** từ Chrome 140, bản ghi không chia khúc đã có Duration. Bản ghi chia khúc (dùng timeslice) vẫn thiếu cả Duration lẫn Cues. Cách sửa chuẩn là remux kiểu stream-copy. — [Addpipe blog](https://blog.addpipe.com/duration-in-webm-videos-produced-by-chrome/)
- `fix-webm-duration` thêm phần metadata duration còn thiếu vào blob (cần truyền vào thời lượng đã biết), nhưng không thêm Cues. `webm-metainfo-fix` thêm được SeekHead/Cues. Sửa riêng duration thì file vẫn không tua được khi phát qua HTTP. — [fix-webm-duration GitHub](https://github.com/yusitnikov/fix-webm-duration); [webm-metainfo-fix npm](https://npmjs.com/package/webm-metainfo-fix); [W3C log 2025-01](https://lists.w3.org/Archives/Public/public-webrtc-logs/2025Jan/0002.html)

### Inferences
- Thứ tự chọn mimeType nên là: `video/mp4;codecs=avc1.42E01E,mp4a.40.2` → `video/mp4` → `video/webm;codecs=vp9,opus` → `video/webm;codecs=vp8,opus` → `video/webm`. Ưu tiên MP4 vì Photos trên iOS nhận được, và iPad 6/7 có MP4 nhưng không có WebM. Trên Chrome, nếu chỉ có WebM thì nên gọi `start()` không có timeslice, để Chrome 140+ tự ghi Duration. Nếu bắt buộc dùng timeslice thì chạy fix-webm-duration với thời lượng đo bằng `performance.now()`.
- Không nên dựa vào `onstop`. Sau `stop()`, hãy chờ `dataavailable` cuối cùng kèm timeout (ví dụ 1,5 giây), rồi tự ghép các chunk đã nhận.
- Vì có lỗi xoay và lỗi khung đen, nên vẽ mọi thứ (camera + AR) lên một canvas có kích thước cố định theo hướng mong muốn, và ghi từ canvas đó. Không ghi trực tiếp track camera. Cách này cũng tránh được lỗi thiếu cờ xoay ở iOS 26.6. Nên bỏ 0,3–0,5 giây đầu (bắt đầu quay sau khi canvas đã có vài khung) để tránh khung đen đầu clip.
- Việc `videoBitsPerSecond` có được Safari tôn trọng hay không thì chưa có nguồn chính thức (xem Gaps). Nên đặt giá trị đó, rồi đo `blob.size / thời lượng` để biết bitrate thật.

### Gaps
- Không tìm được ghi chú phát hành chính thức của Apple xác nhận Safari bản nào bắt đầu tôn trọng `videoBitsPerSecond`. Bài WebKit năm 2020 nói khi đó chưa hỗ trợ.
- Không tìm được nguồn xác nhận Safari ghi canvas.captureStream ở tốc độ khung bao nhiêu khi gọi `captureStream(30)` trên A10/A12. Cần đo trên máy thật.
- Chưa xác minh được bug 299164 (file .mp4 hỏng trên 26.x) đã sửa ở bản 26.x nào.

## 2. getUserMedia trong PWA màn hình chính (standalone) trên iOS

### Takeaway
Camera chạy được trong PWA standalone, nhưng **quyền camera không được nhớ giữa các lần mở app** (hỏi lại mỗi lần). Track camera bị tắt tiếng (mute) hoặc kết thúc (end) khi app vào nền và có thể không tự bật lại. pushState hay đổi hash cũng có thể làm đứt camera. Một số máy còn báo lỗi PWA quay được lần đầu nhưng mở lại thì không quay được.

### Cited Findings
- Bug 185448: getUserMedia từng không chạy trong app thêm vào màn hình chính ở chế độ standalone (lịch sử 2018–2019; về sau được bật từ iOS 13.4 theo hiểu biết chung, nhưng chưa tìm được ghi chú phát hành gốc để dẫn). — [WebKit bug 185448](https://bugs.webkit.org/show_bug.cgi?id=185448)
- Bug 215884: ở chế độ standalone, trang hỏi lại quyền mỗi khi route/hash đổi. Người thử iOS 14.5 beta cho biết hết hỏi theo trang, nhưng quyền vẫn không được giữ qua các phiên: đóng app mở lại là bị hỏi lại. Bình luận tháng 09/2024 cho biết trên iPhone quyền không còn sau khi tải lại trang. — [WebKit bug 215884](https://bugs.webkit.org/show_bug.cgi?id=215884); [mailing list 2024-09](https://lists.webkit.org/pipermail/webkit-unassigned/2024-September/1183538.html)
- Luồng diễn đàn Apple năm 2025 về việc web app trên Safari iOS hỏi quyền camera nhiều lần; chưa có giải pháp chính thức. — [Apple Forums 788518](https://developer.apple.com/forums/thread/788518)
- `History.pushState` làm đứt kết nối camera của getUserMedia (bug 271127, 03/2024). Có thêm luồng "Camera stops when the path of our SPA changes". — [WebKit bug 271127](https://bugs.webkit.org/show_bug.cgi?id=271127); [Apple Forums 750254](https://developer.apple.com/forums/thread/750254)
- Camera bị đơ trong PWA đã cài trên iOS 17.5.1 (bug 275527). Trong PWA, thẻ `<video>` có thể không phát được stream từ getUserMedia (bug 252465). — [WebKit bug 275527](https://bugs.webkit.org/show_bug.cgi?id=275527); [WebKit bug 252465](https://bugs.webkit.org/show_bug.cgi?id=252465)
- Track camera bị mute khi trang vào nền và Safari không tự unmute khi quay lại. Có thể bắt sự kiện qua `onmute`. Kỹ sư WebKit đề xuất: khi `visibilitychange` báo trang hiện lại, kiểm tra track còn muted hay đã ended; nếu có thì gọi lại getUserMedia. Track audio chuyển sang `ended` nếu ở nền hơn 30 giây. — [WebKit bug 212040](https://bugs.webkit.org/show_bug.cgi?id=212040); [WebKit bug 208516](https://bugs.webkit.org/show_bug.cgi?id=208516); [WebKit bug 230698](https://bugs.webkit.org/show_bug.cgi?id=230698)
- Nếu gọi getUserMedia lần thứ hai cho cùng loại thiết bị, track cũ bị đặt `muted=true` và không có cách nào unmute bằng code. — [WebKit bug 179363](https://bugs.webkit.org/show_bug.cgi?id=179363)
- PWA trên iPhone (08/2025): lần mở đầu quay được, đóng rồi mở lại thì không quay được, khởi động lại máy mới chạy lại. Kỹ sư WebKit (youennfablet) xác nhận "getUserMedia có vấn đề không phải lúc nào cũng chạy trong PWA" và chưa có cách khắc phục. — [Apple Forums 797987](https://developer.apple.com/forums/thread/797987)

### Inferences
- Toàn bộ studio nên chạy trong một màn duy nhất, không đổi route, hash hay pushState khi camera đang mở. Chỉ gọi getUserMedia một lần cho mỗi lần vào studio, và luôn `track.stop()` toàn bộ khi rời studio.
- Nên lắng nghe `visibilitychange`, `pagehide`, `track.onmute` và `track.onended`. Khi app vào nền thì dừng quay ngay (`recorder.stop()`) và lưu phần đã có. Khi quay lại, nếu track muted hoặc ended thì tự xin camera lại, có kèm màn chờ thân thiện cho bé.
- Bố mẹ nên được báo trước (trong phần Cài đặt) rằng iPad có thể hỏi quyền camera mỗi lần mở app. Đây là hành vi của iOS, không phải lỗi của app.
- Chưa có nguồn về ràng buộc (constraints). Đề xuất (chưa kiểm chứng): `{facingMode:'user', width:{ideal:640}, height:{ideal:480}, frameRate:{ideal:30, max:30}}`. Lật gương bằng cách vẽ `scale(-1,1)` lên canvas, như vậy cả màn xem trước lẫn clip đều lật gương, đúng cảm giác "soi gương" của bé.

### Gaps
- Chưa tìm được ghi chú phát hành chính thức của Apple cho mốc "getUserMedia trong standalone từ iOS 13.4".
- Chưa có nguồn xác nhận iOS 18/26 đã giữ quyền camera cho PWA qua các phiên.
- Chưa tìm được tài liệu Safari về việc `width/height/frameRate` của camera trước được tôn trọng chính xác tới đâu.

## 3. Lưu và xuất clip: Web Share files, download, quota IndexedDB, eviction

### Takeaway
Từ Safari 17 / iOS 17, quota rất rộng (mỗi origin tối đa 60% ổ đĩa; web app màn hình chính được hưởng như trình duyệt). Dù vậy dữ liệu vẫn có thể bị xoá theo LRU hoặc khi ITP thấy không có tương tác, nên vẫn cần tự đặt mức trần dung lượng. Để đưa clip vào Photos, dùng `navigator.share({files:[mp4]})` sau một cú chạm của người dùng. iOS 14 đã chia sẻ được file video/mp4.

### Cited Findings
- **Safari 17.0+ (iOS/iPadOS 17, macOS Sonoma):** mỗi origin được tối đa 60% tổng dung lượng ổ trong app trình duyệt, 15% trong app khác. Tổng mọi origin: 80% với trình duyệt, 20% với app khác. **Web app trên màn hình chính được quota giống trình duyệt.** Vượt quota thì có lỗi `QuotaExceededError`. — [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
- Eviction xảy ra khi vượt quota tổng, khi hệ thống thiếu dung lượng, hoặc khi ITP thấy một thời gian không có tương tác. Dữ liệu bị xoá theo từng origin, theo LRU. Origin đang có trang mở hoặc ở chế độ persistent có thể được miễn. Mặc định là best-effort. — [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
- `navigator.storage.estimate()` trả về usage và quota. Quota chỉ là giới hạn trên, không được bảo đảm. `navigator.storage.persist()` để xin chế độ persistent; WebKit quyết định theo heuristic, ví dụ site có được mở như web app màn hình chính hay không. — [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
- Bài WebKit không nêu con số 7 ngày cho ITP. (Con số 7 ngày phổ biến xuất phát từ chính sách ITP năm 2020; chưa kiểm chứng lại trong lượt này.) — [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
- Chia sẻ file video/mp4 qua Web Share được bật từ iOS 14 beta (bug 198606), lúc đó có lỗi nhỏ như tiêu đề bị thay bằng nội dung tin nhắn. — [WebKit bug 198606](https://bugs.webkit.org/show_bug.cgi?id=198606)
- iOS 16: chia sẻ video thì vẫn hiện "Lưu video", nhưng với image/jpeg thì mất nút "Save to Photos". — [Apple Forums 729782](https://developer.apple.com/forums/thread/729782)
- Photos nhận MP4, M4V, MOV, 3GP, AVI. Định dạng không hỗ trợ thì không có nút Save Video, và chỉ đổi đuôi file không bảo đảm codec tương thích. Vì vậy file WebM sẽ không lưu được vào Photos. — [Apple Community 256170394](https://discussions.apple.com/thread/256170394)
- web.dev hướng dẫn gọi `navigator.canShare({files})` trước rồi mới `navigator.share`. `share` phải chạy trong một thao tác của người dùng (click/tap). — [web.dev: Web Share](https://web.dev/articles/web-share); [web.dev: share files](https://web.dev/articles/files/share-files)

### Inferences
- Nút "Lưu vào Ảnh" dành cho bố mẹ chỉ nên gọi `navigator.share({files:[new File([blob],'be-hoc-vui.mp4',{type:'video/mp4'})]})` trực tiếp trong handler của cú chạm. Không chèn `await` lâu (ví dụ đọc IndexedDB) trước lệnh share, vì có thể mất "user activation". Hãy đọc blob sẵn khi mở màn xem lại.
- Nếu trình duyệt chỉ ghi được WebM (Chrome cũ, Android), dùng `<a download>`. Trên iOS luôn ưu tiên MP4.
- Giữ mức trần dung lượng tự đặt (ví dụ 200–300 MB và tối đa N clip, xoá clip cũ nhất). Mục đích là không để eviction LRU xoá cả dữ liệu học tập. Nên gọi `persist()` một lần sau khi đã cài PWA, và kiểm tra `estimate()` trước khi lưu.
- iPad 6/7 thường chỉ có 32 GB; 60% là con số lý thuyết, còn dung lượng thực còn trống có thể rất ít.

### Gaps
- Chưa có nguồn năm 2026 xác nhận `canShare({files:[mp4]})` trả true và nút "Lưu video" luôn xuất hiện trên iPadOS 17/18/26. Cần thử trên máy thật.
- Chưa xác minh được quota trên iPadOS 15–16 (trước Safari 17). Theo hiểu biết cũ là khoảng 1 GB rồi hỏi người dùng, nhưng không tìm được nguồn gốc trong lượt này.

## 4. Hiệu năng, nhiệt, giới hạn bộ nhớ trên A10/A12; OffscreenCanvas

### Takeaway
iPad 6 (A10) tối đa iPadOS 17.7.x; iPad 7 (A10) tối đa iPadOS 18.7.x. Cả hai đều có OffscreenCanvas WebGL trong Worker (chỉ từ iPadOS 17 trở lên) và VideoEncoder (từ 16.4), nhưng không có AudioEncoder (chỉ từ 26). Tổng bộ nhớ canvas bị trần khoảng 384 MB (iOS 15, tuỳ máy). WASM có báo lỗi rò bộ nhớ trên iOS 26.2. Không có số đo FPS công khai cho MediaPipe trên A10, nên cần tự đo và hạ cấu hình theo từng máy.

### Cited Findings
- iPad 6th gen dừng ở iPadOS 17.7.x (báo cáo cộng đồng: kẹt ở 17.7.10). iPad 7th gen dừng ở iPadOS 18.x. iPad 8 trở lên lên được iPadOS 26. Tài liệu cộng đồng Apple (05/2026) ghi bản cuối là 17.7.11 và 18.7.9. — [Apple Community DOC-250001726](https://discussions.apple.com/docs/DOC-250001726); [EveryMac](https://everymac.com/systems/by_capability/maximum-ipados-supported-by-all-ipad.html); [Apple Community 256228719](https://discussions.apple.com/thread/256228719); [Apple Community 256180462](https://discussions-cn-prz.apple.com/thread/256180462)
- **OffscreenCanvas:** Safari 16.4 chỉ có context 2D, WebGL trong worker trả null. WebGL trong OffscreenCanvas cần iOS/iPadOS 17 hoặc macOS Sonoma (phụ thuộc hệ điều hành; Safari 17.1 trên Ventura không có). Nên kiểm tra tính năng ngay bên trong worker. Safari 17 còn có lỗi render trong một số cấu hình OffscreenCanvas. — [WebKit bug 254071](https://bugs.webkit.org/show_bug.cgi?id=254071); [WebKit bug 253431](https://bugs.webkit.org/show_bug.cgi?id=253431); [WebKit bug 183720](https://bugs.webkit.org/show_bug.cgi?id=183720); [mailing list bug 274300](https://lists.webkit.org/pipermail/webkit-unassigned/2024-May/1165880.html); [Apple Forums 736776](https://developer.apple.com/forums/thread/736776)
- **Bộ nhớ canvas:** "Total canvas memory use exceeds the maximum limit (384 MB)" trên iOS 15; trần thấp hơn ở bản cũ (224/256 MB ở iOS 12) và tuỳ máy (một iPad báo 576 MB). Vượt trần thì canvas không vẽ nữa và có khi phải khởi động lại Safari. Canvas không còn tham chiếu không được thu gom ngay. Mỗi canvas còn bị trần khoảng 16,7 triệu pixel (4096×4096). — [pqina: Total canvas memory](https://www.pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/); [WebKit bug 195325](https://bugs.webkit.org/show_bug.cgi?id=195325); [Apple Forums 687866](https://developer.apple.com/forums/thread/687866); [WebKit bug 230855](https://bugs.webkit.org/show_bug.cgi?id=230855); [pqina: canvas area](https://pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/)
- Đổi kích thước canvas WebGL trên màn hình trong iOS Safari gây rò bộ nhớ. — [Apple Forums 668999](https://developer.apple.com/forums/thread/668999)
- **WASM / Worker:** bug 250569 báo worker rò bộ nhớ, dùng lặp lại thì ra "RangeError: Out of memory". Bug 304810: Safari 26.2 trên iOS có thể rò bộ nhớ liên tục ngay cả sau khi mã WASM đã thoát, cuối cùng bị crash vì hết bộ nhớ. Bug 302801: giải mã nhiều ảnh song song làm tiến trình bị hệ thống giết. — [WebKit bug 250569](https://bugs.webkit.org/show_bug.cgi?id=250569); [WebKit bug 304810](https://bugs.webkit.org/show_bug.cgi?id=304810); [WebKit bug 302801](https://bugs.webkit.org/show_bug.cgi?id=302801)

### Inferences
- Cấu hình đề xuất cho A10 (iPad 6/7): canvas ghi 540×720 (dọc) hoặc 720×540, `captureStream(24)` (hay 30 trên máy mạnh), `videoBitsPerSecond ≈ 2–2,5 Mbps`. Clip 15–30 giây, khoảng 4–9 MB mỗi clip. Máy A12 trở lên mới dùng 720p30. Các con số này là đề xuất, chưa đo.
- Mô hình ML nên chạy "cách khung" như app đang làm: mặt mỗi 2 khung, phân tách nền và tay luân phiên. Trong lúc quay trên máy yếu, chỉ bật một tác vụ nặng (ví dụ tắt phân tách nền khi bật tay).
- Nên tái sử dụng canvas, không tạo canvas mới mỗi khung, và không đổi kích thước canvas WebGL khi đang chạy. Khi rời studio thì đặt `canvas.width = canvas.height = 0` để nhả bộ nhớ (theo pqina).
- Cách dò nhiệt và độ chậm: đo thời gian khung trung bình trượt (EMA). Nếu hơn 50 ms liên tục khoảng 3 giây thì tự hạ cấu hình (24→15 fps, tắt phân tách nền, giảm khung ML). Không có API nhiệt trên web, chỉ dò gián tiếp được.
- Khi đã kết thúc tác vụ ML, nên dùng lại một Worker thay vì tạo và huỷ nhiều lần (tránh bug 250569).

### Gaps
- Không tìm được số đo FPS công khai cho MediaPipe Face Landmarker / Selfie Segmenter trên iPad A10/A12 trong Safari.
- Không tìm được số liệu công khai về giới hạn số WebGL context đồng thời trong Safari iOS (theo hiểu biết chung là khoảng 16 context, nhưng chưa có nguồn).
- Không có nguồn chính thức về giới hạn bộ nhớ của một tab Safari trên iPad 2–3 GB RAM.

## 5. MediaPipe web trên iOS: vấn đề đã biết

### Takeaway
Ít báo lỗi riêng về Face Landmarker chậm trên iPad. Vấn đề đáng chú ý nhất: GPU delegate trên iOS Safari cho kết quả sai với ImageSegmenter (CPU thì đúng). Nên để CPU/WASM làm mặc định trên iOS, hoặc tự kiểm tra GPU trên từng máy.

### Cited Findings
- MediaPipe issue #6142: `@mediapipe/tasks-vision@0.10.22-rc.20250304`, ImageSegmenter với `selfie_multiclass_256x256` trên iOS Safari dùng GPU delegate cho ra nhãn lẫn lộn; dùng CPU thì đúng. — [GitHub mediapipe #6142](https://github.com/google-ai-edge/mediapipe/issues/6142)
- Tài liệu MediaPipe: GPU bật theo từng tác vụ qua `BaseOptions.delegate`. Một blog bên thứ ba (khó kiểm chứng) cho rằng GPU delegate trên web chạy WebGL2, không phải WebGPU. — [MediaPipe Face Landmarker guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker); [forasoft blog](https://www.forasoft.com/learn/ai-for-video-engineering/articles-ai/mediapipe-selfie-segmentation-webgpu-background-blur)
- tfjs (không phải MediaPipe) có báo lỗi landmark bị xoay khoảng 90° trên iPadOS khi dùng WebGPU backend. — [tfjs #8733](https://github.com/tensorflow/tfjs/issues/8733)
- Một gói thứ ba (micro-facemesh) tự nhận nhanh hơn MediaPipe GPU khoảng 1,8 lần trên iPhone Safari (tự công bố, chưa kiểm chứng). — [micro-facemesh README](https://cdn.jsdelivr.net/npm/@svenflow/micro-facemesh@0.1.2/README.md)
- Thảo luận three.js năm 2026 về giải pháp face tracking cho WebAR trên trình duyệt iOS. — [three.js discourse](https://discourse.threejs.org/t/best-production-ready-face-tracking-solution-for-three-js-webar-on-ios-android-browsers/94064)

### Inferences
- Trên iOS nên đặt `delegate:'CPU'` cho segmenter (do #6142). Face/Gesture có thể thử GPU trong worker (chỉ có trên iPadOS 17+ vì cần WebGL trong OffscreenCanvas). Nếu khởi tạo lỗi hoặc kết quả bất thường thì quay về CPU. Trên iPadOS 15–16 thì chỉ có CPU trong worker.
- Chỉ nạp mô hình khi cần (app đang làm vậy) và dùng chung một instance WASM để giảm bộ nhớ.

### Gaps
- Không tìm được issue chính thức nào về hỗ trợ WASM SIMD / threads của MediaPipe trên Safari iOS 15–17. Theo hiểu biết chung, Safari có SIMD từ 16.4, nhưng chưa có nguồn trong lượt này.
- Không có số đo FPS từ cộng đồng cho tasks-vision trên iPad đời cũ.

## 6. Độ chính xác nhận diện mặt và landmark trên trẻ em; ngưỡng blendshape

### Takeaway
Chưa có nghiên cứu nào kiểm chứng MediaPipe Face Mesh/Landmarker trên trẻ 3–6 tuổi. Model card chỉ đánh giá công bằng theo vùng địa lý, màu da và giới tính, **không đánh giá theo tuổi**. Bằng chứng gián tiếp cho thấy mô hình huấn luyện trên người lớn kém hơn rõ rệt trên trẻ sơ sinh và trẻ nhỏ, và nhận dạng mặt kém hơn ở trẻ em. Vì vậy nên hiệu chỉnh ngưỡng theo từng bé và làm mượt tín hiệu.

### Cited Findings
- Bản sao model card Face Mesh liệt kê các nhóm đánh giá: 17 tiểu vùng địa lý, 6 tông màu da, nam/nữ. Model card nói "không có nghiên cứu bổ sung" về công bằng. (Đây là bản sao của ml5, cần đối chiếu với bản gốc của Google.) — [Facemesh model card (ml5 mirror)](https://deploy-preview-58--ml5-next-gen.netlify.app/model-card/facemesh)
- Model card BlazeFace (Full Range) chính thức chia dữ liệu theo địa lý, giới tính cảm nhận và 5 nhóm màu da; không có nhóm tuổi. — [BlazeFace model card PDF](https://storage.googleapis.com/mediapipe-assets/MediaPipe%20BlazeFace%20Model%20Card%20(Full%20Range).pdf)
- Trong nhóm MediaPipe có người hỏi về độ phủ nhân khẩu học, và người hỏi độ chính xác trên bệnh nhân 4–12 tuổi; phần trích không có câu trả lời về dữ liệu huấn luyện. — [MediaPipe group: demographics](https://groups.google.com/g/mediapipe/c/LoUgvEafiV8); [MediaPipe group search](https://groups.google.com/g/mediapipe/search?q=mesh)
- InfAnFace (ICPR 2022): 410 ảnh mặt trẻ sơ sinh có 68 điểm landmark. Nghiên cứu ghi nhận khoảng cách hiệu năng giữa trẻ sơ sinh và người lớn ở các bộ ước lượng landmark hiện có, và thu hẹp được bằng domain adaptation. — [arXiv 2110.08935](https://arxiv.org/abs/2110.08935v2)
- Phát hiện mặt và landmark ở trẻ sơ sinh: OpenCV, SSD, Dlib, MTCNN bỏ sót hơn 3/4 số mặt; huấn luyện lại thì tốt hơn nhiều. — [arXiv 2302.04341](https://arxiv.org/pdf/2302.04341)
- NeoLoc-68 (preprint 2026): ngay cả mô hình tốt nhất (PIPNet) vẫn trượt gần 40% số khung ở trẻ sơ sinh trong bệnh viện, chủ yếu do tư thế đầu. — [arXiv 2606.20823](https://arxiv.org/pdf/2606.20823)
- Bộ phát hiện Action Unit huấn luyện trên người lớn khái quát kém sang trẻ sơ sinh; bộ huấn luyện trên trẻ sơ sinh tốt hơn hẳn. (Điều này liên quan trực tiếp tới blendshape như nụ cười, há miệng.) — [Behavior Research Methods 2022](https://link.springer.com/article/10.3758/s13428-022-01863-y)
- Oxford: đánh giá 13 bộ phát hiện mặt trên video đeo đầu theo dõi mắt của trẻ dưới 3 tuổi (về phát hiện mặt, không phải mesh). — [ORA Oxford](https://ora.ox.ac.uk/objects/uuid:ff7ad4b5-3e9f-4d71-819d-15d19154a947/files/rhx11xh38d)
- Nhận dạng mặt trẻ em: mọi hệ thống thử nghiệm đều kém hơn trên trẻ em so với người lớn, mức suy giảm tỷ lệ với tuổi. — [Frontiers 2024](https://frontiersin.org/articles/10.3389/frsip.2024.1308505/full); [OSTI 1559665](https://www.osti.gov/servlets/purl/1559665)
- Một audit landmark năm 2026 (trên người lớn) thấy sai số tăng theo tuổi ở người lớn tuổi; nghiên cứu này không xét trẻ em. — [arXiv 2604.06961](https://arxiv.org/abs/2604.06961)
- **One Euro filter** (Casiez, Roussel, Vogel, CHI 2012) là bộ lọc thông thấp có tần số cắt thích nghi theo tốc độ. Giảm `mincutoff` để bớt rung khi chuyển động chậm, tăng `beta` để bớt trễ khi chuyển động nhanh. Làm mượt landmark của MediaPipe cũng thuộc kiểu One Euro. Có sẵn gói npm `1eurofilter`. — [Casiez 1€ page](https://cristal.univ-lille.fr/~casiez/1euro); [npm 1eurofilter](https://www.npmjs.com/package/1eurofilter); [MediaPipe group thread](https://groups.google.com/g/mediapipe/c/3Xkewnq4_gU)

### Inferences
- Mặt trẻ 3–6 tuổi có tỷ lệ khác người lớn (mắt to so với mặt, cằm ngắn) và bé hay cử động, nghiêng đầu. Nên giả định blendshape (`mouthSmile*`, `eyeBlink*`, `jawOpen`) có giá trị nền và biên độ khác người lớn. **Không dùng ngưỡng tuyệt đối cố định.**
- Hiệu chỉnh theo từng bé: lấy 1–2 giây "mặt bình thường" đầu phiên làm giá trị nền, rồi kích hoạt khi `giá trị − nền > Δ`, với Δ khoảng 0,25–0,35 tuỳ blendshape. Dùng hysteresis (bật ở 0,35, tắt ở 0,2), và yêu cầu giữ 2–3 khung liên tiếp mới tính. Lưu giá trị nền vào hồ sơ từng bé.
- Làm mượt vị trí đồ AR (mũ, tai, kính) bằng One Euro filter trên các điểm neo, với `mincutoff ≈ 1,0` và `beta ≈ 0,007` làm điểm khởi đầu. Khi mất mặt thì giữ đồ ở vị trí cũ khoảng 300 ms rồi mờ dần, không nhảy giật.
- Theo quy tắc "không phạt": nếu không phát hiện được mặt bé thì không báo lỗi. Đồ AR vẫn hiện ở vị trí mặc định, quay vẫn được.
- Không tìm được ngưỡng blendshape đã công bố cho trẻ em. Các con số trên là đề xuất kỹ thuật, cần thử với các bé ở nhà.

### Gaps
- Không có nghiên cứu nào đo độ chính xác của MediaPipe Face Landmarker hoặc BlazeFace trên trẻ 3–6 tuổi.
- Không có nguồn về ngưỡng blendshape cho trẻ em.
- Không tìm được báo cáo NIST FRVT cụ thể về phát hiện mặt (face detection) theo tuổi trẻ em; NIST chủ yếu báo cáo về nhận dạng.

## 7. Phương án thay thế: WebCodecs + muxer

### Takeaway
Safari iOS có VideoEncoder từ 16.4, nhưng AudioEncoder chỉ từ Safari 26. Vì vậy trên iPad 6/7 (iPadOS 17/18) không thể tự mã hoá trọn gói hình + nhạc bằng WebCodecs, và MediaRecorder vẫn là đường chính.

### Cited Findings
- caniuse: VideoEncoder trên Safari iOS hỗ trợ từ 16.4 (3.2–16.3 không có). Trang WebCodecs của caniuse ghi 16.4–18.7 là "partial". — [caniuse VideoEncoder](https://caniuse.com/mdn-api_videoencoder); [caniuse WebCodecs](https://caniuse.com/webcodecs)
- Ghi chú phát hành Safari 26.0: thêm AudioEncoder và AudioDecoder của WebCodecs. — [Safari 26 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes)
- Đặc tả WebCodecs có bản W3C Working Draft ngày 19/11/2026. — [W3C WD WebCodecs 2026-11-19](https://www.w3.org/TR/2026/WD-webcodecs-20261119/)

### Inferences
- Có thể có đường dự phòng chỉ cho máy có Safari 26+ hoặc Chrome: dùng VideoEncoder (H.264) + AudioEncoder (AAC) rồi đóng gói bằng thư viện muxer MP4 như Mediabunny / mp4-muxer. Lợi ích: kiểm soát được bitrate, fps, hướng xoay, và tránh lỗi MP4 hỏng của MediaRecorder trên 26.x. Không áp dụng cho iPad 6/7.
- Một lựa chọn trung gian cho iPad 6/7 (chưa kiểm chứng): ghi video bằng VideoEncoder, ghi tiếng bằng MediaRecorder audio riêng, rồi ghép. Cách này phức tạp; chỉ nên dùng nếu MediaRecorder canvas thực sự lỗi trên máy thử.

### Gaps
- Chưa xác minh được tình trạng thư viện mp4-muxer so với Mediabunny (mp4-muxer đã ngừng phát triển để chuyển sang Mediabunny theo hiểu biết chung; chưa có nguồn trong lượt này).
