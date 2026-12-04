import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf8');
export const doc = (slug) => read(`content/${slug}.md`);
export const json = (name) => JSON.parse(read(`data/${name}.json`));
export const changelog = () => read('data/changelog.md');
