// The Midnight Bakery — a spot-the-difference game in six counters.
// Click a difference on either panel. Magnifier lens (M), limited hints (H),
// streak scoring, a running clock, and full keyboard play (arrows + Enter).
// Everything is drawn procedurally on one canvas; no network, no assets.

import { drawObject } from './objects.js';
import { SCENES, PANEL_W, PANEL_H, TOTAL_DIFFS, panelObjects, diffSpot } from './scenes.js';

const W = 1280, H = 800;
const PANEL_Y = 120;
const PANEL_X = [16, 648];
const SHORT = ['Bread Shelf', 'Cake Case', 'Oven Corner', 'Candy Jars', 'Menu & Till', "Cat's Nook"];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  scene: 0,
  found: SCENES.map(() => new Set()),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hints: 3,
  mistakes: 0,
  startedAt: performance.now(),
  elapsedBase: 0,
  finished: false,
  counterClear: false,
  magnifier: true,
  mouse: null,          // {x, y, side} in canvas coords
  crosshair: null,      // {x, y} in panel coords, keyboard play
  hintSpot: null,       // {x, y, r, at}
  wrongAt: null,        // {x, y, side, at}
  sparks: [],
  message: '',
  messageAt: 0,
  shot: false,
  shotTime: 0,
};

function scene() { return SCENES[state.scene]; }
function foundHere() { return state.found[state.scene]; }
function leftHere() { return scene().diffs.length - foundHere().size; }
function totalFound() { return state.found.reduce((n, s) => n + s.size, 0); }
function elapsed() {
  if (state.shot) return state.shotTime;
  return state.elapsedBase + (performance.now() - state.startedAt) / 1000;
}
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ---------- sound (tiny WebAudio blips, created on first gesture) ----------
let audio = null;
function blip(freq, dur = 0.12, type = 'sine', gain = 0.06) {
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime;
    const osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(audio.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is optional */ }
}

// ---------- scene painting ----------
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function paintRoom(c, sc) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, sc.wall[0]);
  g.addColorStop(1, sc.wall[1]);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  // wallpaper pinstripes + dots
  c.fillStyle = 'rgba(146,96,52,0.10)';
  for (let x = 18; x < PANEL_W; x += 36) c.fillRect(x, 0, 7, sc.counterY);
  c.fillStyle = 'rgba(146,96,52,0.16)';
  for (let x = 36; x < PANEL_W; x += 72) {
    for (let y = 26; y < sc.counterY - 10; y += 64) {
      c.beginPath(); c.arc(x + ((y / 64) % 2) * 18, y, 3, 0, Math.PI * 2); c.fill();
    }
  }
  // warm lamplight pool
  const glow = c.createRadialGradient(PANEL_W / 2, 150, 40, PANEL_W / 2, 220, 520);
  glow.addColorStop(0, 'rgba(255,214,140,0.35)');
  glow.addColorStop(1, 'rgba(255,214,140,0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  // shelves
  for (const y of sc.shelves) {
    c.fillStyle = 'rgba(70,40,18,0.25)';
    c.fillRect(14, y + 12, PANEL_W - 28, 10);
    c.fillStyle = sc.shelf;
    rr(c, 10, y, PANEL_W - 20, 13, 4); c.fill();
    c.fillStyle = 'rgba(255,232,190,0.35)';
    c.fillRect(10, y, PANEL_W - 20, 4);
    c.fillStyle = '#5d3a22';
    for (const bx of [54, PANEL_W / 2, PANEL_W - 54]) {
      c.beginPath();
      c.moveTo(bx - 9, y + 13); c.lineTo(bx + 9, y + 13); c.lineTo(bx, y + 34);
      c.closePath(); c.fill();
    }
  }
  if (sc.floor) {
    // floorboards for the cat's nook
    c.fillStyle = '#8a5a34';
    c.fillRect(0, sc.counterY, PANEL_W, PANEL_H - sc.counterY);
    c.strokeStyle = 'rgba(70,40,18,0.5)';
    c.lineWidth = 3;
    for (let x = 0; x <= PANEL_W; x += 88) {
      c.beginPath(); c.moveTo(x, sc.counterY); c.lineTo(x - 26, PANEL_H); c.stroke();
    }
    c.fillStyle = 'rgba(255,232,190,0.28)';
    c.fillRect(0, sc.counterY, PANEL_W, 5);
    c.fillStyle = sc.wainscot;
    c.fillRect(0, sc.counterY - 16, PANEL_W, 16);
  } else {
    // counter: slab + panelled front
    c.fillStyle = '#6d4426';
    c.fillRect(0, sc.counterY, PANEL_W, PANEL_H - sc.counterY);
    c.fillStyle = '#96603a';
    rr(c, -4, sc.counterY - 6, PANEL_W + 8, 18, 5); c.fill();
    c.fillStyle = 'rgba(255,232,190,0.4)';
    c.fillRect(0, sc.counterY - 6, PANEL_W, 5);
    for (let i = 0; i < 4; i++) {
      const x = 26 + i * 152;
      c.strokeStyle = 'rgba(52,30,14,0.65)';
      c.lineWidth = 4;
      rr(c, x, sc.counterY + 26, 128, PANEL_H - sc.counterY - 44, 8); c.stroke();
      c.fillStyle = '#c9a15e';
      c.beginPath(); c.arc(x + 64, sc.counterY + 40, 6, 0, Math.PI * 2); c.fill();
    }
  }
}

function paintMarkers(c, sc, now) {
  for (const i of foundHere()) {
    const spot = diffSpot(sc, sc.diffs[i]);
    c.strokeStyle = '#f2b01e';
    c.lineWidth = 5;
    c.beginPath(); c.arc(spot.x, spot.y, spot.r * 0.78, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,246,220,0.9)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(spot.x, spot.y, spot.r * 0.78 + 5, 0, Math.PI * 2); c.stroke();
    // tick badge
    const bx = spot.x + spot.r * 0.62, by = spot.y - spot.r * 0.62;
    c.fillStyle = '#3e8e4f';
    c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff6dc'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(bx - 6, by + 0.5); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 6.5, by - 5);
    c.stroke();
  }
  if (state.hintSpot) {
    const age = state.shot ? 0.45 : ((now - state.hintSpot.at) / 900) % 1;
    for (let k = 0; k < 2; k++) {
      const t = (age + k * 0.5) % 1;
      c.strokeStyle = `rgba(30,110,190,${0.95 * (1 - t * 0.7)})`;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(state.hintSpot.x, state.hintSpot.y, 26 + t * 46, 0, Math.PI * 2);
      c.stroke();
    }
    c.fillStyle = '#3e8ec8';
    c.beginPath(); c.arc(state.hintSpot.x, state.hintSpot.y, 7, 0, Math.PI * 2); c.fill();
  }
}

function paintPanel(c, side, now) {
  const sc = scene();
  const ox = PANEL_X[side];
  c.save();
  // wooden frame
  c.fillStyle = '#4a2e18';
  rr(c, ox - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 14); c.fill();
  c.fillStyle = '#6d4426';
  rr(c, ox - 3, PANEL_Y - 3, PANEL_W + 6, PANEL_H + 6, 11); c.fill();
  c.beginPath();
  rr(c, ox, PANEL_Y, PANEL_W, PANEL_H, 8);
  c.clip();
  c.translate(ox, PANEL_Y);
  paintRoom(c, sc);
  for (const obj of panelObjects(sc, side)) drawObject(c, obj);
  paintMarkers(c, sc, now);
  if (state.crosshair) {
    const { x, y } = state.crosshair;
    c.strokeStyle = '#b8433a'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2); c.stroke();
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
      c.beginPath();
      c.moveTo(x + dx * 0.75, y + dy * 0.75);
      c.lineTo(x + dx, y + dy);
      c.stroke();
    }
  }
  c.restore();
  // panel tag
  const label = side === 0 ? 'ORIGINAL' : 'THE COPY — spot the changes';
  c.font = 'bold 15px Georgia, serif';
  const tw = c.measureText(label).width + 26;
  c.fillStyle = side === 0 ? '#3e6d5a' : '#b8433a';
  rr(c, ox + 14, PANEL_Y + 12, tw, 28, 14); c.fill();
  c.fillStyle = '#fdf6e3';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillText(label, ox + 27, PANEL_Y + 27);
}

function paintMagnifier(c, now) {
  if (!state.magnifier || !state.mouse) return;
  const { x, y, side } = state.mouse;
  const R = 96, Z = 1.9;
  const sc = scene();
  c.save();
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.clip();
  c.translate(x, y);
  c.scale(Z, Z);
  c.translate(-x, -y);
  c.save();
  c.translate(PANEL_X[side], PANEL_Y);
  paintRoom(c, sc);
  for (const obj of panelObjects(sc, side)) drawObject(c, obj);
  paintMarkers(c, sc, now);
  c.restore();
  c.restore();
  // brass rim + handle + glass shine
  c.strokeStyle = '#8a6428'; c.lineWidth = 10;
  c.beginPath(); c.arc(x, y, R + 3, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#e8c87a'; c.lineWidth = 3;
  c.beginPath(); c.arc(x, y, R + 8, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#6d4426'; c.lineWidth = 17; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + R * 0.72, y + R * 0.72);
  c.lineTo(x + R * 1.28, y + R * 1.28);
  c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.16)';
  c.beginPath(); c.ellipse(x - R * 0.38, y - R * 0.45, R * 0.34, R * 0.17, -0.7, 0, Math.PI * 2); c.fill();
}

// ---------- HUD ----------
function statBox(c, x, label, value, w = 118) {
  c.fillStyle = 'rgba(253,246,227,0.10)';
  rr(c, x, 14, w, 58, 10); c.fill();
  c.strokeStyle = 'rgba(232,200,122,0.45)'; c.lineWidth = 1.5;
  rr(c, x, 14, w, 58, 10); c.stroke();
  c.fillStyle = '#e8c87a';
  c.font = 'bold 13px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(label, x + w / 2, 29);
  c.fillStyle = '#fdf6e3';
  c.font = 'bold 26px Georgia, serif';
  c.fillText(value, x + w / 2, 55);
}

function paintHUD(c, now) {
  // crescent moon mark
  c.fillStyle = '#f7e7ae';
  c.beginPath(); c.arc(46, 40, 24, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2b1a10';
  c.beginPath(); c.arc(58, 32, 20, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fdf6e3';
  c.font = 'bold 31px Georgia, serif';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillText('THE MIDNIGHT BAKERY', 84, 34);
  c.fillStyle = '#e8c87a';
  c.font = 'italic 17px Georgia, serif';
  c.fillText(scene().name, 86, 62);

  // the big remaining counter
  const left = leftHere();
  const pulse = state.counterClear ? 1 : 1 + Math.sin(now / 420) * 0.02;
  c.save();
  c.translate(640, 43);
  c.scale(pulse, pulse);
  c.fillStyle = left === 0 ? '#3e8e4f' : '#b8433a';
  rr(c, -104, -31, 208, 62, 31); c.fill();
  c.strokeStyle = '#f7e7ae'; c.lineWidth = 3;
  rr(c, -104, -31, 208, 62, 31); c.stroke();
  c.fillStyle = '#fdf6e3';
  c.textAlign = 'center';
  c.font = 'bold 34px Georgia, serif';
  c.fillText(left === 0 ? 'CLEAR!' : `${left} LEFT`, 0, -4);
  c.font = '13px Georgia, serif';
  c.fillText(`of ${scene().diffs.length} on this counter · ${totalFound()}/${TOTAL_DIFFS} all night`, 0, 19);
  c.restore();

  statBox(c, 772, 'SCORE', state.score.toLocaleString('en-US'));
  statBox(c, 900, 'STREAK', state.streak > 1 ? `x${state.streak}` : '—', 96);
  statBox(c, 1006, 'TIME', fmtTime(elapsed()), 104);
  // hints
  c.fillStyle = 'rgba(253,246,227,0.10)';
  rr(c, 1120, 14, 144, 58, 10); c.fill();
  c.strokeStyle = 'rgba(232,200,122,0.45)'; c.lineWidth = 1.5;
  rr(c, 1120, 14, 144, 58, 10); c.stroke();
  c.fillStyle = '#e8c87a';
  c.font = 'bold 13px Georgia, serif';
  c.textAlign = 'center';
  c.fillText('HINTS (H)', 1192, 29);
  for (let i = 0; i < 3; i++) {
    c.fillStyle = i < state.hints ? '#f2b01e' : 'rgba(253,246,227,0.25)';
    c.beginPath(); c.arc(1164 + i * 28, 55, 10, 0, Math.PI * 2); c.fill();
    if (i < state.hints) {
      c.fillStyle = '#7a4a10';
      c.font = 'bold 13px Georgia, serif';
      c.fillText('?', 1164 + i * 28, 56);
    }
  }

  // progress strip: six counters
  for (let i = 0; i < SCENES.length; i++) {
    const x = 16 + i * 209, w = 201;
    const done = state.found[i].size === SCENES[i].diffs.length;
    const active = i === state.scene;
    c.fillStyle = active ? '#f3e5c3' : 'rgba(253,246,227,0.10)';
    rr(c, x, 86, w, 26, 13); c.fill();
    if (active) { c.strokeStyle = '#f2b01e'; c.lineWidth = 2.5; rr(c, x, 86, w, 26, 13); c.stroke(); }
    c.fillStyle = active ? '#4a2e18' : '#e8dcc0';
    c.font = 'bold 14px Georgia, serif';
    c.textAlign = 'left';
    c.fillText(`${i + 1} ${SHORT[i]}${done ? ' ✓' : ''}`, x + 12, 100);
    for (let k = 0; k < SCENES[i].diffs.length; k++) {
      c.fillStyle = k < state.found[i].size ? '#3e8e4f' : (active ? 'rgba(74,46,24,0.3)' : 'rgba(253,246,227,0.3)');
      c.beginPath(); c.arc(x + w - 76 + k * 9.5, 100, 3.6, 0, Math.PI * 2); c.fill();
    }
  }
}

const BUTTONS = [
  { id: 'mag', x: 852, y: 770, w: 168, label: () => `Magnifier (M): ${state.magnifier ? 'ON' : 'OFF'}` },
  { id: 'hint', x: 1030, y: 770, w: 110, label: () => `Hint (${state.hints})` },
  { id: 'next', x: 1150, y: 770, w: 114, label: () => (state.finished ? 'Play again' : 'Next counter') },
];

function paintFooter(c, now) {
  c.fillStyle = '#c9b18a';
  c.font = '15px Georgia, serif';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  const msg = state.message && (state.shot || now - state.messageAt < 3400)
    ? state.message
    : 'Click a difference on either panel · M magnifier · H hint · arrow keys + Enter to play by keyboard';
  c.fillStyle = state.message && (state.shot || now - state.messageAt < 3400) ? '#f7e7ae' : '#c9b18a';
  c.font = state.message ? 'italic bold 16px Georgia, serif' : '15px Georgia, serif';
  c.fillText(msg, 18, 783);
  for (const b of BUTTONS) {
    c.fillStyle = 'rgba(253,246,227,0.12)';
    rr(c, b.x, b.y, b.w, 26, 13); c.fill();
    c.strokeStyle = 'rgba(232,200,122,0.5)'; c.lineWidth = 1.5;
    rr(c, b.x, b.y, b.w, 26, 13); c.stroke();
    c.fillStyle = '#fdf6e3';
    c.font = 'bold 14px Georgia, serif';
    c.textAlign = 'center';
    c.fillText(b.label(), b.x + b.w / 2, b.y + 14);
  }
  if (state.counterClear || state.finished) {
    const text = state.finished
      ? `All ${TOTAL_DIFFS} differences found before dawn! Score ${state.score.toLocaleString('en-US')} · best streak x${state.bestStreak} · ${state.mistakes} wrong clicks · time ${fmtTime(elapsed())} — press R to bake again`
      : `${scene().name} clear! Press Enter or Next counter for ${SHORT[(state.scene + 1) % SCENES.length]}`;
    c.font = 'bold 19px Georgia, serif';
    const tw = Math.min(1180, c.measureText(text).width + 48);
    c.fillStyle = 'rgba(43,26,16,0.92)';
    rr(c, 640 - tw / 2, 700, tw, 46, 23); c.fill();
    c.strokeStyle = '#f2b01e'; c.lineWidth = 2.5;
    rr(c, 640 - tw / 2, 700, tw, 46, 23); c.stroke();
    c.fillStyle = '#fdf6e3';
    c.textAlign = 'center';
    c.fillText(text, 640, 724);
  }
}

function paintSparks(c, now) {
  state.sparks = state.sparks.filter((p) => now - p.at < 700);
  for (const p of state.sparks) {
    const t = (now - p.at) / 700;
    c.fillStyle = `rgba(242,176,30,${1 - t})`;
    c.beginPath();
    c.arc(p.x + p.vx * t * 60, p.y + p.vy * t * 60 + t * t * 30, 4 * (1 - t) + 1, 0, Math.PI * 2);
    c.fill();
  }
  if (state.wrongAt && now - state.wrongAt.at < 650) {
    const { x, y, side } = state.wrongAt;
    const cx = PANEL_X[side] + x, cy = PANEL_Y + y;
    const a = 1 - (now - state.wrongAt.at) / 650;
    c.strokeStyle = `rgba(220,60,50,${a})`;
    c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 15, cy - 15); c.lineTo(cx + 15, cy + 15);
    c.moveTo(cx + 15, cy - 15); c.lineTo(cx - 15, cy + 15);
    c.stroke();
  }
}

function render(now) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#2b1a10');
  bg.addColorStop(1, '#1d110a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  paintPanel(ctx, 0, now);
  paintPanel(ctx, 1, now);
  paintMagnifier(ctx, now);
  paintSparks(ctx, now);
  paintHUD(ctx, now);
  paintFooter(ctx, now);
}

// ---------- play ----------
function say(text) {
  state.message = text;
  state.messageAt = performance.now();
}

function trySpot(px, py, side) {
  if (state.finished) return;
  const sc = scene();
  for (let i = 0; i < sc.diffs.length; i++) {
    if (foundHere().has(i)) continue;
    const spot = diffSpot(sc, sc.diffs[i]);
    if (Math.hypot(px - spot.x, py - spot.y) <= Math.max(spot.r, 34)) {
      foundHere().add(i);
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const gained = 100 + (state.streak - 1) * 25;
      state.score += gained;
      state.hintSpot = null;
      say(`Found it — ${sc.diffs[i].label}! +${gained}${state.streak > 1 ? ` · streak x${state.streak}` : ''}`);
      blip(660 + state.streak * 60, 0.14);
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        state.sparks.push({
          x: PANEL_X[side] + spot.x, y: PANEL_Y + spot.y,
          vx: Math.cos(a), vy: Math.sin(a) - 0.4, at: performance.now(),
        });
      }
      if (leftHere() === 0) {
        const bonus = 200 + state.hints * 50;
        state.score += bonus;
        state.counterClear = true;
        say(`${sc.name} clear! Counter bonus +${bonus}.`);
        blip(880, 0.25, 'triangle');
        if (totalFound() === TOTAL_DIFFS) {
          state.finished = true;
          state.elapsedBase = elapsed();
          state.startedAt = performance.now();
        }
      }
      return;
    }
  }
  // wrong click (ignore clicks on already-found rings)
  for (const i of foundHere()) {
    const spot = diffSpot(sc, sc.diffs[i]);
    if (Math.hypot(px - spot.x, py - spot.y) <= Math.max(spot.r, 34)) return;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 25);
  state.wrongAt = { x: px, y: py, side, at: performance.now() };
  say('Nothing changed there — streak reset, −25.');
  blip(180, 0.16, 'square', 0.04);
}

function useHint() {
  if (state.finished || leftHere() === 0) return;
  if (state.hints <= 0) { say('No hints left on this counter.'); blip(180, 0.14, 'square', 0.04); return; }
  const remaining = scene().diffs
    .map((diff, i) => ({ diff, i }))
    .filter(({ i }) => !foundHere().has(i));
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  const spot = diffSpot(scene(), pick.diff);
  state.hints -= 1;
  state.score = Math.max(0, state.score - 40);
  state.hintSpot = { ...spot, at: performance.now() };
  say(`Hint: look where the blue rings pulse. −40, ${state.hints} hints left.`);
  blip(520, 0.14, 'triangle');
}

function nextCounter() {
  if (state.finished) { restart(); return; }
  for (let step = 1; step <= SCENES.length; step++) {
    const idx = (state.scene + step) % SCENES.length;
    if (state.found[idx].size < SCENES[idx].diffs.length) {
      state.scene = idx;
      break;
    }
  }
  state.hints = 3;
  state.hintSpot = null;
  state.counterClear = false;
  say(`${scene().name} — ${leftHere()} differences to find.`);
}

function restart() {
  state.scene = 0;
  state.found = SCENES.map(() => new Set());
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.hints = 3;
  state.mistakes = 0;
  state.finished = false;
  state.counterClear = false;
  state.hintSpot = null;
  state.elapsedBase = 0;
  state.startedAt = performance.now();
  say('A fresh night shift — 48 differences across six counters.');
}

function canvasPos(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (W / rect.width),
    y: (evt.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('mousemove', (evt) => {
  const p = canvasPos(evt);
  const side = p.x >= PANEL_X[1] ? 1 : 0;
  const lx = p.x - PANEL_X[side], ly = p.y - PANEL_Y;
  state.mouse = (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H)
    ? { x: p.x, y: p.y, side }
    : null;
});
canvas.addEventListener('mouseleave', () => { state.mouse = null; });
canvas.addEventListener('click', (evt) => {
  const p = canvasPos(evt);
  for (const b of BUTTONS) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + 26) {
      if (b.id === 'mag') state.magnifier = !state.magnifier;
      if (b.id === 'hint') useHint();
      if (b.id === 'next') nextCounter();
      return;
    }
  }
  // progress chips jump between counters
  if (p.y >= 86 && p.y <= 112) {
    const idx = Math.floor((p.x - 16) / 209);
    if (idx >= 0 && idx < SCENES.length && idx !== state.scene) {
      state.scene = idx;
      state.hints = 3;
      state.hintSpot = null;
      state.counterClear = leftHere() === 0;
      say(`${scene().name} — ${leftHere()} differences to find.`);
    }
    return;
  }
  const side = p.x >= PANEL_X[1] ? 1 : 0;
  const lx = p.x - PANEL_X[side], ly = p.y - PANEL_Y;
  if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) trySpot(lx, ly, side);
});

window.addEventListener('keydown', (evt) => {
  const key = evt.key.toLowerCase();
  if (key === 'm') { state.magnifier = !state.magnifier; return; }
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { restart(); return; }
  if (key === 'n' || (key === 'enter' && state.counterClear)) { nextCounter(); return; }
  if (key.startsWith('arrow')) {
    evt.preventDefault();
    if (!state.crosshair) state.crosshair = { x: PANEL_W / 2, y: PANEL_H / 2 };
    const step = evt.shiftKey ? 42 : 16;
    if (key === 'arrowleft') state.crosshair.x -= step;
    if (key === 'arrowright') state.crosshair.x += step;
    if (key === 'arrowup') state.crosshair.y -= step;
    if (key === 'arrowdown') state.crosshair.y += step;
    state.crosshair.x = Math.max(10, Math.min(PANEL_W - 10, state.crosshair.x));
    state.crosshair.y = Math.max(10, Math.min(PANEL_H - 10, state.crosshair.y));
    return;
  }
  if ((key === 'enter' || key === ' ') && state.crosshair) {
    evt.preventDefault();
    trySpot(state.crosshair.x, state.crosshair.y, 1);
  }
});

// ---------- deterministic screenshot presets (?shot=1..4) ----------
function applyShot(n) {
  state.shot = true;
  const presets = {
    1: { scene: 0, found: [0, 2, 5], score: 1250, streak: 3, hints: 2, time: 84,
         mouse: { x: PANEL_X[1] + 196, y: PANEL_Y + 166, side: 1 },
         msg: 'Found it — the braid turned chocolate-dark! +150 · streak x3' },
    2: { scene: 1, found: [1, 2, 3, 5], score: 2100, streak: 4, hints: 1, time: 197,
         hintDiff: 6, msg: 'Hint: look where the blue rings pulse. −40, 1 hint left.' },
    3: { scene: 3, found: [0, 2, 5], score: 3400, streak: 3, hints: 2, time: 312,
         mouse: { x: PANEL_X[0] + 292, y: PANEL_Y + 292, side: 0 },
         msg: 'Found it — the sign says CLOSED! +150 · streak x3' },
    4: { scene: 5, found: [0, 3, 5, 7], score: 4750, streak: 4, hints: 3, time: 428,
         crosshair: { x: 238, y: 468 },
         msg: 'Found it — the cushion turned plum! +175 · streak x4' },
  };
  const p = presets[n] || presets[1];
  state.scene = p.scene;
  // earlier counters count as cleared, for an honest progress strip
  for (let i = 0; i < p.scene; i++) {
    state.found[i] = new Set(SCENES[i].diffs.map((_, k) => k));
  }
  state.found[p.scene] = new Set(p.found);
  state.score = p.score;
  state.streak = p.streak;
  state.bestStreak = p.streak;
  state.hints = p.hints;
  state.shotTime = p.time;
  state.mouse = p.mouse || null;
  state.crosshair = p.crosshair || null;
  state.magnifier = Boolean(p.mouse);
  if (p.hintDiff !== undefined) {
    state.hintSpot = { ...diffSpot(scene(), scene().diffs[p.hintDiff]), at: 0 };
  }
  say(p.msg);
}

const params = new URLSearchParams(location.search);
if (params.has('scene')) {
  state.shot = true;
  state.scene = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('scene')) || 0));
  state.found[state.scene] = new Set([0, 2, 4]);
  state.score = 900; state.streak = 2; state.shotTime = 65;
  say(`${scene().name} — ${scene().sub}.`);
} else if (params.has('shot')) applyShot(Number(params.get('shot')) || 1);
else say('Six counters, 48 differences — find them all before dawn.');

function frame(now) {
  render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
