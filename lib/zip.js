// Archive ZIP sans compression, suffisante pour quelques fichiers texte.
const TABLE = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
export const crc32 = (bytes) => (bytes.reduce((c, b) => TABLE[(c ^ b) & 255] ^ (c >>> 8), 0xffffffff) ^ 0xffffffff) >>> 0;
const le = (...fields) => fields.flatMap(([value, size]) => Array.from({ length: size }, (_, i) => (value >>> (8 * i)) & 255));

export function zip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  for (const [path, text] of files) {
    const name = enc.encode(path);
    const data = typeof text === 'string' ? enc.encode(text) : text;
    const common = [[20, 2], [0x0800, 2], [0, 2], [0, 2], [0x21, 2], [crc32(data), 4], [data.length, 4], [data.length, 4], [name.length, 2], [0, 2]];
    const local = new Uint8Array(le([0x04034b50, 4], ...common));
    central.push(new Uint8Array(le([0x02014b50, 4], [0x0314, 2], ...common, [0, 2], [0, 2], [0, 2], [(path.endsWith('.sh') ? 0o100755 : 0o100644) * 65536, 4], [offset, 4])), name);
    parts.push(local, name, data);
    offset += local.length + name.length + data.length;
  }
  const size = central.reduce((a, p) => a + p.length, 0);
  const end = new Uint8Array(le([0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [offset, 4], [0, 2]));
  return new Blob([...parts, ...central, end], { type: 'application/zip' });
}
