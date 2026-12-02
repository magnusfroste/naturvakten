/* app.js – Naturvakten. Människans påverkan på naturen och ekosystemtjänster (Lgr22 BI.7-9.1.4).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.NV;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0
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

/* ---------- de arter barnet får tillbaka, en per rätt svar ---------- */
const ARTER = ['blomma', 'humla', 'fjäril', 'fågel', 'fisk', 'groda', 'svamp'];

function ritaArt(nyckel, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (nyckel === 'blomma') {
    ctx.strokeStyle = '#4E7A33'; ctx.lineWidth = s * 0.16;
    ctx.beginPath(); ctx.moveTo(0, s * 1.1); ctx.lineTo(0, s * 0.1); ctx.stroke();
    ctx.fillStyle = '#E8B94A';
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55 - s * 0.2, s * 0.42, s * 0.3, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#B4552D';
    ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (nyckel === 'humla') {
    ctx.fillStyle = '#E8B94A';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.85, s * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2C2A26';
    ctx.fillRect(-s * 0.25, -s * 0.52, s * 0.28, s * 1.04);
    ctx.fillRect(s * 0.28, -s * 0.42, s * 0.22, s * 0.84);
    ctx.globalAlpha = 0.55; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.75, s * 0.42, s * 0.26, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#2C2A26';
    ctx.beginPath(); ctx.arc(-s * 0.8, -s * 0.15, s * 0.22, 0, Math.PI * 2); ctx.fill();
  } else if (nyckel === 'fjäril') {
    ctx.fillStyle = '#D9734E';
    ctx.beginPath(); ctx.ellipse(-s * 0.45, -s * 0.2, s * 0.55, s * 0.7, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(s * 0.45, -s * 0.2, s * 0.55, s * 0.7, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2C2A26';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.12, s * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(-s * 0.3, -s * 1.0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(s * 0.3, -s * 1.0); ctx.stroke();
  } else if (nyckel === 'fågel') {
    ctx.fillStyle = '#3F6E9A';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.75, s * 0.5, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-s * 0.62, -s * 0.28, s * 0.34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E8B94A';
    ctx.beginPath(); ctx.moveTo(-s * 0.92, -s * 0.3); ctx.lineTo(-s * 1.25, -s * 0.2); ctx.lineTo(-s * 0.9, -s * 0.1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(s * 0.5, -s * 0.05); ctx.lineTo(s * 1.0, -s * 0.35); ctx.stroke();
  } else if (nyckel === 'fisk') {
    ctx.fillStyle = '#5C8FA8';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.8, s * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s * 0.7, 0); ctx.lineTo(s * 1.2, -s * 0.45); ctx.lineTo(s * 1.2, s * 0.45); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2C2A26';
    ctx.beginPath(); ctx.arc(-s * 0.42, -s * 0.1, s * 0.1, 0, Math.PI * 2); ctx.fill();
  } else if (nyckel === 'groda') {
    ctx.fillStyle = '#4E8C3A';
    ctx.beginPath(); ctx.ellipse(0, s * 0.1, s * 0.75, s * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.45, s * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.4, -s * 0.45, s * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.48, s * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.4, -s * 0.48, s * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2C2A26';
    ctx.beginPath(); ctx.arc(-s * 0.4, -s * 0.48, s * 0.06, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.4, -s * 0.48, s * 0.06, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#B4552D';
    ctx.beginPath(); ctx.arc(0, -s * 0.25, s * 0.7, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F0E6D2';
    ctx.fillRect(-s * 0.2, -s * 0.2, s * 0.4, s * 0.95);
  }
  ctx.restore();
}

/* ---------- landskapet: ängen, sjön och jorden ---------- */
function ritaLandskap(w, h, typ) {
  const himmel = typ === 'sjo' ? '#DCEEF5' : '#E7F1E3';
  ctx.fillStyle = himmel;
  ctx.fillRect(0, 0, w, h);

  if (typ === 'jord') {
    const r = Math.min(w, h) * 0.33, cx = w / 2, cy = h * 0.46;
    ctx.fillStyle = '#9CC3DE';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4E8C3A';
    ctx.beginPath(); ctx.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.42, r * 0.55, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + r * 0.45, cy + r * 0.1, r * 0.3, r * 0.5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + r * 0.05, cy + r * 0.62, r * 0.28, r * 0.18, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7FA9C4'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    return;
  }

  /* sol */
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(w * 0.82, h * 0.16, Math.min(w, h) * 0.055, 0, Math.PI * 2); ctx.fill();

  /* kullar */
  ctx.fillStyle = typ === 'sjo' ? '#C7DCC4' : '#CBDDBE';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.55);
  ctx.quadraticCurveTo(w * 0.22, h * 0.36, w * 0.46, h * 0.55);
  ctx.quadraticCurveTo(w * 0.72, h * 0.38, w, h * 0.55);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  if (typ === 'sjo') {
    /* vattnet */
    ctx.fillStyle = '#8FBFD8';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.quadraticCurveTo(w * 0.3, h * 0.56, w * 0.55, h * 0.62);
    ctx.quadraticCurveTo(w * 0.8, h * 0.68, w, h * 0.6);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
    for (let i = 0; i < 4; i += 1) {
      const y = h * (0.7 + i * 0.07);
      ctx.beginPath(); ctx.moveTo(w * 0.08 + i * 14, y);
      ctx.quadraticCurveTo(w * 0.18 + i * 14, y - 5, w * 0.28 + i * 14, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    /* vass */
    ctx.strokeStyle = '#4E7A33'; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i += 1) {
      const x = w * 0.06 + i * 9;
      ctx.beginPath(); ctx.moveTo(x, h * 0.66); ctx.lineTo(x + 3, h * 0.66 - 22 - (i % 3) * 7); ctx.stroke();
    }
  } else {
    /* ängen: grässtrån och blommor */
    ctx.fillStyle = '#7FAE5C';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    ctx.strokeStyle = '#6A9A4A'; ctx.lineWidth = 2;
    for (let i = 0; i < 26; i += 1) {
      const x = (i * 37) % w, y = h * 0.64 + ((i * 23) % Math.max(10, h * 0.3));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y - 10); ctx.stroke();
    }
    for (let i = 0; i < 7; i += 1) {
      ritaArt('blomma', w * (0.1 + i * 0.12), h * 0.72 + (i % 3) * 14, Math.min(w, h) * 0.035);
    }
  }
}

function rita(w, h) {
  const n = niva();
  ritaLandskap(w, h, n ? n.typ : 'ang');
  /* arterna barnet har fått tillbaka, i en rad längst ner */
  const antal = S.samling;
  if (antal > 0) {
    const s = Math.min(w, h) * 0.028;
    const steg = Math.min(56, (w * 0.78) / Math.max(antal, 1));
    const x0 = w * 0.12;
    const y = h - s * 1.6;
    for (let i = 0; i < antal; i += 1) {
      ritaArt(ARTER[i % ARTER.length], x0 + i * steg, y, s);
    }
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
  ACC = blanda(D.alternativ(uppgift()));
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
  $('#fragText').textContent = D.fraga(u);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker'); kk.className = 'hopp';
  setTimeout(function () { kk.className = ''; }, 300);
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u));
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
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    S.samling += 1;
    layout();
    const txt = D.bra(uppgift());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1600);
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
  const txt = D.fel2(uppgift());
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
  stegaVidare(1900);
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
    kotten: kotten, D: D, rita: rita
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
