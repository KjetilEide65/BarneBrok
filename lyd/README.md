# Replikkene som lyd

Hver setning lekene kan si, ligger her som én MP3-fil. `indeks.js` kobler setning til fil,
og `replikker.csv` er den samme lista i lesbar form.

Stemmen er en åpen maskinstemme (Piper, modellen `no_NO-talesyntese-medium`). Den låter
metallisk, og er derfor **slått av**: `indeks.js` har `"aktiv": false`. Lekene og filmsiden
bruker da enhetens egen norske stemme, slik de gjorde før. Lydfilene ligger klare, så en bedre
stemme kan legges inn og slås på uten å endre koden.

## Bytte til innspilt stemme

1. Gi `replikker.csv` til den som skal lese inn. Hver linje er én setning.
2. Lagre hvert opptak som MP3 med filnavnet som står foran setningen.
3. Legg filene i denne mappa.
4. Slå stemmen på: kjør `LYD_AKTIV=1 node tools/lag-lyd.js`, eller sett `"aktiv": true` i `indeks.js`.

Snakk litt langsommere enn vanlig, varmt og tydelig, slik en voksen snakker til et lite barn.

## Lage filene på nytt

Når en replikk i en lek endres, må den også endres i `tools/replikker.js`. Kjør så:

```
PIPER_PY=/sti/til/python PIPER_MODELL=/sti/til/no_NO-talesyntese-medium.onnx node tools/lag-lyd.js
```

Setninger som mangler lydfil, leses opp med enhetens talesyntese i stedet.
