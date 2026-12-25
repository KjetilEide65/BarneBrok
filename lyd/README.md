# Replikkene som lyd

Hver setning lekene og filmene kan si, ligger her som én MP3-fil. `indeks.js` kobler setning
til fil, og `replikker.csv` er den samme lista i lesbar form.

## Stemmen

Stemmen er laget av en åpen talemodell (Chatterbox, flerspråklig) som etterligner et kort
referanseopptak av en norsk stemme. Referansen er modellutgiverens eget demoklipp for norsk.
Det holder til utprøving. **Til ferdig produkt bør referansen byttes ut med et eget opptak**
på 15–20 sekunder, lest av en som har sagt ja til at stemmen brukes slik.

Hvert klipp er hørt gjennom av en talegjenkjenner og sammenlignet med teksten
(`tools/sjekk_lyd.py`). Klipp som ikke stemte, er laget på nytt. Telleordene «en» til «seks»
er lest som én rekke og klippet fra hverandre, fordi modellen er ustø på enkeltord. Ingen har
hørt gjennom alle klippene med egne ører. Modellen legger et uhørbart vannmerke i lyden.

`indeks.js` har et felt `"aktiv"`. Er det `false`, bruker lekene og filmsiden enhetens egen
norske stemme i stedet, og lydfilene blir bare liggende.

## Bytte stemme

Med eget referanseopptak (samme modell, ny stemme):

```
LYD_PAA_NYTT=1 LYD_PY=/sti/til/python LYD_REFERANSE=/sti/til/opptak.wav node tools/lag-lyd.js
```

Det tar rundt en time uten grafikkort. Kjør `tools/sjekk_lyd.py` etterpå, og lag filmene på
nytt med `node tools/lag-film.js`.

Med innspilt menneskestemme:

1. Gi `replikker.csv` til den som skal lese inn. Hver linje er én setning.
2. Lagre hvert opptak som MP3 med filnavnet som står foran setningen.
3. Legg filene i denne mappa, og lag filmene på nytt.

Snakk litt langsommere enn vanlig, varmt og tydelig, slik en voksen snakker til et lite barn.

## Når en replikk endres

Endre den også i `tools/replikker.js`, og kjør `tools/lag-lyd.js`. Setninger som mangler
lydfil, leses opp med enhetens talesyntese.
