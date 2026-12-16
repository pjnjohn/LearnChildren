#!/usr/bin/env node
/* =========================================================
   ĐÓNG GÓI THREE.JS cho 🎬 Studio (bạn nhảy 3D)
   Chạy:  node tools/build-three.mjs
   Kết quả: vendor/three/three-studio.mjs  (một file ESM, đã nén, nhắm Safari 15)
            vendor/three/LICENSE           (giấy phép MIT của three.js)
   Gói export đúng: { THREE, GLTFLoader, MeshoptDecoder }
     - THREE: toàn bộ namespace của three
     - GLTFLoader: đọc mô hình .glb
     - MeshoptDecoder: giải nén mô hình nén meshopt
   Cần: Node 22+ và mạng (tải three + esbuild qua npm). Dự án KHÔNG có package.json,
   nên script cài vào thư mục tạm của hệ điều hành (hoặc đặt BUILD_THREE_TMP=<thư mục>)
   rồi chạy lại được bao nhiêu lần cũng được. Muốn nâng cấp three: sửa THREE_VERSION.
   LƯU Ý khi nâng cấp three: ĐỔI LUÔN TÊN FILE KẾT QUẢ (ví dụ three-studio-171.mjs, sửa biến out bên dưới)
   và sửa dòng import trong js/studio-3d-boot.mjs cùng đường dẫn trong test studio-3d-files cho khớp. File này nằm trong bộ nhớ Studio của sw.js
   theo kiểu lấy bộ nhớ trước, không có số bản: giữ tên cũ thì iPad giữ mãi gói three cũ, không bao giờ tải bản mới.
   ========================================================= */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const THREE_VERSION = '0.170.0';
const ESBUILD_VERSION = '0.24.2';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'vendor', 'three');
const TMP = process.env.BUILD_THREE_TMP || path.join(os.tmpdir(), 'bhv-build-three');
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });

fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(path.join(TMP, 'package.json'))) fs.writeFileSync(path.join(TMP, 'package.json'), '{"private":true}');

// cài three đúng phiên bản vào thư mục tạm
run(`npm install --no-audit --no-fund three@${THREE_VERSION}`, TMP);

// file đầu vào tạm
fs.writeFileSync(path.join(TMP, 'entry.js'), [
  "import * as THREE from 'three';",
  "import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';",
  "import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';",
  'export { THREE, GLTFLoader, MeshoptDecoder };', ''].join('\n'));

const out = path.join(OUT_DIR, 'three-studio.mjs');
run(`npx --yes esbuild@${ESBUILD_VERSION} entry.js --bundle --minify --format=esm --target=safari15 --outfile="${out}"`, TMP);
fs.copyFileSync(path.join(TMP, 'node_modules', 'three', 'LICENSE'), path.join(OUT_DIR, 'LICENSE'));

console.log(`Xong: ${path.relative(ROOT, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
