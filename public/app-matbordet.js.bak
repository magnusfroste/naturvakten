/* app.js – Matbordet. Kolhydrater, proteiner och fetter (Lgr22 KE.7-9.1.6).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.BL;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0, steg: 0
};
let ACC = [];
let duckTimer = null;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
const farg = (namn, fallback) => getComputedStyle(document.documentElement)
  .getPropertyValue(namn).trim() || fallback;

let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

/* --- ritade matvaror (nivå 1) --- */
function ritaMat(w, h, nyckel, cx, cy) {
  cx = cx || w / 2; cy = cy || h / 2;
  const s = Math.min(w, h) / 16;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (nyckel === 'potatis') {
    ctx.fillStyle = '#C9A15A';
    ctx.beginPath(); ctx.ellipse(cx, cy, 4.4 * s, 3.1 * s, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#A47F3F'; ctx.lineWidth = s * 0.14; ctx.stroke();
    ctx.fillStyle = '#8A6425';
    [[-2, -1], [1.4, 0.6], [-0.6, 1.6], [2.2, -1.4]].forEach(function (p) {
      ctx.beginPath(); ctx.ellipse(cx + p[0] * s, cy + p[1] * s, s * 0.22, s * 0.15, 0.5, 0, Math.PI * 2); ctx.fill();
    });
  } else if (nyckel === 'havregryn') {
    ctx.fillStyle = '#EDE3D0';
    ctx.beginPath(); ctx.arc(cx, cy + 0.4 * s, 3.6 * s, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#D6C8AC';
    ctx.beginPath(); ctx.ellipse(cx, cy + 0.4 * s, 3.6 * s, 0.7 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F0DFAE';
    for (let i = 0; i < 9; i += 1) {
      const a = i * 0.7, rr = (0.5 + (i % 3) * 0.75) * s;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * rr, cy + 0.1 * s + Math.sin(a) * rr * 0.45, s * 0.42, s * 0.24, a, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#C9B689'; ctx.lineWidth = s * 0.07; ctx.stroke();
    }
    ctx.strokeStyle = '#A47F3F'; ctx.lineWidth = s * 0.16;
    ctx.beginPath(); ctx.arc(cx, cy + 0.4 * s, 3.6 * s, 0, Math.PI); ctx.stroke();
  } else if (nyckel === 'kyckling') {
    ctx.fillStyle = '#F2C0B4';
    ctx.beginPath();
    ctx.moveTo(cx - 4.2 * s, cy + 0.6 * s);
    ctx.quadraticCurveTo(cx - 3.4 * s, cy - 2.4 * s, cx + 0.4 * s, cy - 2.0 * s);
    ctx.quadraticCurveTo(cx + 4.4 * s, cy - 1.6 * s, cx + 3.6 * s, cy + 1.4 * s);
    ctx.quadraticCurveTo(cx + 2.4 * s, cy + 3.4 * s, cx - 1.6 * s, cy + 2.6 * s);
    ctx.quadraticCurveTo(cx - 3.8 * s, cy + 2.2 * s, cx - 4.2 * s, cy + 0.6 * s);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#D89589'; ctx.lineWidth = s * 0.16; ctx.stroke();
    ctx.strokeStyle = '#E9AEA1'; ctx.lineWidth = s * 0.14;
    ctx.beginPath(); ctx.moveTo(cx - 3.4 * s, cy + 0.2 * s);
    ctx.quadraticCurveTo(cx, cy - 1.1 * s, cx + 3.2 * s, cy + 0.6 * s); ctx.stroke();
  } else if (nyckel === 'torsk') {
    ctx.fillStyle = '#B9C7D6';
    ctx.beginPath();
    ctx.moveTo(cx - 4 * s, cy);
    ctx.quadraticCurveTo(cx - 1 * s, cy - 2.6 * s, cx + 2.2 * s, cy - 0.7 * s);
    ctx.quadraticCurveTo(cx + 3.2 * s, cy, cx + 2.2 * s, cy + 0.7 * s);
    ctx.quadraticCurveTo(cx - 1 * s, cy + 2.6 * s, cx - 4 * s, cy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8FA2B5'; ctx.lineWidth = s * 0.15; ctx.stroke();
    ctx.fillStyle = '#8FA2B5';
    ctx.beginPath();
    ctx.moveTo(cx + 2.4 * s, cy);
    ctx.lineTo(cx + 4.3 * s, cy - 1.7 * s);
    ctx.lineTo(cx + 4.1 * s, cy + 1.7 * s);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 0.4 * s, cy - 2.1 * s); ctx.lineTo(cx + 0.7 * s, cy - 3.3 * s);
    ctx.lineTo(cx + 1.4 * s, cy - 1.8 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2C2A26';
    ctx.beginPath(); ctx.arc(cx - 2.6 * s, cy - 0.5 * s, s * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7C8FA3'; ctx.lineWidth = s * 0.12;
    ctx.beginPath(); ctx.moveTo(cx - 2.2 * s, cy + 0.5 * s);
    ctx.quadraticCurveTo(cx - 0.6 * s, cy + 1.2 * s, cx + 1.2 * s, cy + 0.4 * s); ctx.stroke();
  } else if (nyckel === 'smor') {
    ctx.fillStyle = '#EFE7D6';
    ctx.beginPath(); ctx.ellipse(cx, cy + 2.6 * s, 5 * s, 1.2 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#CFC2A8'; ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.fillStyle = '#F3D873';
    const bw = 5.4 * s, bh = 2.4 * s, bx = cx - bw / 2, by = cy + 1.9 * s - bh;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, s * 0.3); ctx.fill();
    ctx.fillStyle = '#E8C757';
    ctx.beginPath();
    ctx.moveTo(bx, by); ctx.lineTo(bx + 1.1 * s, by - 1.1 * s);
    ctx.lineTo(bx + bw + 1.1 * s, by - 1.1 * s); ctx.lineTo(bx + bw, by);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F7E49B';
    ctx.beginPath();
    ctx.moveTo(bx + bw, by); ctx.lineTo(bx + bw + 1.1 * s, by - 1.1 * s);
    ctx.lineTo(bx + bw + 1.1 * s, by + bh - 1.1 * s); ctx.lineTo(bx + bw, by + bh);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#D9BF52'; ctx.lineWidth = s * 0.12;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, s * 0.3); ctx.stroke();
  }
}

/* --- symbolbilder (nivå 2 och 3) --- */
function ritaBil(w, h, namn, cx, cy) {
  cx = cx || w / 2; cy = cy || h / 2;
  const s = Math.min(w, h) / 14;
  const guld = farg('--guld', '#E8B94A'), gron = farg('--accent', '#2E7D4F');
  const lera = farg('--lera', '#B4552D'), ink = farg('--ink', '#2C2A26');
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  switch (namn) {
    case 'blixt':
      ctx.fillStyle = guld;
      ctx.beginPath();
      ctx.moveTo(cx + 0.6 * s, cy - 4 * s); ctx.lineTo(cx - 2.2 * s, cy + 0.4 * s);
      ctx.lineTo(cx - 0.2 * s, cy + 0.4 * s); ctx.lineTo(cx - 1 * s, cy + 4 * s);
      ctx.lineTo(cx + 2.4 * s, cy - 0.8 * s); ctx.lineTo(cx + 0.3 * s, cy - 0.8 * s);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#C99A25'; ctx.lineWidth = s * 0.14; ctx.stroke();
      break;
    case 'tegel': {
      ctx.fillStyle = lera;
      const bw = 3.4 * s, bh = 1.4 * s;
      for (let r = 0; r < 3; r += 1) {
        const off = (r % 2) ? bw * 0.5 : 0;
        for (let c = -1; c < 2; c += 1) {
          const x = cx + off + c * (bw + 0.3 * s) - 1.6 * s, y = cy - 2.4 * s + r * (bh + 0.3 * s);
          ctx.beginPath(); ctx.roundRect(x, y, bw, bh, s * 0.18); ctx.fill();
          ctx.strokeStyle = '#8E421F'; ctx.lineWidth = s * 0.1; ctx.stroke();
        }
      }
      break;
    }
    case 'tunna':
      ctx.fillStyle = lera;
      ctx.beginPath();
      ctx.moveTo(cx - 2.6 * s, cy - 3.2 * s);
      ctx.lineTo(cx + 2.6 * s, cy - 3.2 * s);
      ctx.quadraticCurveTo(cx + 3.6 * s, cy, cx + 2.6 * s, cy + 3.2 * s);
      ctx.lineTo(cx - 2.6 * s, cy + 3.2 * s);
      ctx.quadraticCurveTo(cx - 3.6 * s, cy, cx - 2.6 * s, cy - 3.2 * s);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8E421F'; ctx.lineWidth = s * 0.16;
      [-2, 2].forEach(function (dy) { ctx.beginPath(); ctx.ellipse(cx, cy + dy * s, 2.9 * s, 0.7 * s, 0, 0, Math.PI * 2); ctx.stroke(); });
      ctx.fillStyle = '#5E2E14';
      ctx.beginPath(); ctx.roundRect(cx - 0.9 * s, cy - 4.4 * s, 1.8 * s, 1.3 * s, s * 0.2); ctx.fill();
      break;
    case 'matare':
      ctx.fillStyle = '#fff'; ctx.strokeStyle = ink; ctx.lineWidth = s * 0.2;
      ctx.beginPath(); ctx.roundRect(cx - 4 * s, cy - 2.6 * s, 8 * s, 5.2 * s, s * 0.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = gron;
      ctx.beginPath(); ctx.roundRect(cx - 3.2 * s, cy - 1.8 * s, 2.2 * s, 3.6 * s, s * 0.2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(cx - 0.4 * s, cy - 1.8 * s, 1.4 * s, 3.6 * s, s * 0.2); ctx.fill();
      ctx.fillStyle = '#D0492B';
      ctx.beginPath(); ctx.roundRect(cx + 1.6 * s, cy - 1.8 * s, 1.6 * s, 3.6 * s, s * 0.2); ctx.fill();
      ctx.fillStyle = ink; ctx.fillRect(cx + 4 * s, cy - 1.1 * s, 0.9 * s, 2.2 * s);
      break;
    case 'hjarla':
      ctx.fillStyle = '#F2B8B0';
      ctx.beginPath(); ctx.arc(cx, cy, 3.4 * s, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#D38D84'; ctx.lineWidth = s * 0.15; ctx.stroke();
      ctx.strokeStyle = '#B96A61'; ctx.lineWidth = s * 0.18;
      [[-1.5, -0.9], [1.4, -1.1], [-0.2, 1.3], [1.9, 1.1]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(cx + p[0] * s, cy + p[1] * s, s * 0.75, 0.4, 4.6); ctx.stroke();
      });
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.arc(cx, cy, 3.4 * s, 0, Math.PI * 2);
      ctx.globalAlpha = 0.14; ctx.fill(); ctx.globalAlpha = 1;
      break;
    case 'snoflinga': {
      ctx.strokeStyle = gron; ctx.lineWidth = s * 0.28;
      for (let a = 0; a < 3; a += 1) {
        const ang = a * Math.PI / 3;
        const dx = Math.cos(ang) * 4 * s, dy = Math.sin(ang) * 4 * s;
        ctx.beginPath(); ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy); ctx.stroke();
        [1.5, 2.7].forEach(function (f) {
          [[1, 1], [-1, 1]].forEach(function (sgn) {
            const px = cx + dx / 4 * f * sgn[0] * (dx ? 1 : 0);
            const bx = cx + (dx * f / 4), by = cy + (dy * f / 4);
            const ox = Math.cos(ang + sgn[1] * 1.1) * 1.3 * s * (sgn[0] > 0 ? 1 : -1);
            const oy = Math.sin(ang + sgn[1] * 1.1) * 1.3 * s * (sgn[0] > 0 ? 1 : -1);
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + ox, by + oy); ctx.stroke();
          });
        });
      }
      break;
    }
    case 'hantel':
      ctx.strokeStyle = '#8FA2B5'; ctx.lineWidth = s * 0.6;
      ctx.beginPath(); ctx.moveTo(cx - 2.4 * s, cy); ctx.lineTo(cx + 2.4 * s, cy); ctx.stroke();
      ctx.fillStyle = ink;
      [[-1, 0], [1, 0]].forEach(function (p) {
        const x = cx + p[0] * 3 * s;
        ctx.beginPath(); ctx.roundRect(x - 0.9 * s, cy - 2.3 * s, 1.8 * s, 4.6 * s, s * 0.3); ctx.fill();
        ctx.fillStyle = lera;
        ctx.beginPath(); ctx.roundRect(x - 0.55 * s, cy - 3.1 * s, 1.1 * s, 6.2 * s, s * 0.3); ctx.fill();
        ctx.fillStyle = ink;
      });
      break;
    case 'plaster':
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(-0.6);
      ctx.fillStyle = '#F0D3A0';
      ctx.beginPath(); ctx.roundRect(-3.6 * s, -1.3 * s, 7.2 * s, 2.6 * s, s * 1.3); ctx.fill();
      ctx.strokeStyle = '#D8B576'; ctx.lineWidth = s * 0.14; ctx.stroke();
      ctx.fillStyle = '#E8B98A';
      ctx.beginPath(); ctx.roundRect(-1.3 * s, -1.3 * s, 2.6 * s, 2.6 * s, s * 0.4); ctx.fill();
      ctx.fillStyle = '#C89161';
      [-0.7, 0.7].forEach(function (dx) { [-0.6, 0.6].forEach(function (dy) {
        ctx.beginPath(); ctx.arc(dx * s, dy * s, s * 0.16, 0, Math.PI * 2); ctx.fill(); }); });
      ctx.restore();
      break;
    case 'batteri':
      ctx.strokeStyle = ink; ctx.lineWidth = s * 0.24;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.roundRect(cx - 4.2 * s, cy - 2.4 * s, 8.4 * s, 4.8 * s, s * 0.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.roundRect(cx + 4.2 * s, cy - 1 * s, 1 * s, 2 * s, s * 0.15); ctx.fill();
      ctx.fillStyle = '#D0492B';
      ctx.beginPath(); ctx.roundRect(cx - 3.6 * s, cy - 1.8 * s, 1.5 * s, 3.6 * s, s * 0.3); ctx.fill();
      ctx.fillStyle = '#D9CBB3';
      ctx.beginPath(); ctx.roundRect(cx - 1.7 * s, cy - 1.8 * s, 5.3 * s, 3.6 * s, s * 0.3); ctx.fill();
      break;
    case 'lada':
      ctx.fillStyle = lera;
      ctx.beginPath();
      ctx.moveTo(cx - 4 * s, cy + 3 * s); ctx.lineTo(cx - 4 * s, cy - 1 * s);
      ctx.lineTo(cx, cy - 4 * s); ctx.lineTo(cx + 4 * s, cy - 1 * s);
      ctx.lineTo(cx + 4 * s, cy + 3 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8E421F';
      ctx.beginPath(); ctx.moveTo(cx - 4.6 * s, cy - 0.8 * s); ctx.lineTo(cx, cy - 4.6 * s);
      ctx.lineTo(cx + 4.6 * s, cy - 0.8 * s); ctx.lineTo(cx + 3.4 * s, cy - 0.4 * s);
      ctx.lineTo(cx, cy - 3.6 * s); ctx.lineTo(cx - 3.4 * s, cy - 0.4 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6E4526';
      ctx.beginPath(); ctx.roundRect(cx - 1.5 * s, cy - 0.4 * s, 3 * s, 3.4 * s, s * 0.2); ctx.fill();
      ctx.fillStyle = guld;
      ctx.beginPath(); ctx.arc(cx, cy + 1.3 * s, s * 0.5, 0, Math.PI * 2); ctx.fill();
      break;
    default:
      ctx.fillStyle = farg('--kant', '#E3D9C7');
      ctx.beginPath(); ctx.arc(cx, cy, 3 * s, 0, Math.PI * 2); ctx.fill();
  }
}

function rita(w, h) {
  const papper = farg('--papper', '#FBF7EF');
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = papper;
  ctx.fillRect(0, 0, w, h);
  const n = niva(), u = uppgift();
  if (!n || !u) return;

  if (n.typ === 'mat') {
    /* en ram runt tallriken, som ett värdigt uppgiftskort */
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = farg('--kant', '#E3D9C7'); ctx.lineWidth = 3;
    const lw = Math.min(w * 0.9, 560), lh = Math.min(h * 0.92, 380);
    const x0 = Math.round((w - lw) / 2), y0 = Math.round((h - lh) / 2);
    ctx.beginPath(); ctx.roundRect(x0, y0, lw, lh, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = farg('--guld', '#E8B94A');
    ctx.beginPath(); ctx.arc(x0 + 16, y0 + 16, 7, 0, Math.PI * 2); ctx.fill();
    ritaMat(lw, lh, u.rit, x0 + lw / 2, y0 + lh / 2);
  } else if (n.typ === 'funktion') {
    /* de tre näringskulorna som fond längst ner, funktionens symbol i mitten,
       Kotten tänker nere till höger (genom #kotte) */
    ctx.globalAlpha = 0.35;
    D.NK.forEach(function (kd, i2) {
      ctx.fillStyle = kd.farg;
      ctx.beginPath();
      ctx.arc(w / 2 + (i2 - 1) * Math.min(w, h) * 0.22, h - Math.min(w, h) * 0.10,
              Math.min(w, h) * 0.055, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ritaBil(w, h, u.bil, w / 2 - Math.min(w, h) * 0.02, h * 0.46);
  } else {
    /* situationen: en bilden av storlek mitt på skärmen */
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = farg('--kant', '#E3D9C7'); ctx.lineWidth = 3;
    const lw = Math.min(w * 0.9, 560), lh = Math.min(h * 0.92, 380);
    const x0 = Math.round((w - lw) / 2), y0 = Math.round((h - lh) / 2);
    ctx.beginPath(); ctx.roundRect(x0, y0, lw, lh, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = farg('--guld', '#E8B94A');
    ctx.beginPath(); ctx.arc(x0 + 16, y0 + 16, 7, 0, Math.PI * 2); ctx.fill();
    ritaBil(lw, lh, u.bil, x0 + lw / 2, y0 + lh / 2);
  }
}

/* ---------- uppgiftsflöde ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function blanda(alts) {
  const a = alts.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  const first = alts.findIndex(function (x) { return x.ratt; });
  if (a[0] && a[0].ratt && first === 0 && a[1] && !a[1].ratt) a.push(a.shift());
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  ACC = blanda(D.alternativ(uppgift(), niva()));
  ACC.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svarKnapp';
    b.style.borderTopColor = alt.farg;
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  clearTimeout(duckTimer);
  duckTimer = null;
  const u = uppgift();
  $('#fragText').textContent = D.fraga(u, niva());
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  if (niva().typ === 'funktion') { kk.innerHTML = kotten('tanker'); kk.className = 'hopp'; setTimeout(function () { kk.className = ''; }, 300); }
  else { kk.innerHTML = ''; kk.className = ''; }
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u, niva()));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      S.samling += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    const txt = D.bra(uppgift(), niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1500);
    return;
  }
  S.fel += 1;
  if (btn) btn.classList.add('felval');
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  S.klar = true;
  const txt = D.fel2(uppgift(), niva());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  stegaVidare(1800);
}

function stegaVidare(extra) {
  duckTimer = setTimeout(function () {
    if ($('#spel').hidden || !S.klar) return;
    S.i += 1;
    if (S.i >= niva().uppgifter.length) return klartNiva();
    startaBild();
  }, extra);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '3') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, D: D
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();