# -*- coding: utf-8 -*-
"""
COMMIT GIỌNG ĐỌC TỪNG PHẦN (vì có hàng nghìn file mp3, đẩy 1 lần dễ bị quá thời gian)

Dùng (đứng ở thư mục gốc dự án):
    python tools/voice_commit.py hoaimy  "thêm câu mới"
    python tools/voice_commit.py namminh "thêm câu mới"

Có thể chạy BẤT CỨ LÚC NÀO, kể cả khi make_voice.py đang chạy dở:
  - dựng lại voice/<giọng>/index.json từ các file mp3 đã tạo xong (bỏ file hỏng < 500 byte),
  - git add index.json + các mp3, commit với nhãn "Giọng …: <nhãn> (tổng N câu)",
  - đẩy lên GitHub, thử lại 3 lần nếu mạng chậm.
"""
import sys, os, json, subprocess, importlib.util

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
V = sys.argv[1] if len(sys.argv) > 1 else 'hoaimy'
label = sys.argv[2] if len(sys.argv) > 2 else 'thêm câu mới'
SENT = sys.argv[3] if len(sys.argv) > 3 else 'tools/core.json'   # từ bản 50: chỉ phần lõi (tools/core_voice.mjs)

sys.argv = ['x', SENT, V]
spec = importlib.util.spec_from_file_location('mv', 'tools/make_voice.py')
mv = importlib.util.module_from_spec(spec); spec.loader.exec_module(mv)

OUT = 'voice/' + V
old = json.load(open(OUT + '/index.json', encoding='utf-8')) if os.path.exists(OUT + '/index.json') else {}
idx = {}   # chỉ giữ đúng danh sách lõi, không gộp câu cũ (để kho không phình lại)
for k, s in mv.pick_texts(json.load(open(SENT, encoding='utf-8'))).items():
    f = mv.fname(s); p = os.path.join(OUT, f)
    if os.path.exists(p) and os.path.getsize(p) > 500: idx[k] = f   # file mới (câu đã chọn lại) thay file cũ cùng khoá
idx = {k: f for k, f in idx.items() if os.path.exists(os.path.join(OUT, f))}
json.dump(idx, open(OUT + '/index.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

lst = os.path.join(ROOT, '.git', 'voice-files-' + V + '.txt')
open(lst, 'w', encoding='utf-8').write('\n'.join([OUT + '/index.json'] + [OUT + '/' + f for f in sorted(set(idx.values()))]))
subprocess.run(['git', 'add', '--pathspec-from-file=' + lst])
if subprocess.run(['git', 'diff', '--cached', '--quiet']).returncode == 0:
    print(V, 'không có gì mới'); sys.exit()
name = {'hoaimy': 'Giọng nữ HoaiMy', 'namminh': 'Giọng nam NamMinh'}.get(V, V)
subprocess.run(['git', 'commit', '-q', '-m', f'{name}: {label} (tổng {len(idx)} câu)'])
for _ in range(3):
    try:
        r = subprocess.run(['git', 'push', '-q', 'origin', 'main'], env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'}, timeout=900)
        if r.returncode == 0: break
    except subprocess.TimeoutExpired:
        print('push quá thời gian, thử lại…')
print(V, 'commit', len(old), '→', len(idx))
