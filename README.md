# Schoolware Night

Een rustig donker thema voor het leerlingenportaal van Schoolware. Een antracietkleurige achtergrond, warme ivoorkleurige tekst en een zacht koperkleurig accent voor vandaag, toetsen en alles wat je aandacht vraagt.

Het is een browserextensie voor Chrome en Edge (Manifest V3). Ze verandert alleen hoe de pagina eruitziet in je eigen browser.

> **Niet officieel.** Dit project is niet gemaakt door, verbonden aan of goedgekeurd door Wisa of Schoolware. Het is puur cosmetisch en werkt alleen lokaal.

## Wat er verandert

- **Agenda:** lessen als donkere kaartjes met een dun randje in de kleur van het vak, vandaag uitgelicht, voorbije dagen vervaagd, toetsen in koper en afgewerkte taken gedimd
- **Berichten:** een rustige lijst met een koperen rand rond het geselecteerde bericht
- **Evaluaties:** resultaatkaartjes met een grote score en een rustigere scorering
- **Interventies, Afwezigheden en Documenten:** passende kaartjes, badges en rijen
- **De rest:** een algemene donkere laag voor achtergronden, tekst, tabellen, invulvelden en knoppen

De pagina Rapport blijft bewust onaangeroerd.

## Voorbeeld

Open `preview/index.html` in je browser voor een voorbeeldpagina met verzonnen gegevens. Met de knop bovenaan zet je het thema aan en uit.

## Installeren

1. Download deze repository als ZIP (groene knop **Code**, dan **Download ZIP**) en pak ze uit op een plek waar ze kan blijven staan.
2. Ga in Chrome naar `chrome://extensions`, of in Edge naar `edge://extensions`.
3. Zet de **Ontwikkelaarsmodus** aan.
4. Klik op **Uitgepakte extensie laden** en kies de uitgepakte map.
5. Open Schoolware. Via het menu van de extensie zet je het thema aan of uit.

## Voor een andere school

De extensie werkt maar op één Schoolware-adres. Zit je op een andere school, open dan `manifest.json` en pas het adres aan bij `matches`:

```json
"matches": ["https://JOUW-SCHOOL.schoolware.be/webleerling/*"]
```

Klik daarna in `chrome://extensions` op de herlaadknop van de extensie.

## Privacy

- Maakt geen enkele netwerkverbinding
- Leest, bewaart of verstuurt geen persoonlijke gegevens, cookies of inloggegevens
- Klikt, verstuurt of automatiseert niets
- Vraagt één toestemming, `storage`, alleen om te onthouden of het thema aan of uit staat
- Gebruikt geen externe bibliotheken, lettertypes of afbeeldingen

## Hoe het werkt

`content.js` zet één klasse op de pagina of haalt ze weg, afhankelijk van de schakelaar. Alle regels in `theme.css` hangen aan die klasse, dus als je het thema uitzet, krijg je meteen de originele pagina terug.

Daarnaast tekent `content.js` een dunne koperen lijn op het huidige uur in de agenda van vandaag. Daarvoor kijkt het alleen naar de klok en naar waar de uurlabels op het scherm staan. Het leest niets persoonlijks en verstuurt niets.

Tot slot zoekt `content.js` naar plekjes die Schoolware nog wit of lichtgrijs kleurt, en maakt die donker. Daarvoor kijkt het alleen naar kleuren en afmetingen van elementen, nooit naar de inhoud.

## Licentie

[MIT](LICENSE)

Gemaakt met hulp van Claude.
