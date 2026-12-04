// PNG RVB 8 bits sans compression : le format de sce_sys/icon0.png des exemples (512x512).
import { crc32 } from './zip.js';

const be = (v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
const chunk = (type, data) => {
  const body = new Uint8Array(4 + data.length);
  body.set([...type].map((c) => c.charCodeAt(0)));
  body.set(data, 4);
  return [new Uint8Array(be(data.length)), body, new Uint8Array(be(crc32(body)))];
};

export function pngRGB(width, height, rgba) {
  const raw = new Uint8Array(height * (width * 3 + 1));
  let o = 0;
  for (let y = 0; y < height; y++) {
    raw[o++] = 0;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      raw[o++] = rgba[i]; raw[o++] = rgba[i + 1]; raw[o++] = rgba[i + 2];
    }
  }
  let a = 1;
  let b = 0;
  for (const v of raw) { a = (a + v) % 65521; b = (b + a) % 65521; }
  const zlib = [new Uint8Array([0x78, 0x01])];
  for (let p = 0; p < raw.length; p += 65535) {
    const block = raw.subarray(p, p + 65535);
    zlib.push(new Uint8Array([p + 65535 >= raw.length ? 1 : 0, block.length & 255, block.length >> 8, ~block.length & 255, (~block.length >> 8) & 255]), block);
  }
  zlib.push(new Uint8Array(be(((b << 16) | a) >>> 0)));
  const join = (parts) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { out.set(p, at); at += p.length; } return out; };
  return join([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), ...chunk('IHDR', new Uint8Array([...be(width), ...be(height), 8, 2, 0, 0, 0])), ...chunk('IDAT', join(zlib)), ...chunk('IEND', new Uint8Array())]);
}
