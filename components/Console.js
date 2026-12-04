'use client';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Circle, Gamepad2, Maximize, Power, RotateCcw, Square, Triangle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createApp, graphics } from '@/lib/sim';
import { drawIcon } from '@/lib/icon';

const KEYS = { ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT', Enter: 'CROSS', ' ': 'CROSS', Backspace: 'CIRCLE', c: 'CIRCLE', s: 'SQUARE', t: 'TRIANGLE', o: 'OPTIONS', q: 'L1', e: 'R1', a: 'L2', d: 'R2' };
// disposition « standard » de l'API Gamepad
const GAMEPAD = ['CROSS', 'CIRCLE', 'SQUARE', 'TRIANGLE', 'L1', 'R1', 'L2', 'R2', null, 'OPTIONS', 'L3', 'R3', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'HOME', 'TOUCHPAD'];
const ICONS = { CROSS: X, CIRCLE: Circle, SQUARE: Square, TRIANGLE: Triangle, UP: ArrowUp, DOWN: ArrowDown, LEFT: ArrowLeft, RIGHT: ArrowRight };
const BASE = ['L2', 'R2', 'L1', 'R1', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'TRIANGLE', 'CROSS', 'SQUARE', 'CIRCLE', 'OPTIONS'];
const SANS = "'Geist Sans', system-ui, sans-serif";

function drawHome(ctx, icon, state) {
  ctx.fillStyle = '#10141c';
  ctx.fillRect(0, 0, 1920, 1080);
  const box = (x, y, size, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, size, size, 18); ctx.fill(); };
  ctx.drawImage(icon, 160, 300, 360, 360);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 6;
  ctx.strokeRect(151, 291, 378, 378);
  for (let i = 0; i < 5; i++) box(566 + i * 266, 420, 240, '#1c212c');
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#fff';
  ctx.font = `600 60px ${SANS}`;
  ctx.fillText(state.title || 'Application', 160, 764, 1600);
  ctx.fillStyle = '#8b93a3';
  ctx.font = `400 34px ${SANS}`;
  ctx.fillText(`${/^[A-Z]{4}\d{5}$/.test(state.titleId) ? state.titleId : 'BREW12345'}   1.00`, 160, 822);
}

export default function Console({ s, state, font, catalog }) {
  const canvas = useRef(null);
  const frame = useRef(null);
  const box = useRef(null);
  const icon = useRef(null);
  const app = useRef(null);
  const phase = useRef({ name: 'home', at: 0 });
  const held = useRef(new Set());
  const taps = useRef(new Set());
  const previous = useRef(new Set());
  const sticks = useRef({ L: [128, 128], R: [128, 128] });
  const latest = useRef({ state, catalog });
  latest.current = { state, catalog };
  const [ui, setUi] = useState({ phase: 'home', light: null, rumble: false, toast: '', journal: [], gamepad: false, screen: '' });

  const go = (name) => {
    phase.current = { name, at: 0 };
    app.current = null;
    setUi((u) => ({ ...u, phase: name, light: null, rumble: false, toast: '', journal: [], screen: '' }));
  };

  useEffect(() => {
    if (!icon.current) icon.current = document.createElement('canvas');
    const { title, iconColor, iconImage } = state;
    const draw = (image) => drawIcon(icon.current, { title, color: iconColor, image });
    document.fonts.load(`600 200px ${SANS}`).finally(() => {
      if (!iconImage) return draw(null);
      const img = new Image();
      img.onload = () => draw(img);
      img.src = iconImage;
    });
  }, [state.title, state.iconColor, state.iconImage]);

  // un changement de projet relance l'application
  const signature = JSON.stringify([state.kind, state.program, state.title, state.root, catalog]);
  useEffect(() => { app.current = null; }, [signature]);

  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    const base = graphics(ctx, font);
    let lines = [];
    const g = { ...base, clear: (c) => { lines = []; base.clear(c); }, text: (x, y, str, color, scale) => { lines.push(str); base.text(x, y, str, color, scale); } };
    let toastLeft = 0;
    let buzzing = false;
    let last = 0;
    let raf;
    const shown = { light: null, rumble: false, toast: '', screen: '', gamepad: false };
    let journal = [];

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 15) return;
      last = now;
      const pad = [...(navigator.getGamepads?.() || [])].find((p) => p && p.mapping === 'standard');
      const down = new Set([...held.current, ...taps.current]);
      let left = sticks.current.L;
      let right = sticks.current.R;
      let l2 = down.has('L2') ? 255 : 0;
      let r2 = down.has('R2') ? 255 : 0;
      if (pad) {
        pad.buttons.forEach((b, i) => { if (b.pressed && GAMEPAD[i]) down.add(GAMEPAD[i]); });
        const axis = (v) => Math.max(0, Math.min(255, Math.round(128 + v * 127)));
        if (Math.abs(pad.axes[0]) + Math.abs(pad.axes[1]) > 0.02) left = [axis(pad.axes[0]), axis(pad.axes[1])];
        if (Math.abs(pad.axes[2]) + Math.abs(pad.axes[3]) > 0.02) right = [axis(pad.axes[2]), axis(pad.axes[3])];
        l2 = Math.max(l2, Math.round(pad.buttons[6].value * 255));
        r2 = Math.max(r2, Math.round(pad.buttons[7].value * 255));
      }
      const pressed = new Set([...down].filter((b) => !previous.current.has(b)));
      previous.current = down;
      taps.current = new Set();

      const p = phase.current;
      const { state: st, catalog: cat } = latest.current;
      let toast = null;
      const io = { light: null, rumble: [0, 0], notify: (m) => { toast = m; }, record: (n) => { if (n.toast != null) toast = n.toast; else journal = [...journal, n].slice(-4); } };
      if (pressed.has('HOME')) return go('home');
      if (p.name === 'home') {
        journal = [];
        toastLeft = 0;
        lines = [];
        if (icon.current) drawHome(ctx, icon.current, st);
        if (pressed.has('CROSS')) { phase.current = { name: 'boot', at: 0 }; setUi((u) => ({ ...u, phase: 'boot' })); }
      } else if (p.name === 'boot') {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, 1920, 1080);
        ctx.drawImage(icon.current, 780, 360, 360, 360);
        if (++p.at > 70) { phase.current = { name: 'app', at: 0 }; setUi((u) => ({ ...u, phase: 'app' })); }
      } else {
        if (!app.current) { app.current = createApp(st, { catalog: cat }); journal = []; }
        app.current({ held: down, pressed, left, right, l2, r2 }, g, io);
      }

      if (toast != null) { shown.toast = toast; toastLeft = 240; }
      else if (toastLeft > 0 && --toastLeft === 0) shown.toast = '';
      if (toastLeft === 0) shown.toast = '';
      const buzz = io.rumble[0] + io.rumble[1] > 0;
      if (pad?.vibrationActuator && (buzz || buzzing)) {
        pad.vibrationActuator.playEffect?.('dual-rumble', { duration: 60, strongMagnitude: io.rumble[0] / 255, weakMagnitude: io.rumble[1] / 255 }).catch(() => {});
      }
      buzzing = buzz;
      const next = { light: io.light, rumble: buzz, toast: shown.toast, screen: lines.join('\n'), gamepad: Boolean(pad), journal };
      setUi((u) => (Object.keys(next).every((k) => u[k] === next[k]) ? u : { ...u, ...next }));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [font]);

  const press = (b) => { held.current.add(b); taps.current.add(b); };
  const release = (b) => held.current.delete(b);
  const onKey = (down) => (e) => {
    const b = KEYS[e.key] || KEYS[e.key.toLowerCase()];
    if (e.key === 'Escape' && down) return go('home');
    if (!b || e.ctrlKey || e.metaKey) return;
    // sur un bouton de la fausse manette, Entrée et Espace pressent ce bouton
    const own = e.target.dataset?.pad;
    const key = own && (e.key === 'Enter' || e.key === ' ') ? own : b;
    e.preventDefault();
    if (down) { if (!e.repeat) press(key); } else release(key);
  };

  const button = (b) => {
    const Icon = ICONS[b];
    return (
      <button type="button" key={b} data-pad={b} className={`pb-${b}`} aria-label={b}
        onPointerDown={() => { press(b); frame.current.focus({ preventScroll: true }); }} onPointerUp={() => release(b)} onPointerLeave={() => release(b)} onPointerCancel={() => release(b)}>
        {Icon ? <Icon aria-hidden="true" /> : b}
      </button>
    );
  };

  return (
    <div className="console" ref={box} onKeyDown={onKey(true)} onKeyUp={onKey(false)}>
      <div className={`tv${ui.rumble ? ' buzz' : ''}`}>
        <div className="glass" ref={frame} tabIndex="0" role="application" aria-label={s.preview} data-phase={ui.phase} data-screen={ui.screen}
          onClick={() => { if (phase.current.name === 'home') { taps.current.add('CROSS'); frame.current.focus(); } }}>
          <canvas ref={canvas} width="1920" height="1080" />
          {ui.toast && <p className="toast">{ui.toast}</p>}
          {ui.phase === 'home' && <p className="hint">{s.launch}</p>}
        </div>
      </div>
      <div className="remote">
        <button type="button" onClick={() => go('home')}><Power aria-hidden="true" />{s.home}</button>
        <button type="button" onClick={() => { app.current = null; go('app'); }}><RotateCcw aria-hidden="true" />{s.restart}</button>
        <button type="button" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current.requestFullscreen?.())}><Maximize aria-hidden="true" />{s.full}</button>
        <span className={ui.gamepad ? 'on' : ''}><Gamepad2 aria-hidden="true" />{ui.gamepad ? s.gamepadOn : s.gamepadOff}</span>
      </div>
      <div className="controller">
        <div className="lightbar" style={{ background: ui.light || undefined }} />
        <div className="vpad">{BASE.map(button)}</div>
        {state.kind === 'pad' && (
          <div className="extra">
            <Stick name="L" onMove={(v) => { sticks.current.L = v; }} />
            {['L3', 'TOUCHPAD', 'R3'].map(button)}
            <Stick name="R" onMove={(v) => { sticks.current.R = v; }} />
          </div>
        )}
      </div>
      {ui.journal.length > 0 && <ul className="journal" aria-label={s.journal}>{ui.journal.map((n, i) => <li key={i}>{n}</li>)}</ul>}
      <p className="meta">{s.keys}</p>
      <p className="meta">{s.previewNote}</p>
    </div>
  );
}

function Stick({ name, onMove }) {
  const [at, setAt] = useState([128, 128]);
  const move = (v) => { setAt(v); onMove(v); };
  const drag = (e) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = e.currentTarget.getBoundingClientRect();
    const to = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
    move([to((e.clientX - r.left) / r.width), to((e.clientY - r.top) / r.height)]);
  };
  return (
    <div className="stick" aria-label={`Stick ${name}`} onPointerDown={drag} onPointerMove={drag} onPointerUp={() => move([128, 128])} onPointerCancel={() => move([128, 128])}>
      <i style={{ left: `${(at[0] / 255) * 100}%`, top: `${(at[1] / 255) * 100}%` }} />
    </div>
  );
}
