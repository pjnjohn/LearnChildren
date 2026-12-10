"""Tạo giọng nam NamMinh đọc sẵn các câu tiếng Việt của game.

Dùng: python tools/make_voice.py sentences.json [namminh|hoaimy]
  - sentences.json: danh sách câu (tạo bằng script gom câu chạy game trong trình duyệt)
  - Kết quả: voice/<giọng>/*.mp3 và voice/<giọng>/index.json ({câu đã chuẩn hoá: tên file})
  - Chạy lại chỉ tạo những câu còn thiếu.
Cần: pip install edge-tts ; ffmpeg (để nén mp3 nhỏ lại).
"""
import asyncio, hashlib, json, os, re, shutil, subprocess, sys, unicodedata

VOICES = {'namminh': 'vi-VN-NamMinhNeural', 'hoaimy': 'vi-VN-HoaiMyNeural'}
NAME = sys.argv[2] if len(sys.argv) > 2 else 'namminh'
VOICE = VOICES[NAME]
RATE = '-10%'
OUT = os.path.join(os.path.dirname(__file__), '..', 'voice', NAME)


def norm_key(t):
    """Phải khớp normKey() trong js/core.js."""
    t = unicodedata.normalize('NFC', t).lower()
    t = re.sub(r'[^\w\s]|_', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


SYMBOLS = re.compile(r"[^\w\s.,!?:;…'\"()–-]|_")


def pick_texts(sentences):
    """Khoá đã chuẩn hoá → câu sẽ đọc. Nhiều câu cùng khoá (vd "Đáp án là =" và "Đáp án là"):
    chọn câu không có ký hiệu, vì chuẩn hoá bỏ ký hiệu nên file đó còn được dùng làm mảnh ghép."""
    out = {}
    for s in sentences:
        k = norm_key(s)
        if not k:
            continue
        if k not in out or (SYMBOLS.search(out[k]) and not SYMBOLS.search(s)):
            out[k] = s
    return out


def fname(text):
    return hashlib.sha1(f'{VOICE}|{RATE}|{text}'.encode('utf-8')).hexdigest()[:12] + '.mp3'


async def make(text, path, sem, ffmpeg):
    import edge_tts
    async with sem:
        for attempt in range(4):
            try:
                tmp = path + '.tmp.mp3'
                await edge_tts.Communicate(text, VOICE, rate=RATE).save(tmp)
                if ffmpeg:
                    p = await asyncio.create_subprocess_exec(ffmpeg, '-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', '24000', '-b:a', '32k', path)
                    await p.wait()
                    os.remove(tmp)
                else:
                    os.replace(tmp, path)
                return True
            except Exception as e:  # mạng chập chờn → thử lại
                await asyncio.sleep(2 + attempt * 3)
        print('FAIL', text)
        return False


async def main(src):
    os.makedirs(OUT, exist_ok=True)
    sentences = json.load(open(src, encoding='utf-8'))
    index, jobs = {}, []
    for k, s in pick_texts(sentences).items():
        f = fname(s)
        index[k] = f
        if not os.path.exists(os.path.join(OUT, f)):
            jobs.append((s, os.path.join(OUT, f)))
    print(f'{len(index)} câu, cần tạo {len(jobs)} file')
    sem = asyncio.Semaphore(8)
    ffmpeg = shutil.which('ffmpeg')
    done = 0
    for i in range(0, len(jobs), 200):
        res = await asyncio.gather(*(make(t, p, sem, ffmpeg) for t, p in jobs[i:i + 200]))
        done += sum(res)
        print(f'  {min(i + 200, len(jobs))}/{len(jobs)}', flush=True)
    keep = {k: f for k, f in index.items() if os.path.exists(os.path.join(OUT, f))}
    used = set(keep.values())
    for f in os.listdir(OUT):   # xoá file không còn dùng
        if f.endswith('.mp3') and f not in used:
            os.remove(os.path.join(OUT, f))
    json.dump(keep, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    size = sum(os.path.getsize(os.path.join(OUT, f)) for f in used)
    print(f'xong: {len(keep)} câu, {size / 1e6:.1f} MB')


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1]))
