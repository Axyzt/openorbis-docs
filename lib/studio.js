// Atelier : modèle des blocs, génération C++ et simulation dans le navigateur.
import { project, prepareScript } from './project.js';

export const BUTTONS = ['CROSS', 'CIRCLE', 'SQUARE', 'TRIANGLE', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'L1', 'R1', 'L2', 'R2', 'OPTIONS'];
export const COLORS = { white: 'e8edf7', blue: '5a9cff', green: '46c98b', red: 'ff6b6b', yellow: 'ffc857', pink: 'ff7ad9' };

// where : zones autorisées. start = au démarrage, loop = à chaque image, event = dans un bloc de bouton.
export const BLOCKS = {
  text: { group: 'screen', where: ['loop'], fields: { text: 'Hello', color: 'white' } },
  counter: { group: 'screen', where: ['loop'], fields: { text: 'Score', color: 'yellow' } },
  add: { group: 'logic', where: ['start', 'loop', 'event'], fields: { amount: 1 } },
  pressed: { group: 'events', where: ['loop'], fields: { button: 'CROSS' }, children: true },
  held: { group: 'events', where: ['loop'], fields: { button: 'R2' }, children: true },
  light: { group: 'pad', where: ['start', 'loop', 'event'], fields: { color: 'blue' } },
  rumble: { group: 'pad', where: ['start', 'event'], fields: { strength: 180, ms: 300 } },
  notify: { group: 'system', where: ['start', 'event'], fields: { text: 'Hello PS4' } },
  log: { group: 'system', where: ['start', 'event'], fields: { text: 'debug' } },
  mkdir: { group: 'files', where: ['start', 'event'], fields: { name: 'myapp' } },
  write: { group: 'files', where: ['start', 'event'], fields: { name: 'notes.txt', text: 'one line' } },
  wait: { group: 'system', where: ['start', 'event'], fields: { ms: 500 } },
};

export const zoneKind = (zone) => (zone === 'start' || zone === 'loop' ? zone : 'event');
export const canDrop = (type, zone) => BLOCKS[type].where.includes(zoneKind(zone));
export const newBlock = (type) => ({ id: Math.random().toString(36).slice(2, 9), type, ...BLOCKS[type].fields, ...(BLOCKS[type].children ? { children: [] } : {}) });

const listOf = (program, zone) => (zone === 'start' || zone === 'loop' ? program[zone] : program.loop.find((b) => b.id === zone)?.children);
export function insert(program, zone, block, index) {
  const next = structuredClone(program);
  const list = listOf(next, zone);
  if (!list || !canDrop(block.type, zone)) return program;
  list.splice(index ?? list.length, 0, block);
  return next;
}
export function edit(program, id, change) {
  const walk = (list) => list.flatMap((b) => {
    if (b.id === id) return change(b);
    return [b.children ? { ...b, children: walk(b.children) } : b];
  });
  return { start: walk(program.start), loop: walk(program.loop) };
}
export function findBlock(program, id) {
  for (const b of [...program.start, ...program.loop]) {
    if (b.id === id) return b;
    const child = b.children?.find((c) => c.id === id);
    if (child) return child;
  }
  return null;
}
export function moveTo(program, id, zone, index) {
  const block = findBlock(program, id);
  if (!block || block.id === zone || !canDrop(block.type, zone)) return program;
  const list = listOf(program, zone);
  const from = list.findIndex((b) => b.id === id);
  const at = index != null && from >= 0 && from < index ? index - 1 : index;
  return insert(edit(program, id, () => []), zone, block, at);
}
export function shift(program, id, delta) {
  const swap = (list) => {
    const i = list.findIndex((b) => b.id === id);
    if (i < 0) return list.map((b) => (b.children ? { ...b, children: swap(b.children) } : b));
    const j = i + delta;
    if (j < 0 || j >= list.length) return list;
    const copy = [...list];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    return copy;
  };
  return { start: swap(program.start), loop: swap(program.loop) };
}

export const example = () => ({
  start: [{ ...newBlock('notify'), text: 'App started' }, newBlock('light')],
  loop: [
    { ...newBlock('text'), text: 'Press CROSS to score' },
    newBlock('counter'),
    { ...newBlock('pressed'), children: [newBlock('add'), newBlock('rumble')] },
    { ...newBlock('held'), button: 'CIRCLE', children: [{ ...newBlock('light'), color: 'red' }] },
  ],
});

// Le texte affiché sur la console est limité à l'ASCII.
export const ascii = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").replace(/[^\x20-\x7e]/g, '');
export const cstr = (s) => ascii(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\?\?/g, '?\\?');
export const fileName = (s) => ascii(s).replace(/[^A-Za-z0-9._-]/g, '_').replace(/^\.+/, '').slice(0, 60) || 'file';
const int = (v, min, max) => Math.min(max, Math.max(min, Math.round(Number(v)) || 0));
const color = (c) => `0x${COLORS[c] || COLORS.white}`;
const rgb = (c) => (COLORS[c] || COLORS.white).match(/../g).map((h) => parseInt(h, 16)).join(', ');

function code(b, pad) {
  const line = (s) => `${pad}${s}\n`;
  switch (b.type) {
    case 'text': return line(`oo::text(96, y, "${cstr(b.text)}", ${color(b.color)}, 2); y += 60;`);
    case 'counter': return line(`snprintf(buffer, sizeof(buffer), "%s: %d", "${cstr(b.text)}", counter);`) + line(`oo::text(96, y, buffer, ${color(b.color)}, 3); y += 84;`);
    case 'add': return line(`counter += ${int(b.amount, -1000000, 1000000)};`);
    case 'light': return line(`oo::light(${rgb(b.color)});`);
    case 'rumble': return line(`oo::rumble(${int(b.strength, 0, 255)}, ${int(b.strength, 0, 255)}); rumbleFrames = ${Math.ceil(int(b.ms, 0, 10000) * 0.06)};`);
    case 'notify': return line(`oo::notify("${cstr(b.text)}");`);
    case 'log': return line(`puts("${cstr(b.text)}");`);
    case 'mkdir': return line(`sceKernelMkdir("/data/${fileName(b.name)}", 0777);`);
    case 'write': return line(`appendLine("/data/${fileName(b.name)}", "${cstr(b.text)}");`);
    case 'wait': return line(`sceKernelUsleep(${int(b.ms, 0, 60000) * 1000});`);
    case 'pressed':
    case 'held':
      return line(`if (oo::${b.type}(ORBIS_PAD_BUTTON_${BUTTONS.includes(b.button) ? b.button : 'CROSS'})) {`) + b.children.map((c) => code(c, `${pad}    `)).join('') + line('}');
    default: return '';
  }
}

export function blocksMain(program, title) {
  return `// Généré par l'atelier. Modifiable librement.
#include <stdio.h>
#include <orbis/libkernel.h>
#include "oo.h"

static int counter = 0;
static int rumbleFrames = 0;

static void appendLine(const char *path, const char *line)
{
    FILE *f = fopen(path, "a");
    if (!f) return;
    fprintf(f, "%s\\n", line);
    fclose(f);
}

int main(void)
{
    if (!oo::init()) for (;;) {}
    char buffer[128];
    (void)buffer;
    (void)appendLine;

${program.start.map((b) => code(b, '    ')).join('')}
    for (;;) {
        oo::update();
        if (rumbleFrames > 0 && --rumbleFrames == 0) oo::rumble(0, 0);
        oo::clear();
        oo::text(96, 60, "${cstr(title)}", oo::TEXT, 3);
        int y = 180;
        (void)y;

${program.loop.map((b) => code(b, '        ')).join('')}
        oo::present();
    }
}
`;
}

export const KINDS = ['blocks', 'pad', 'files', 'store'];
const BASE_LIBS = ['c', 'kernel', 'c++', 'SceVideoOut', 'ScePad', 'SceUserService', 'SceSystemService'];
const EXTRA_LIBS = { store: ['SceNet', 'SceSsl', 'SceHttp', 'SceSysmodule'] };

export const defaults = () => ({
  kind: 'blocks', name: 'myapp', title: 'My application', titleId: 'BREW12345',
  iconColor: '2f6fd6', iconImage: null, root: '/data', url: 'http://192.168.1.10:8000/catalog.txt',
  program: example(), files: [], edits: {},
});

// Fichiers du projet : [chemin relatif, contenu].
export function studioFiles(state, sources) {
  const p = project({ name: state.name, title: state.title, titleId: state.titleId, modules: [] });
  const fill = (s) => s.replaceAll('%TITLE%', () => cstr(state.title)).replaceAll('%ROOT%', () => cstr(state.root)).replaceAll('%URL%', () => cstr(state.url));
  const libs = [...BASE_LIBS, ...(EXTRA_LIBS[state.kind] || [])].map((l) => `-l${l}`).join(' ');
  const makefile = p.makefile(sources.makefile).replace(/^LIBS +:=.*$/m, `LIBS        := ${libs}`);
  const files = [
    [`${p.dir}/main.cpp`, state.kind === 'blocks' ? blocksMain(state.program, state.title) : fill(sources[state.kind])],
    [`${p.dir}/oo.h`, sources.ooH],
    [`${p.dir}/oo.cpp`, sources.ooCpp],
    [`${p.dir}/oo_font.h`, sources.font],
    ['Makefile', makefile],
    ['prepare.sh', prepareScript.replace('mkdir -p assets\n', `mkdir -p assets\n${iconScript}`)],
  ];
  if (state.kind === 'store') files.push(['catalog.example.txt', 'My homebrew|http://192.168.1.10:8000/myapp.pkg|myapp.pkg\nA text file|http://192.168.1.10:8000/readme.txt|readme.txt\n']);
  const taken = new Set(files.map(([path]) => path));
  const own = state.files.map((f) => [userPath(p.dir, f.name), f.content]).filter(([path]) => !taken.has(path) && taken.add(path));
  return { dir: p.dir, libs, files: [...files.map(([path, text]) => [path, state.edits[path] ?? text]), ...own] };
}

// Les sources vont avec le code ; le reste dans assets/misc (embarqué dans le paquet).
export const userPath = (dir, name) => (/\.(c|cpp|h|hpp)$/i.test(name) ? `${dir}/${fileName(name)}` : `assets/misc/${fileName(name)}`);

export const iconScript = '[ -f icon0.png ] && cp icon0.png sce_sys/icon0.png\n';

export const initialSim = () => ({ counter: 0, light: null, rumble: 0, strength: 0, notes: [] });

// Une image de simulation (dt en millisecondes). Les blocs « Attendre » sont ignorés.
export function step(program, state, held, pressed, dt = 1000 / 60) {
  const s = { ...state, notes: [...state.notes], rumble: Math.max(0, state.rumble - dt) };
  const screen = [];
  const run = (b) => {
    if (b.type === 'text') screen.push({ text: ascii(b.text), color: COLORS[b.color] });
    else if (b.type === 'counter') screen.push({ text: `${ascii(b.text)}: ${s.counter}`, color: COLORS[b.color], big: true });
    else if (b.type === 'add') s.counter += int(b.amount, -1000000, 1000000);
    else if (b.type === 'light') s.light = COLORS[b.color];
    else if (b.type === 'rumble') { s.rumble = int(b.ms, 0, 10000); s.strength = int(b.strength, 0, 255); }
    else if (b.type === 'notify') s.notes.push({ toast: ascii(b.text) });
    else if (b.type === 'log') s.notes.push(`log: ${ascii(b.text)}`);
    else if (b.type === 'mkdir') s.notes.push(`mkdir /data/${fileName(b.name)}`);
    else if (b.type === 'write') s.notes.push(`/data/${fileName(b.name)} += ${ascii(b.text)}`);
    else if (b.type === 'pressed' && pressed.has(b.button)) b.children.forEach(run);
    else if (b.type === 'held' && held.has(b.button)) b.children.forEach(run);
  };
  program.loop.forEach(run);
  return { state: s, screen };
}
export const boot = (program) => {
  const r = step({ loop: program.start }, initialSim(), new Set(), new Set());
  return r.state;
};
