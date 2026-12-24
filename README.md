# BarneBrøk

Et læresystem i matematikk for barn fra to år til skolestart. Det meste av læringen
skjer med ekte ting, i samtale med en voksen. Skjermen er et lite tillegg.

Systemet har fire deler:

| Del | Side | Innhold |
|---|---|---|
| **1 Mentorkurs** | `mentor.html` | Åtte korte moduler som lærer den voksne å være lærer for de minste |
| **2 Barnets lek** | `lek.html` | Fem korte leker på skjerm, laget for at barn og voksen sitter sammen |
| **3 Tingene** | `ting.html` | Hva man kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert |
| **4 Slik bruker du tingene** | `bruk.html` | Seks regler og 29 aktiviteter steg for steg |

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

Fem spor går gjennom alle trinnene: antall, størrelse og måling, sortering og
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

Stemmen bruker nettleserens norske talesyntese. Uten norsk stemme vises replikkene
som tekst øverst, så den voksne kan si dem.

## Kjøre

Åpne `index.html` i en nettleser, eller start en enkel server:

```
npx serve .
```

Ingen avhengigheter og ikke noe byggesteg. `lek.html#halv`, `#enhver`, `#tell`,
`#storrelse` og `#delelikt` går rett til en lek.

## Innhold og filer

```
index.html, mentor.html, ting.html, bruk.html, hefte.html, utskrift.html
site.css            stilark for sidene til den voksne
js/site.js          tegner sidene fra innholdet i data/
js/ark.js           arkene til utskrift, tegnet i millimeter
data/kurs.js        del 1: mentorkurset
data/ting.js        del 3: tingene, trinnene, sporene og de seks reglene
data/aktiviteter.js del 4: aktivitetene

lek.html, style.css barnets lek
js/core.js          lyd, stemme, skalering, dra-og-slipp, øktflyt
js/art.js           tegninger (SVG i koden)
js/app.js           meny, voksenveiledning, avslutning av økter
js/games/*.js       én fil per lek

utskrift/*.pdf      ferdige PDF-er: ni ark, instruksjonshefte og mentorkurs
tools/lag-pdf.js    lager PDF-ene på nytt fra sidene
tools/lag-forskning.sh  lager forskning*.html fra rapportene i docs/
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

- Aktivitetskortene har bare tekst. Et bilde av oppsettet og en kort film av
  presentasjonen ville gjort dem lettere å følge.
- Trinn 1 har få aktiviteter, og rom og form (klosser, puslespill, plassord) mangler.
- Ingenting går forbi ti: telling til tjue og tretti mangler på trinn 4.
- «Gi så mange» godkjenner svaret selv etter et par sekunder. Et barn som legger
  sakte, får derfor alltid riktig.
- Tallformene i tallkortene er ikke sjekket mot skriveopplæringen i første klasse.
- Et materiellsett som produseres, er trolig leketøy etter leketøyforskriften. Det må
  avklares med DSB før noe bestilles.

## Veien videre

- Utprøving med barn og voksne, hjemme og i barnehage.
- Innspilt, varm stemme i stedet for talesyntese, og mer realistiske tegninger for
  de yngste.
- Korte filmer som viser presentasjonene i mentorkurset.
- En anbefalt rekkefølge gjennom lekene.
- Flere aktiviteter på trinn 1, rom og form, og tall forbi ti.
- Bilder på aktivitetskortene, og kortene oversatt til flere språk.
- Et materiellsett som kan bestilles, i én utgave for 2–3 år og én for 3–6 år.
