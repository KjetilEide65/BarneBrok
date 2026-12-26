# MatteGYM

Et læresystem i matematikk for barn fra to år til skolestart. Det meste av læringen
skjer med ekte ting, i samtale med en voksen. Skjermen er et lite tillegg.

Systemet har fire deler:

| Del | Side | Innhold |
|---|---|---|
| **1 Mentorkurs** | `mentor.html` | Åtte korte moduler som lærer den voksne å være lærer for de minste |
| **2 Barnets lek** | `lek.html` | Fem korte leker på skjerm, laget for at barn og voksen sitter sammen |
| **3 Tingene** | `ting.html` | Hva man kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert |
| **4 Slik bruker du tingene** | `bruk.html` | Seks regler og 50 aktiviteter steg for steg |

I tillegg kommer ark til utskrift (`utskrift.html`) og et samlet instruksjonshefte
(`hefte.html`). Forsiden er `index.html`.

Forskningen systemet bygger på, ligger i [`docs/`](docs/).

## Fire trinn

| Trinn | Alder (omtrent) | Kjernen |
|---|---|---|
| 1 Oppdage | 2–3 år | Sortere, pare, en til hver. Stor og liten. En og to. |
| 2 Telle | 3–4 år | Telle og vite hvor mange, opp til tre–fem. Dele likt mellom to. |
| 3 Sette sammen | 4–5 år | Mengder til ti. Tallene 1–10. Hel og halv. |
| 4 Regne | 5–6 år | Legge til og ta bort med ting. Tallvenner. Halv og kvart. Måle. |

Fem spor går gjennom alle trinnene: antall, størrelse og måling, form, rom og
mønster, dele og del–hel, og å legge til og ta bort.

## Slik er det tenkt

- **Ekte ting først.** Et eple som blir to halve, slår et bilde av en halv. Bilder
  slår tall og tegn. Brøktegn og prosent venter til skolen.
- **Den voksne er læreren.** Barn under tre lærer lite av en skjerm alene.
  Mentorkurset handler om hvordan man viser, spør, venter og lar være å rette.
- **Få og enkle ting.** Det som telles og deles, skal være likt og uten pynt.
  Bamser og dukker er de som får noe, ikke det som telles.
- **Korte stunder i hverdagen.** Fem minutter ved kjøkkenbenken, hver dag.
- **Skjermen er krydder.** Lekene varer tre til fem minutter, slutter av seg selv,
  og ender med et forslag til det samme med ekte ting.

## Vennene

Lekene, filmene og tallbøkene har fire faste figurer: bamsen **Balder**, kaninen
**Iver**, katten **Mille** og hunden **Saga**, en brun labrador. De er tegnet i
`js/art.js` og finnes som bordfigurer på arket «Vennene».

- Vennene er de som får. De telles aldri selv.
- Fortelleren snakker. Vennene viser bare med ansiktet om de er fornøyde.
- Filmen og leken til samme aktivitet viser de samme vennene.
- Hjemme gjør barnets egne kosedyr samme nytte. Aktivitetskortene sier derfor
  «bamse» og «kosedyr», ikke navnene.

Vennene bor i **Eplehagen**: et lite hus med fire faste steder. Hver venn har ett
sted, en del av matematikken, og én ting barnet kan hjelpe til med.

| Venn | Sted | Matematikken | Trenger hjelp med |
|---|---|---|---|
| Balder | Kjøkkenbordet | Dele likt, hel og halv | Tar gjerne den største biten |
| Iver | Stien med ti heller | Telle, tallrekka, én om gangen | Teller for fort, og hopper over en |
| Mille | Hylla der alt har sin plass | Sammenligne, sortere, mønster, plassord | Gjemmer seg: oppi, under eller bak? |
| Saga | Hagen | Hente så mange, flere og færre, en til | Kommer med hele haugen når dere ba om tre |

Hunden er tegnet etter en ekte hund. Forsiden viser henne i en mer realistisk
tegneseriestil ved et epletre (`bilder/saga-tegnet.webp`). Tegningen er laget av
et foto fra prosjekteieren med en åpen bildemodell (DreamShaper 8, lisens
CreativeML OpenRAIL-M) kjørt lokalt. Fotoet ligger ikke i repoet. Tegningen skal
ikke brukes til annet enn MatteGYM.

Siden `vennene.html` viser stedet, rollene og hvordan den voksne bruker dem.
Tekstene ligger i `data/vennene.js`. Rollene sier hva vennen liker og hvor den
trenger hjelp. Ved bordet er alle fire gjester som får.

## Barnets lek

| Lek | Fra | Hva barnet øver på |
|---|---|---|
| En til hver | 2 år | Én-til-én-kobling. «Like mange», «til overs», «flere enn». |
| Stor og liten | 2 år | Sammenligne og ordne etter størrelse, først to, så tre. |
| Gi så mange | 2½ år | Tallordet forteller hvor mange. «En, to, tre – tre epler.» |
| Hel og halv | 3 år | En hel deles i to like store deler. To halve blir en hel. |
| Del likt | 3 år | Dele en mengde rettferdig. Like mange til hver er halvparten. |

Ingen tekst for barnet, ingen poeng eller stjerner. «Gi så mange» husker nivået
til neste gang. Alt som kan dras, kan også
trykkes på (trykkhjelpen kan slås av i voksenveiledningen). Barnet kan velge mellom
dyr og mat eller biler. Matematikken er den samme.

Replikkene er lest inn som lydfiler i `lyd/` og er like på alle enheter. Stemmen er
laget av en åpen talemodell som etterligner et kort opptak prosjekteieren har lest inn
selv. Stemmen kan byttes, enten med et annet referanseopptak eller med en innspilt
menneskestemme, uten å endre koden. Se `lyd/README.md`. Mangler en lydfil, brukes
nettleserens norske talesyntese, og uten norsk stemme vises replikken som tekst øverst.

## Filmene

`film.html` viser korte animerte filmer til den voksne: en voksenhånd og en barnehånd
gjør aktiviteten steg for steg, mens en fortellerstemme sier hva du gjør og sier. Det
finnes fire filmer så langt (eplet i to, en til deg og en til meg, gi bamsen så mange,
de tre bjørnene). De ligger også som MP4 i `film/`. Et nytt manus legges i
`data/filmer.js`, og filmen lages med `tools/lag-lyd.js` og `tools/lag-film.js`.

## Kjøre

Åpne `index.html` i en nettleser, eller start en enkel server:

```
npx serve .
```

Ingen avhengigheter og ikke noe byggesteg. `lek.html#halv`, `#enhver`, `#tell`,
`#storrelse` og `#delelikt` går rett til en lek.

## Innhold og filer

```
index.html, mentor.html, ting.html, bruk.html, vennene.html, hefte.html, utskrift.html
site.css            stilark for sidene til den voksne
js/site.js          tegner sidene fra innholdet i data/
js/ark.js           arkene til utskrift, tegnet i millimeter
data/kurs.js        del 1: mentorkurset
data/ting.js        del 3: tingene, trinnene, sporene og de seks reglene
data/aktiviteter.js del 4: aktivitetene
data/vennene.js     vennene, Eplehagen og reglene for bruk
bilder/saga-tegnet.webp  Saga i tegneseriestil, til forsiden

lek.html, style.css barnets lek
js/core.js          lyd, stemme, skalering, dra-og-slipp, øktflyt
js/art.js           tegninger (SVG i koden)
js/app.js           meny, voksenveiledning, avslutning av økter
js/games/*.js       én fil per lek
lyd/                replikkene som lydfiler, med indeks og innspillingsliste

film.html, js/film.js   filmspilleren
data/filmer.js      manusene til filmene
film/*.mp4          filmene som video

utskrift/*.pdf      ferdige PDF-er: ti ark, instruksjonshefte og mentorkurs
tools/lag-pdf.js    lager PDF-ene på nytt fra sidene
tools/lag-forskning.sh  lager forskning*.html fra rapportene i docs/
tools/replikker.js  alle replikkene lekene og filmene kan si
tools/lag-lyd.js    lager lydfilene (krever Chatterbox eller Piper, og ffmpeg)
tools/sjekk_lyd.py  hører gjennom lydfilene med talegjenkjenning og sier fra om avvik
tools/lag-film.js   lagrer filmene som MP4 (krever Playwright og ffmpeg)
fonts/              Nunito (SIL Open Font License)
docs/               forskningsrapportene
```

Alt innhold i del 1, 3 og 4 ligger som tekst i `data/`. Det endres der, og sidene,
heftet og PDF-ene følger etter. PDF-ene lages på nytt med:

```
node tools/lag-pdf.js
```

(krever Playwright med Chromium).

## Status

Dette er et første utkast. Lekene er spilt gjennom automatisk i tre skjermstørrelser,
men ingenting er prøvd ut med barn ennå. Innholdet i kurset og aktivitetene bygger på
forskningsgjennomgangen, men selve opplegget er ikke evaluert.

Kjente svakheter, hentet fra vurderingen i `docs/forskning-laeresystem.md`:

- De fleste aktivitetskortene har bare tekst. Fire av femti har film så langt, og
  ingen har bilde av oppsettet.
- Stemmen er en maskinstemme som etterligner et opptak av prosjekteieren. Klippene
  er sjekket av en talegjenkjenner, men ingen har hørt gjennom alle.
- Tall forbi ti stopper rundt tjue på trinn 4. En tallsti til 100 med telling videre
  mangler.
- «Gi så mange» godkjenner svaret selv etter et par sekunder. Et barn som legger
  sakte, får derfor alltid riktig.
- Tallformene i tallkortene er ikke sjekket mot skriveopplæringen i første klasse.
- Et materiellsett som produseres, er trolig leketøy etter leketøyforskriften. Det må
  avklares med DSB før noe bestilles.

## Veien videre

- Utprøving med barn og voksne, hjemme og i barnehage.
- Innspilt, varm stemme i stedet for maskinstemmen, og mer realistiske tegninger for
  de yngste.
- Film til flere av aktivitetene, og til presentasjonene i mentorkurset.
- En anbefalt rekkefølge gjennom lekene.
- En tallsti til 100 med telling videre.
- Bilder på aktivitetskortene, og kortene oversatt til flere språk.
- Et materiellsett som kan bestilles, i én utgave for 2–3 år og én for 3–6 år.
