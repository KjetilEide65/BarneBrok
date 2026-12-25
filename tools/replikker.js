/* Alle replikkene lekene kan si, delt i setninger.
   Listen speiler malene i js/games/*.js og js/app.js. Brukes av tools/lag-lyd.js,
   som lager én lydfil per setning. Legger du til eller endrer en replikk i en lek,
   må den samme endringen gjøres her. Lekene faller tilbake til enhetens talesyntese
   for setninger som mangler lydfil, og testen i tools/README viser hvilke som mangler. */

const TALL = ['null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte'];
const tall = (n, neuter = false) => (n === 1 && neuter ? 'ett' : TALL[n]);
const stor = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Samme oppdeling som i js/core.js. */
const setninger = (t) => (t.match(/[^.!?]+[.!?]*/g) || [t]).map((s) => s.trim()).filter(Boolean);

function alleReplikker() {
  const T = [];
  // Avslutning (js/app.js)
  T.push('Takk for hjelpen! Nå har vi lekt lenge. Skal vi finne noe å dele på ordentlig?', 'Takk for hjelpen! Vil du leke en gang til?');

  // Hel og halv
  for (const f of ['eplet', 'appelsinen', 'brødskiva', 'pæra']) {
    T.push(`Hei! Balder og Iver er sultne. Kan du dele ${f}, så begge får like mye?`,
      `To halve blir en hel! Kan du dele ${f}, så begge får like mye?`, `Trykk på ${f} for å dele.`);
  }
  T.push('Snitt! Nå er det to halve. De er like store. Gi en halv til hver.', 'Begge fikk en halv. Like mye!',
    'Nam, nam! Takk for maten!', 'Dra en halv til hver av vennene.');
  for (const [a, b] of [['Balder', 'Iver'], ['Iver', 'Balder']]) {
    T.push(`Å nei, ${b} fikk ingenting! Kan du gi en halv til ${b}?`, `${stor(a)} fikk en halv. Og ${b}?`);
  }

  // En til hver
  for (const v of ['Balder', 'Iver', 'Mille', 'Saga']) T.push(`${v} har fått en gulrot. Hvem har ikke fått?`);
  T.push('Den garasjen er full. Hvilken garasje er tom?',
    'En bil i garasjen.', 'En til deg!', 'Bilene skal hjem. Kan du kjøre en bil inn i hver garasje?',
    'Her er Balder og Iver. De er sultne. Kan du gi en gulrot til hver?', 'Her kommer Mille.', 'Her kommer Saga.', 'Alle garasjene fikk en bil. En i hver garasje!',
    'Alle vennene fikk en gulrot. En til hver!', 'Oi, det ble en bil til overs! Det var flere biler enn garasjer.',
    'Oi, det ble en gulrot til overs! Det var flere gulrøtter enn venner.', 'Dra en bil til en tom garasje.',
    'Dra en gulrot til en venn som ikke har fått.');
  for (const n of [2, 3, 4]) {
    T.push(`Nå er det ${tall(n)} garasjer. En bil i hver!`, `Nå er det ${tall(n)} venner. En gulrot til hver!`,
      `${stor(tall(n))} garasjer og ${tall(n)} biler. Like mange!`, `${stor(tall(n))} venner og ${tall(n)} gulrøtter. Like mange!`);
  }
  for (let n = 1; n <= 6; n++) T.push(tall(n));

  // Gi så mange
  for (const biler of [false, true]) {
    const noun = (k) => (biler ? (k === 1 ? 'kasse' : 'kasser') : (k === 1 ? 'eple' : 'epler'));
    const num = (k) => tall(k, !biler);
    const who = biler ? 'Lastebilen' : 'Balder';
    for (let n = 1; n <= 5; n++) {
      for (const first of [true, false]) {
        T.push(biler ? `${first ? 'Lastebilen skal ha' : 'Nå skal lastebilen ha'} ${num(n)} ${noun(n)}. Kan du gi den ${num(n)}?`
          : `${first ? 'Balder vil ha' : 'Nå vil Balder ha'} ${num(n)} ${noun(n)}. Kan du gi ham ${num(n)}?`);
      }
      for (const helped of [true, false]) {
        T.push(`${stor(num(n))} ${noun(n)}! ${helped ? 'Nå ble det riktig.' : (biler ? 'Akkurat så mange skulle den ha.' : 'Akkurat så mange ville Balder ha.')}`);
      }
      for (let len = n + 1; len <= 6; len++) {
        T.push(biler ? `Oi, nå ble det ${tall(len)}. Lastebilen skulle bare ha ${num(n)}.` : `Oi, nå ble det ${tall(len)}. Balder ville bare ha ${num(n)}.`);
      }
      T.push(`${who} ${biler ? 'skal' : 'vil'} ha ${num(n)} ${noun(n)}. Dra ${biler ? 'en kasse' : 'et eple'} bort til ${biler ? 'lastebilen' : 'Balder'}.`);
      for (let k = 1; k < n; k++) T.push(`${who} har fått ${num(k)}. ${biler ? 'Den skal' : 'Han vil'} ha ${num(n)}.`);
    }
    for (let m = 2; m <= 4; m++) T.push(`${stor(num(m - 1))} og ${biler ? 'en' : 'ett'} til blir ${tall(m)}. ${stor(tall(m))} ${noun(m)}!`);
  }
  T.push('Vent! Lastebilen har plass til en til. Kan du gi den en kasse til?', 'Balder er fortsatt sulten! Kan du gi ham ett eple til?',
    'Nam, nam! Takk!', 'Lastebilen vil ha en kasse til.', 'Balder vil ha ett eple til.');

  // Stor og liten
  const SIZE = { 2: ['store', 'lille'], 3: ['store', 'mellomste', 'lille'] };
  const DEF = { bowl: (a) => `den ${a} skåla`, apple: (a) => `det ${a} eplet`, carrot: (a) => `den ${a} gulroten`, car: (a) => `den ${a} bilen` };
  const runder = [[false, 2, 'bowl'], [false, 2, 'apple'], [false, 3, 'bowl'], [false, 3, 'carrot'], [true, 2, 'car'], [true, 3, 'car']];
  for (const [biler, k, kind] of runder) {
    const names = SIZE[k], holder = (a) => (biler ? `den ${a} garasjen` : `den ${a} bamsen`);
    for (let t = 0; t < k; t++) {
      T.push(`${stor(DEF[kind](names[t]))} til ${holder(names[t])}. Den passer!`, `Hvor skal ${DEF[kind](names[t])}? Se etter ${holder(names[t])}.`);
      for (let h = 0; h < k; h++) if (h !== t) T.push(`${stor(DEF[kind](names[t]))} er for ${t < h ? 'stor' : 'liten'} til ${holder(names[h])}.`);
    }
  }
  T.push('En stor bil og en liten bil. Kan du kjøre den store bilen inn i den store garasjen?', 'Garasjene har byttet plass! Hvor skal den lille bilen?',
    'Nå er det tre biler. Stor, mellomstor og liten. Hvilken garasje passer til hvem?', 'En gang til! Hvilken bil er minst? Den skal i den minste garasjen.',
    'Her er store bamse og lille bamse. Kan du gi den store skåla til den store bamsen?', 'Nå skal bamsene ha epler. Hvem skal ha det lille eplet?',
    'Nå er det tre bamser. Stor, mellomstor og liten. Hvilken skål passer til hvem?',
    'Nå skal bamsene ha gulrøtter. Den største til den største bamsen, og den minste til den minste.',
    'Stor og liten. Begge fikk en som passer!', 'Stor, mellomstor og liten. Alle fikk en som passer!');

  // Del likt
  for (const biler of [false, true]) {
    const A = biler ? 'den røde lastebilen' : 'Saga', B = biler ? 'den blå lastebilen' : 'Mille';
    const one = biler ? 'en kasse' : 'ett jordbær', many = biler ? 'kasser' : 'jordbær';
    const num = (k) => tall(k, !biler), who = biler ? 'lastebilene' : 'Saga og Mille';
    for (const m of [2, 4, 6]) {
      for (let lo = 0; lo < m / 2; lo++) {
        const hi = m - lo;
        for (const [more, less] of [[A, B], [B, A]]) {
          T.push(`${stor(more)} fikk ${num(hi)}. ${stor(less)} fikk ${lo === 0 ? 'ingen' : 'bare ' + num(lo)}. Det er ikke like mange! Kan du flytte ${one} til ${less}?`);
        }
      }
      T.push(`${stor(A)} fikk ${num(m / 2)}, og ${B} fikk ${num(m / 2)}. Like mange!`);
      if (m > 2) T.push(`Nå er det ${num(m)} ${many}. Del dem, så ${who} får like mange.`);
    }
    T.push(`Her er to ${many}. Kan du dele, så ${who} får like mange?`);
  }
  T.push('Det ble rettferdig.', 'Begge fikk halvparten.', 'Dra en kasse bort til en lastebil. En til hver.', 'Dra et jordbær til en av vennene. En til deg, og en til deg.');
  return T;
}

/* Fortellerstemmen i filmene (data/filmer.js). */
function filmReplikker() {
  global.window = global;
  require('../data/filmer.js');
  const ut = [];
  for (const f of Object.values(global.BBS.filmer)) for (const s of f.steg) ut.push(s.si || s.tekst);
  return ut;
}

function alleSetninger() {
  const sett = new Set();
  for (const t of [...alleReplikker(), ...filmReplikker()]) for (const s of setninger(t)) sett.add(s);
  return [...sett];
}

module.exports = { alleReplikker, alleSetninger, setninger };
if (require.main === module) { const s = alleSetninger(); console.log(s.length, 'setninger fra', alleReplikker().length, 'replikker'); }
