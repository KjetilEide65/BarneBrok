/* Stor og liten
   Størrelser og rekkefølge: den store skåla til den store bamsen, den lille
   til den lille. Først to størrelser, så tre. Bare størrelsen skiller tingene
   fra hverandre, slik at det er den barnet må se etter. */

BB.games.storrelse = {
  id: 'storrelse',
  title: 'Stor og liten',
  age: 'fra 2 år',
  scene: (theme) => (theme === 'biler' ? 'road' : 'table'),

  start(theme) {
    const { S, art, sfx, say, later, wait, place, jump, item, size, draggable, hit, setEdge, stor } = BB;
    const biler = theme === 'biler';

    const SCALES = { 2: [1, 0.6], 3: [1, 0.77, 0.56] };
    const SIZE = { 2: ['store', 'lille'], 3: ['store', 'mellomste', 'lille'] };
    // Hver runde: antall størrelser, hva som skal deles ut, og om mottakerne står i rekkefølge.
    const ROUNDS = biler
      ? [{ k: 2, kind: 'car', color: '#3b82f6', sorted: true }, { k: 2, kind: 'car', color: '#e3342f', sorted: false },
         { k: 3, kind: 'car', color: '#3ba55d', sorted: true }, { k: 3, kind: 'car', color: '#f59e0b', sorted: false }]
      : [{ k: 2, kind: 'bowl', sorted: true }, { k: 2, kind: 'apple', sorted: false },
         { k: 3, kind: 'bowl', sorted: true }, { k: 3, kind: 'carrot', sorted: false }];
    const THING = {
      bowl:   { art: () => art.bowl(),        w: 0.62, r: 0.8, def: (a) => `den ${a} skåla`,    plural: 'skåler' },
      apple:  { art: () => art.food('apple'), w: 0.44, r: 1,   def: (a) => `det ${a} eplet`,    plural: 'epler' },
      carrot: { art: () => art.carrot(),      w: 0.46, r: 1,   def: (a) => `den ${a} gulroten`, plural: 'gulrøtter' },
      car:    { art: (c) => art.car(c),       w: 0.6,  r: 70 / 120, def: (a) => `den ${a} bilen`, plural: 'biler' },
    };
    const holderDef = (a) => (biler ? `den ${a} garasjen` : `den ${a} bamsen`);

    let round = 0, phase = 'idle', L = null;
    let holders = [], things = [], homeOrder = [];
    const where = new Map();

    const R = () => ROUNDS[round];
    const thingOn = (h) => things.find((t) => where.get(t) === h) || null;
    const empty = () => holders.filter((h) => !thingOn(h));
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    // Stokk slik at rekkefølgen aldri blir den samme som den sorterte.
    const mixed = (k) => { let o; do { o = shuffle([...Array(k).keys()]); } while (o.every((v, i) => v === i)); return o; };

    function dims(t) {
      const T = THING[R().kind];
      const w = L.base * T.w * SCALES[R().k][t._rank];
      return { w, h: w * T.r };
    }
    function posOf(t) {
      const d = dims(t), h = where.get(t);
      if (h) {
        if (biler) return h.slot(0, 1, d.w);
        return { x: h.x, y: h.py() - d.h * 0.3 };
      }
      const i = homeOrder.indexOf(t._rank), m = things.length;
      const gap = (S.W * (S.portrait ? 0.9 : 0.7)) / m;
      return { x: S.W / 2 + (i - (m - 1) / 2) * gap, y: L.homeY - d.h / 2 };
    }

    function layout() {
      const p = S.portrait, n = holders.length;
      if (!n) return;
      const span = S.W * (p ? 0.96 : 0.9);
      const base = Math.min(biler ? 270 : 235, (span / n) * (biler ? 1.0 : 0.92), S.H * (biler ? 0.5 : 0.4));
      const floor = p ? S.H * 0.36 : S.H * 0.5;         // linjen alle mottakerne står på
      L = { base, homeY: p ? S.H * 0.84 : S.H * 0.87 };
      holders.forEach((h, i) => {
        const s = base * SCALES[R().k][h._rank];
        const x = S.W / 2 + (i - (n - 1) / 2) * (span / n);
        if (biler) h.set(x, floor - (s * 100 / 120) / 2, s);
        else h.set(x, floor - s * 0.5, s);
      });
      setEdge(biler ? floor - base * 0.16 : floor - base * 0.06);
      things.forEach((t) => { const d = dims(t); size(t, d.w, d.h); const pt = posOf(t); jump(t, pt.x, pt.y); });
    }
    BB.onLayout(layout);

    function give(t, h) {
      const back = () => { where.set(t, null); const pt = posOf(t); place(t, pt.x, pt.y); };
      if (!h) { back(); return; }
      const names = SIZE[R().k], T = THING[R().kind];
      if (thingOn(h)) { sfx.nope(); back(); return; }
      if (t._rank !== h._rank) {
        // Feil størrelse: si hvorfor, og la barnet prøve igjen.
        sfx.nope(); back();
        t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope');
        h.face('sad'); later(() => { if (!thingOn(h)) h.face('neutral'); }, 1400);
        const tooBig = t._rank < h._rank;
        say(`${stor(T.def(names[t._rank]))} er for ${tooBig ? 'stor' : 'liten'} til ${holderDef(names[h._rank])}.`);
        return;
      }
      where.set(t, h);
      const pt = posOf(t); place(t, pt.x, pt.y);
      sfx.yes(); h.face('happy');
      if (empty().length === 0) done();
      else say(`${stor(T.def(names[t._rank]))} til ${holderDef(names[h._rank])}. Den passer!`);
    }

    function build() {
      holders.forEach((h) => h.remove()); things.forEach((t) => t.remove());
      holders = []; things = []; where.clear();
      const r = R();
      const order = r.sorted ? [...Array(r.k).keys()] : mixed(r.k);
      order.forEach((rank) => {
        const h = biler ? art.garage(['#c0392b', '#2f7fd1', '#e0a100'][rank]) : art.friend('bear', { pw: 1.05 });
        h._rank = rank; holders.push(h);
      });
      homeOrder = mixed(r.k);
      for (let rank = 0; rank < r.k; rank++) {
        const t = item(art.svg(THING[r.kind].art(r.color)), 10);
        t._rank = rank; things.push(t); where.set(t, null);
        draggable(t, {
          enabled: () => phase === 'play',
          start() { const h = where.get(t); if (h) h.face('neutral'); where.set(t, null); t.classList.remove('nope'); },
          move(x, y) { const o = hit(holders, x, y); holders.forEach((h) => h.glow(h === o)); },
          drop(x, y) { holders.forEach((h) => h.glow(false)); give(t, hit(holders, x, y)); },
          // Trykk i stedet for å dra: tingen går til den som har samme størrelse, og stemmen sier hvorfor.
          tap() { give(t, holders.find((h) => h._rank === t._rank && !thingOn(h)) || null); },
        });
      }
      layout();
      phase = 'play';
      const T = THING[r.kind];
      if (biler) {
        say(round === 0 ? 'En stor bil og en liten bil. Kan du kjøre den store bilen inn i den store garasjen?'
          : round === 1 ? 'Garasjene har byttet plass! Hvor skal den lille bilen?'
          : round === 2 ? 'Nå er det tre biler. Stor, mellomstor og liten. Hvilken garasje passer til hvem?'
          : 'En gang til! Hvilken bil er minst? Den skal i den minste garasjen.');
      } else {
        say(round === 0 ? 'Her er store bamse og lille bamse. Kan du gi den store skåla til den store bamsen?'
          : round === 1 ? 'Nå skal bamsene ha epler. Hvem skal ha det lille eplet?'
          : round === 2 ? 'Nå er det tre bamser. Stor, mellomstor og liten. Hvilken skål passer til hvem?'
          : `Nå skal bamsene ha ${T.plural}. Den største til den største bamsen, og den minste til den minste.`);
      }
    }

    async function done() {
      phase = 'done';
      const r = R();
      await say(r.k === 2 ? 'Stor og liten. Begge fikk en som passer!' : 'Stor, mellomstor og liten. Alle fikk en som passer!');
      if (biler) sfx.honk();
      else {
        holders.forEach((h) => h.face('chew'));
        [0, 380, 760].forEach((t) => later(sfx.chomp, t));
        things.forEach((t) => t.classList.add('gone'));
        await wait(1200);
        holders.forEach((h) => h.face('happy'));
      }
      sfx.fanfare();
      await wait(1800);
      round++;
      if (round >= ROUNDS.length) BB.finish(); else build();
    }

    BB.setHint(() => {
      if (phase !== 'play') return;
      const t = things.find((x) => !where.get(x)); if (!t) return;
      const h = holders.find((x) => x._rank === t._rank);
      t.classList.remove('pulse'); void t.offsetWidth; t.classList.add('pulse');
      h.glow(true); later(() => h.glow(false), 1600);
      const names = SIZE[R().k];
      say(`Hvor skal ${THING[R().kind].def(names[t._rank])}? Se etter ${holderDef(names[t._rank])}.`);
    });

    build();
  },
};
