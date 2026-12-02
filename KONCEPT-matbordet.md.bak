# Matbordet – kolhydrater, proteiner och fetter (kemi åk 7–9)

## Mål (en sak per app)
Känna igen kroppens tre näringsåg – kolhydrater, proteiner, fetter – och veta vad
vart och ett används till i människokroppen. Inget mer.

## Målgrupp
Åk 7–9 (13–15 år i systemets åldersband 7–9), kemi, Lgr22 **KE.7-9.1.6**
”Kolhydrater, proteiner och fetter samt deras funktioner i människokroppen.”
Citatet är hämtat ordagrant ur `get_curriculum` (Skolverket, Syllabus API).

## Kärnmekanik (touch först)
En bild eller en mening visas, tre brickor (Kolhydrater / Proteiner / Fetter),
barnet trycker. Två tryck per uppgift är allt som krävs – inget att dra, inget vriden.

- **Nivå 1 – maten:** en ritaritad matvara i kod, ”Vilket näringsåge finns mest av i …?”
  (Potatis, Havregryn, Kycklingbröst, Torsk, Smör).
- **Nivå 2 – funktionen:** rollbeskrivning, ”Vad används det till?” (snabb energi,
  byggmaterialet, energiförråd, mest energi per gram, sockerarter till hjärnan).
- **Nivå 3 – situationen:** en scen ritas i kod (kyla, hantel, plaster, batteri,
  lada) och frågan gäller vad kroppen behöver just nu.

## Fem minuters session
5 uppgifter per nivå, 15 totalt, stjärna bara vid rätt på första försöket.
Fel kostar inget: fel 1 ger ett tips, fel 2 visar rätt bricka med puls och en
mening som säger varför. Ingen tid, inga liv. Slutrutan: ikon + antal stjärnor +
spela igen.

## Belöning barnet kan berätta om
”Jag vet att fett ger mest energi i varje gram och att proteiner är
byggmaterialet.” + antalet stjärnor.

## Vad barnet lär
Varje näringsåges plats i kroppen (E and M in KE.7-9.1.6) – namn och funktion,
inte gram per 100 g. Rätta svar är alltid entydigt: det rätta näringsslaget är
det enda uppgiften beskriver.

## Varför det funkar på iPad
Två tryck per uppgift, kort som är 200+ px breda, allt rymms på en skärm i både
liggande och stående läge, frågorna skrivs och läses upp (mp3, ingen talsyntes),
samma papper+en accent som hela katalogen.

## Testplan (mätbara krav, innan kod)
1. `node verify.cjs` = 0 fel: faktatabel ligger i verifieraren (handskrivent
   facit), varje rätt svar unikt, frågan innehåller aldrig det rätta
   näringsågets namn, tre olika brickor, rösttäckning 100 % (`lines.js` nyckel
   per mening + fil), ingen `speechSynthesis` i koden.
2. Spelbart med bara fingret: äkta `Input.dispatchTouchEvent` hela rundan på
   15/15, felvägen prövad (2 fel → puls, ingen stjärförlust).
3. 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900 efter startduk.
4. Minsta tryckyta ≥ 44 px på alla tre brickor i alla storlekar; mätt med
   `getBoundingClientRect()` efter att rundan startat.
5. Kottens hörn (80×80 överst till vänster) tomt i start, spel och slutruta.
6. Inga konton, ingen reklam, inga länkar ut, `check_app` ≥ 15, 0 fel, 0 varningar.

## Faktakällor
- Näringsinnehåll per 100 g: Livsmedelsverkets livsmedelsdatabas
  (soknaringsinnehall.livsmedelsverket.se), kontroll mot publicerad sammanställning
  (t.ex. Havregryn fullkorn 57,6 g kolhydrater / 13,3 g protein / 7 g fett).
- Energi per gram (protein 17 kJ, kolhydrater 17 kJ, fett 37 kJ): Livsmedelsverket,
  ”Så räknas näringsvärden fram”.
- Kunskapskravet: Skolverket, Lgr22 KE.7-9.1.6 (ordagrant).
Enda sifferpåståendet i appen är att fett ger mest energi per gram (37 mot 17 kJ/g).

## Validering
`delegate_task` finns inte i den här miljön (verktygsytan saknar delegating-agent),
så konceptet granskades skriftligt enligt de tre kriterierna:
(a) **5 minuter frivilligt?** Ja-tack: en bild, tre brickor, fem snabba frågor per
    nivå, fel kostar inget och stjärna bara vid första försöket – samma format som
    redan pubblikade spel i katalogen; nivå 3:add scen och fråga varierar tillräckligt
    för att tre nivåer ska kännas som tre övningar.
(b) **Riktigt kunskapskrav?** Ja: KE.7-9.1.6 hade **0 av 187 katalograder**
    (mätt på admin-ytan 2026-12-02) och punkten är återkommande i åk 9-prov.
    Närmsta grannar (Näringsväven = kedjor, Kottenkroppen = organ) träffar den inte.
(c) **Teknisk risk?** Låg: ren canvas/SVG-render, inga fysikmotorer, inga externa
    resurser; största risken är att en fråga blir tvetydig – den fångas av
    verify.cjs:s unika-svar-kontroll och av speltestet.