// node tools/blender/car_gt_v2/gt_ktx2.mjs <raw.glb> <out.glb> <path of the Godot 4.7 console program> [folder for loose .ktx2]
//
// Swaps the PNG textures of a GLB for KTX2 (Basis Universal UASTC with all mip levels,
// Zstandard) under KHR_texture_basisu. Godot carries the encoder, as in tools/textures.
import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { zstdCompressSync, zstdDecompressSync, constants as Z } from 'node:zlib';

const [src, out, godot, loose] = process.argv.slice(2), run = promisify(execFile), here = import.meta.dirname;
const tmp = mkdtempSync(path.join(tmpdir(), 'gt-ktx-')); writeFileSync(path.join(tmp, 'project.godot'), 'config_version=5\n');
const b = readFileSync(src), L = b.readUInt32LE(12), g = JSON.parse(b.toString('utf8', 20, 20 + L)), bin = b.subarray(28 + L);

// the exporter writes a picture twice when two materials use it differently (same name,
// same pixels): keep the first
{ const seen = new Map(), to = g.images.map((im, i) => { const h = im.name; if (!seen.has(h)) seen.set(h, i); return seen.get(h); });
  const keep = [...new Set(to)], gone = new Set(g.images.filter((_, i) => !keep.includes(i)).map((im) => im.bufferView)), at = new Map(); let n = 0; g.bufferViews.forEach((_, i) => { if (!gone.has(i)) at.set(i, n++); });
  for (const t of g.textures) t.source = keep.indexOf(to[t.source]); g.images = keep.map((i) => g.images[i]); g.bufferViews = g.bufferViews.filter((_, i) => !gone.has(i));
  for (const im of g.images) im.bufferView = at.get(im.bufferView); for (const a of g.accessors) if (a.bufferView != null) a.bufferView = at.get(a.bufferView);
  for (const m of g.meshes) for (const p of m.primitives) { const d = p.extensions?.KHR_draco_mesh_compression; if (d) d.bufferView = at.get(d.bufferView); } }

// which images hold colour (sRGB), which hold slopes
const srgb = new Set(), slopes = new Set(), of = (t) => t && g.textures[t.index].source;
for (const m of g.materials) { for (const t of [m.pbrMetallicRoughness?.baseColorTexture, m.emissiveTexture]) if (t) srgb.add(of(t)); if (m.normalTexture) slopes.add(of(m.normalTexture)); }

function recode(file, colour) {      // stronger Zstandard, right transfer function
  const k = readFileSync(file), u = (o) => k.readUInt32LE(o), big = (o) => Number(k.readBigUInt64LE(o)), n = u(40), dfd = Buffer.from(k.subarray(u(48), u(48) + u(52))); dfd[14] = colour ? 2 : 1;
  const raw = Array.from({ length: n }, (_, i) => { const at = 80 + i * 24, d = k.subarray(big(at), big(at) + big(at + 8)); return u(44) === 2 ? zstdDecompressSync(d) : Buffer.from(d); });
  const packed = raw.map((d) => zstdCompressSync(d, { params: { [Z.ZSTD_c_compressionLevel]: 19 } })), head = Buffer.alloc(80 + n * 24);
  Buffer.from([0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a]).copy(head);
  [0, 1, u(20), u(24), 0, 0, 1, n, 2, head.length, dfd.length, 0, 0].forEach((v, i) => head.writeUInt32LE(v, 12 + i * 4));
  let at = head.length + dfd.length; const order = [];
  for (let i = n - 1; i >= 0; i--) { head.writeBigUInt64LE(BigInt(at), 80 + i * 24); head.writeBigUInt64LE(BigInt(packed[i].length), 88 + i * 24); head.writeBigUInt64LE(BigInt(raw[i].length), 96 + i * 24); order.push(packed[i]); at += packed[i].length; }
  return { data: Buffer.concat([head, dfd, ...order]), size: `${u(20)}x${u(24)}`, vram: raw.reduce((s, d) => s + d.length, 0) };
}
const jobs = g.images.map((im, i) => async () => {
  const v = g.bufferViews[im.bufferView], png = path.join(tmp, `${i}.png`), k = path.join(tmp, `${i}.ktx2`); writeFileSync(png, bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength));
  await run(godot, ['--headless', '--path', tmp, '-s', path.join(here, '../../textures/encode.gd'), '--', png, k, 'x', '2', slopes.has(i) ? '7' : '14'], { timeout: 170000 });
  return recode(k, srgb.has(i));
});
const done = []; let next = 0; await Promise.all([0, 1, 2].map(async () => { while (next < jobs.length) { const i = next++; done[i] = await jobs[i](); } }));

// rebuild the binary part: meshes as they were, pictures replaced
const isImage = new Map(g.images.map((im, i) => [im.bufferView, i])), parts = []; let at = 0;
g.bufferViews.forEach((v, i) => { const d = isImage.has(i) ? done[isImage.get(i)].data : bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), pad = (4 - d.length % 4) % 4; v.byteOffset = at; v.byteLength = d.length; parts.push(d, Buffer.alloc(pad)); at += d.length + pad; });
g.images.forEach((im) => { im.mimeType = 'image/ktx2'; });
for (const t of g.textures) { t.extensions = { KHR_texture_basisu: { source: t.source } }; delete t.source; }
for (const k of ['extensionsUsed', 'extensionsRequired']) g[k] = [...new Set([...(g[k] || []), 'KHR_texture_basisu'])];
g.buffers = [{ byteLength: at }];
let json = Buffer.from(JSON.stringify(g)); json = Buffer.concat([json, Buffer.alloc((4 - json.length % 4) % 4, 0x20)]);
const head = Buffer.alloc(20), mid = Buffer.alloc(8); head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + json.length + at, 8); head.writeUInt32LE(json.length, 12); head.write('JSON', 16); mid.writeUInt32LE(at, 0); mid.write('BIN\0', 4);
mkdirSync(path.dirname(out), { recursive: true }); writeFileSync(out, Buffer.concat([head, json, mid, ...parts]));
if (loose) mkdirSync(loose, { recursive: true });
done.forEach((d, i) => { if (loose) writeFileSync(path.join(loose, `${g.images[i].name}.ktx2`), d.data); console.log(g.images[i].name.padEnd(16), d.size.padEnd(10), srgb.has(i) ? 'sRGB  ' : 'linear', `${(d.data.length / 1024).toFixed(0)} KB`, `${(d.vram / 1048576).toFixed(1)} MB on the card`); });
console.log('GLB', (readFileSync(out).length / 1048576).toFixed(2), 'MB, textures', (done.reduce((s, d) => s + d.vram, 0) / 1048576).toFixed(1), 'MB on the card');
rmSync(tmp, { recursive: true, force: true });
