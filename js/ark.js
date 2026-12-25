/* MatteGYM – ark til utskrift.
   Hvert ark tegnes som SVG i millimeter, slik at det skrives ut i riktig
   størrelse på A4. Siden utskrift.html viser arkene, og tools/lag-pdf.js
   lager PDF-er av de samme sidene. */

(() => {
  'use strict';
  const D = window.BBS;
  const BLEKK = '#17324a', ROD = '#e0483f', BLA = '#163f78', GRA = '#8aa0b2', LYS = '#eaf5fd', GUL = '#fff4cc';
  const TALL = 'Nunito, sans-serif', TEKST = 'Nunito, sans-serif';

  const svg = (w, h, inn) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm">${inn}</svg>`;
  const fot = (w, h, t) => `<text x="${w / 2}" y="${h - 5}" text-anchor="middle" font-family="${TEKST}" font-size="2.9" fill="#556b7d">MatteGYM · ${t} · Skriv ut i 100 % størrelse, uten «tilpass til siden»</text>`;
  const kort = (x, y, s, inn) => `<g transform="translate(${x} ${y})"><rect width="${s}" height="${s}" rx="5" fill="#fff" stroke="${GRA}" stroke-width=".4" stroke-dasharray="2 1.6"/>${inn}</g>`;
  const tekst = (x, y, linjer, str = 4.2, farge = BLEKK, vekt = 400, anker = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${anker}" font-family="${TEKST}" font-size="${str}" font-weight="${vekt}" fill="${farge}">${linjer.map((l, i) => `<tspan x="${x}" dy="${i ? str * 1.45 : 0}">${l}</tspan>`).join('')}</text>`;
  const tittel = (x, y, t, str = 7) => `<text x="${x}" y="${y}" font-family="${TALL}" font-weight="800" font-size="${str}" fill="${BLEKK}">${t}</text>`;

  // Seks kort per side: to kolonner, tre rader.
  const S = 86, PLASS = [[16, 10], [108, 10], [16, 102], [108, 102], [16, 194], [108, 194]];
  const P = [22, 43, 64];                                   // prikkenes rutenett i et kort
  const prikk = (cx, cy, f = BLEKK) => `<circle cx="${cx}" cy="${cy}" r="9" fill="${f}"/>`;
  const TERNING = {
    1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]],
    5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]],
  };

  function prikkekort() {
    const s1 = PLASS.map(([x, y], i) => kort(x, y, S, TERNING[i + 1].map(([c, r]) => prikk(P[c], P[r])).join(''))).join('');
    // To farger: samme antall sett som to deler.
    const DELT = [
      [[[0, 0]], [[2, 2]]],
      [[[0, 0], [1, 1]], [[2, 2]]],
      [[[0, 0], [0, 2]], [[2, 0], [2, 2]]],
      [[[0, 0], [2, 0], [0, 2]], [[2, 2]]],
      [[[0, 0], [2, 0], [1, 1]], [[0, 2], [2, 2]]],
      [[[0, 0], [2, 0], [0, 2], [2, 2]], [[1, 1]]],
    ];
    const s2 = PLASS.map(([x, y], i) => kort(x, y, S,
      DELT[i][0].map(([c, r]) => prikk(P[c], P[r], ROD)).join('') + DELT[i][1].map(([c, r]) => prikk(P[c], P[r], BLA)).join(''))).join('');
    return [svg(210, 297, s1 + fot(210, 297, 'Prikkekort 1–6')), svg(210, 297, s2 + fot(210, 297, 'Prikkekort i to farger'))];
  }

  function tallkort() {
    const ett = (n) => `<text x="${S / 2}" y="63" text-anchor="middle" font-family="${TALL}" font-weight="800" font-size="${n === 10 ? 50 : 60}" fill="${BLEKK}">${n}</text><line x1="${S / 2 - 14}" y1="74" x2="${S / 2 + 14}" y2="74" stroke="${GRA}" stroke-width="1.2" stroke-linecap="round"/>`;
    const side = (tall, siste) => PLASS.map(([x, y], i) => kort(x, y, S, i < tall.length ? ett(tall[i]) : siste || '')).join('');
    const regel = tekst(10, 26, ['Legg riktig antall', 'brikker under', 'hvert kort.', '', 'Streken viser', 'hva som er ned.'], 5);
    return [svg(210, 297, side([0, 1, 2, 3, 4, 5]) + fot(210, 297, 'Tallkort 0–5')), svg(210, 297, side([6, 7, 8, 9, 10], regel) + fot(210, 297, 'Tallkort 6–10'))];
  }

  function tiramme() {
    const C = 36, x0 = 15;
    const rute = (x, y) => `<rect x="${x}" y="${y}" width="${C}" height="${C}" fill="#fff" stroke="${BLEKK}" stroke-width="1.1"/>`;
    let b = tittel(x0, 22, 'Femramme') + tittel(x0, 104, 'Tiramme');
    for (let i = 0; i < 5; i++) b += rute(x0 + i * C, 30);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) b += rute(x0 + i * C, 112 + r * C);
    b += `<line x1="${x0}" y1="262" x2="${x0 + 100}" y2="262" stroke="${BLEKK}" stroke-width=".6"/><line x1="${x0}" y1="259.500" x2="${x0}" y2="264.500" stroke="${BLEKK}" stroke-width=".6"/><line x1="${x0 + 100}" y1="259.500" x2="${x0 + 100}" y2="264.500" stroke="${BLEKK}" stroke-width=".6"/>` + tekst(x0, 270, ['Kontrollmål: streken skal være 10 cm. Er den kortere, er arket skrevet ut forminsket.'], 3.4, '#556b7d');
    b += tekst(x0, 206, ['Én brikke i hver rute. Begynn til venstre, og fyll øverste rad først.', 'Spør: «Hvor mange er det?» og «Hvor mange ruter er tomme?»', 'Sju ser ut som en full rad og to til. La barnet oppdage det selv.'], 4.4);
    return [svg(210, 297, b + fot(210, 297, 'Femramme og tiramme'))];
  }

  function tallsti() {
    const C = 27, x0 = 13.5, y0 = 26;
    let b = tittel(x0, 17, 'Tallstien');
    for (let i = 0; i < 10; i++) {
      b += `<rect x="${x0 + i * C}" y="${y0}" width="${C}" height="${C}" fill="${i % 2 ? GUL : LYS}" stroke="${BLEKK}" stroke-width=".9"/>`;
      b += `<text x="${x0 + i * C + C / 2}" y="${y0 + 18.5}" text-anchor="middle" font-family="${TALL}" font-weight="800" font-size="15" fill="${BLEKK}">${i + 1}</text>`;
    }
    // Snurreskive: halve skiva gir ett steg, den andre halve gir to.
    const cx = 62, cy = 128, r = 40;
    b += `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z" fill="${LYS}" stroke="${BLEKK}" stroke-width=".9"/>`;
    b += `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z" fill="${GUL}" stroke="${BLEKK}" stroke-width=".9"/>`;
    b += `<text x="${cx - 19}" y="${cy + 9}" text-anchor="middle" font-family="${TALL}" font-weight="800" font-size="26" fill="${BLEKK}">1</text>`;
    b += `<text x="${cx + 19}" y="${cy + 9}" text-anchor="middle" font-family="${TALL}" font-weight="800" font-size="26" fill="${BLEKK}">2</text>`;
    b += `<circle cx="${cx}" cy="${cy}" r="1.6" fill="${BLEKK}"/>`;
    b += tittel(124, 96, 'Slik spiller dere', 6);
    b += tekst(124, 106, [
      '1  Legg en binders midt på skiva. Hold den fast med en blyantspiss, og knips.',
      '2  Flytt brikken ett eller to steg.',
      '3  Si tallene i rutene dere flytter til. Står du på 3 og får 2,',
      '    sier du «fire, fem». Ikke tell «en, to» på stegene.',
      '4  Første brikke til 10 har vunnet. Spill en gang til.',
      '',
      'Bruk to ulike knapper eller korker som brikker. Begge starter foran rute 1.',
      'Fire eller fem korte spill fordelt på to uker gir mer enn ett langt.',
    ], 4.1);
    return [svg(297, 210, b + fot(297, 210, 'Tallsti-spill'))];
  }

  function broksirkler() {
    const R = 42, klipp = `stroke="#fff" stroke-width="1.4"`;
    const skive = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${ROD}"/>`;
    let b = tittel(16, 20, 'Brøksirkler');
    b += skive(60, 72) + skive(150, 72) + skive(60, 172);
    b += `<line x1="150" y1="${72 - R}" x2="150" y2="${72 + R}" ${klipp}/>`;
    b += `<line x1="60" y1="${172 - R}" x2="60" y2="${172 + R}" ${klipp}/><line x1="${60 - R}" y1="172" x2="${60 + R}" y2="172" ${klipp}/>`;
    b += tekst(60, 122, ['En hel'], 5, BLEKK, 700, 'middle');
    b += tekst(150, 122, ['To halve'], 5, BLEKK, 700, 'middle');
    b += tekst(60, 222, ['Fire kvarte'], 5, BLEKK, 700, 'middle');
    b += tekst(108, 148, [
      'Lim arket på kartong. Klipp ut de tre',
      'sirklene, og klipp langs de hvite linjene.',
      '',
      'Legg delene oppå den hele:',
      '«To halve dekker en hel.»',
      '«Fire kvarte dekker en hel.»',
      '',
      'Legg en halv ved siden av en kvart:',
      '«Hvilken er størst?»',
      '',
      'Bruk ordene hel, halv og kvart.',
      'Brøktegn venter til skolen.',
    ], 4.2);
    return [svg(210, 297, b + fot(210, 297, 'Brøksirkler'))];
  }

  function delematte() {
    const tallerken = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${BLEKK}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${r * 0.76}" fill="none" stroke="${GRA}" stroke-width=".6"/>`;
    const s1 = tittel(14, 18, 'Delematte for to') + tallerken(82, 108, 60) + tallerken(215, 108, 60);
    const s2 = tittel(14, 18, 'Delematte for tre og fire') + tallerken(84, 66, 42) + tallerken(213, 66, 42) + tallerken(84, 156, 42) + tallerken(213, 156, 42)
      + tekst(148.5, 108, ['Skal tre dele?', 'Dekk til en tallerken.'], 4.2, BLEKK, 400, 'middle');
    return [svg(297, 210, s1 + fot(297, 210, 'Delematte for to')), svg(297, 210, s2 + fot(297, 210, 'Delematte for tre og fire'))];
  }

  function tallstaver() {
    const B = 16, G = 2.6, L = 26, x0 = 13.3, bunn = 280;
    let b = '';
    for (let n = 1; n <= 10; n++) {
      const x = x0 + (n - 1) * (B + G);
      for (let k = 0; k < n; k++) {
        b += `<rect x="${x}" y="${bunn - (k + 1) * L}" width="${B}" height="${L}" fill="${k % 2 ? BLA : ROD}" stroke="#fff" stroke-width=".5"/>`;
      }
    }
    b += tittel(x0, 14, 'Tallstaver', 6);
    return [svg(210, 297, b + fot(210, 297, 'Tallstaver 1–10. Lim på kartong og klipp ut hver stav'))];
  }

  /* Vennene som bordfigurer: fire kort som brettes på midten og står på bordet.
     Den øverste halvdelen er snudd, så figuren vises riktig vei på begge sider. */
  function vennene() {
    const A = window.BB && BB.art;
    if (!A) return [];
    const VENNER = [['bear', 'Balder'], ['rabbit', 'Iver'], ['cat', 'Mille'], ['dog', 'Saga']];
    const B = 99, H = 68;                                    // én side av figuren, i millimeter
    const flate = (k, navn) => `<g class="figur">${A.nest(A[k](), (B - 50) / 2, 3, 50, 50)}</g>`
      + `<text x="${B / 2}" y="${H - 5}" text-anchor="middle" font-family="${TALL}" font-weight="900" font-size="9" fill="${BLEKK}">${navn}</text>`;
    const figur = (x, y, [k, navn]) => `<g transform="translate(${x} ${y})">`
      + `<rect width="${B}" height="${H * 2}" rx="3" fill="#fff" stroke="${GRA}" stroke-width=".4" stroke-dasharray="2 1.6"/>`
      + `<g transform="rotate(180 ${B / 2} ${H / 2})">${flate(k, navn)}</g><g transform="translate(0 ${H})">${flate(k, navn)}</g>`
      + `<line x1="0" y1="${H}" x2="${B}" y2="${H}" stroke="${GRA}" stroke-width=".3" stroke-dasharray="1 1.4"/></g>`;
    const inn = VENNER.map((v, i) => figur(4 + (i % 2) * 103, 6 + Math.floor(i / 2) * 140, v)).join('');
    return [svg(210, 297, inn + fot(210, 297, 'Vennene. Klipp ut, og brett på den prikkete linja'))];
  }

  /* Tallbok: to boksider per ark. En liten fortelling med et mål, to eksempler på hvert antall,
     få og like ting på hver side, og replikken den voksne sier. */
  function tallbok() {
    const A = window.BB && BB.art;
    if (!A) return [];
    const TING = {
      eple: [A.food('apple'), 'ett eple', 'epler'], gulrot: [A.carrot(), 'en gulrot', 'gulrøtter'],
      jordbaer: [A.strawberry(), 'ett jordbær', 'jordbær'], bil: [A.car('#163f78'), 'en bil', 'biler'],
    };
    const ORD = ['', 'en', 'to', 'tre', 'fire', 'fem', 'seks'];
    const stor = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    const ramme = (y, fyll = '#fff') => `<rect x="12" y="${y + 8}" width="186" height="132" rx="6" fill="${fyll}" stroke="${GRA}" stroke-width=".4" stroke-dasharray="2 1.6"/>`;
    const side = (y, n, hva, linje) => {
      const [tegning, en, flere] = TING[hva];
      const bred = hva === 'bil' ? 38 : 30, hoy = hva === 'bil' ? 22 : 30;
      const perRad = n <= 3 ? n : n === 4 ? 2 : 3, rader = Math.ceil(n / perRad);
      let b = ramme(y) + tekst(105, y + 24, [linje], 5.2, '#556b7d', 600, 'middle');
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / perRad), k = i % perRad, iRad = Math.min(perRad, n - r * perRad);
        const x = 105 + (k - (iRad - 1) / 2) * (bred + 16) - bred / 2;
        b += A.nest(tegning, x, y + (rader === 1 ? 52 : 36 + r * (hoy + 10)), bred, hoy);
      }
      const navn = stor(n === 1 ? en : `${ORD[n]} ${flere}`);
      const replikk = n === 1 ? `${navn}.` : `${navn}. ${stor(ORD.slice(1, n + 1).join(', '))}. ${navn}.`;
      return b + tekst(105, y + 124, [replikk], n >= 5 ? 6.2 : 7, BLEKK, 800, 'middle');
    };
    // Forsiden kan vise de to vennene boka handler om. Da flyttes teksten ned.
    const tekstside = (y, t, u, fyll, fjes = []) => { const ned = fjes.length ? 17 : 0; return ramme(y, fyll)
      + (fjes.length ? `<g class="figur">${fjes.map((k, i) => A.nest(A[k](), 105 + (i - fjes.length / 2) * 38 + 3, y + 15, 32, 32)).join('')}</g>` : '')
      + `<text text-anchor="middle" font-family="${TALL}" font-weight="900" font-size="12" fill="${BLEKK}">${t.map((l, i) => `<tspan x="105" y="${y + 62 + ned + i * 15 - (t.length - 1) * 7}">${l}</tspan>`).join('')}</text>`
      + tekst(105, y + 92 + ned, u, 4.6, '#556b7d', 500, 'middle'); };
    const klipp = `<line x1="0" y1="148.5" x2="210" y2="148.5" stroke="${GRA}" stroke-width=".3" stroke-dasharray="1.5 1.5"/>`;
    const tips = ['Les fortellingen. Pek på én om gangen, og si antallet før og etter.', 'Ti minutter, noen ganger i uka. Skriv gjerne dato bak for hver gang.'];
    const bok = (navn, sider) => {
      const ut = [];
      for (let i = 0; i < sider.length; i += 2) ut.push(svg(210, 297, sider[i](0) + sider[i + 1](148.5) + klipp + fot(210, 297, `${navn}. Klipp på midten og stift sammen`)));
      return ut;
    };
    return [
      ...bok('Tallbok 1–3', [
        (y) => tekstside(y, ['Balder og Iver', 'pakker sekken'], tips, LYS, ['bear', 'rabbit']),
        (y) => side(y, 1, 'eple', 'Balder skal på tur. Han tar med ett eple.'),
        (y) => side(y, 2, 'gulrot', 'Han tar med to gulrøtter.'),
        (y) => side(y, 3, 'jordbaer', 'Og tre jordbær til.'),
        (y) => side(y, 1, 'gulrot', 'Iver vil også være med. Han tar med en gulrot.'),
        (y) => side(y, 2, 'jordbaer', 'Han tar med to jordbær.'),
        (y) => side(y, 3, 'eple', 'Og tre epler til.'),
        (y) => tekstside(y, ['Nå er sekkene fulle.', 'God tur!'], ['Hva ville du tatt med? Hvor mange?'], LYS),
      ]),
      ...bok('Tallbok 4–6', [
        (y) => tekstside(y, ['Mille har fest'], tips, LYS, ['cat', 'dog']),
        (y) => side(y, 4, 'bil', 'Gjestene kommer. Det står fire biler utenfor.'),
        (y) => side(y, 5, 'eple', 'Mille setter fram fem epler.'),
        (y) => side(y, 6, 'jordbaer', 'Og seks jordbær.'),
        (y) => side(y, 4, 'gulrot', 'Saga har med seg fire gulrøtter.'),
        (y) => side(y, 5, 'jordbaer', 'Og fem jordbær til.'),
        (y) => side(y, 6, 'eple', 'Nå ligger det seks epler på bordet.'),
        (y) => tekstside(y, ['Nå er det nok til alle.', 'Velkommen!'], ['Hvor mange gjester tror du det kom?'], LYS),
      ]),
    ];
  }

  function observasjon() {
    let b = tittel(15, 20, 'Dette ser jeg', 8);
    b += tekst(15, 28, ['Skriv dato når du har sett det to ganger, i to ulike situasjoner. Arket er til deg, ikke til barnet.'], 3.6, '#556b7d');
    b += tekst(150, 37, ['Første gang'], 3, '#556b7d') + tekst(178, 37, ['Andre gang'], 3, '#556b7d');
    let y = 44;
    for (const t of D.trinn) {
      b += `<rect x="15" y="${y - 6}" width="180" height="9" rx="2" fill="${LYS}"/>`;
      b += `<text x="18" y="${y}" font-family="${TALL}" font-weight="800" font-size="4.6" fill="${BLEKK}">Trinn ${t.nr} · ${t.navn}</text>`;
      y += 11;
      for (const s of t.tegn) {
        b += `<text x="18" y="${y}" font-family="${TEKST}" font-size="3.7" fill="${BLEKK}">${s}</text>`;
        b += `<line x1="148" y1="${y + 1}" x2="172" y2="${y + 1}" stroke="${GRA}" stroke-width=".4"/><line x1="176" y1="${y + 1}" x2="195" y2="${y + 1}" stroke="${GRA}" stroke-width=".4"/>`;
        y += 9;
      }
      y += 6;
    }
    b += tekst(15, y + 4, ['Barn er ofte på ulike trinn i ulike spor. Bruk arket til å velge neste aktivitet, aldri til å sammenligne barn.'], 3.6, '#556b7d');
    return [svg(210, 297, b + fot(210, 297, 'Observasjonsark'))];
  }

  D.ark = [
    { id: 'vennene',     navn: 'Vennene',              liggende: false, sider: vennene(),     tekst: 'Balder, Iver, Mille og Saga som bordfigurer. De får det barnet deler ut.' },
    { id: 'tallbok',     navn: 'Tallbok',              liggende: false, sider: tallbok(),     tekst: 'To små bøker med en liten fortelling og få, like ting på hver side: en til tre, og fire til seks.' },
    { id: 'prikkekort',  navn: 'Prikkekort',           liggende: false, sider: prikkekort(),  tekst: 'Seks kort med terningmønster, og seks kort der antallet er delt i to farger.' },
    { id: 'tallkort',    navn: 'Tallkort',             liggende: false, sider: tallkort(),    tekst: 'Tallene fra 0 til 10. Brukes sammen med tellebrikker.' },
    { id: 'tiramme',     navn: 'Femramme og tiramme',  liggende: false, sider: tiramme(),     tekst: 'Ruter store nok til flaskekorker. Viser tall som fem og noen til.' },
    { id: 'tallsti',     navn: 'Tallsti-spill',        liggende: true,  sider: tallsti(),     tekst: 'Brett med ti like ruter på rekke, snurreskive og regler.' },
    { id: 'broksirkler', navn: 'Brøksirkler',          liggende: false, sider: broksirkler(), tekst: 'En hel, to halve og fire kvarte. Limes på kartong og klippes ut.' },
    { id: 'delematte',   navn: 'Delematter',           liggende: true,  sider: delematte(),   tekst: 'Tallerkener for to, tre og fire som skal dele likt.' },
    { id: 'tallstaver',  navn: 'Tallstaver',           liggende: false, sider: tallstaver(),  tekst: 'Ti staver fra én til ti ruter. Viser tall som lengder.' },
    { id: 'observasjon', navn: 'Observasjonsark',      liggende: false, sider: observasjon(), tekst: 'Det du kan se etter på hvert trinn. Til den voksne.' },
  ];

  if (document.body.dataset.side !== 'utskrift') return;
  const main = document.querySelector('main');
  const sideHtml = (a) => a.sider.map((s) => `<div class="arkside${a.liggende ? ' liggende' : ''}" data-ark="${a.id}">${s}</div>`).join('');

  main.innerHTML = `<div class="wrap stack-l ikke-utskrift" id="oversikt">
      <div class="sidehode"><span class="del-nr">Materiell</span><h1>Ark til utskrift</h1>
        <p class="ingress">Skriv ut på vanlig A4, gjerne tykt papir. Velg 100 % størrelse i utskriftsdialogen. Kort og brøksirkler varer lenger når de limes på kartong.</p></div>
      <div class="arkliste">${D.ark.map((a) => `<div class="arkkort">
        <a class="mini" href="#${a.id}" aria-label="Se ${a.navn} i full størrelse">${a.sider[0]}</a>
        <h3>${a.navn}</h3><p>${a.tekst}</p>
        <div class="rad"><a class="knapp" href="utskrift/${a.id}.pdf">Åpne PDF</a><button class="knapp hoved" data-skriv="${a.id}">Skriv ut</button></div>
        <span class="antall">${a.sider.length} ${a.sider.length === 1 ? 'side' : 'sider'} · ${a.liggende ? 'liggende' : 'stående'}</span></div>`).join('')}</div>
      <p><a class="knapp" href="utskrift/MatteGYM-alle-ark.pdf">Alle arkene i én PDF</a> <button class="knapp" data-skriv="">Skriv ut alle</button></p>
    </div>
    <div id="arkene"><p class="ikke-utskrift tilbake"><a class="knapp" href="#">Tilbake til alle arkene</a></p>${D.ark.map(sideHtml).join('')}</div>`;

  /* Ligger siden et sted der PDF-ene eller utskrift ikke er med, skjules knappene som ikke virker. */
  if (/^https?:$/.test(location.protocol)) {
    fetch('utskrift/prikkekort.pdf', { method: 'HEAD' }).then((r) => { if (!r.ok) throw new Error(); }).catch(() => {
      document.querySelectorAll('a[href$=".pdf"]').forEach((a) => { a.hidden = true; });
      const p = document.createElement('p'); p.className = 'antall';
      p.textContent = 'PDF-ene følger ikke med i denne forhåndsvisningen. Trykk på et ark for å se det i full størrelse.';
      document.querySelector('#oversikt .sidehode').append(p);
    });
  }

  /* #prikkekort i adressen viser bare det arket (brukes også når PDF-ene lages). */
  function velg() {
    const id = (location.hash || '').slice(1);
    document.body.dataset.ett = D.ark.some((a) => a.id === id) ? id : '';
    document.querySelectorAll('.arkside').forEach((s) => { s.hidden = !!document.body.dataset.ett && s.dataset.ark !== document.body.dataset.ett; });
  }
  window.addEventListener('hashchange', velg);
  velg();
  main.addEventListener('click', (e) => {
    const b = e.target.closest('[data-skriv]'); if (!b) return;
    const id = b.dataset.skriv;
    document.querySelectorAll('.arkside').forEach((s) => { s.hidden = !!id && s.dataset.ark !== id; });
    try { window.print(); } catch (err) { /* ok */ }
    velg();
  });
})();
