import fs from 'node:fs';

// Lit content/calls.txt : fiches rédigées à la main (FR et EN).
export function loadCalls(file = 'content/calls.txt') {
  const calls = {};
  let cur;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (line.startsWith('@')) cur = calls[line.slice(1).trim()] = { fr: '', en: '', params: [], ret: null };
    else if (!cur) continue;
    else if (line.startsWith('fr: ')) cur.fr = line.slice(4);
    else if (line.startsWith('en: ')) cur.en = line.slice(4);
    else if (line.startsWith('p ')) {
      const [name, fr, en] = line.slice(2).split(' | ');
      cur.params.push({ name, fr, en });
    } else if (line.startsWith('r ')) {
      const [fr, en] = line.slice(2).split(' | ');
      cur.ret = { fr, en };
    }
  }
  return calls;
}
