"""Tạo icon PNG cho game (không cần thư viện ngoài). Chạy: python tools/make_icons.py"""
import math, os, struct, zlib

def png(path, size):
    cx = cy = size / 2
    R = size * 0.37          # vòng tròn trắng
    so, si = size * 0.30, size * 0.13   # ngôi sao
    star = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        r = so if i % 2 == 0 else si
        star.append((cx + r * math.cos(a), cy + r * math.sin(a) + size * 0.02))

    def in_star(x, y):
        inside = False
        j = len(star) - 1
        for i in range(len(star)):
            xi, yi = star[i]; xj, yj = star[j]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
                inside = not inside
            j = i
        return inside

    top, bot = (255, 213, 79), (255, 143, 177)
    rows = bytearray()
    for y in range(size):
        t = y / (size - 1)
        bg = tuple(int(top[k] + (bot[k] - top[k]) * t) for k in range(3))
        rows.append(0)
        for x in range(size):
            px, py = x + 0.5, y + 0.5
            if in_star(px, py):
                c = (255, 107, 154)
            elif (px - cx) ** 2 + (py - cy) ** 2 <= R * R:
                c = (255, 255, 255)
            else:
                c = bg
            rows.extend(c)

    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)

    data = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)) \
        + chunk(b'IDAT', zlib.compress(bytes(rows), 9)) + chunk(b'IEND', b'')
    with open(path, 'wb') as f:
        f.write(data)

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for s in (192, 512):
    png(os.path.join(root, f'icon-{s}.png'), s)
print('ok')
