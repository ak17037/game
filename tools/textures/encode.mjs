// node tools/textures/encode.mjs <folder from pack.py> [path of Godot 4.7 or later] [kit]
//
// kit: only the atlas of Free Roam's buildings (tools/city/kit.py), into assets/city/.
//
// Pictures -> KTX2 (Basis Universal UASTC, Zstandard, all mip levels) in assets/surfaces/.
// Surfaces that a material chooses between while drawing become the layers of one file.
import { execFile } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { zstdCompressSync, zstdDecompressSync, constants as Z } from 'node:zlib';

const [from, godot = process.env.GODOT || 'godot', only] = process.argv.slice(2), here = import.meta.dirname, out = path.join(here, '../../assets', only === 'kit' ? 'city' : 'surfaces'), run = promisify(execFile);
const tmp = path.join(tmpdir(), `hr-ktx-${process.pid}`); mkdirSync(tmp, { recursive: true }); mkdirSync(out, { recursive: true });
writeFileSync(path.join(tmp, 'project.godot'), 'config_version=5\n');

const FILES = (only === 'kit' ? [['kit_atlas', ['kit_atlas'], 'a']] : [
  ['road', ['road']], ['ground', ['ground0', 'ground1', 'ground2', 'ground3']], ['wall', [0, 1, 2, 3, 4, 5, 6, 7].map((k) => `wall${k}`)], ['decal', ['decal']], ['rooms', ['rooms'], 'a'],
]).flatMap(([name, parts, kinds = 'ab']) => [...kinds].map((k) => ({ name: `${name}_${k}`, parts: parts.map((p) => `${p}_${k}`), srgb: k === 'a' })));

// loss: how much noise the encoder may add to make the file smaller. Slopes take less
async function encode(png, srgb) {
  const file = path.join(tmp, `${png}.ktx2`);
  await run(godot, ['--headless', '--path', tmp, '-s', path.join(here, 'encode.gd'), '--', path.resolve(from, `${png}.png`), file, 'x', '2', srgb ? '14' : '8'], { timeout: 170000 });
  return readFileSync(file);
}

// KTX2: 80 bytes of header, 24 per level, then what the header points at
function read(b) {
  const u = (o) => b.readUInt32LE(o), big = (o) => Number(b.readBigUInt64LE(o)), levels = [];
  for (let k = 0; k < u(40); k++) { const at = 80 + k * 24, raw = b.subarray(big(at), big(at) + big(at + 8)); levels.push(u(44) === 2 ? zstdDecompressSync(raw) : Buffer.from(raw)); }
  return { width: u(20), height: u(24), dfd: Buffer.from(b.subarray(u(48), u(48) + u(52))), levels };
}
function write(layers, srgb) {
  const L = layers[0], n = L.levels.length, dfd = Buffer.from(L.dfd); dfd[14] = srgb ? 2 : 1; // transfer function
  const data = L.levels.map((_, k) => Buffer.concat(layers.map((l) => l.levels[k]))), packed = data.map((d) => zstdCompressSync(d, { params: { [Z.ZSTD_c_compressionLevel]: 19 } }));
  const head = Buffer.alloc(80 + n * 24); Buffer.from([0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a]).copy(head);
  [0, 1, L.width, L.height, 0, layers.length > 1 ? layers.length : 0, 1, n, 2, head.length, dfd.length, 0, 0].forEach((v, i) => head.writeUInt32LE(v, 12 + i * 4));
  let at = head.length + dfd.length; const order = [];
  for (let k = n - 1; k >= 0; k--) { head.writeBigUInt64LE(BigInt(at), 80 + k * 24); head.writeBigUInt64LE(BigInt(packed[k].length), 88 + k * 24); head.writeBigUInt64LE(BigInt(data[k].length), 96 + k * 24); order.push(packed[k]); at += packed[k].length; }
  return Buffer.concat([head, dfd, ...order]);
}

const jobs = FILES.flatMap((f) => f.parts.map((p, i) => ({ f, p, i }))), room = Math.max(1, Math.floor(cpus().length / 5)); // the encoder itself uses several threads
await Promise.all(Array.from({ length: room }, async () => { for (let j; (j = jobs.shift());) (j.f.done ??= [])[j.i] = read(await encode(j.p, j.f.srgb)); }));
let sum = 0; for (const f of FILES) { const b = write(f.done, f.srgb); sum += b.length; writeFileSync(path.join(out, `${f.name}.ktx2`), b); console.log(`${f.name}.ktx2`.padEnd(16), `${f.done[0].width}x${f.done[0].height}x${f.done.length}`.padEnd(14), `${(b.length / 1024).toFixed(0)} KB`); }
console.log(`total ${(sum / 1048576).toFixed(1)} MB`);
