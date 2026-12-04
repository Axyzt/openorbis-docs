// Aperçu console : portage fidèle de content/studio/{oo,pad,files,store}.cpp (mêmes coordonnées, même police).
import { ascii, step, boot, COLORS } from './studio.js';

export const C = { BG: '#0f1420', PANEL: '#1b2436', TEXT: '#e8edf7', MUTED: '#8793a8', ACCENT: '#5a9cff', OK: '#46c98b' };

export const parseFont = (header) => (header.slice(header.indexOf('= {') + 3).match(/\{[\d,]+\}/g) || []).map((g) => g.slice(1, -1).split(',').map(Number));

export function graphics(ctx, font) {
  const rect = (x, y, w, h, color) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
  return {
    rect,
    clear: (color = C.BG) => rect(0, 0, 1920, 1080, color),
    text(x, y, s, color = C.TEXT, scale = 2) {
      ctx.fillStyle = color;
      for (const ch of ascii(s)) {
        const glyph = font[ch.charCodeAt(0) - 32] || font[31];
        for (let row = 0; row < 24; row++) {
          for (let col = 0; col < 12; col++) if (glyph[row] & (1 << col)) ctx.fillRect(x + col * scale, y + row * scale, scale, scale);
        }
        x += 12 * scale;
      }
    },
  };
}

const PAD_NAMES = ['CROSS', 'CIRCLE', 'SQUARE', 'TRIANGLE', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'L1', 'R1', 'L2', 'R2', 'L3', 'R3', 'OPTIONS', 'TOUCHPAD'];
const PAD_COLORS = ['#0000ff', '#ff0000', '#00ff00', '#ff00ff', '#ffa000'];
const signed = (v) => `${v < 0 ? '' : '+'}${v}`.padStart(4);

function padApp(state) {
  let deadzone = 15;
  let color = 0;
  return (input, g, io) => {
    if (input.pressed.has('UP') && deadzone < 60) deadzone += 5;
    if (input.pressed.has('DOWN') && deadzone > 5) deadzone -= 5;
    if (input.pressed.has('OPTIONS')) color = (color + 1) % 5;
    io.light = PAD_COLORS[color];
    io.rumble = [input.l2, input.r2];

    g.clear();
    g.text(96, 60, state.title, C.TEXT, 3);
    g.text(96, 150, 'L2/R2: vibration   UP/DOWN: dead zone   OPTIONS: light bar', C.MUTED);
    PAD_NAMES.forEach((name, i) => {
      const x = 96 + (i % 4) * 220;
      const y = 240 + Math.floor(i / 4) * 90;
      const on = input.held.has(name);
      g.rect(x, y, 200, 70, on ? C.ACCENT : C.PANEL);
      g.text(x + 12, y + 12, name, on ? C.BG : C.MUTED);
    });
    [[1020, 'L', input.left], [1440, 'R', input.right]].forEach(([x, name, [sx, sy]]) => {
      const dx = sx - 128;
      const dy = sy - 128;
      const outside = Math.abs(dx) > deadzone || Math.abs(dy) > deadzone;
      const half = Math.trunc((deadzone * 3) / 2);
      g.rect(x, 240, 384, 384, C.PANEL);
      g.rect(x + 192 - half, 432 - half, deadzone * 3, deadzone * 3, '#2c3a56');
      g.rect(x + Math.trunc((sx * 3) / 2) - 12, 240 + Math.trunc((sy * 3) / 2) - 12, 24, 24, outside ? C.OK : C.ACCENT);
      g.text(x, 640, `${name}  x${signed(dx)} y${signed(dy)}`, C.TEXT);
    });
    g.text(1020, 720, `Dead zone: ${deadzone} (green = outside)`, C.TEXT);
    [[700, 'L2', input.l2], [770, 'R2', input.r2]].forEach(([y, name, v]) => {
      g.text(96, y, name, C.TEXT);
      g.rect(176, y + 8, 512, 32, C.PANEL);
      g.rect(176, y + 8, v * 2, 32, C.ACCENT);
    });
  };
}

// Contenu d'exemple : le navigateur ne voit pas les fichiers de ta console.
function demoTree(root) {
  const tree = new Map([
    [root, [['homebrew', true], ['saves', true], ['config.ini', false], ['notes.txt', false]]],
    [`${root}/homebrew`, [['readme.txt', false]]],
    [`${root}/saves`, []],
  ]);
  const text = { 'config.ini': ['[video]', 'safe_area=1', '', '[audio]', 'volume=80'], 'notes.txt': ['Sample file shown by the preview.', 'On the console you see your own files.'], 'readme.txt': ['Put your homebrew files here.'] };
  return { tree, text };
}

function filesApp(state) {
  const root = ascii(state.root) || '/data';
  const { tree, text } = demoTree(root);
  let path = root;
  let selected = 0;
  let view = null;
  let status = '';
  let entries = [];
  const join = (n) => (path === '/' ? `/${n}` : `${path}/${n}`);
  const load = () => {
    // les dossiers au-dessus de la racine de démo ne contiennent que le chemin qui y mène
    let list = tree.get(path);
    if (!list) {
      const prefix = path === '/' ? '/' : `${path}/`;
      list = root.startsWith(prefix) ? [[root.slice(prefix.length).split('/')[0], true]] : [];
    }
    entries = [...list].sort((a, b) => (a[1] !== b[1] ? (a[1] ? -1 : 1) : a[0] < b[0] ? -1 : 1));
    status = `${entries.length} item(s)`;
  };
  load();
  return (input, g) => {
    const p = input.pressed;
    if (view) {
      if (p.has('CIRCLE')) view = null;
    } else {
      if (p.has('UP') && selected > 0) selected--;
      if (p.has('DOWN') && selected < entries.length - 1) selected++;
      if (p.has('CROSS') && entries.length) {
        const [name, dir] = entries[selected];
        if (dir) { path = join(name); selected = 0; load(); } else view = text[name] || ['(empty file)'];
      }
      if (p.has('CIRCLE') && path !== '/') {
        path = path.slice(0, path.lastIndexOf('/')) || '/';
        selected = 0;
        load();
      }
      if (p.has('TRIANGLE')) {
        const list = tree.get(path) || [];
        let i = 1;
        while (list.some(([n]) => n === `folder${i}`)) i++;
        if (i < 100) { tree.set(path, [...list, [`folder${i}`, true]]); tree.set(join(`folder${i}`), []); load(); }
      }
    }
    g.clear();
    g.text(96, 60, state.title, C.TEXT, 3);
    g.text(96, 150, path, C.ACCENT);
    if (view) {
      view.forEach((line, i) => g.text(96, 220 + i * 48, line));
      g.text(96, 1000, 'CIRCLE: back', C.MUTED);
      return;
    }
    const first = selected < 13 ? 0 : selected - 12;
    entries.slice(first, first + 13).forEach(([name, dir], i) => {
      const y = 210 + i * 56;
      if (first + i === selected) g.rect(80, y - 4, 1760, 54, C.PANEL);
      g.text(96, y, name.slice(0, 60) + (dir ? '/' : ''), dir ? C.ACCENT : C.TEXT);
    });
    g.text(96, 950, status, C.MUTED);
    g.text(96, 1000, 'CROSS: open   CIRCLE: up   TRIANGLE: new folder', C.MUTED);
  };
}

export function parseCatalog(body) {
  return body.split('\n').flatMap((raw) => {
    const line = raw.replace(/\r$/, '');
    const a = line.indexOf('|');
    const b = line.indexOf('|', a + 1);
    if (a < 0 || b < 0) return [];
    const file = line.slice(b + 1);
    if (!file || file[0] === '.' || /[/\\]/.test(file)) return [];
    return [{ name: line.slice(0, a), file }];
  });
}

function storeApp(state, { catalog }) {
  let items = parseCatalog(catalog);
  let selected = 0;
  let status = `${items.length} file(s)`;
  let busy = 0;
  return (input, g, io) => {
    const p = input.pressed;
    if (busy > 0) {
      busy--;
      if (!busy) { status = `Saved to /data/${items[selected].file}`; io.notify(status); }
    } else {
      if (p.has('UP') && selected > 0) selected--;
      if (p.has('DOWN') && selected < items.length - 1) selected++;
      if (p.has('TRIANGLE')) { selected = 0; items = parseCatalog(catalog); status = `${items.length} file(s)`; }
      if (p.has('CROSS') && selected < items.length) { status = `Downloading ${items[selected].file}...`; busy = 75; }
    }
    g.clear();
    g.text(96, 60, state.title, C.TEXT, 3);
    const first = selected < 11 ? 0 : selected - 10;
    items.slice(first, first + 11).forEach((item, i) => {
      const y = 200 + i * 66;
      if (first + i === selected) g.rect(80, y - 8, 1760, 64, C.PANEL);
      g.text(96, y, item.name.slice(0, 70), first + i === selected ? C.ACCENT : C.TEXT);
    });
    g.text(96, 950, status, C.MUTED);
    g.text(96, 1000, 'CROSS: download   TRIANGLE: reload', C.MUTED);
  };
}

function blocksApp(state) {
  let sim = boot(state.program);
  let started = false;
  return (input, g, io) => {
    if (!started) { started = true; sim.notes.forEach((n) => io.record(n)); }
    const r = step(state.program, { ...sim, notes: [] }, input.held, input.pressed, 1000 / 60);
    sim = r.state;
    sim.notes.forEach((n) => io.record(n));
    io.light = sim.light ? `#${sim.light}` : null;
    io.rumble = sim.rumble > 0 ? [sim.strength, sim.strength] : [0, 0];
    g.clear();
    g.text(96, 60, state.title, C.TEXT, 3);
    let y = 180;
    for (const line of r.screen) {
      g.text(96, y, line.text, `#${line.color || COLORS.white}`, line.big ? 3 : 2);
      y += line.big ? 84 : 60;
    }
  };
}

export const createApp = (state, extra) => ({ pad: padApp, files: filesApp, store: storeApp, blocks: blocksApp })[state.kind](state, extra);
