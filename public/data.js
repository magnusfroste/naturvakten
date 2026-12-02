/* Naturvakten – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen kommer att tala, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var FARG = ['#2E7D4F', '#B4552D', '#3F6E9A'];

  /* ------------------------------------------------------------------
     NIVÅ 1 – ängen: vilken åtgärd hjälper naturen på platsen?
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'ang',
    intro: 'Nivå 1. Ängen. Vilken åtgärd hjälper naturen?',
    fel1: 'Inte den. Tänk på vad växterna och insekterna behöver.',
    uppgifter: [
      { q: 'Ängen slås mitt i sommaren och blommorna hinner inte sätta frö. Vad är bäst att göra?',
        alt: ['Slå ängen sent på sommaren', 'Slå ängen två gånger i juni', 'Plöja upp hela ängen'],
        svar: 'Slå ängen sent på sommaren',
        bra: 'Rätt! Slås ängen sent hinner blommorna sätta frö och insekterna får mat hela sommaren.',
        fel2: 'Slå ängen sent på sommaren, då hinner blommorna sätta frö.' },
      { q: 'En äng har vuxit igen med buskar och unga träd. Vad håller ängen öppen?',
        alt: ['Låt får eller kor beta där', 'Plantera granar på ängen', 'Lägg asfalt över ängen'],
        svar: 'Låt får eller kor beta där',
        bra: 'Rätt! Får och kor betar och trampar, så ängen håller sig öppen och artrik.',
        fel2: 'Får och kor som betar håller ängen öppen.' },
      { q: 'Bönderna vill ha kvar humlor och bin runt ängen. Vad är bäst?',
        alt: ['Lämna blomremsor och sluta med insektsmedel', 'Klipp allt gräs mycket kort', 'Använd mer insektsmedel'],
        svar: 'Lämna blomremsor och sluta med insektsmedel',
        bra: 'Rätt! Blomremsor ger mat och utan insektsmedel klarar humlorna sig.',
        fel2: 'Blomremsor ger mat, och insektsmedel skadar humlorna.' },
      { q: 'Alla gamla döda träd har sågats bort ur hagen. Vad ska man lämna kvar?',
        alt: ['Död ved och gamla träd', 'Bara grus och sten', 'Nya staket och stolpar'],
        svar: 'Död ved och gamla träd',
        bra: 'Rätt! Död ved är hem för larver, skalbaggar och svampar.',
        fel2: 'Död ved och gamla träd behövs av larver, skalbaggar och svampar.' },
      { q: 'Jorden från åkern blåser bort och hamnar på ängen. Vad hjälper?',
        alt: ['En remsa med gräs och blommor mellan åker och äng', 'Ta bort alla buskar', 'Gräv en djup kanal'],
        svar: 'En remsa med gräs och blommor mellan åker och äng',
        bra: 'Rätt! En blomremsa håller kvar jorden och ger insekterna mat.',
        fel2: 'En remsa med gräs och blommor håller kvar jorden.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – sjön: övergödning, kantzoner och fisk
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'sjo',
    intro: 'Nivå 2. Sjön. Vilken åtgärd hjälper vattnet?',
    fel1: 'Inte den. Tänk på var näringen och jorden tar vägen.',
    uppgifter: [
      { q: 'Sjön får för mycket näring från åkrarna och algerna växer. Vad renar vattnet?',
        alt: ['En våtmark innan vattnet når sjön', 'Fler gödseltunnor vid stranden', 'En rak kanal ner i sjön'],
        svar: 'En våtmark innan vattnet når sjön',
        bra: 'Rätt! I en våtmark stannar näringen kvar och vattnet blir renare.',
        fel2: 'En våtmark fångar näringen så att vattnet blir renare.' },
      { q: 'Regnet sköljer jord från åkern rakt ner i sjön. Vad bromsar det?',
        alt: ['En kantzon med gräs och buskar vid stranden', 'Större plogar på åkern', 'Mer gödsel på hösten'],
        svar: 'En kantzon med gräs och buskar vid stranden',
        bra: 'Rätt! Kantzonen fångar jord och näring innan de når vattnet.',
        fel2: 'En kantzon med gräs och buskar fångar jorden.' },
      { q: 'Fiskarna hittar ingenstans att lägga sin rom. Vad bygger man?',
        alt: ['Sten och död ved i vattnet', 'En brygga av betong', 'Fler båtar på sjön'],
        svar: 'Sten och död ved i vattnet',
        bra: 'Rätt! Sten och död ved ger fiskarna skydd och plats för rom.',
        fel2: 'Sten och död ved ger fiskarna plats för rom.' },
      { q: 'Ett kraftverk stoppar fiskens vandring uppåt i ån. Vad hjälper fisken förbi?',
        alt: ['En fiskväg förbi kraftverket', 'En högre damm', 'Färre fiskar i ån'],
        svar: 'En fiskväg förbi kraftverket',
        bra: 'Rätt! En fiskväg låter fisken simma förbi kraftverket.',
        fel2: 'En fiskväg låter fisken simma förbi.' },
      { q: 'Algblomningen kommer varje sommar. Vad minskar den mest?',
        alt: ['Mindre gödsel på åkrarna runt sjön', 'Mer sol på vattnet', 'Fler som badar i sjön'],
        svar: 'Mindre gödsel på åkrarna runt sjön',
        bra: 'Rätt! Mindre näring i sjön ger mindre algblomning.',
        fel2: 'Mindre gödsel ger mindre näring och mindre algblomning.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – ekosystemtjänster: vad ger naturen människan?
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'jord',
    intro: 'Nivå 3. Vad ger naturen oss? Välj rätt ekosystemtjänst.',
    fel1: 'Inte den. Fråga dig vad människan får gratis av naturen här.',
    uppgifter: [
      { q: 'Bina flyger mellan blommorna i fruktträdgården. Vad ger de oss?',
        alt: ['Pollinering', 'Vattenrening', 'Skydd mot översvämning'],
        svar: 'Pollinering',
        bra: 'Rätt! Pollinering. Ungefär en tredjedel av våra grödor behöver pollinerande insekter.',
        fel2: 'Bina pollinerar blommorna, och ungefär en tredjedel av våra grödor behöver det.' },
      { q: 'Vattnet blir renare på vägen genom en våtmark. Vilken tjänst är det?',
        alt: ['Vattenrening', 'Pollinering', 'Kolförvaring'],
        svar: 'Vattenrening',
        bra: 'Rätt! Vattenrening – våtmarken håller kvar näring och föroreningar.',
        fel2: 'Våtmarken renar vattnet – det är vattenrening.' },
      { q: 'Mangroveskogen vid kusten dämpar vågorna vid storm. Vilken tjänst är det?',
        alt: ['Skydd mot översvämning', 'Pollinering', 'Mat till staden'],
        svar: 'Skydd mot översvämning',
        bra: 'Rätt! Skydd mot översvämning – träden bryter vågorna innan de når land.',
        fel2: 'Mangroveskogen bryter vågorna och skyddar mot översvämning.' },
      { q: 'Regnskogen lagrar kol i träd och jord. Vilken tjänst är det?',
        alt: ['Kolförvaring', 'Vattenrening', 'Skydd mot storm'],
        svar: 'Kolförvaring',
        bra: 'Rätt! Kolförvaring – kolet stannar i träden och i jorden i stället för i luften.',
        fel2: 'Regnskogen lagrar kol i träd och jord – det är kolförvaring.' },
      { q: 'En skog med bara en trädsort angrips av en skalbagge och dör. Vad gör skogen tåligare?',
        alt: ['Blanda flera trädslag', 'Plantera bara gran', 'Ta bort all död ved'],
        svar: 'Blanda flera trädslag',
        bra: 'Rätt! Blandskog har fler arter och klarar skadedjur bättre.',
        fel2: 'Blanda flera trädslag – då klarar skogen skadedjur bättre.' }
    ]
  };

  var nivaer = [niva1, niva2, niva3];

  function fraga(u) { return u.q; }
  function bra(u) { return u.bra; }
  function fel1(nv) { return nv.fel1; }
  function fel2(u) { return u.fel2; }

  /* Tre brickor: frågans egna alternativ, exakt ett rätt */
  function alternativ(u) {
    return u.alt.map(function (t, i) {
      return { t: t, k: t, farg: FARG[i % FARG.length], ratt: t === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Hjälp naturen på ängen, i sjön och runt hela jorden.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du är en riktig naturvakt!',
    saknasLjud: 'Ljudet är av. Du kan fortsätta tyst.'
  };

  G.NV = {
    nivaer: nivaer,
    fraga: fraga, bra: bra, fel1: fel1, fel2: fel2,
    alternativ: alternativ, FRASER: FRASER, FIGURER: 5
  };
})();
