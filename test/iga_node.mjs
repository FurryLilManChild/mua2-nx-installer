// mua2-nx-installer (2026-12-08): checks lib/sources.js's "iga" codec against the port's records: every record is read
// from the game folder, decoded, and each container's SHA-256 compared with the record's.
//   node test/iga_node.mjs <game folder> <records.json>
import { createHash } from 'node:crypto';
import { openSync, readSync, readFileSync, closeSync } from 'node:fs';
import { join } from 'node:path';
import { CODECS } from '../lib/sources.js';

const [game, recordsPath] = process.argv.slice(2);
const records = JSON.parse(readFileSync(recordsPath, 'utf8'));
let ok = 0, bad = 0;
const t0 = Date.now();
for (const r of records) {
  const fd = openSync(join(game, r.file), 'r');
  const stored = new Uint8Array(r.stored);
  readSync(fd, stored, 0, r.stored, r.offset);
  closeSync(fd);
  const data = await CODECS[r.codec](stored, r);
  for (const c of r.containers) {
    const h = createHash('sha256').update(data.subarray(c.at, c.at + c.length)).digest('hex');
    if (h === c.sha256) ok++; else bad++;
  }
}
console.log(`iga: ${records.length} records, ${ok} containers match, ${bad} do not (${Date.now() - t0} ms)`);
process.exit(bad ? 1 : 0);
