/* MatteGYM – vennene og Eplehagen.
   Fire faste figurer som gir tellingen og delingen en grunn. Hver venn har
   ett fast sted i Eplehagen, en del av matematikken, og én ting barnet kan
   hjelpe til med. Tegningene ligger i js/art.js (tegning = navnet der).

   akt:   aktiviteter med ekte ting der vennen passer (id fra aktiviteter.js)
   leker: lekene på skjerm der vennen er med (id fra js/games) */

window.BBS = window.BBS || {};

BBS.vennene = [
  { id: 'balder', tegning: 'bear', navn: 'Balder', slag: 'bamsen', farge: '#fdf1dc', sted: 'bordet', hvor: 'ved kjøkkenbordet',
    gjor: 'deler',
    hvem: 'Rolig og koselig. Glad i mat, og vil at alle skal få like mye.',
    matte: ['Dele likt', 'Hel og halv'],
    hjelp: 'Tar gjerne den største biten uten å tenke over det.',
    spill: 'Del noe i to ulike biter, og gi Balder den største. Spør: «Ble det rettferdig?»',
    akt: ['eplet-i-to', 'en-til-deg', 'del-til-flere'], leker: ['halv', 'tell'] },
  { id: 'iver', tegning: 'rabbit', navn: 'Iver', slag: 'kaninen', farge: '#fbe9ee', sted: 'stien', hvor: 'på stien med ti heller',
    gjor: 'teller',
    hvem: 'Ivrig og rask. Hopper heller enn å gå.',
    matte: ['Telle', 'Tallrekka', 'Én om gangen'],
    hjelp: 'Teller for fort, og hopper over en.',
    spill: 'La Iver hoppe bortover tingene mens du teller for ham, og hopp over en. Vent, og se om barnet sier fra.',
    akt: ['telle-i-trappa', 'tallstien', 'hopp-paa-tallinja'], leker: ['halv', 'enhver'] },
  { id: 'mille', tegning: 'cat', navn: 'Mille', slag: 'katten', farge: '#e8edf2', sted: 'hylla', hvor: 'ved hylla',
    gjor: 'sammenligner og sorterer',
    hvem: 'Nysgjerrig og nøye. Ser det ingen andre ser, og liker at ting har sin plass.',
    matte: ['Sammenligne', 'Sortere', 'Mønster', 'Plassord'],
    hjelp: 'Gjemmer seg. Hvor er hun? Oppi, under eller bak?',
    spill: 'Gjem Mille mens barnet ser på. Spør: «Hvor er Mille?» Hjelp med ordet: «Under bordet.»',
    akt: ['oppi-under-bak', 'sortere', 'rydde-paa-plass', 'stor-og-liten'], leker: ['enhver', 'delelikt'] },
  { id: 'saga', tegning: 'dog', navn: 'Saga', slag: 'hunden', farge: '#f3e6de', sted: 'hagen', hvor: 'i hagen',
    gjor: 'henter',
    hvem: 'Glad, hjelpsom og tolmodig. Lytter når du leser, og elsker å hente og bære, helst ute.',
    matte: ['Hente så mange', 'Flere og færre', 'En til'],
    hjelp: 'Kommer med hele haugen når dere ba om tre.',
    spill: 'Be Saga hente tre, og la henne komme med en hel haug. Spør: «Vi ba om tre. Ble det tre?»',
    akt: ['hent-to', 'en-til', 'regnefortellinger'], leker: ['enhver', 'delelikt'] },
];

/* De fire faste stedene. «hjemme» er det samme stedet hos barnet. */
BBS.eplehagen = [
  { id: 'bordet', navn: 'Kjøkkenbordet', venn: 'balder',
    tekst: 'Her deles og dekkes det. Et eple blir to halve, og alle skal ha like mye.',
    hjemme: 'Kjøkkenbordet deres, med ekte tallerkener og ekte mat.' },
  { id: 'stien', navn: 'Stien med ti heller', venn: 'iver',
    tekst: 'Her telles det. Ti heller fra døra til hagen: ett hopp for hver helle, og ett tallord for hvert hopp.',
    hjemme: 'Trappa, flisene i gangen eller ti ark på gulvet.' },
  { id: 'hylla', navn: 'Hylla der alt har sin plass', venn: 'mille',
    tekst: 'Her sammenlignes og sorteres det. Stort for seg og smått for seg, og alt tilbake på plass.',
    hjemme: 'Lekehylla, bestikkskuffen og skohylla.' },
  { id: 'hagen', navn: 'Hagen', venn: 'saga',
    tekst: 'Her hentes og bæres det. Tre epler i kurven, og så ett til.',
    hjemme: 'Ute, eller fra rom til rom: «Hent to sokker.»' },
];

/* Hvilken venn som hører til hvert spor (BBS.spor i ting.js). */
BBS.vennespor = {
  antall: ['iver', 'Iver teller'],
  storrelse: ['mille', 'Mille sammenligner'],
  form: ['mille', 'Mille sorterer'],
  dele: ['balder', 'Balder deler'],
  regne: ['saga', 'Saga henter en til'],
};

/* Slik kan den voksne presentere vennene for barnet. */
BBS.venneintro = 'I Eplehagen bor det fire venner. Balder er en bamse som alltid er litt sulten. Iver er en kanin som hopper og teller. Mille er en katt som liker at alt har sin plass. Og Saga er en hund som henter alt du ber om. Noen ganger trenger de hjelp. Kan du hjelpe dem?';

BBS.venneregler = [
  { h: 'Vennene får, de telles aldri', p: 'Det som telles og deles, er like ting uten pynt: klosser, korker og eplebiter. Vennene er grunnen til å telle, ikke det som telles.' },
  { h: 'Du er fortelleren', p: 'Vennene har ingen egne stemmer. Du sier hva de vil ha og hva de gjør, og barnet svarer deg.' },
  { h: 'Få venner om gangen', p: 'Bruk én eller to venner med de yngste. Ta med alle fire når barnet deler og teller sikkert til to.' },
  { h: 'Barnet er hjelperen', p: 'La en venn gjøre en feil, og vent. Det passer når barnet selv kan det vennen gjør feil, fra rundt trinn 2. For de yngste er vennene bare de som får.' },
];
