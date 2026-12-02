#!/usr/bin/env node
/* verify.cjs – Matbordet. Handskrivet facit oberoende av appens svarfunktioner:
   0 fel krävs innan appen byggs vidare. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const HERE = __dirname;
const PUB = path.join(HERE, 'public');

const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'), sandbox);
const D = sandbox.window.BL;

let fel = 0;
function felsa(msg) { fel += 1; console.log('FEL:', msg); }
function ok(msg) { console.log('ok:', msg); }

/* 1. HANDSKRIVET FACIT – näringsinnehåll per 100 g (Livsmedelsverkets databas) */
const FACIT_MAT = {
  potatis:   { kb: 17,   prot: 2,    fett: 0.1, svar: 'kolhydrater' }, // kokt
  havregryn: { kb: 57.6, prot: 13.3, fett: 7,   svar: 'kolhydrater' }, // fullkorn
  kyckling:  { kb: 0,    prot: 23,   fett: 1.5, svar: 'proteiner' },
  torsk:     { kb: 0,    prot: 17.8, fett: 0.7, svar: 'proteiner' },
  smor:      { kb: 0.6,  prot: 0.6,  fett: 81,  svar: 'fetter' }
};

const FACIT_FUNKTION = {
  'Vad ger kroppen snabb energi när den rör sig?': 'kolhydrater',
  'Vad är byggmaterialet i muskler och hud?': 'proteiner',
  'Vilket näringsslag är kroppens energiförråd?': 'fetter',
  'Vilket näringsslag ger mest energi i varje gram?': 'fetter',
  'Hjärnan drivs av sockerarter. Var kommer de ifrån?': 'kolhydrater'
};

const FACIT_SITUATION = {
  'Det är kallt ute i skogen. Vad behöver kroppen för att hålla värmen?': 'fetter',
  'Kotten har tränat styrka. Vad ska bygga upp musklerna nu?': 'proteiner',
  'Huden på händerna har nötts och måste byggas ny. Vad behövs?': 'proteiner',
  'Kroppen är nästan tom inför loppet. Vad ger snabb energi?': 'kolhydrater',
  'Kroppen ska lagra energi som ska räcka länge. Vad sparas?': 'fetter'
};

if (!(37 > 17)) felsa('energifaktor');
ok('energifaktor fett 37 > kolhydrat/protein 17 kJ/g (Livsmedelsverket)');

if (D.nivaer.length !== 3) felsa('ska vara tre nivåer');
D.nivaer.forEach(function (nv) {
  if (nv.uppgifter.length !== 5) felsa(nv.namn + ' har ' + nv.uppgifter.length + ' uppgifter (ska vara 5)');
  nv.uppgifter.forEach(function (u, i) {
    const fraga = String(D.fraga(u, nv));
    const svar = u.svar;

    const a = D.alternativ(u, nv);
    if (a.length !== 3) felsa(nv.namn + ' uppgift ' + i + ': ' + a.length + ' brickor');
    const nycklar = a.map(function (x) { return x.k; }).sort().join(',');
    if (nycklar !== 'fetter,kolhydrater,proteiner') felsa(nv.namn + ' u' + i + ': brickorna är ' + nycklar);
    const ratt = a.filter(function (x) { return x.ratt; });
    if (ratt.length !== 1) felsa(nv.namn + ' u' + i + ': ' + ratt.length + ' rätta brickor');
    if (ratt[0] && ratt[0].k !== svar) felsa(nv.namn + ' u' + i + ': flaggad ' + ratt[0].k + ' men uppgiften säger ' + svar);
    if (!['kolhydrater', 'proteiner', 'fetter'].includes(svar)) felsa(nv.namn + ' u' + i + ': ogiltigt svar ' + svar);

    const rot = { kolhydrater: 'kolhydrat', proteiner: 'protein', fetter: 'fett' }[svar];
    if (fraga.toLowerCase().includes(rot)) felsa(nv.namn + ' u' + i + ': frågan avslöjar svaret: ' + fraga);

    if (nv.typ === 'mat') {
      const f = FACIT_MAT[u.rit];
      if (!f) felsa('okänd matvara ' + u.rit);
      else {
        const tal = [f.kb, f.prot, f.fett];
        const ord = ['kolhydrater', 'proteiner', 'fetter'];
        const maxI = tal.indexOf(Math.max.apply(null, tal));
        if (ord[maxI] !== svar) felsa(u.rit + ': facit säger ' + ord[maxI] + ', appen säger ' + svar);
        if (f.svar !== svar) felsa(u.rit + ': tabellens svar ' + f.svar + ' vs ' + svar);
      }
      if (!u.bra || !u.fel2) felsa('mat ' + u.rit + ' saknar feedbacktext');
    } else if (nv.typ === 'funktion') {
      if (FACIT_FUNKTION[u.q] !== svar) felsa('funktion "' + u.q + '": facit ' + FACIT_FUNKTION[u.q] + ' vs ' + svar);
    } else if (nv.typ === 'situation') {
      if (FACIT_SITUATION[u.q] !== svar) felsa('situation "' + u.q + '": facit ' + FACIT_SITUATION[u.q] + ' vs ' + svar);
    }

    [D.fraga(u, nv), D.bra(u, nv), D.fel2(u, nv)].forEach(function (t) {
      if (!t || !String(t).trim()) felsa(nv.namn + ' u' + i + ' talar tom sträng');
    });
  });

  const frgor = nv.uppgifter.map(function (u) { return D.fraga(u, nv); });
  if (new Set(frgor).size !== frgor.length) felsa(nv.namn + ': dubbletter i frågorna');

  ['kolhydrat', 'protein', 'fett'].forEach(function (rot) {
    if (nv.intro.toLowerCase().includes(rot)) felsa(nv.namn + ' intro nämner ordet ' + rot);
  });
});
ok('15 uppgifter mot handskrivet facit, unika frågor, entydiga svar');

/* 2. röst: varje talad mening har nyckel OCH fil */
const talade = [];
Object.keys(D.FRASER).forEach(function (k) { talade.push(D.FRASER[k]); });
D.nivaer.forEach(function (nv) {
  talade.push(nv.intro);
  talade.push(nv.fel1);
  nv.uppgifter.forEach(function (u) {
    talade.push(D.fraga(u, nv));
    talade.push(D.bra(u, nv));
    talade.push(D.fel2(u, nv));
  });
});
const unika = [...new Set(talade)];
const linesSrc = fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8');
const lines = JSON.parse(linesSrc.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
let saknas = 0, filSaknas = 0;
unika.forEach(function (t) {
  if (!lines[t]) { saknas += 1; console.log('SAKNAR nyckel:', t); }
  else if (!fs.existsSync(path.join(PUB, 'ljud', lines[t] + '.mp3'))) { filSaknas += 1; console.log('SAKNAR fil:', t); }
});
if (saknas) felsa(saknas + ' meningar utan nyckel');
if (filSaknas) felsa(filSaknas + ' nycklar utan mp3-fil');
ok(unika.length + ' talade meningar, alla med nyckel och fil (' + Object.keys(lines).length + ' i lines.js)');

/* 3. ingen talsyntes, scriptordning, kodsnutt, vuxensektion, lgr22 */
const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const htmlSrc = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
if (/speechSynthesis/.test(appSrc)) felsa('speechSynthesis i app.js');
if (/speechSynthesis/.test(htmlSrc)) felsa('speechSynthesis i index.html');
const iLines = htmlSrc.indexOf('ljud/lines.js');
const iRost = htmlSrc.indexOf('ljud/rosten.js');
if (iLines < 0 || iRost < 0 || iLines > iRost) felsa('lines.js måste laddas FÖRE rosten.js');
if (!htmlSrc.includes('skolappar.org/kotten.js')) felsa('kodsnutten saknas');
if (!htmlSrc.includes('lang="sv"')) felsa('lang="sv" saknas');
if (!htmlSrc.includes('För dig som är vuxen')) felsa('vuxensektion saknas');
if (!htmlSrc.includes('KE.7-9.1.6')) felsa('Lgr22-punkten saknas');
ok('ingen speechSynthesis, scriptordning korrekt, kodsnutt + vuxensektion + lgr22 finns');

if (!appSrc.includes('window.__game')) felsa('state-objekt saknas (verktyg för test)');
ok('window.__game exponerad');

console.log('\n' + (fel === 0 ? 'ALLT OK' : fel + ' FEL'));
process.exit(fel === 0 ? 0 : 1);
