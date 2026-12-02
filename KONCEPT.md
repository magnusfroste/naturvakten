# Naturvakten – koncept

**Mål (en sak):** eleven ska kunna välja en åtgärd som hjälper naturen och namnge fyra ekosystemtjänster.
**Målgrupp:** biologi åk 7–9.
**Kärnmekanik (touch först):** en fråga, tre stora brickor; rätt bricka ger en art tillbaka i landskapet
(blomma, humla, fjäril, fågel, fisk, groda, svamp) och en förklaring som skrivs och läses upp.
Fel kostar ingen stjärna: första felet ger en riktad ledtråd, andra felet visar rätt bricka med puls.
**Session:** 3 nivåer × 5 uppgifter ≈ 5 minuter, 15 stjärnor.
**Belöning barnet kan berätta om:** ”Jag fick tillbaka femton arter till ängen och sjön.”
**Vad barnet lär:** lokala åtgärder (sen slåtter, bete, blomremsor, död ved, kantzon), vattenvård
(våtmark, kantzon, lekbottnar, fiskväg, mindre gödsel) och ekosystemtjänster (pollinering, vattenrening,
skydd mot översvämning, kolförvaring, blandskog).
**Lgr22:** BI.7-9.1.4 – ”Människans påverkan på naturen lokalt och globalt samt hur man på individ- och
samhällsnivå kan främja hållbar utveckling. Betydelsen av biologisk mångfald och ekosystemtjänster.”
**iPad:** allt ritas i kod på en canvas, tre tryckytor ≥ 76 px i landskap, inga bildfiler, mp3-röst
(55 filer, sv-SE-Sofie), fungerar med ljudet av.

## Testplan (mätbar)
1. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768, 768×1024, 390×844, 1440×900.
2. Spelbart med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent`.
3. Varje fråga har exakt tre olika brickor och exakt ett rätt svar (verify.cjs mot handskrivet facit).
4. Frågan avslöjar aldrig svaret; varje mening har en mp3-fil; ingen `speechSynthesis`.
5. Felvägen: första felet = ledtråd utan stjärnförlust, andra felet = rätt bricka pulserar.
6. Kottens hörn (80×80 uppe till vänster) tomt i start, spel och slut.
