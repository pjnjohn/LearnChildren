# Kỹ thuật đổi giọng trên clip đã quay (Safari iPad cũ + Chrome, chạy trên máy, offline)

Ghi chú: các nguồn được tra ngày 17/12/2026. Mục nào không tìm được nguồn thì để ở "Gaps". Những câu về API chuẩn (playbackRate, BiquadFilter, …) dẫn MDN/spec. Số đo hiệu năng trên iPad A10/A12 **không tìm được nguồn công khai**, phải tự đo bằng trang `kiem-may/`.

## 1. Đổi cao độ mà không đổi tốc độ: thuật toán, chất lượng với giọng trẻ em, formant, thư viện

### Takeaway
Với giọng bé, cách rẻ nhất mà vẫn nghe "vui" là bộ đổi cao độ dùng hai đường trễ + cửa sổ đan chéo (kiểu "Jungle" của Chris Wilson / Tone.PitchShift): ghép thẳng từ node có sẵn, không cần WASM, giấy phép MIT. Chất lượng cao hơn (phase vocoder trong AudioWorklet như phaze, giấy phép Unlicense) chỉ đáng làm khi cần giọng "khổng lồ" bớt rè. Rubber Band (GPL) và Superpowered (giấy phép tuỳ hãng) không hợp với một web app miễn phí, mã mở. SoundTouchJS có giấy phép lẫn lộn LGPL-2.1 / MPL-2.0 tuỳ bản.

### Cited Findings
**Thuật toán**
- Tone.PitchShift dùng sóng răng cưa để tăng hoặc giảm `delayTime` của một DelayNode, nhờ đó cao độ đổi mà tốc độ giữ nguyên — [Tone.js docs r11 PitchShift](https://tonejs.github.io/docs/r11/PitchShift)
- Bản v15 dùng hai DelayNode `_delayA`, `_delayB` và đan chéo (crossfade) để che chỗ răng cưa nhảy về đầu ("Uses two DelayNodes to cover up the jump in the sawtooth wave"). Tham số gồm `pitch` (nửa cung), `windowSize`, `delayTime`, `feedback`. Tài liệu khuyên `windowSize` trong khoảng 0,03–0,1 s — [Tone.js 15.1.22 PitchShift.d.ts](https://unpkg.com/browse/tone@15.1.22/build/esm/effect/PitchShift.d.ts); [Tone.js 14.7.58 docs](https://tonejs.github.io/docs/14.7.58/PitchShift)
- Tone.js có thêm `GrainPlayer` (tổng hợp hạt, granular) để đổi cao độ và tốc độ phát độc lập với nhau, nhưng chỉ dùng cho buffer, không dùng cho luồng trực tiếp — [Tone.js GrainPlayer](https://tonejs.github.io/docs/14.7.58/GrainPlayer)
- MathWorks có tài liệu mô tả bộ đổi cao độ dựa trên đường trễ (delay-based pitch shifter), cùng họ với Jungle — [MathWorks: Delay-Based Pitch Shifter](https://www.mathworks.com/help/audio/ug/delay-based-pitch-shifter.html)
- Phase vocoder có lỗi nghe đặc trưng gọi là "phasiness" (nghe như vang, mất độ gần), do mất độ khớp pha theo chiều tần số. Laroche và Dolson đề xuất cách tính pha mới để giảm lỗi này — [Laroche & Dolson 1997](https://www.ee.columbia.edu/~dpwe/papers/LaroD97-phasiness.pdf)
- WSOLA xử lý tốt giọng nói và nhạc cụ đơn âm, nhưng kém với tín hiệu đa âm vì nó dựa vào tần số cơ bản để căn khớp. Các phương pháp miền thời gian (SOLA, WSOLA, PSOLA) tốt với tín hiệu gần điều hoà nhưng sinh lỗi nhảy pha ở chỗ khác — [Time-scale modification dataset (arXiv 2006.00848)](https://arxiv.org/pdf/2006.00848); [Review of TSM (Driedger & Müller)](https://www.cs.bu.edu/fac/snyder/cs583/Literature%20and%20Resources/AReviewOfTimeScaleModification.pdf)
- Phase vocoder thường được đánh giá cao với tín hiệu đa âm hoặc không có cao độ khi hệ số đổi lớn — [Phase Vocoder Done Right (arXiv 2202.07382)](https://arxiv.org/pdf/2202.07382)

**Formant, và vì sao giọng "sóc chuột" nghe như hoạt hình**
- Đổi cao độ kiểu thô kéo các cộng hưởng của thanh quản (formant) lên theo cao độ, nên giọng thành "chipmunk". Cách giữ formant là ước lượng bao phổ rồi áp lại bao phổ gốc. MATLAB `shiftPitch` làm việc này bằng ước lượng bao phổ kiểu cepstrum (Röbel & Rodet 2005), và tự ghi rằng giữ formant chỉ giảm lỗi chứ không hết — [MathWorks shiftPitch](https://www.mathworks.com/help/audio/ref/shiftpitch.html)

**Thư viện: giấy phép và cách chạy**
- **Jungle / Chris Wilson**: repo `cwilso/Audio-Input-Effects` dùng giấy phép MIT. README chỉ nhắc chorus và flanger, không nói rõ có pitch shifter — [GitHub cwilso/Audio-Input-Effects](https://github.com/cwilso/Audio-Input-Effects). Các bản phái sinh, như `soundbank-pitch-shift` (đã lưu trữ), là bộ đổi cao độ dựa trên DelayNode và ghi công "Jungle by Chris Wilson" — [GitHub mmckegg/soundbank-pitch-shift](https://github.com/mmckegg/soundbank-pitch-shift)
- **phaze**: bộ đổi cao độ thời gian thực dùng phase vocoder, chạy dạng AudioWorkletProcessor, nhận mono và nhiều kênh, giấy phép **Unlicense**. README (01/2021) ghi chỉ chạy trên Chrome/Firefox, thông tin này đã cũ — [GitHub olvb/phaze](https://github.com/olvb/phaze)
- **SoundTouchJS**: gói `soundtouchjs` và `@soundtouchjs/core` 1.0.10 ghi LGPL-2.1, còn `@soundtouchjs/audio-worklet` 2.0.3 ghi **MPL-2.0** trong package.json. Thư viện C++ gốc SoundTouch dùng LGPL-2.1 — [npm soundtouchjs](https://npmjs.com/package/soundtouchjs); [package.json audio-worklet 2.0.3](https://cdn.jsdelivr.net/npm/@soundtouchjs/audio-worklet@2.0.3/package.json); [README @soundtouchjs/core](https://cdn.jsdelivr.net/npm/@soundtouchjs/core@1.0.10/README.md)
- **Rubber Band**: thư viện dùng GPL, phân phối mã đóng thì phải mua giấy phép thương mại. Bản build WASM `rubberband-wasm` 3.3.0 ghi GPLv2 — [Daninet/rubberband-wasm](https://www.github.com/Daninet/rubberband-wasm); [Breakfast Quay license](https://breakfastquay.com/rubberband/license.html); [jsDelivr rubberband-wasm](https://www.jsdelivr.com/package/npm/rubberband-wasm)
- **Superpowered**: được dùng thử riêng mà không cần giấy phép, nhưng không được ra mắt công khai khi chưa có giấy phép. Giấy phép miễn phí "có thể" được cấp tuỳ hãng quyết, liên hệ licensing@superpowered.com. Bản WASM dùng thử gắn cứng khoá đánh giá — [npm @superpoweredsdk/web](https://npmjs.com/package/@superpoweredsdk/web); [Superpowered: how to integrate](https://docs.superpowered.com/getting-started/how-to-integrate)
- Từng có báo cáo hiệu năng tụt mạnh khi đổi cao độ bằng SoundTouchJS (ScriptProcessorNode) trên iOS 14.4, đã sửa ở iOS 14.5 — [WebKit bug 224279](https://bugs.webkit.org/show_bug.cgi?id=224279)

### Inferences
- Giọng bé có F0 khoảng 250–400 Hz, tức chu kỳ 2,5–4 ms. Cửa sổ 30–100 ms của bộ đổi kiểu Jungle/Tone chứa nhiều chu kỳ, nên khi **nâng** cao độ (sóc chuột, người ngoài hành tinh) lỗi lặp hạt khó nghe ra. Khi **hạ** sâu (−7 đến −12 nửa cung cho gấu, khổng lồ), sẽ nghe rõ tiếng "rung, lặp" do cửa sổ. Nên chọn cửa sổ khoảng 0,05–0,08 s và chỉ hạ tối đa khoảng −8 nửa cung. Cần thử bằng tai.
- Với trò trẻ em, giọng sóc chuột có formant bị kéo lên lại chính là điều mong muốn. Không cần giữ formant. Giọng "khổng lồ" thì formant bị kéo xuống càng làm giọng to, ồm, cũng hợp ý. Vì vậy **không cần** thư viện có giữ formant (Rubber Band, Superpowered).
- Thứ tự nên chọn: (1) tự viết bộ kiểu Jungle bằng DelayNode + OscillatorNode/AudioBufferSourceNode răng cưa, khoảng 2–4 KB mã, MIT, chạy được cả iOS cũ không cần AudioWorklet. (2) Nếu tai nghe chưa đạt, thêm phaze (Unlicense) chạy trong AudioWorklet, chỉ dùng trong OfflineAudioContext. (3) Tránh Tone.js cả gói vì nặng, chỉ chép ý tưởng. Tránh Rubber Band vì GPL. Tránh Superpowered vì giấy phép không chắc.
- LGPL trong web app: gửi mã JS cho trình duyệt là "phân phối". LGPL đòi cho người dùng thay được thư viện và kèm văn bản giấy phép. Nếu dùng SoundTouchJS bản LGPL thì để thành file riêng, không trộn vào bundle, và kèm LICENSE. Đây là suy luận, không phải tư vấn pháp lý. Bản MPL-2.0 dễ hơn: chỉ cần giữ nguyên giấy phép theo từng file.

### Gaps
- Không tìm được kích thước gói đã nén (min+gzip) của Tone.js, SoundTouchJS, phaze hay rubberband-wasm từ nguồn chính thống. Cần tự đo (bundlephobia hoặc build thử).
- Không có bài nghe thử nào so sánh các thuật toán trên giọng trẻ em (F0 250–400 Hz). Không đọc được mã gốc `jungle.js` trên repo cwilso. Mở bằng WebFetch thì trang không hiện file.
- Không rõ vì sao SoundTouchJS đổi giấy phép từ LGPL sang MPL. Cần đọc file LICENSE của đúng bản định dùng.

## 2. Hiệu ứng đơn giản chỉ bằng node có sẵn của Web Audio

### Takeaway
Bảy trong tám giọng dự định làm được hoàn toàn bằng node có sẵn, chạy bằng mã gốc của trình duyệt nên rẻ, kể cả trên iPad cũ. Chỉ có "đổi cao độ giữ tốc độ" mới cần mẹo đường trễ hoặc worklet. Còn chấp nhận đổi cả tốc độ thì chỉ cần `playbackRate`.

### Cited Findings
- `AudioBufferSourceNode.playbackRate` đổi tốc độ phát, kéo theo cao độ — [MDN AudioBufferSourceNode.playbackRate](https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode/playbackRate). Với thẻ `<video>`/`<audio>`, `preservesPitch` mặc định giữ nguyên cao độ khi đổi `playbackRate` — [MDN HTMLMediaElement.preservesPitch](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/preservesPitch)
- **Rô-bốt / Dalek**: bộ điều chế vòng (ring modulator) nhân hai tín hiệu với nhau. Giọng Dalek là giọng diễn viên nhân với một sóng sin tần số cố định. BBC R&D đã dựng lại bộ này bằng Web Audio, mã mở trên GitHub — [GitHub bbc/webaudio.prototyping.bbc.co.uk](https://github.com/bbc/webaudio.prototyping.bbc.co.uk); [Makezine: Radiophonic Workshop on the Web](https://makezine.com/2013/01/09/radiophonic-workshop-on-the-web/); [Cmajor RingMod example](https://cmajor.dev/docs/Examples/RingMod/)
- Cách nhân tín hiệu bằng node có sẵn: nối OscillatorNode vào `AudioParam` gain của một GainNode có gain gốc = 0 — [MDN GainNode](https://developer.mozilla.org/en-US/docs/Web/API/GainNode); [MDN AudioParam](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam)
- **Điện thoại / radio**: BiquadFilterNode có các loại highpass, lowpass, bandpass, peaking — [MDN BiquadFilterNode](https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode)
- **Hang động / tiếng vang**: ConvolverNode dùng AudioBuffer làm đáp ứng xung (impulse). Có thể tự sinh impulse bằng nhiễu giảm dần theo hàm mũ, không cần tải file — [MDN ConvolverNode](https://developer.mozilla.org/en-US/docs/Web/API/ConvolverNode). Safari từng có lỗi NotSupportedError khi gán `buffer` cho ConvolverNode — [WebKit bug 218261](https://bugs.webkit.org/show_bug.cgi?id=218261)
- **Tiếng vọng**: DelayNode nối vòng phản hồi qua GainNode (gain < 1) — [MDN DelayNode](https://developer.mozilla.org/en-US/docs/Web/API/DelayNode)
- **Quái vật**: WaveShaperNode làm méo bằng đường cong, có `oversample` — [MDN WaveShaperNode](https://developer.mozilla.org/en-US/docs/Web/API/WaveShaperNode)
- **Rung giọng (vibrato)**: dùng LFO (OscillatorNode tần số thấp) điều khiển `delayTime` của DelayNode. Đây cũng là nguyên lý của bộ đổi cao độ Jungle/Tone — [Tone.js PitchShift](https://tonejs.github.io/docs/r11/PitchShift); [MathWorks delay-based pitch shifter](https://www.mathworks.com/help/audio/ug/delay-based-pitch-shifter.html)

### Inferences
- Gợi ý chuỗi node cho từng giọng (cần thử bằng tai):
  - **Sóc chuột / heli**: đổi cao độ +5 đến +8 nửa cung (Jungle), hoặc đơn giản là `playbackRate` 1,4–1,6 nếu chấp nhận clip ngắn đi. Cách sau không khớp hình nên chỉ hợp khi chỉ phát âm thanh.
  - **Gấu / khổng lồ**: đổi cao độ −5 đến −7, thêm lowpass khoảng 3 kHz, có thể thêm chút WaveShaper.
  - **Rô-bốt**: ring modulator với sin 30–60 Hz, thêm DelayNode ngắn (khoảng 5–10 ms) có phản hồi để nghe "kim loại".
  - **Quái vật**: đổi cao độ −8, thêm WaveShaper, thêm lowpass.
  - **Người ngoài hành tinh**: đổi cao độ +4, thêm ring mod khoảng 400 Hz, hoặc vibrato nhanh.
  - **Hang động**: ConvolverNode với impulse nhiễu giảm dần 2–3 s, trộn ướt/khô 40/60.
  - **Điện thoại / radio**: highpass 300 Hz, lowpass 3,4 kHz, chút WaveShaper.
  - **Dưới nước**: lowpass 500–800 Hz, vibrato chậm sâu, thêm chút tiếng vọng.
- Các node có sẵn chạy bằng mã gốc. Chuỗi 3–6 node trên một kênh mono là việc rất nhẹ so với giải mã video. ConvolverNode với impulse dài là node nặng nhất. Nên giữ impulse ≤ 2–3 s, mono, ở tần số lấy mẫu của context.
- Vì gần như mọi giọng chỉ là đồ thị node có sẵn, cùng một hàm `buildVoiceGraph(ctx, id)` dùng được cho cả AudioContext (nghe ngay) lẫn OfflineAudioContext (nướng vào clip).

### Gaps
- Không tìm được số đo CPU của từng node trên iPad A10/A12. Cần tự đo bằng `kiem-may/`.

## 3. AudioWorklet trên Safari, phiên âm thanh iOS, và OfflineAudioContext

### Takeaway
Trên iOS cũ, AudioWorklet có nhiều lỗi rè, méo đã ghi nhận, nhất là khi dùng chung với mic hoặc ở 44,1 kHz. Đây thêm một lý do để chỉ dùng node có sẵn và xử lý **sau khi quay** (bỏ hẳn mic). Mặc định iOS tắt tiếng Web Audio khi gạt nút im lặng. Từ iOS 17 có thể đặt `navigator.audioSession.type = "playback"`. iOS cũ hơn thì dùng mẹo phát kèm một thẻ `<audio>` im lặng. OfflineAudioContext render "nhanh nhất có thể" ra AudioBuffer, nhưng không có số đo công khai trên iPad.

### Cited Findings
- **Lỗi AudioWorklet trên iOS**:
  - iOS 14 (05/2021): mỗi lần dùng AudioWorklet đều sinh tiếng rè, kéo dài suốt context cho tới khi tạo lại — [WebKit bug 226240](https://bugs.webkit.org/show_bug.cgi?id=226240)
  - Âm thanh qua Web Audio bị trễ và rè, nặng hơn trên iOS (iPhone 7, iPad Pro, iOS 14.4) — [WebKit bug 221334](https://bugs.webkit.org/show_bug.cgi?id=221334)
  - iOS trước 14.5 chưa có AudioWorklet nên phải lùi về ScriptProcessorNode — [WebKit bug 223380](https://bugs.webkit.org/show_bug.cgi?id=223380)
  - Năm 2022, AudioWorklet vẫn rè khi phát — [WebKit bug 241223 (mailing list)](https://lists.webkit.org/pipermail/webkit-unassigned/2022-November/1070623.html)
  - Thu âm qua AudioWorklet cho dữ liệu hỏng — [WebKit bug 244203](https://bugs.webkit.org/show_bug.cgi?id=244203)
- Gọi `getUserMedia` rồi tạo AudioContext rồi `audioWorklet.addModule` thì **mọi** âm thanh đều méo (iOS 17). Lỗi này trùng với bug 274507 (iPadOS 17.5, AudioContext 44,1 kHz + AudioWorklet). Cách tránh: tạo AudioContext **trước** getUserMedia. Đã sửa ở iOS 18 beta 2 — [WebKit bug 275801](https://bugs.webkit.org/show_bug.cgi?id=275801); [WebKit bug 274507](https://bugs.webkit.org/show_bug.cgi?id=274507)
- Năm 2026 có báo cáo rè khi đang thu mic bằng getUserMedia có khử vang trên iOS 26.2–27 — [WebKit bug 326286](https://bugs.webkit.org/show_bug.cgi?id=326286)
- Trên iOS 18.0.1 có báo cáo AudioWorklet không phát tiếng — [Apple Developer Forums 768347](https://developer.apple.com/forums/thread/768347)
- **Nút im lặng**: loại phiên mặc định là `ambient` nên Web Audio bị tắt tiếng khi máy ở chế độ im lặng. Từ iOS 17, đặt `navigator.audioSession.type = "playback"` thì không bị tắt — [WebKit bug 237322](https://auto-bugs.webkit.org/show_bug.cgi?id=237322). Một gist ghi là từ Safari 16.4, mâu thuẫn với mốc iOS 17 — [gist silvb](https://gist.github.com/silvb/5a7504828b4e84afec867d9c7bbe1568)
- AudioSession API mới ở dạng Editor's Draft và chỉ Safari làm. Có báo cáo trên iOS 18 vẫn im dù đã đặt loại phiên — [WebKit bug 237322 mailing 2024-09](https://lists.webkit.org/pipermail/webkit-unassigned/2024-September/1186593.html)
- Mẹo cho iOS cũ: unmute.js phát liên tục một thẻ `<audio>` im lặng chất lượng cao để Web Audio đi qua kênh "media" — [GitHub swevans/unmute](https://github.com/swevans/unmute); [feross/unmute-ios-audio](https://www.github.com/feross/unmute-ios-audio)
- Simulator và chế độ responsive của Safari desktop không mô phỏng nút im lặng, phải thử trên máy thật — [gist silvb](https://gist.github.com/silvb/5a7504828b4e84afec867d9c7bbe1568)
- HIG của Apple: ở chế độ im lặng, máy chỉ phát âm thanh do người dùng chủ động bật, như phát media — [Apple HIG Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio)
- iOS Safari đòi tạo hoặc `resume()` AudioContext trong một cử chỉ người dùng trực tiếp — [OpenReplay blog](https://blog.openreplay.com/zh/在浏览器中录制音频-web-audio-api/); [MDN Autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Autoplay_guide)
- **OfflineAudioContext**: không phát ra loa mà render "nhanh nhất có thể" vào một AudioBuffer — [MDN OfflineAudioContext](https://developer.mozilla.org/docs/Web/API/OfflineAudioContext); [MDN startRendering](https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext/startRendering)
- `startRendering()` cấp một AudioBuffer chứa trọn kết quả nên tốn bộ nhớ khi render dài, đáng lo hơn trên di động — [MSEdge Explainer OfflineAudioContext](https://microsoftedge.github.io/MSEdgeExplainers/OfflineAudioContext/explainer.html)
- Safari desktop từng bị tải lại hoặc sập trang sau khoảng 60 lần gọi startRendering — [WebKit bug 224279](https://bugs.webkit.org/show_bug.cgi?id=224279)

### Inferences
- Bộ nhớ: 60 s mono float32 ở 48 kHz ≈ 60 × 48000 × 4 B ≈ 11,5 MB, stereo thì gấp đôi. Chấp nhận được, nhưng nên render **mono**, và tạo OfflineAudioContext với `sampleRate` bằng của buffer đã giải mã. Dùng xong thì bỏ tham chiếu ngay.
- Vì xử lý sau khi quay, có thể dùng **một** AudioContext "phát lại" tạo trong lúc bấm nút, không bao giờ mở mic. Như vậy tránh được bug 274507/275801/326286 (đều liên quan getUserMedia).
- Đặt `navigator.audioSession.type = 'playback'` nếu có (iOS 17+). Với iPadOS 15–16 thì phát nền một `<audio>` im lặng, hoặc phát thẳng qua `<video>`/`<audio>` (xem mục 4b). Âm thanh của phần tử media không bị nút im lặng tắt như Web Audio "ambient".
- OfflineAudioContext chạy trên luồng âm thanh của trình duyệt, không chặn luồng chính, nhưng không đặt được vào Worker. Với 15–60 s và đồ thị node có sẵn, dự đoán chỉ mất dưới vài giây ngay cả trên A10 (chưa kiểm chứng). Hiện vòng chờ nhẹ, không khoá màn hình.

### Gaps
- Không có nguồn đo tốc độ OfflineAudioContext (bao nhiêu lần nhanh hơn thời gian thực) trên iPad A10/A12. Cần đo bằng `kiem-may/`.
- Không rõ AudioWorklet trong OfflineAudioContext trên Safari 15–16 có bị cùng lỗi rè hay không. Không tìm được báo cáo.

## 4. Áp vào clip video: (a) phát video tắt tiếng + âm thanh đã xử lý; (b) giải mã, render offline, ghép lại thành clip mới

### Takeaway
Hướng (a) đơn giản và tức thì, nhưng phải tự giữ khớp tiếng và hình. Cách sạch hơn là render offline thành AudioBuffer, rồi phát buffer đó và **lấy đồng hồ âm thanh làm chuẩn**, chỉnh `video.currentTime` khi lệch quá khoảng 80–100 ms. Không nên dùng `createMediaElementSource` trên iOS 17 vì có lỗi. Để "nướng" giọng vào clip: trên mọi máy hiện nay, cách dùng được là quay lại theo thời gian thực bằng MediaRecorder (canvas vẽ video + MediaStreamAudioDestinationNode), mất đúng bằng độ dài clip. WebCodecs AudioEncoder + Mediabunny chỉ có từ Safari 26 trở lên.

### Cited Findings
- **Giải mã**: decodeAudioData với MP4 AAC thường chạy được. Bản Safari TP năm 2016 không giải được mp4a dạng phân mảnh (fragmented), còn file không phân mảnh thì được — [WebKit bug 160940](https://bugs.webkit.org/show_bug.cgi?id=160940)
- Năm 2026 có báo cáo một luồng stereo giải được từ WebM nhưng bị từ chối ở fMP4 trên iOS 18 (Opus trong fMP4) — [WebKit bug 327697](https://bugs.webkit.org/show_bug.cgi?id=327697)
- Opus trong MP4 không giải được qua AudioFile, đã sửa bằng AVAssetReader — [WebKit bug 307632](https://bugs.webkit.org/show_bug.cgi?id=307632)
- **WebM Opus trên Safari**: Safari 15 chỉ hỗ trợ cho thẻ `<audio>`, decodeAudioData vẫn hỏng — [WebKit bug 226922](https://bugs.webkit.org/show_bug.cgi?id=226922)
- Safari 15.4 hỗ trợ chưa đồng đều. Theo một bình luận năm 2024, từ Safari 17.4 thì ổn định trên iOS và macOS — [WebKit bug 238546](https://bugs.webkit.org/show_bug.cgi?id=238546)
- Phát WebM Opus từ blob URL lỗi tới Safari 17.4 — [WebKit bug 245428](https://bugs.webkit.org/show_bug.cgi?id=245428)
- File MediaRecorder của Safari (AAC trong MP4) từng bị một API bên ngoài từ chối, ghép lại vỏ (remux) bằng ffmpeg thì chạy, cho thấy siêu dữ liệu vỏ có thể là vấn đề — [OpenAI community](https://community.openai.com/t/whisper-api-cannot-read-files-correctly/93420)
- **createMediaElementSource**: trên iOS 17, phát video trong Safari hỏng khi `<video>` được nối qua `createMediaElementSource`. Trên iOS 16.3 thì không bị — [WebKit bug 260412](https://bugs.webkit.org/show_bug.cgi?id=260412)
- Với nguồn HLS thì không chạy, với MP4 thì chạy — [Apple Forums 694697](https://developer.apple.com/forums/thread/694697)
- **MediaRecorder**: mặc định có trên iOS 14.3 — [WebKit blog: MediaRecorder API](https://webkit.org/blog/11353/mediarecorder-api/). Safari thường chọn `audio/mp4`/`video/mp4`, Chrome chọn WebM, nên kiểm bằng `MediaRecorder.isTypeSupported()` — [MDN MediaStream Recording API](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API)
- Web Audio nối vào `<video>` qua MediaStreamAudioDestinationNode không phát trên Safari Mac nhưng chạy trên iOS (2019) — [WebKit bug 198284](https://bugs.webkit.org/show_bug.cgi?id=198284). Node này tạo một MediaStream có track âm thanh để ghép với track canvas — [MDN createMediaStreamDestination](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/createMediaStreamDestination)
- **WebCodecs**: Safari 26 thêm AudioEncoder/AudioDecoder. Safari 16.4–18.x chỉ có phần video. Trên Safari 26+, mã hoá AAC được hỗ trợ ở mọi nơi. Nên kiểm `AudioEncoder.isConfigSupported()` lúc chạy — [Safari 26 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes); [caniuse AudioEncoder](https://caniuse.com/mdn-api_audioencoder); [MDN WebCodecs codec selection](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API/Codec_selection)
- **Mediabunny** (thay cho mp4-muxer, nay đã ngừng duy trì) dùng giấy phép MPL-2.0, không phụ thuộc thư viện khác. Ghi MP4 khoảng 16 kB, đọc MP4 khoảng 15 kB, đầy đủ khoảng 37 kB — [mediabunny.dev](https://mediabunny.dev/); [GitHub Vanilagy/mp4-muxer](https://github.com/Vanilagy/mp4-muxer)

### Inferences
- **Khuyến nghị phát lại (hướng a, có sửa đổi)**:
  1. Giải mã: `fetch(blobURL)`, rồi `arrayBuffer()`, rồi `decodeAudioData`. Làm một lần lúc bé bấm "đổi giọng", lưu AudioBuffer gốc trong RAM.
  2. Render offline giọng đã chọn thành AudioBuffer mới.
  3. Phát: `video.muted = true` (để không đụng `createMediaElementSource`, tránh lỗi iOS 17). Phát buffer bằng AudioBufferSourceNode bắt đầu tại `ctx.currentTime + 0,1`, gọi `video.play()` cùng lúc.
  4. Giữ khớp: mỗi khoảng 250 ms, so `video.currentTime` với `ctx.currentTime − t0`. Lệch quá khoảng 0,1 s thì đặt lại `video.currentTime`, vì hình nhảy ít bị để ý hơn tiếng nhảy.
  5. Tạm dừng / tua: dừng source, tạo source mới với `start(when, offset)`.
  6. Bé đổi giọng khác chỉ cần render lại. Không chạy thời gian thực nên không có rủi ro rè.
  Nếu render offline chậm trên A10, có thể phát "trực tiếp": AudioBufferSourceNode gốc đi qua đồ thị node trong AudioContext thường, không cần chờ.
- **Khuyến nghị nướng giọng vào clip** (chỉ khi bé bấm "Lưu giọng này" hoặc chia sẻ):
  - Mọi máy: quay lại theo thời gian thực. Phát video (tắt tiếng) và vẽ vào canvas (Studio đã có sẵn đường canvas.captureStream). Phát buffer đã xử lý vào `ctx.createMediaStreamDestination()`. Ghép track hình canvas + track tiếng đích vào `new MediaStream`, đưa qua MediaRecorder. Mất đúng bằng độ dài clip (15–60 s), nên hiện màn "đang làm phim" cho bé xem lại luôn trong lúc chờ. Mã hoá lại hình làm giảm chất lượng một chút, nhưng chỉ có đường này chạy được trên iPadOS 15–18.
  - Safari 26+ / Chrome: mã hoá AudioBuffer bằng AudioEncoder (AAC), rồi dùng Mediabunny **chép nguyên track hình** (không mã hoá lại) và ghép track tiếng mới vào MP4. Nhanh hơn thời gian thực, giữ chất lượng hình. Phải phát hiện tính năng (`'AudioEncoder' in window` + `isConfigSupported`) và lùi về cách quay lại khi không có.
- Tiếng Opus trong WebM từ Chrome không phải lo trên iPad, vì clip quay trên iPad là MP4/AAC. Chỉ khi chép clip từ Chrome sang Safari ≤ 17.3 mới gặp lỗi.

### Gaps
- Không kiểm chứng được MP4 do MediaRecorder của Safari quay ra (thường là fragmented) có giải được bằng decodeAudioData trên iPadOS 15–16 hay không. Bug 160940 từ năm 2016 cho thấy từng có rủi ro. **Phải thử trên máy thật.** Nếu lỗi, có thể đọc mẫu AAC bằng Mediabunny + AudioDecoder (chỉ Safari 26+), hoặc lùi về phát trực tiếp qua `createMediaElementSource` (nhưng có lỗi iOS 17).
- Không có số liệu về độ lệch tiếng/hình khi phát buffer tách khỏi video trên iPad.

## 5. Giữ bản gốc: lưu gốc + mã giọng rồi áp khi phát, hay nướng sẵn

### Takeaway
Nên lưu **clip gốc + `voiceId`** (vài byte) và áp giọng khi phát. Chỉ nướng ra file mới khi cần xuất hoặc chia sẻ ra ngoài app, rồi bỏ file đó sau khi chia sẻ hoặc giới hạn số lượng. Như vậy không nhân đôi dung lượng IndexedDB và bé đổi giọng thoải mái mà không mất tiếng thật của mình.

### Cited Findings
- `startRendering` giữ trọn kết quả trong bộ nhớ, nên tốn RAM nếu render nhiều bản — [MSEdge Explainer](https://microsoftedge.github.io/MSEdgeExplainers/OfflineAudioContext/explainer.html)
- Chỉ thêm metadata nên gần như không tốn chỗ. Nướng một bản nghĩa là thêm một file video cỡ bằng bản gốc, vì quay lại bằng MediaRecorder sinh luồng mới — [MDN MediaStream Recording API](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API)

### Inferences
- Dự án đã có quy tắc kiểm chỗ trống trước khi lưu và giới hạn bộ nhớ (bản 173). Bản nướng nên tính vào cùng hạn mức đó, và đánh dấu là "bản dẫn xuất" để khi xoá hồ sơ bé thì xoá luôn (quy tắc riêng tư bản 172).
- Lưu `voiceId` + phiên bản công thức (ví dụ `voice: {id:'robot', v:1}`) để sau này chỉnh âm sắc mà clip cũ vẫn phát đúng ý.
- Clip thẻ học, như "Bé đọc to 3 lần", nên mặc định phát giọng thật. Đổi giọng chỉ là lớp vui cho clip tự do, để bố mẹ và cô nghe được giọng thật.

### Gaps
- Không có nguồn ngoài nào riêng cho quyết định này. Đây là suy luận thiết kế.

## 6. Đổi giọng trực tiếp trong lúc quay: rủi ro

### Takeaway
Không nên làm. Mic iPad thu luôn tiếng loa (hú, vọng) nếu bé không đeo tai nghe. Trên iOS còn có lỗi rè đã biết khi getUserMedia chạy chung AudioWorklet hoặc khử vang. Nên chỉ đổi giọng **khi phát lại**.

### Cited Findings
- Méo toàn bộ âm thanh khi kết hợp getUserMedia và AudioWorklet (iOS 17, iPadOS 17.5 ở 44,1 kHz) — [WebKit bug 275801](https://bugs.webkit.org/show_bug.cgi?id=275801); [WebKit bug 274507](https://bugs.webkit.org/show_bug.cgi?id=274507)
- Rè khi đang thu mic có khử vang trên iOS 26.2–27 — [WebKit bug 326286](https://bugs.webkit.org/show_bug.cgi?id=326286)
- Âm thanh đi qua Web Audio bị trễ và rè trên iOS (iOS 14) — [WebKit bug 221334](https://bugs.webkit.org/show_bug.cgi?id=221334)
- Thu âm bằng AudioWorklet cho dữ liệu hỏng — [WebKit bug 244203](https://bugs.webkit.org/show_bug.cgi?id=244203)
- Bộ đổi cao độ kiểu đường trễ có độ trễ cố hữu cỡ `windowSize`/`delayTime` (0,03–0,1 s) — [Tone.js PitchShift docs](https://tonejs.github.io/docs/14.7.58/PitchShift)

### Inferences
- Độ trễ cửa sổ 30–100 ms, cộng độ trễ vào/ra của iOS, làm bé nghe tiếng mình bị chậm. Khi nói, điều này gây rối (hiệu ứng phản hồi thính giác trễ). Nếu mở loa thì có nguy cơ hú.
- Có thể cho bé "nghe thử giọng" trước khi quay bằng một câu mẫu thu sẵn hoặc giọng bé vừa quay, thay vì nghe trực tiếp.
- Studio đang quay mic vào MediaRecorder. Không thêm node xử lý nào vào đường mic, giữ nguyên track gốc. Cách này cũng hợp quy tắc "không làm chậm lúc chơi".

### Gaps
- Không đo được độ trễ vào→ra thực tế của Web Audio trên iPad A10/A12 (`AudioContext.outputLatency`/`baseLatency`). Không tìm được nguồn công khai.
