// The Midnight Bakery — procedural object painter.
// Every bakery object is drawn from vector paths, centred on (0,0), roughly
// `s` units wide. No images, no fonts beyond the system serif/sans, so the
// game renders identically offline in any desktop browser.

export const INK = '#3a2417';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function ell(c, x, y, rx, ry, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
}
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}
function shadow(c, s, w = 0.42) {
  c.fillStyle = 'rgba(46,24,10,0.20)';
  ell(c, 0, s * w, s * 0.46, s * 0.09); c.fill();
}
function cherry(c, x, y, r) {
  c.strokeStyle = '#5d7a2e'; c.lineWidth = r * 0.32; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y - r * 0.4); c.quadraticCurveTo(x + r * 0.9, y - r * 1.5, x + r * 1.5, y - r * 1.7); c.stroke();
  c.fillStyle = '#c2263b'; circ(c, x, y, r); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.75)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.3); c.fill();
}
function flame(c, x, y, s) {
  const g = c.createRadialGradient(x, y, 1, x, y, s * 1.5);
  g.addColorStop(0, 'rgba(255,214,120,0.85)');
  g.addColorStop(1, 'rgba(255,160,60,0)');
  c.fillStyle = g; circ(c, x, y, s * 1.5); c.fill();
  c.fillStyle = '#ffb13d';
  c.beginPath();
  c.moveTo(x, y - s * 1.25);
  c.quadraticCurveTo(x + s * 0.62, y - s * 0.2, x + s * 0.42, y + s * 0.45);
  c.quadraticCurveTo(x, y + s * 0.85, x - s * 0.42, y + s * 0.45);
  c.quadraticCurveTo(x - s * 0.62, y - s * 0.2, x, y - s * 1.25);
  c.fill();
  c.fillStyle = '#ffe9a8'; ell(c, x, y + s * 0.28, s * 0.24, s * 0.42); c.fill();
}

const painters = {
  loaf(c, s, col) {
    shadow(c, s, 0.34);
    c.fillStyle = col;
    rr(c, -s * 0.48, -s * 0.34, s * 0.96, s * 0.72, s * 0.3); c.fill();
    c.fillStyle = shade(col, 1.14);
    ell(c, 0, -s * 0.3, s * 0.46, s * 0.2); c.fill();
    c.strokeStyle = 'rgba(255,240,205,0.9)'; c.lineWidth = s * 0.07; c.lineCap = 'round';
    for (const dx of [-0.26, 0, 0.26]) {
      c.beginPath(); c.moveTo(s * dx - s * 0.09, -s * 0.42);
      c.quadraticCurveTo(s * dx + s * 0.03, -s * 0.24, s * dx + s * 0.1, -s * 0.1); c.stroke();
    }
    c.fillStyle = 'rgba(90,45,15,0.16)';
    rr(c, -s * 0.48, s * 0.16, s * 0.96, s * 0.22, s * 0.1); c.fill();
  },
  braid(c, s, col) {
    shadow(c, s, 0.3);
    for (let i = 0; i < 5; i++) {
      const x = -s * 0.38 + i * s * 0.19;
      c.fillStyle = i % 2 ? shade(col, 1.12) : col;
      ell(c, x, (i % 2 ? -1 : 1) * s * 0.07, s * 0.17, s * 0.24, (i % 2 ? -0.6 : 0.6)); c.fill();
      c.fillStyle = 'rgba(255,243,210,0.85)';
      ell(c, x - s * 0.04, -s * 0.12 + (i % 2 ? -1 : 1) * s * 0.07, s * 0.05, s * 0.03, -0.6); c.fill();
    }
  },
  croissant(c, s, col) {
    shadow(c, s, 0.32);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.5, s * 0.28);
    c.quadraticCurveTo(-s * 0.52, -s * 0.3, -s * 0.12, -s * 0.34);
    c.quadraticCurveTo(s * 0.28, -s * 0.36, s * 0.5, s * 0.1);
    c.quadraticCurveTo(s * 0.34, s * 0.2, s * 0.16, s * 0.12);
    c.quadraticCurveTo(-s * 0.05, s * 0.3, -s * 0.28, s * 0.16);
    c.quadraticCurveTo(-s * 0.42, s * 0.36, -s * 0.5, s * 0.28);
    c.fill();
    c.strokeStyle = shade(col, 0.72); c.lineWidth = s * 0.045; c.lineCap = 'round';
    for (const t of [-0.3, -0.08, 0.14, 0.34]) {
      c.beginPath(); c.moveTo(s * t, -s * 0.3 + Math.abs(t) * s * 0.35);
      c.quadraticCurveTo(s * (t + 0.05), 0, s * t, s * 0.2); c.stroke();
    }
    c.fillStyle = 'rgba(255,240,205,0.55)';
    ell(c, -s * 0.05, -s * 0.2, s * 0.2, s * 0.08, -0.15); c.fill();
  },
  pretzel(c, s, col) {
    shadow(c, s, 0.4);
    c.strokeStyle = col; c.lineWidth = s * 0.17; c.lineCap = 'round';
    circ(c, 0, -s * 0.08, s * 0.34); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.3, s * 0.3); c.quadraticCurveTo(0, -s * 0.28, s * 0.3, s * 0.3); c.stroke();
    c.beginPath(); c.moveTo(s * 0.3, s * 0.3); c.quadraticCurveTo(0, -s * 0.28, -s * 0.3, s * 0.3); c.stroke();
    c.fillStyle = '#fff6e0';
    for (const [x, y] of [[-0.3, -0.28], [0.05, -0.42], [0.32, -0.2], [-0.12, 0.05], [0.18, 0.12], [0, 0.32]]) {
      ell(c, s * x, s * y, s * 0.045, s * 0.028, x * 3); c.fill();
    }
  },
  muffin(c, s, col, v = 0) {
    shadow(c, s, 0.42);
    c.fillStyle = '#e8dcc4';
    c.beginPath();
    c.moveTo(-s * 0.34, -s * 0.02); c.lineTo(s * 0.34, -s * 0.02);
    c.lineTo(s * 0.26, s * 0.42); c.lineTo(-s * 0.26, s * 0.42); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,115,70,0.55)'; c.lineWidth = s * 0.03;
    for (const dx of [-0.2, -0.07, 0.07, 0.2]) { line(c, s * dx, 0, s * dx * 0.8, s * 0.4); c.stroke(); }
    c.fillStyle = col;
    ell(c, 0, -s * 0.14, s * 0.42, s * 0.3); c.fill();
    c.fillStyle = shade(col, 1.15);
    ell(c, -s * 0.12, -s * 0.28, s * 0.22, s * 0.14); c.fill();
    if (v === 1) { cherry(c, 0, -s * 0.42, s * 0.11); }
    else {
      c.fillStyle = 'rgba(60,32,18,0.8)';
      for (const [x, y] of [[-0.22, -0.2], [0.02, -0.34], [0.24, -0.16], [-0.05, -0.08], [0.16, -0.3]]) {
        circ(c, s * x, s * y, s * 0.045); c.fill();
      }
    }
  },
  cake(c, s, col, v = 0) {
    shadow(c, s, 0.46);
    // stand
    c.fillStyle = '#b98a4e';
    rr(c, -s * 0.52, s * 0.34, s * 1.04, s * 0.07, s * 0.03); c.fill();
    rr(c, -s * 0.07, s * 0.4, s * 0.14, s * 0.14, s * 0.03); c.fill();
    ell(c, 0, s * 0.56, s * 0.26, s * 0.06); c.fill();
    // layers
    c.fillStyle = shade(col, 0.82); rr(c, -s * 0.44, s * 0.02, s * 0.88, s * 0.33, s * 0.05); c.fill();
    c.fillStyle = col; rr(c, -s * 0.36, -s * 0.28, s * 0.72, s * 0.32, s * 0.05); c.fill();
    c.fillStyle = '#fff3dc';
    ell(c, 0, -s * 0.28, s * 0.37, s * 0.1); c.fill();
    for (let i = 0; i < 6; i++) {
      const x = -s * 0.32 + i * s * 0.13;
      ell(c, x, -s * 0.2 + (i % 2) * s * 0.05, s * 0.045, s * 0.09); c.fill();
    }
    const n = v === 1 ? 1 : 3;
    if (n === 3) { cherry(c, -s * 0.22, -s * 0.36, s * 0.09); cherry(c, s * 0.22, -s * 0.36, s * 0.09); }
    cherry(c, 0, -s * 0.42, s * 0.1);
  },
  tart(c, s, col) {
    shadow(c, s, 0.3);
    c.fillStyle = '#d9a55c';
    ell(c, 0, s * 0.08, s * 0.48, s * 0.24); c.fill();
    c.fillStyle = '#b97f35';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      circ(c, Math.cos(a) * s * 0.44, s * 0.08 + Math.sin(a) * s * 0.2, s * 0.07); c.fill();
    }
    c.fillStyle = col; ell(c, 0, s * 0.02, s * 0.4, s * 0.19); c.fill();
    c.fillStyle = shade(col, 1.25); ell(c, -s * 0.12, -s * 0.04, s * 0.2, s * 0.09); c.fill();
    cherry(c, s * 0.14, -s * 0.06, s * 0.09);
    c.fillStyle = '#7fae4c';
    ell(c, -s * 0.2, -s * 0.02, s * 0.09, s * 0.045, -0.5); c.fill();
    ell(c, -s * 0.12, s * 0.06, s * 0.09, s * 0.045, 0.4); c.fill();
  },
  pie(c, s, col, v = 0) {
    shadow(c, s, 0.34);
    c.fillStyle = '#8d97a3'; ell(c, 0, s * 0.16, s * 0.52, s * 0.2); c.fill();
    c.fillStyle = col; ell(c, 0, s * 0.02, s * 0.47, s * 0.26); c.fill();
    c.strokeStyle = shade(col, 0.75); c.lineWidth = s * 0.055; c.lineCap = 'round';
    const strips = v === 1 ? 2 : 4;
    for (let i = 0; i < strips; i++) {
      const x = -s * 0.3 + i * (s * 0.6 / Math.max(1, strips - 1));
      c.beginPath(); c.moveTo(x, -s * 0.18); c.quadraticCurveTo(x + s * 0.06, s * 0.02, x, s * 0.2); c.stroke();
    }
    c.fillStyle = 'rgba(255,240,205,0.5)'; ell(c, -s * 0.16, -s * 0.12, s * 0.18, s * 0.07, -0.2); c.fill();
  },
  jar(c, s, col, v = 0) {
    shadow(c, s, 0.48);
    // sweets inside
    const cols = [col, shade(col, 1.3), '#f6e3b4', shade(col, 0.75)];
    let k = 0;
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 3; i++) {
        c.fillStyle = cols[(k++) % cols.length];
        circ(c, -s * 0.2 + i * s * 0.2 + (row % 2) * s * 0.06, s * 0.32 - row * s * 0.19, s * 0.105); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.5)';
        circ(c, -s * 0.24 + i * s * 0.2 + (row % 2) * s * 0.06, s * 0.28 - row * s * 0.19, s * 0.035); c.fill();
      }
    }
    c.fillStyle = 'rgba(190,225,235,0.28)';
    rr(c, -s * 0.36, -s * 0.42, s * 0.72, s * 0.88, s * 0.14); c.fill();
    c.strokeStyle = 'rgba(120,160,175,0.8)'; c.lineWidth = s * 0.035;
    rr(c, -s * 0.36, -s * 0.42, s * 0.72, s * 0.88, s * 0.14); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.45)';
    rr(c, -s * 0.28, -s * 0.34, s * 0.1, s * 0.66, s * 0.05); c.fill();
    c.fillStyle = v === 1 ? '#7a4a2b' : '#b8433a';
    rr(c, -s * 0.3, -s * 0.56, s * 0.6, s * 0.17, s * 0.06); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    rr(c, -s * 0.3, -s * 0.56, s * 0.6, s * 0.06, s * 0.03); c.fill();
  },
  bottle(c, s, col) {
    shadow(c, s, 0.52);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.11, -s * 0.52); c.lineTo(s * 0.11, -s * 0.52);
    c.lineTo(s * 0.13, -s * 0.2);
    c.quadraticCurveTo(s * 0.34, -s * 0.02, s * 0.34, s * 0.2);
    c.lineTo(s * 0.34, s * 0.46); c.quadraticCurveTo(s * 0.34, s * 0.54, s * 0.24, s * 0.54);
    c.lineTo(-s * 0.24, s * 0.54); c.quadraticCurveTo(-s * 0.34, s * 0.54, -s * 0.34, s * 0.46);
    c.lineTo(-s * 0.34, s * 0.2);
    c.quadraticCurveTo(-s * 0.34, -s * 0.02, -s * 0.13, -s * 0.2);
    c.closePath(); c.fill();
    c.fillStyle = '#e9d9b8'; rr(c, -s * 0.24, s * 0.08, s * 0.48, s * 0.3, s * 0.04); c.fill();
    c.fillStyle = shade(col, 0.8);
    circ(c, 0, s * 0.2, s * 0.09); c.fill();
    c.fillRect(-s * 0.15, s * 0.3, s * 0.3, s * 0.035);
    c.fillStyle = '#c9a15e'; rr(c, -s * 0.13, -s * 0.62, s * 0.26, s * 0.12, s * 0.03); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; rr(c, -s * 0.26, -s * 0.1, s * 0.09, s * 0.55, s * 0.04); c.fill();
  },
  candle(c, s, col, v = 0) {
    shadow(c, s, 0.5);
    c.fillStyle = '#a87c3f'; ell(c, 0, s * 0.48, s * 0.34, s * 0.09); c.fill();
    c.fillStyle = col; rr(c, -s * 0.17, -s * 0.3, s * 0.34, s * 0.78, s * 0.06); c.fill();
    c.fillStyle = shade(col, 0.88);
    ell(c, -s * 0.1, -s * 0.18, s * 0.06, s * 0.16); c.fill();
    ell(c, s * 0.12, -s * 0.24, s * 0.05, s * 0.11); c.fill();
    if (v !== 1) flame(c, 0, -s * 0.48, s * 0.17);
    else { c.strokeStyle = '#4a3220'; c.lineWidth = s * 0.04; line(c, 0, -s * 0.3, s * 0.05, -s * 0.42); c.stroke(); }
  },
  clock(c, s, col, v = 0) {
    shadow(c, s, 0.5);
    c.fillStyle = col; circ(c, 0, 0, s * 0.5); c.fill();
    c.fillStyle = '#fdf6e3'; circ(c, 0, 0, s * 0.42); c.fill();
    c.fillStyle = INK;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circ(c, Math.sin(a) * s * 0.35, -Math.cos(a) * s * 0.35, i % 3 === 0 ? s * 0.035 : s * 0.02); c.fill();
    }
    const hour = v === 1 ? 4.2 : 11.85;   // just before midnight, or not
    const min = v === 1 ? 0.35 : 0.92;
    c.strokeStyle = INK; c.lineCap = 'round';
    c.lineWidth = s * 0.055;
    line(c, 0, 0, Math.sin(hour / 12 * Math.PI * 2) * s * 0.24, -Math.cos(hour / 12 * Math.PI * 2) * s * 0.24); c.stroke();
    c.lineWidth = s * 0.04;
    line(c, 0, 0, Math.sin(min * Math.PI * 2) * s * 0.36, -Math.cos(min * Math.PI * 2) * s * 0.36); c.stroke();
    c.fillStyle = '#b8433a'; circ(c, 0, 0, s * 0.05); c.fill();
  },
  window(c, s, col, v = 0) {
    c.fillStyle = '#5d3a22'; rr(c, -s * 0.5, -s * 0.62, s, s * 1.24, s * 0.42); c.fill();
    const g = c.createLinearGradient(0, -s * 0.55, 0, s * 0.55);
    g.addColorStop(0, '#1d2a52'); g.addColorStop(1, '#3c4a7d');
    c.fillStyle = g; rr(c, -s * 0.42, -s * 0.54, s * 0.84, s * 1.08, s * 0.36); c.fill();
    c.save();
    rr(c, -s * 0.42, -s * 0.54, s * 0.84, s * 1.08, s * 0.36); c.clip();
    c.fillStyle = '#fdf3c9';
    for (const [x, y, r] of [[-0.28, -0.4, 0.03], [0.3, -0.46, 0.025], [-0.34, 0.05, 0.025], [0.36, 0.18, 0.03], [0.05, -0.2, 0.02], [-0.15, 0.34, 0.025], [0.22, 0.42, 0.02]]) {
      circ(c, s * x, s * y, s * r); c.fill();
    }
    if (v === 1) { // full moon
      c.fillStyle = '#f7e7ae'; circ(c, s * 0.14, -s * 0.3, s * 0.17); c.fill();
      c.fillStyle = 'rgba(210,185,120,0.6)';
      circ(c, s * 0.08, -s * 0.34, s * 0.04); c.fill();
      circ(c, s * 0.2, -s * 0.24, s * 0.03); c.fill();
    } else { // crescent
      c.fillStyle = '#f7e7ae'; circ(c, s * 0.14, -s * 0.3, s * 0.17); c.fill();
      c.fillStyle = '#26335e'; circ(c, s * 0.24, -s * 0.37, s * 0.15); c.fill();
    }
    c.fillStyle = '#141f3d';
    c.beginPath(); c.moveTo(-s * 0.45, s * 0.56);
    c.quadraticCurveTo(-s * 0.1, s * 0.28, s * 0.2, s * 0.44);
    c.quadraticCurveTo(s * 0.38, s * 0.34, s * 0.45, s * 0.56); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle = '#5d3a22'; c.lineWidth = s * 0.06;
    line(c, 0, -s * 0.54, 0, s * 0.54); c.stroke();
    line(c, -s * 0.42, 0, s * 0.42, 0); c.stroke();
    c.fillStyle = '#7a4a2b'; rr(c, -s * 0.56, s * 0.6, s * 1.12, s * 0.09, s * 0.03); c.fill();
  },
  menuboard(c, s, col, v = 0) {
    shadow(c, s, 0.58);
    c.fillStyle = '#6d4426'; rr(c, -s * 0.52, -s * 0.62, s * 1.04, s * 1.24, s * 0.05); c.fill();
    c.fillStyle = '#2e3a34'; rr(c, -s * 0.45, -s * 0.55, s * 0.9, s * 1.1, s * 0.03); c.fill();
    c.fillStyle = '#f3e5c3'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.17}px Georgia, serif`;
    c.fillText('MENU', 0, -s * 0.42);
    c.strokeStyle = 'rgba(243,229,195,0.6)'; c.lineWidth = s * 0.02;
    line(c, -s * 0.3, -s * 0.3, s * 0.3, -s * 0.3); c.stroke();
    const rows = v === 1
      ? [['Loaf', '4'], ['Tart', '9'], ['Cake', '7'], ['Tea', '2']]
      : [['Loaf', '4'], ['Tart', '6'], ['Cake', '7'], ['Tea', '2']];
    c.font = `${s * 0.135}px Georgia, serif`;
    rows.forEach(([name, price], i) => {
      const y = -s * 0.16 + i * s * 0.17;
      c.textAlign = 'left'; c.fillText(name, -s * 0.36, y);
      c.textAlign = 'right';
      c.fillStyle = (v === 1 && i === 1) ? '#ffb13d' : '#f3e5c3';
      c.fillText(price, s * 0.36, y);
      c.fillStyle = '#f3e5c3';
    });
    c.textAlign = 'center';
    c.font = `italic ${s * 0.11}px Georgia, serif`;
    c.fillText('~ open all night ~', 0, s * 0.5);
  },
  sign(c, s, col, v = 0) {
    c.strokeStyle = '#6d4426'; c.lineWidth = s * 0.04;
    line(c, -s * 0.34, -s * 0.62, -s * 0.34, -s * 0.34); c.stroke();
    line(c, s * 0.34, -s * 0.62, s * 0.34, -s * 0.34); c.stroke();
    c.fillStyle = col; rr(c, -s * 0.52, -s * 0.36, s * 1.04, s * 0.72, s * 0.1); c.fill();
    c.strokeStyle = '#f3e5c3'; c.lineWidth = s * 0.035;
    rr(c, -s * 0.45, -s * 0.29, s * 0.9, s * 0.58, s * 0.07); c.stroke();
    c.fillStyle = '#fdf6e3'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const word = v === 1 ? 'CLOSED' : 'OPEN';
    c.font = `bold ${s * (word.length > 4 ? 0.21 : 0.3)}px Georgia, serif`;
    c.fillText(word, 0, s * 0.02);
  },
  scale(c, s, col, v = 0) {
    shadow(c, s, 0.56);
    const tilt = v === 1 ? 0.16 : -0.05;
    c.fillStyle = '#8a6428';
    ell(c, 0, s * 0.52, s * 0.3, s * 0.08); c.fill();
    rr(c, -s * 0.045, -s * 0.42, s * 0.09, s * 0.94, s * 0.03); c.fill();
    circ(c, 0, -s * 0.46, s * 0.08); c.fill();
    c.save(); c.rotate(tilt);
    c.fillRect(-s * 0.52, -s * 0.42, s * 1.04, s * 0.055);
    c.restore();
    for (const side of [-1, 1]) {
      const bx = side * s * 0.48;
      const by = -s * 0.42 + Math.sin(tilt) * side * s * 0.48;
      c.strokeStyle = '#8a6428'; c.lineWidth = s * 0.028;
      line(c, bx, by, bx - s * 0.17, by + s * 0.3); c.stroke();
      line(c, bx, by, bx + s * 0.17, by + s * 0.3); c.stroke();
      c.fillStyle = '#c9a15e';
      c.beginPath(); c.arc(bx, by + s * 0.3, s * 0.19, 0.12 * Math.PI, 0.88 * Math.PI); c.closePath(); c.fill();
    }
    // little loaf on the left pan, weights on the right
    const ly = -s * 0.42 + Math.sin(tilt) * -s * 0.48;
    c.fillStyle = '#d99a4e'; ell(c, -s * 0.48, ly + s * 0.26, s * 0.14, s * 0.09); c.fill();
    const ry = -s * 0.42 + Math.sin(tilt) * s * 0.48;
    c.fillStyle = '#5a4632';
    rr(c, s * 0.4, ry + s * 0.18, s * 0.16, s * 0.14, s * 0.03); c.fill();
    circ(c, s * 0.48, ry + s * 0.14, s * 0.05); c.fill();
  },
  oven(c, s, col, v = 0) {
    shadow(c, s, 0.62);
    c.fillStyle = '#9c4a38'; rr(c, -s * 0.52, -s * 0.6, s * 1.04, s * 1.22, s * 0.3); c.fill();
    c.strokeStyle = 'rgba(70,28,18,0.45)'; c.lineWidth = s * 0.028;
    for (let i = 0; i < 4; i++) { line(c, -s * 0.52, -s * 0.28 + i * s * 0.26, s * 0.52, -s * 0.28 + i * s * 0.26); c.stroke(); }
    for (let i = 0; i < 3; i++) { line(c, -s * 0.26 + i * s * 0.26, -s * 0.6, -s * 0.26 + i * s * 0.26, s * 0.62); c.stroke(); }
    // mouth
    c.fillStyle = '#2b160c';
    c.beginPath();
    c.moveTo(-s * 0.32, s * 0.34); c.lineTo(-s * 0.32, -s * 0.05);
    c.arc(0, -s * 0.05, s * 0.32, Math.PI, 0);
    c.lineTo(s * 0.32, s * 0.34); c.closePath(); c.fill();
    if (v !== 1) {
      flame(c, -s * 0.14, s * 0.2, s * 0.16);
      flame(c, s * 0.1, s * 0.24, s * 0.2);
      flame(c, s * 0.26, s * 0.18, s * 0.12);
      c.fillStyle = '#5d3a22';
      rr(c, -s * 0.28, s * 0.3, s * 0.5, s * 0.07, s * 0.03); c.fill();
    } else {
      c.fillStyle = '#4a4a52';
      ell(c, 0, s * 0.3, s * 0.26, s * 0.07); c.fill();
    }
    c.fillStyle = '#6d4426'; rr(c, -s * 0.58, s * 0.52, s * 1.16, s * 0.12, s * 0.04); c.fill();
    // chimney cap
    c.fillStyle = '#7c3a2c'; rr(c, -s * 0.16, -s * 0.74, s * 0.32, s * 0.18, s * 0.04); c.fill();
  },
  cat(c, s, col, v = 0) {
    shadow(c, s, 0.36);
    // curled sleeping body
    c.fillStyle = col; ell(c, 0, s * 0.08, s * 0.46, s * 0.3); c.fill();
    c.fillStyle = shade(col, 0.88); ell(c, s * 0.1, s * 0.16, s * 0.36, s * 0.22); c.fill();
    // stripes
    c.strokeStyle = shade(col, 0.7); c.lineWidth = s * 0.045; c.lineCap = 'round';
    for (const dx of [-0.05, 0.14, 0.3]) {
      c.beginPath(); c.moveTo(s * dx, -s * 0.16);
      c.quadraticCurveTo(s * (dx + 0.06), s * 0.02, s * dx, s * 0.18); c.stroke();
    }
    // head
    c.fillStyle = col; circ(c, -s * 0.34, s * 0.02, s * 0.24); c.fill();
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(-s * 0.34 + side * s * 0.16, -s * 0.14);
      c.lineTo(-s * 0.34 + side * s * 0.24, -s * 0.36);
      c.lineTo(-s * 0.34 + side * s * 0.02, -s * 0.24);
      c.closePath(); c.fill();
      c.fillStyle = '#e8a7a0';
      c.beginPath();
      c.moveTo(-s * 0.34 + side * s * 0.14, -s * 0.17);
      c.lineTo(-s * 0.34 + side * s * 0.19, -s * 0.3);
      c.lineTo(-s * 0.34 + side * s * 0.06, -s * 0.22);
      c.closePath(); c.fill();
      c.fillStyle = col;
    }
    // face: closed eyes, or open in variant
    c.strokeStyle = INK; c.lineWidth = s * 0.035;
    if (v === 1) {
      c.fillStyle = '#2e5d3a';
      ell(c, -s * 0.42, -s * 0.02, s * 0.045, s * 0.065); c.fill();
      ell(c, -s * 0.24, -s * 0.02, s * 0.045, s * 0.065); c.fill();
    } else {
      c.beginPath(); c.arc(-s * 0.42, -s * 0.05, s * 0.055, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      c.beginPath(); c.arc(-s * 0.24, -s * 0.05, s * 0.055, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
    c.fillStyle = '#d97b7b';
    c.beginPath(); c.moveTo(-s * 0.37, s * 0.07); c.lineTo(-s * 0.29, s * 0.07); c.lineTo(-s * 0.33, s * 0.12); c.closePath(); c.fill();
    // tail wrapping round
    c.strokeStyle = shade(col, 0.92); c.lineWidth = s * 0.13;
    c.beginPath(); c.arc(s * 0.02, s * 0.1, s * 0.44, 0.25 * Math.PI, 0.95 * Math.PI); c.stroke();
    c.strokeStyle = shade(col, 0.68); c.lineWidth = s * 0.13;
    c.beginPath(); c.arc(s * 0.02, s * 0.1, s * 0.44, 0.82 * Math.PI, 0.95 * Math.PI); c.stroke();
    // paw
    c.fillStyle = shade(col, 1.08); ell(c, -s * 0.3, s * 0.34, s * 0.16, s * 0.09); c.fill();
    if (v !== 1) {
      c.fillStyle = 'rgba(70,50,90,0.75)'; c.textAlign = 'center';
      c.font = `bold italic ${s * 0.2}px Georgia, serif`;
      c.fillText('z', -s * 0.52, -s * 0.34);
      c.font = `bold italic ${s * 0.28}px Georgia, serif`;
      c.fillText('z', -s * 0.66, -s * 0.56);
    }
  },
  teapot(c, s, col) {
    shadow(c, s, 0.44);
    c.fillStyle = col; ell(c, 0, s * 0.08, s * 0.36, s * 0.32); c.fill();
    c.beginPath(); // spout
    c.moveTo(s * 0.3, -s * 0.02);
    c.quadraticCurveTo(s * 0.58, -s * 0.22, s * 0.56, -s * 0.34);
    c.lineTo(s * 0.44, -s * 0.38);
    c.quadraticCurveTo(s * 0.4, -s * 0.14, s * 0.26, s * 0.1);
    c.closePath(); c.fill();
    c.strokeStyle = col; c.lineWidth = s * 0.09;
    c.beginPath(); c.arc(-s * 0.4, s * 0.02, s * 0.18, 0.6 * Math.PI, 1.55 * Math.PI); c.stroke();
    c.fillStyle = shade(col, 0.8); ell(c, 0, -s * 0.24, s * 0.2, s * 0.08); c.fill();
    circ(c, 0, -s * 0.34, s * 0.07); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)';
    for (const dx of [-0.16, 0.02, 0.2]) { circ(c, s * dx, s * 0.12, s * 0.045); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, -s * 0.16, -s * 0.08, s * 0.1, s * 0.16, 0.4); c.fill();
  },
  cup(c, s, col, v = 0) {
    shadow(c, s, 0.4);
    c.fillStyle = '#e9dcc0'; ell(c, 0, s * 0.38, s * 0.44, s * 0.1); c.fill();
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.34, -s * 0.22); c.lineTo(s * 0.34, -s * 0.22);
    c.quadraticCurveTo(s * 0.32, s * 0.3, 0, s * 0.34);
    c.quadraticCurveTo(-s * 0.32, s * 0.3, -s * 0.34, -s * 0.22);
    c.fill();
    c.strokeStyle = col; c.lineWidth = s * 0.08;
    c.beginPath(); c.arc(s * 0.42, s * 0.02, s * 0.15, -0.45 * Math.PI, 0.5 * Math.PI); c.stroke();
    c.fillStyle = '#6d4426'; ell(c, 0, -s * 0.22, s * 0.32, s * 0.09); c.fill();
    c.fillStyle = 'rgba(255,240,210,0.8)'; ell(c, -s * 0.08, -s * 0.23, s * 0.12, s * 0.04); c.fill();
    if (v !== 1) {
      c.strokeStyle = 'rgba(120,110,130,0.65)'; c.lineWidth = s * 0.045; c.lineCap = 'round';
      for (const dx of [-0.13, 0.1]) {
        c.beginPath(); c.moveTo(s * dx, -s * 0.36);
        c.quadraticCurveTo(s * (dx - 0.09), -s * 0.52, s * dx, -s * 0.68); c.stroke();
      }
    }
  },
  basket(c, s, col) {
    shadow(c, s, 0.46);
    // rolls peeking out
    for (const [x, y, r] of [[-0.26, -0.2, 0.17], [0.02, -0.3, 0.19], [0.28, -0.18, 0.16]]) {
      c.fillStyle = '#e0a458'; circ(c, s * x, s * y, s * r); c.fill();
      c.strokeStyle = 'rgba(140,85,30,0.7)'; c.lineWidth = s * 0.035;
      c.beginPath(); c.arc(s * x, s * y, s * r * 0.55, 0.3, Math.PI * 1.5); c.stroke();
    }
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.5, -s * 0.08); c.lineTo(s * 0.5, -s * 0.08);
    c.lineTo(s * 0.38, s * 0.44); c.quadraticCurveTo(0, s * 0.54, -s * 0.38, s * 0.44);
    c.closePath(); c.fill();
    c.strokeStyle = shade(col, 0.68); c.lineWidth = s * 0.04;
    for (let i = 0; i < 3; i++) { line(c, -s * (0.48 - i * 0.035), s * (0.06 + i * 0.15), s * (0.48 - i * 0.035), s * (0.06 + i * 0.15)); c.stroke(); }
    for (const dx of [-0.3, -0.1, 0.1, 0.3]) { line(c, s * dx, -s * 0.08, s * dx * 0.8, s * 0.46); c.stroke(); }
    c.fillStyle = shade(col, 1.15); rr(c, -s * 0.53, -s * 0.16, s * 1.06, s * 0.11, s * 0.05); c.fill();
  },
  sack(c, s, col, v = 0) {
    shadow(c, s, 0.52);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.3, -s * 0.34);
    c.quadraticCurveTo(-s * 0.48, 0, -s * 0.42, s * 0.44);
    c.quadraticCurveTo(0, s * 0.56, s * 0.42, s * 0.44);
    c.quadraticCurveTo(s * 0.48, 0, s * 0.3, -s * 0.34);
    c.quadraticCurveTo(0, -s * 0.46, -s * 0.3, -s * 0.34);
    c.fill();
    c.fillStyle = shade(col, 0.85); rr(c, -s * 0.32, -s * 0.44, s * 0.64, s * 0.16, s * 0.06); c.fill();
    c.fillStyle = '#fdf6e3'; ell(c, 0, -s * 0.42, s * 0.26, s * 0.08); c.fill();
    c.fillStyle = '#8a6428'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.21}px Georgia, serif`;
    c.fillText(v === 1 ? 'SUGAR' : 'FLOUR', 0, s * 0.08);
    c.strokeStyle = 'rgba(138,100,40,0.6)'; c.lineWidth = s * 0.03;
    rr(c, -s * 0.3, -s * 0.08, s * 0.6, s * 0.34, s * 0.05); c.stroke();
  },
  rollingpin(c, s, col) {
    shadow(c, s, 0.2);
    c.fillStyle = shade(col, 0.8);
    rr(c, -s * 0.56, -s * 0.055, s * 0.2, s * 0.11, s * 0.05); c.fill();
    rr(c, s * 0.36, -s * 0.055, s * 0.2, s * 0.11, s * 0.05); c.fill();
    c.fillStyle = col; rr(c, -s * 0.38, -s * 0.14, s * 0.76, s * 0.28, s * 0.13); c.fill();
    c.fillStyle = 'rgba(255,246,224,0.65)';
    rr(c, -s * 0.34, -s * 0.11, s * 0.68, s * 0.08, s * 0.04); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (const dx of [-0.2, 0.05, 0.24]) { ell(c, s * dx, s * 0.05, s * 0.07, s * 0.035); c.fill(); }
  },
  bowl(c, s, col, v = 0) {
    shadow(c, s, 0.4);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.5, -s * 0.12);
    c.quadraticCurveTo(-s * 0.46, s * 0.38, 0, s * 0.4);
    c.quadraticCurveTo(s * 0.46, s * 0.38, s * 0.5, -s * 0.12);
    c.closePath(); c.fill();
    c.fillStyle = '#f7e8c8'; ell(c, 0, -s * 0.12, s * 0.5, s * 0.13); c.fill();
    c.fillStyle = '#fff6e0'; ell(c, -s * 0.1, -s * 0.16, s * 0.3, s * 0.09); c.fill();
    if (v !== 1) { // whisk resting in the bowl
      c.strokeStyle = '#9aa4ae'; c.lineWidth = s * 0.04; c.lineCap = 'round';
      for (const dx of [-0.09, 0, 0.09]) {
        c.beginPath(); c.moveTo(s * 0.34, -s * 0.52);
        c.quadraticCurveTo(s * (0.12 + dx), -s * 0.2, s * (0.05 + dx), -s * 0.08); c.stroke();
      }
      c.strokeStyle = '#6d4426'; c.lineWidth = s * 0.07;
      line(c, s * 0.34, -s * 0.52, s * 0.46, -s * 0.72); c.stroke();
    }
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (const dx of [-0.28, 0, 0.28]) { circ(c, s * dx, s * 0.14, s * 0.05); c.fill(); }
  },
  eggs(c, s, col, v = 0) {
    shadow(c, s, 0.36);
    c.fillStyle = '#c9b18a'; rr(c, -s * 0.52, -s * 0.02, s * 1.04, s * 0.4, s * 0.05); c.fill();
    c.fillStyle = shade('#c9b18a', 0.85);
    for (let i = 0; i < 4; i++) { circ(c, -s * 0.38 + i * s * 0.25, s * 0.18, s * 0.09); c.fill(); }
    const n = v === 1 ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const x = -s * 0.38 + i * s * 0.25;
      c.fillStyle = i % 2 ? '#f3e2c2' : '#fdf6e3';
      ell(c, x, -s * 0.14, s * 0.105, s * 0.15); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, x - s * 0.04, -s * 0.2, s * 0.035, s * 0.06, 0.3); c.fill();
    }
  },
  cheese(c, s, col) {
    shadow(c, s, 0.36);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.5, s * 0.3); c.lineTo(s * 0.5, s * 0.3);
    c.lineTo(s * 0.5, -s * 0.28);
    c.quadraticCurveTo(0, -s * 0.05, -s * 0.5, s * 0.3);
    c.fill();
    c.fillStyle = shade(col, 0.82);
    c.beginPath();
    c.moveTo(s * 0.5, s * 0.3); c.lineTo(s * 0.5, -s * 0.28);
    c.lineTo(s * 0.62, -s * 0.16); c.lineTo(s * 0.62, s * 0.3); c.closePath(); c.fill();
    c.fillStyle = shade(col, 0.72);
    for (const [x, y, r] of [[-0.2, 0.16, 0.09], [0.18, 0.08, 0.07], [0.34, 0.2, 0.055], [-0.36, 0.24, 0.05]]) {
      ell(c, s * x, s * y, s * r, s * r * 0.75); c.fill();
    }
  },
  plant(c, s, col, v = 0) {
    shadow(c, s, 0.52);
    c.strokeStyle = '#4a7a3a'; c.lineWidth = s * 0.045; c.lineCap = 'round';
    const leaves = v === 1 ? 3 : 6;
    for (let i = 0; i < leaves; i++) {
      const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.42;
      const tx = Math.cos(a) * s * 0.42, ty = -s * 0.1 + Math.sin(a) * s * 0.42;
      line(c, 0, -s * 0.08, tx, ty); c.stroke();
      c.fillStyle = i % 2 ? '#5d9247' : '#6fae52';
      ell(c, tx, ty, s * 0.13, s * 0.07, a + 0.5); c.fill();
    }
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.32, -s * 0.1); c.lineTo(s * 0.32, -s * 0.1);
    c.lineTo(s * 0.24, s * 0.48); c.lineTo(-s * 0.24, s * 0.48); c.closePath(); c.fill();
    c.fillStyle = shade(col, 1.15); rr(c, -s * 0.36, -s * 0.2, s * 0.72, s * 0.14, s * 0.04); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)';
    circ(c, 0, s * 0.18, s * 0.07); c.fill();
  },
  picture(c, s, col, v = 0) {
    shadow(c, s, 0.52);
    c.fillStyle = '#8a6428'; rr(c, -s * 0.5, -s * 0.56, s, s * 1.12, s * 0.04); c.fill();
    c.fillStyle = v === 1 ? '#31456e' : '#f2dfba';
    rr(c, -s * 0.42, -s * 0.48, s * 0.84, s * 0.96, s * 0.02); c.fill();
    if (v === 1) {
      c.fillStyle = '#f7e7ae'; circ(c, s * 0.16, -s * 0.26, s * 0.13); c.fill();
      c.fillStyle = '#31456e'; circ(c, s * 0.24, -s * 0.32, s * 0.11); c.fill();
      c.fillStyle = '#fdf3c9';
      for (const [x, y] of [[-0.28, -0.36], [-0.1, -0.14], [0.3, 0.05], [-0.3, 0.18]]) { circ(c, s * x, s * y, s * 0.028); c.fill(); }
      c.fillStyle = '#1d2a4a';
      c.beginPath(); c.moveTo(-s * 0.42, s * 0.48);
      c.quadraticCurveTo(0, s * 0.05, s * 0.42, s * 0.48); c.closePath(); c.fill();
    } else {
      // a proud loaf portrait
      c.fillStyle = '#d99a4e'; rr(c, -s * 0.28, -s * 0.05, s * 0.56, s * 0.34, s * 0.16); c.fill();
      c.strokeStyle = '#fff0cd'; c.lineWidth = s * 0.05; c.lineCap = 'round';
      for (const dx of [-0.14, 0.02, 0.18]) {
        c.beginPath(); c.moveTo(s * dx, -s * 0.02); c.lineTo(s * (dx + 0.06), s * 0.1); c.stroke();
      }
      c.fillStyle = '#b8433a'; circ(c, 0, -s * 0.28, s * 0.09); c.fill();
      c.strokeStyle = '#b98a4e'; c.lineWidth = s * 0.03;
      line(c, -s * 0.3, s * 0.4, s * 0.3, s * 0.4); c.stroke();
    }
  },
  bunting(c, s, col, v = 0) {
    const cols = ['#b8433a', '#e0a458', '#5d9247', '#3e6d8e', '#c96f9a', '#e8dcc4', '#7a5aa0'];
    const sag = Math.min(s * 0.16, 64);
    c.strokeStyle = 'rgba(90,60,35,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-s * 0.55, -sag * 0.4);
    c.quadraticCurveTo(0, sag * 1.15, s * 0.55, -sag * 0.4); c.stroke();
    const n = Math.max(7, Math.round(s / 74));
    const fw = (s * 1.1 / n) * 0.42;
    const fh = Math.min(58, s * 0.11);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = -s * 0.55 + t * s * 1.1;
      const y = -sag * 0.4 + (1 - Math.pow(2 * t - 1, 2)) * sag * 0.78;
      let fill = cols[i % cols.length];
      if (v === 1 && i === Math.floor(n / 2)) fill = '#f2c230';
      c.fillStyle = fill;
      c.beginPath();
      c.moveTo(x - fw, y); c.lineTo(x + fw, y);
      c.lineTo(x, y + fh); c.closePath(); c.fill();
    }
  },
  stool(c, s, col) {
    shadow(c, s, 0.5);
    c.fillStyle = shade(col, 0.8);
    for (const dx of [-0.34, 0.34]) {
      c.save(); c.translate(s * dx, s * 0.22); c.rotate(dx > 0 ? -0.12 : 0.12);
      c.fillRect(-s * 0.05, -s * 0.28, s * 0.1, s * 0.56); c.restore();
    }
    c.fillRect(-s * 0.36, s * 0.28, s * 0.72, s * 0.06);
    c.fillStyle = col; ell(c, 0, -s * 0.12, s * 0.5, s * 0.16); c.fill();
    c.fillStyle = shade(col, 1.15); ell(c, 0, -s * 0.17, s * 0.46, s * 0.13); c.fill();
  },
  lamp(c, s, col, v = 0) {
    c.strokeStyle = '#4a3220'; c.lineWidth = s * 0.035;
    line(c, 0, -s * 0.7, 0, -s * 0.28); c.stroke();
    if (v !== 1) {
      const g = c.createRadialGradient(0, s * 0.05, 2, 0, s * 0.05, s * 0.85);
      g.addColorStop(0, 'rgba(255,205,110,0.55)');
      g.addColorStop(1, 'rgba(255,180,80,0)');
      c.fillStyle = g; circ(c, 0, s * 0.05, s * 0.85); c.fill();
    }
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-s * 0.14, -s * 0.3); c.lineTo(s * 0.14, -s * 0.3);
    c.lineTo(s * 0.42, s * 0.14); c.lineTo(-s * 0.42, s * 0.14); c.closePath(); c.fill();
    c.fillStyle = shade(col, 0.75); ell(c, 0, s * 0.14, s * 0.42, s * 0.08); c.fill();
    c.fillStyle = v === 1 ? '#8d8578' : '#ffe2a0';
    circ(c, 0, s * 0.2, s * 0.13); c.fill();
  },
  key(c, s, col) {
    c.strokeStyle = col; c.lineWidth = s * 0.13; c.lineCap = 'round';
    circ(c, -s * 0.3, 0, s * 0.24); c.stroke();
    line(c, -s * 0.08, 0, s * 0.48, 0); c.stroke();
    line(c, s * 0.3, 0, s * 0.3, s * 0.24); c.stroke();
    line(c, s * 0.48, 0, s * 0.48, s * 0.32); c.stroke();
  },
  spoon(c, s, col) {
    c.fillStyle = col;
    ell(c, 0, -s * 0.34, s * 0.2, s * 0.3); c.fill();
    c.fillStyle = shade(col, 0.78); ell(c, 0, -s * 0.34, s * 0.13, s * 0.22); c.fill();
    c.fillStyle = col; rr(c, -s * 0.045, -s * 0.1, s * 0.09, s * 0.66, s * 0.04); c.fill();
  },
  donuts(c, s, col, v = 0) {
    shadow(c, s, 0.42);
    c.fillStyle = '#e9dcc0'; ell(c, 0, s * 0.3, s * 0.52, s * 0.13); c.fill();
    const spots = [[-0.26, 0.08], [0.24, 0.1], [0, -0.14]];
    const cols = [col, '#7a4a2b', '#f2e3c8'];
    const n = v === 1 ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const [x, y] = spots[i];
      c.fillStyle = '#e0a458'; circ(c, s * x, s * y, s * 0.24); c.fill();
      c.fillStyle = cols[i]; circ(c, s * x, s * y - s * 0.03, s * 0.21); c.fill();
      c.fillStyle = '#e9dcc0'; circ(c, s * x, s * y - s * 0.03, s * 0.085); c.fill();
      c.fillStyle = '#fff';
      for (const [dx, dy] of [[-0.1, -0.1], [0.09, -0.06], [0, 0.08], [-0.13, 0.04]]) {
        ell(c, s * (x + dx), s * (y - 0.03 + dy), s * 0.035, s * 0.018, dx * 8); c.fill();
      }
    }
  },
  cookies(c, s, col, v = 0) {
    shadow(c, s, 0.4);
    c.fillStyle = '#d8c9a8'; ell(c, 0, s * 0.3, s * 0.52, s * 0.13); c.fill();
    const spots = [[-0.28, 0.1], [0.02, 0.16], [0.3, 0.08], [-0.12, -0.12], [0.18, -0.1]];
    const n = v === 1 ? 3 : 5;
    for (let i = 0; i < n; i++) {
      const [x, y] = spots[i];
      c.fillStyle = col; circ(c, s * x, s * y, s * 0.19); c.fill();
      c.fillStyle = 'rgba(70,40,20,0.85)';
      for (const [dx, dy] of [[-0.07, -0.05], [0.06, -0.02], [0, 0.08], [0.09, 0.07]]) {
        circ(c, s * (x + dx), s * (y + dy), s * 0.032); c.fill();
      }
    }
  },
  milk(c, s, col) {
    shadow(c, s, 0.52);
    c.fillStyle = '#fdf6e3';
    rr(c, -s * 0.3, -s * 0.28, s * 0.6, s * 0.82, s * 0.08); c.fill();
    c.fillStyle = col; rr(c, -s * 0.3, -s * 0.28, s * 0.6, s * 0.24, s * 0.08); c.fill();
    c.fillStyle = shade(col, 0.85);
    c.beginPath();
    c.moveTo(-s * 0.3, -s * 0.28); c.lineTo(0, -s * 0.52); c.lineTo(s * 0.3, -s * 0.28); c.closePath(); c.fill();
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.22}px Georgia, serif`;
    c.fillText('MILK', 0, s * 0.18);
    c.strokeStyle = 'rgba(120,90,60,0.5)'; c.lineWidth = s * 0.03;
    rr(c, -s * 0.3, -s * 0.28, s * 0.6, s * 0.82, s * 0.08); c.stroke();
  },
  honey(c, s, col, v = 0) {
    shadow(c, s, 0.48);
    c.fillStyle = col;
    rr(c, -s * 0.34, -s * 0.3, s * 0.68, s * 0.78, s * 0.2); c.fill();
    c.fillStyle = shade(col, 1.18);
    for (let i = 0; i < 3; i++) { ell(c, 0, -s * 0.08 + i * s * 0.22, s * 0.3, s * 0.07); c.fill(); }
    c.fillStyle = '#8a6428'; rr(c, -s * 0.26, -s * 0.46, s * 0.52, s * 0.18, s * 0.05); c.fill();
    if (v !== 1) { // dipper
      c.strokeStyle = '#a87c3f'; c.lineWidth = s * 0.07; c.lineCap = 'round';
      line(c, s * 0.18, -s * 0.44, s * 0.44, -s * 0.78); c.stroke();
      c.fillStyle = '#c98f2e';
      for (let i = 0; i < 3; i++) { ell(c, s * 0.16, -s * 0.42 + i * s * 0.02, s * (0.13 - i * 0.02), s * 0.05); c.fill(); }
    }
    c.fillStyle = '#fdf6e3'; rr(c, -s * 0.2, s * 0.02, s * 0.4, s * 0.26, s * 0.04); c.fill();
    c.fillStyle = '#8a6428'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.16}px Georgia, serif`;
    c.fillText('HONEY', 0, s * 0.15);
  },
  book(c, s, col, v = 0) {
    shadow(c, s, 0.44);
    c.fillStyle = col; rr(c, -s * 0.36, -s * 0.48, s * 0.72, s * 0.96, s * 0.05); c.fill();
    c.fillStyle = '#f7eeda'; rr(c, -s * 0.28, -s * 0.42, s * 0.58, s * 0.84, s * 0.03); c.fill();
    c.fillStyle = shade(col, 0.8); rr(c, -s * 0.36, -s * 0.48, s * 0.13, s * 0.96, s * 0.05); c.fill();
    c.fillStyle = '#8a6428'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const title = v === 1 ? 'POEMS' : 'RECIPES';
    c.font = `bold ${s * (title.length > 5 ? 0.125 : 0.16)}px Georgia, serif`;
    c.fillText(title, s * 0.03, -s * 0.22);
    c.strokeStyle = 'rgba(138,100,40,0.65)'; c.lineWidth = s * 0.028;
    for (let i = 0; i < 3; i++) { line(c, -s * 0.16, s * (0.02 + i * 0.14), s * 0.22, s * (0.02 + i * 0.14)); c.stroke(); }
    c.fillStyle = '#b8433a'; circ(c, s * 0.03, s * 0.36, s * 0.06); c.fill();
  },
  teabox(c, s, col) {
    shadow(c, s, 0.44);
    c.fillStyle = col; rr(c, -s * 0.4, -s * 0.44, s * 0.8, s * 0.88, s * 0.05); c.fill();
    c.fillStyle = shade(col, 1.15); rr(c, -s * 0.4, -s * 0.44, s * 0.8, s * 0.2, s * 0.05); c.fill();
    c.fillStyle = '#fdf6e3'; circ(c, 0, s * 0.02, s * 0.24); c.fill();
    c.fillStyle = shade(col, 0.85); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.24}px Georgia, serif`;
    c.fillText('TEA', 0, s * 0.03);
    c.fillStyle = '#5d9247';
    ell(c, -s * 0.2, s * 0.32, s * 0.11, s * 0.055, -0.5); c.fill();
    ell(c, s * 0.2, s * 0.32, s * 0.11, s * 0.055, 0.5); c.fill();
  },
  till(c, s, col, v = 0) {
    shadow(c, s, 0.52);
    c.fillStyle = col; rr(c, -s * 0.48, -s * 0.1, s * 0.96, s * 0.62, s * 0.07); c.fill();
    c.fillStyle = shade(col, 0.78); rr(c, -s * 0.48, s * 0.3, s * 0.96, s * 0.22, s * 0.06); c.fill();
    c.fillStyle = '#f7eeda'; rr(c, -s * 0.3, -s * 0.52, s * 0.6, s * 0.34, s * 0.05); c.fill();
    c.strokeStyle = shade(col, 0.7); c.lineWidth = s * 0.04;
    rr(c, -s * 0.3, -s * 0.52, s * 0.6, s * 0.34, s * 0.05); c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${s * 0.24}px Georgia, serif`;
    c.fillText(v === 1 ? '12' : '7', 0, -s * 0.34);
    for (let r = 0; r < 2; r++) {
      for (let i = 0; i < 5; i++) {
        c.fillStyle = (r * 5 + i) % 4 === 0 ? '#b8433a' : '#e9dcc0';
        circ(c, -s * 0.34 + i * s * 0.17, s * (0.02 + r * 0.16), s * 0.055); c.fill();
      }
    }
    c.fillStyle = '#c9a15e'; circ(c, 0, s * 0.42, s * 0.05); c.fill();
  },
  cushion(c, s, col, v = 0) {
    shadow(c, s, 0.4);
    c.fillStyle = col; rr(c, -s * 0.5, -s * 0.34, s, s * 0.72, s * 0.24); c.fill();
    c.strokeStyle = shade(col, 0.75); c.lineWidth = s * 0.04;
    rr(c, -s * 0.42, -s * 0.26, s * 0.84, s * 0.56, s * 0.18); c.stroke();
    if (v !== 1) {
      c.fillStyle = '#f7e7ae';
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const rad = i % 2 ? s * 0.09 : s * 0.2;
        const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.closePath(); c.fill();
    }
    c.fillStyle = shade(col, 0.7);
    for (const [x, y] of [[-0.46, -0.3], [0.46, -0.3], [-0.46, 0.34], [0.46, 0.34]]) {
      circ(c, s * x, s * y, s * 0.05); c.fill();
    }
  },
  rug(c, s, col) {
    c.fillStyle = col; ell(c, 0, 0, s * 0.55, s * 0.2); c.fill();
    c.strokeStyle = '#f3e5c3'; c.lineWidth = s * 0.035;
    ell(c, 0, 0, s * 0.46, s * 0.15); c.stroke();
    c.strokeStyle = shade(col, 0.7);
    ell(c, 0, 0, s * 0.34, s * 0.1); c.stroke();
    c.fillStyle = '#f3e5c3';
    for (const dx of [-0.3, 0, 0.3]) { circ(c, s * dx, 0, s * 0.035); c.fill(); }
  },
  garland(c, s, col, v = 0) {
    const sag = Math.min(s * 0.18, 70);
    c.strokeStyle = '#4a7a3a'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-s * 0.55, -sag * 0.45);
    c.quadraticCurveTo(0, sag * 1.2, s * 0.55, -sag * 0.45); c.stroke();
    const full = Math.max(7, Math.round(s / 62));
    const n = v === 1 ? Math.max(3, Math.floor(full / 2)) : full;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = -s * 0.55 + t * s * 1.1;
      const y = -sag * 0.45 + (1 - Math.pow(2 * t - 1, 2)) * sag * 0.85;
      c.fillStyle = i % 2 ? '#5d9247' : '#6fae52';
      ell(c, x, y + 8, 24, 13, (t - 0.5) * 1.6); c.fill();
      ell(c, x, y - 4, 19, 10, (t - 0.5) * 1.6 - 0.7); c.fill();
      if (i % 2 === 0) { c.fillStyle = '#c2263b'; circ(c, x, y + 20, 8); c.fill(); }
    }
  },
};

export const KINDS = Object.keys(painters);

export function drawObject(c, obj) {
  const fn = painters[obj.kind];
  if (!fn) return;
  c.save();
  c.translate(obj.x, obj.y);
  if (obj.rot) c.rotate(obj.rot);
  if (obj.flip) c.scale(-1, 1);
  fn(c, obj.s, obj.col || '#c98f4e', obj.v || 0);
  c.restore();
}
