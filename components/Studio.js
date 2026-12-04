'use client';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bell, Blocks, Circle, Download, FileCode, FilePen, FileText, Folder, FolderPlus, Gamepad2, GripVertical, Hand, Hash, Lightbulb, MousePointerClick, Plus, RotateCcw, Square, Store, Timer, Trash2, Triangle, Type, Vibrate, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BLOCKS, BUTTONS, COLORS, KINDS, boot, canDrop, defaults, edit, fileName, findBlock, insert, moveTo, newBlock, shift, step, studioFiles, userPath } from '@/lib/studio';
import { zip } from '@/lib/zip';

const ICONS = { text: Type, counter: Hash, add: Plus, pressed: MousePointerClick, held: Hand, light: Lightbulb, rumble: Vibrate, notify: Bell, log: FileText, mkdir: FolderPlus, write: FilePen, wait: Timer };
const KIND_ICONS = { blocks: Blocks, pad: Gamepad2, files: Folder, store: Store };
const PAD_ICONS = { CROSS: X, CIRCLE: Circle, SQUARE: Square, TRIANGLE: Triangle, UP: ArrowUp, DOWN: ArrowDown, LEFT: ArrowLeft, RIGHT: ArrowRight };
const KEY = 'oo-studio-v1';
const DRAG = 'application/x-oo-block';

export default function Studio({ s, t, sources, shots }) {
  const [state, setState] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [zone, setZone] = useState('loop');
  const [open, setOpen] = useState(null);
  const [name, setName] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved?.program?.loop && Array.isArray(saved.files)) setState({ ...defaults(), ...saved });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }, [state, ready]);

  const set = (patch) => setState((prev) => ({ ...prev, ...patch }));
  const setProgram = (fn) => setState((prev) => ({ ...prev, program: fn(prev.program) }));
  const built = studioFiles(state, sources);
  const current = built.files.find(([path]) => path === open) || built.files[0];
  const own = state.files.findIndex((f) => userPath(built.dir, f.name) === current[0]);

  const add = (type) => {
    const target = canDrop(type, zone) && (zone === 'start' || zone === 'loop' || findBlock(state.program, zone)) ? zone : BLOCKS[type].where.includes('loop') ? 'loop' : 'start';
    const block = newBlock(type);
    setProgram((p) => insert(p, target, block));
    if (block.children) setZone(block.id);
  };
  const drop = (target, index) => (e) => {
    const data = e.dataTransfer.getData(DRAG);
    if (!data) return;
    e.preventDefault();
    e.stopPropagation();
    const [kind, value] = data.split(':');
    setProgram((p) => (kind === 'new' ? insert(p, target, newBlock(value), index) : moveTo(p, value, target, index)));
  };
  const allow = (e) => { if (e.dataTransfer.types.includes(DRAG)) e.preventDefault(); };
  const dragData = (value) => (e) => { e.stopPropagation(); e.dataTransfer.setData(DRAG, value); };

  const field = (block, key) => {
    const change = (value) => setProgram((p) => edit(p, block.id, (b) => [{ ...b, [key]: value }]));
    const label = `${s[`b_${block.type}`]} (${key})`;
    if (key === 'button') return <select key={key} aria-label={label} value={block[key]} onChange={(e) => change(e.target.value)}>{BUTTONS.map((b) => <option key={b}>{b}</option>)}</select>;
    if (key === 'color') return <span key={key} className="swatches">{Object.entries(COLORS).map(([c, hex]) => <button type="button" key={c} aria-label={c} aria-pressed={block[key] === c} style={{ background: `#${hex}` }} onClick={() => change(c)} />)}</span>;
    const numeric = typeof BLOCKS[block.type].fields[key] === 'number';
    return <input key={key} aria-label={label} title={key} type={numeric ? 'number' : 'text'} className={numeric ? 'num' : ''} value={block[key]} maxLength="80" onChange={(e) => change(e.target.value)} />;
  };

  const list = (blocks, target) => (
    <div className={`zone${zone === target ? ' on' : ''}`} onDragOver={allow} onDrop={drop(target)} onClick={(e) => { e.stopPropagation(); setZone(target); }}>
      {blocks.map((b, i) => (
        <div key={b.id} className="block" onDragOver={allow} onDrop={drop(target, i)}>
          <div className="row">
            <span className="grip" draggable onDragStart={dragData(`move:${b.id}`)} aria-hidden="true"><GripVertical /></span>
            <BlockIcon type={b.type} />
            <b>{s[`b_${b.type}`]}</b>
            {Object.keys(BLOCKS[b.type].fields).map((key) => field(b, key))}
            <span className="tools">
              <button type="button" aria-label={s.up} onClick={() => setProgram((p) => shift(p, b.id, -1))}><ArrowUp aria-hidden="true" /></button>
              <button type="button" aria-label={s.down} onClick={() => setProgram((p) => shift(p, b.id, 1))}><ArrowDown aria-hidden="true" /></button>
              <button type="button" aria-label={s.remove} onClick={() => setProgram((p) => edit(p, b.id, () => []))}><Trash2 aria-hidden="true" /></button>
            </span>
          </div>
          {b.children && list(b.children, b.id)}
        </div>
      ))}
      {!blocks.length && <p className="empty">{s.inside}</p>}
    </div>
  );

  const createFile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const clean = fileName(name.trim());
    const path = userPath(built.dir, clean);
    if (!built.files.some(([p]) => p === path)) set({ files: [...state.files, { name: clean, content: '' }] });
    setOpen(path);
    setName('');
  };
  const write = (text) => {
    if (own >= 0) set({ files: state.files.map((f, i) => (i === own ? { ...f, content: text } : f)) });
    else set({ edits: { ...state.edits, [current[0]]: text } });
  };
  const download = () => {
    const url = URL.createObjectURL(zip(built.files.map(([path, text]) => [`${built.dir}/${path}`, text])));
    Object.assign(document.createElement('a'), { href: url, download: `${built.dir}.zip` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className="kinds" role="group">
        {KINDS.map((k) => (
          <button type="button" key={k} aria-pressed={state.kind === k} onClick={() => set({ kind: k, edits: {} })}>
            <KindIcon kind={k} /><b>{s[`k_${k}`]}</b>
          </button>
        ))}
      </div>

      <p className="kindnote">{s[`d_${state.kind}`]}</p>

      <div className="form">
        <label>{t.projFolder}<input value={state.name} onChange={(e) => set({ name: e.target.value, edits: {} })} spellCheck="false" /></label>
        <label>{t.projTitle}<input value={state.title} onChange={(e) => set({ title: e.target.value })} maxLength="60" /></label>
        <label>Title ID<input value={state.titleId} onChange={(e) => set({ titleId: e.target.value.toUpperCase() })} maxLength="9" spellCheck="false" /></label>
        {state.kind === 'files' && <label>{s.root}<input value={state.root} onChange={(e) => set({ root: e.target.value })} spellCheck="false" /></label>}
        {state.kind === 'store' && <label>{s.url}<input value={state.url} onChange={(e) => set({ url: e.target.value })} spellCheck="false" /></label>}
      </div>
      {!/^[A-Z]{4}\d{5}$/.test(state.titleId) && <p className="meta">{t.projBadId}</p>}

      {state.kind === 'blocks' ? (
        <>
          <h2>{s.palette}</h2>
          <div className="palette">
            {Object.keys(BLOCKS).map((type) => <button type="button" key={type} draggable onDragStart={dragData(`new:${type}`)} onClick={() => add(type)}><BlockIcon type={type} />{s[`b_${type}`]}</button>)}
          </div>
          <p className="meta">{s.target}</p>
          <div className="workbench">
            <div>
              <h3>{s.start}</h3>
              {list(state.program.start, 'start')}
              <h3>{s.loop}</h3>
              {list(state.program.loop, 'loop')}
            </div>
            {ready && <Preview s={s} program={state.program} title={state.title} />}
          </div>
        </>
      ) : (
        <figure className="shot">
          <img src={shots[state.kind]} alt={s[`k_${state.kind}`]} width="960" height="540" />
          <figcaption>{s.shotNote}</figcaption>
        </figure>
      )}

      <h2>{s.files}</h2>
      <div className="editor">
        <div>
          <ul>
            {built.files.map(([path]) => <li key={path}><button type="button" aria-current={path === current[0]} onClick={() => setOpen(path)}><FileCode aria-hidden="true" />{path}{state.edits[path] != null ? ' *' : ''}</button></li>)}
          </ul>
          <form onSubmit={createFile}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={s.newFile} aria-label={s.newFile} />
            <button type="submit"><Plus aria-hidden="true" />{s.create}</button>
          </form>
        </div>
        <div>
          <textarea value={current[1]} onChange={(e) => write(e.target.value)} aria-label={current[0]} spellCheck="false" rows="20" wrap="off" />
          {current[0].startsWith('assets/') && <p className="meta">{s.assetHint}{current[0]}</p>}
          {state.edits[current[0]] != null && <p className="meta">{s.edited} <button type="button" onClick={() => { const edits = { ...state.edits }; delete edits[current[0]]; set({ edits }); }}>{s.revert}</button></p>}
          {own >= 0 && <button type="button" onClick={() => { set({ files: state.files.filter((_, i) => i !== own) }); setOpen(null); }}>{s.remove}</button>}
        </div>
      </div>

      <div className="finish">
        <button type="button" className="primary" onClick={download}><Download aria-hidden="true" />{t.projDownload} {built.dir}.zip</button>
        <button type="button" onClick={() => { if (window.confirm(s.confirmReset)) { setState(defaults()); setOpen(null); setZone('loop'); } }}><RotateCcw aria-hidden="true" />{s.reset}</button>
      </div>
      <figure className="code"><figcaption><span>terminal</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{`unzip ${built.dir}.zip\ncd ${built.dir}\nsh prepare.sh\nmake`}</code></pre></figure>
      <p className="meta">{t.projNote} {s.saved}</p>
    </>
  );
}

function Preview({ s, program, title }) {
  const sim = useRef(null);
  const held = useRef(new Set());
  const pressed = useRef(new Set());
  const [view, setView] = useState({ screen: [], state: { notes: [], rumble: 0, light: null } });
  const latest = useRef(program);
  latest.current = program;
  const restart = () => { sim.current = boot(latest.current); };

  useEffect(() => {
    restart();
    const timer = setInterval(() => {
      const r = step(latest.current, sim.current, held.current, pressed.current);
      sim.current = r.state;
      pressed.current = new Set();
      setView(r);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const press = (b) => { held.current.add(b); pressed.current.add(b); };
  const release = (b) => held.current.delete(b);

  return (
    <div className="preview">
      <h3>{s.preview}</h3>
      <div className={`screen${view.state.rumble ? ' buzz' : ''}`}>
        <strong>{title}</strong>
        {view.screen.map((l, i) => <div key={i} className={l.big ? 'big' : ''} style={{ color: `#${l.color}` }}>{l.text}</div>)}
        <ul>{view.state.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      </div>
      <div className="lightbar" style={{ background: view.state.light ? `#${view.state.light}` : 'transparent' }} />
      <div className="vpad">
        {BUTTONS.map((b) => {
          const Icon = PAD_ICONS[b];
          return (
          <button type="button" key={b} className={`pb-${b}`} aria-label={b} onPointerDown={() => press(b)} onPointerUp={() => release(b)} onPointerLeave={() => release(b)} onPointerCancel={() => release(b)}
            onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) press(b); }} onKeyUp={() => release(b)}>{Icon ? <Icon aria-hidden="true" /> : b}</button>
          );
        })}
      </div>
      <button type="button" onClick={restart}><RotateCcw aria-hidden="true" />{s.restart}</button>
      <p className="meta">{s.previewNote}</p>
    </div>
  );
}

function BlockIcon({ type }) {
  const Icon = ICONS[type];
  return <Icon className={`ico g-${BLOCKS[type].group}`} aria-hidden="true" />;
}

function KindIcon({ kind }) {
  const Icon = KIND_ICONS[kind];
  return <Icon aria-hidden="true" />;
}
