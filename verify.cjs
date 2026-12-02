#!/usr/bin/env node
/* verify.cjs – Naturvakten. Handskrivet facit oberoende av appens data:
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
const D = sandbox.window.NV;

let fel = 0;
function felsa(msg) { fel += 1; console.log('FEL:', msg); }
function ok(msg) { console.log('ok:', msg); }

/* 1. HANDSKRIVET FACIT – frågan (förkortad) → det enda rätta svaret */
const FACIT = {
  'Ängen slås mitt i sommaren': 'Slå ängen sent på sommaren',
  'En äng har vuxit igen': 'Låt får eller kor beta där',
  'Bönderna vill ha kvar humlor': 'Lämna blomremsor och sluta med insektsmedel',
  'Alla gamla döda träd': 'Död ved och gamla träd',
  'Jorden från åkern blåser bort': 'En remsa med gräs och blommor mellan åker och äng',
  'Sjön får för mycket näring': 'En våtmark innan vattnet når sjön',
  'Regnet sköljer jord': 'En kantzon med gräs och buskar vid stranden',
  'Fiskarna hittar ingenstans': 'Sten och död ved i vattnet',
  'Ett kraftverk stoppar': 'En fiskväg förbi kraftverket',
  'Algblomningen kommer': 'Mindre gödsel på åkrarna runt sjön',
  'Bina flyger mellan blommorna': 'Pollinering',
  'Vattnet blir renare': 'Vattenrening',
  'Mangroveskogen vid kusten': 'Skydd mot översvämning',
  'Regnskogen lagrar kol': 'Kolförvaring',
  'En skog med bara en trädsort': 'Blanda flera trädslag'
};

/* Lgr22 BI.7-9.1.4, ordagrant ur Skolverket */
const LGR22 = 'Människans påverkan på naturen lokalt och globalt samt hur man på individ- och samhällsnivå kan främja hållbar utveckling. Betydelsen av biologisk mångfald och ekosystemtjänster.';

if (!D) { console.log('FEL: window.NV saknas'); process.exit(1); }
if (D.nivaer.length !== 3) felsa('ska vara tre nivåer');
ok('tre nivåer');

const sedda = {};
D.nivaer.forEach(function (nv) {
  if (nv.uppgifter.length !== 5) felsa(nv.namn + ' har ' + nv.uppgifter.length + ' uppgifter (ska vara 5)');
  nv.uppgifter.forEach(function (u, i) {
    const id = nv.namn + ' u' + (i + 1);
    const fraga = String(D.fraga(u));

    /* facit: varje fråga måste finnas i den handskrivna listan och svaret stämma */
    const nyckel = Object.keys(FACIT).find(function (k) { return fraga.indexOf(k) === 0; });
    if (!nyckel) felsa(id + ': frågan finns inte i handskrivna facit – ' + fraga.slice(0, 40));
    else if (FACIT[nyckel] !== u.svar) felsa(id + ': svar ' + u.svar + ' men facit säger ' + FACIT[nyckel]);
    if (nyckel) { sedda[nyckel] = 1; }

    /* tre brickor, olika, exakt ett rätt */
    const a = D.alternativ(u);
    if (a.length !== 3) felsa(id + ': ' + a.length + ' brickor');
    const texter = a.map(function (x) { return x.t; });
    if (new Set(texter).size !== 3) felsa(id + ': brickorna är inte olika');
    const ratt = a.filter(function (x) { return x.ratt; });
    if (ratt.length !== 1) felsa(id + ': ' + ratt.length + ' rätta brickor');
    if (ratt.length === 1 && ratt[0].t !== u.svar) felsa(id + ': rätt bricka är inte svarstexten');

    /* frågan får inte avslöja svaret */
    if (fraga.toLowerCase().indexOf(u.svar.toLowerCase()) >= 0) {
      felsa(id + ': frågan innehåller svaret');
    }
    /* återkopplingen ska finnas och nämna något om saken */
    if (!u.bra || u.bra.length < 20) felsa(id + ': förklaringen är för kort');
    if (!u.fel2 || u.fel2.length < 15) felsa(id + ': andra felet saknar förklaring');
    if (!u.bra.startsWith('Rätt!')) felsa(id + ': förklaringen börjar inte med Rätt!');
  });
});

Object.keys(FACIT).forEach(function (k) {
  if (!sedda[k]) felsa('facitposten används inte: ' + k);
});
ok('15 uppgifter matchar handskrivet facit');

/* nivåerna tränar tre olika saker */
if (D.nivaer[0].typ !== 'ang' || D.nivaer[1].typ !== 'sjo' || D.nivaer[2].typ !== 'jord') {
  felsa('nivåernas scener ska vara äng, sjö, jord');
}
ok('tre scener: äng, sjö, jord');

/* 2. RÖSTEN – varje mening appen säger har en mp3-fil, ingen talsyntes */
const ljudSandbox = { window: {}, console };
vm.createContext(ljudSandbox);
vm.runInContext(fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8'), ljudSandbox);
const ROST = ljudSandbox.window.__ROST || {};
const meningar = new Set(Object.values(D.FRASER));
D.nivaer.forEach(function (nv) {
  meningar.add(nv.intro);
  meningar.add(D.fel1(nv));
  nv.uppgifter.forEach(function (u) {
    meningar.add(D.fraga(u));
    meningar.add(D.bra(u));
    meningar.add(D.fel2(u));
  });
});
let utanFil = 0;
meningar.forEach(function (m) {
  if (!ROST[m]) { utanFil += 1; felsa('saknar mp3: ' + m.slice(0, 60)); }
  else if (!fs.existsSync(path.join(PUB, 'ljud', ROST[m] + '.mp3'))) {
    utanFil += 1; felsa('mp3-filen finns inte: ' + ROST[m] + '.mp3');
  }
});
if (!utanFil) ok(meningar.size + ' meningar, alla med mp3-fil');

const appjs = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
if (appjs.indexOf('speechSynthesis') >= 0) felsa('app.js använder speechSynthesis');
if (html.indexOf('speechSynthesis') >= 0) felsa('index.html använder speechSynthesis');
ok('ingen talsyntes i koden');

if (html.indexOf('ljud/lines.js') > html.indexOf('ljud/rosten.js') || html.indexOf('ljud/lines.js') < 0) {
  felsa('lines.js måste laddas före rosten.js');
}
ok('scriptordning: lines.js före rosten.js');
if (html.indexOf('skolappar.org/kotten.js') < 0) felsa('kodsnutten kotten.js saknas');
else ok('kotten.js-kodsnutten finns');
if (html.indexOf(LGR22) < 0) felsa('Lgr22-citatet är inte ordagrant');
else ok('Lgr22-citatet är ordagrant (BI.7-9.1.4)');

console.log('\n' + (fel === 0 ? '0 fel' : fel + ' fel'));
process.exit(fel === 0 ? 0 : 1);
