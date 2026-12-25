/* Del likt
   Rettferdig deling av en mengde: to venner skal ha like mange. Barnet deler ut,
   og får se og høre om det ble likt. Ble det ulikt, kan en ting flyttes over.
   Når begge har like mange, har hver fått halvparten. */

BB.games.delelikt = {
  id: 'delelikt',
  title: 'Del likt',
  age: 'fra 3 år',
  scene: (theme) => (theme === 'biler' ? 'road' : 'table'),

  start(theme) {
    const { S, art, sfx, say, later, wait, place, jump, item, size, draggable, hit, setEdge, tall, stor } = BB;
    const biler = theme === 'biler';

    const ROUNDS = [2, 4, 6, 4];
    const MAX = 6;
    const one = biler ? 'en kasse' : 'ett jordbær';
    const many = biler ? 'kasser' : 'jordbær';
    const num = (k) => tall(k, !biler);

    let round = 0, phase = 'idle', evalNo = 0, L = null;
    const A = biler ? art.truck('#e3342f', { name: 'den røde lastebilen' }) : art.friend('dog', { pw: 1.25, ph: 0.46, perRow: 3 });
    const B = biler ? art.truck('#3b82f6', { name: 'den blå lastebilen' }) : art.friend('cat', { pw: 1.25, ph: 0.46, perRow: 3 });
    const holders = [A, B];
    const lists = new Map([[A, []], [B, []]]);
    const things = [];
    let active = [];                                   // tingene som er med i denne runden

    const other = (h) => (h === A ? B : A);
    const whereIs = (t) => holders.find((h) => lists.get(h).includes(t)) || null;
    const atHome = () => active.filter((t) => !whereIs(t));

    function homeOf(t) {
      const i = active.indexOf(t), m = active.length;
      if (S.portrait && m > 3) {
        const cols = Math.ceil(m / 2), col = i % cols, row = Math.floor(i / cols);
        return { x: S.W / 2 + (col - (cols - 1) / 2) * L.tw * 1.5, y: S.H * 0.72 + row * L.tw * 1.25 };
      }
      const gap = Math.min(L.tw * 1.45, (S.W * 0.6) / Math.max(m, 1));
      return { x: S.W / 2 + (i - (m - 1) / 2) * gap, y: L.homeY };
    }
    function posOf(t) {
      const h = whereIs(t);
      if (!h) return homeOf(t);
      const l = lists.get(h);
      return h.slot(l.indexOf(t), l.length, L.tw);
    }
    function arrange() { active.forEach((t) => { if (!t.classList.contains('dragging')) { const pt = posOf(t); place(t, pt.x, pt.y); } }); }

    function layout() {
      const p = S.portrait;
      if (biler) {
        const w = p ? 400 : Math.min(400, S.W * 0.42);
        if (p) { A.set(S.W * 0.5, S.H * 0.2, w); B.set(S.W * 0.5, S.H * 0.47, w); setEdge(S.H * 0.2 + A.h * 0.26); }
        else { const y = S.H * 0.46; A.set(S.W * 0.26, y, w); B.set(S.W * 0.74, y, w); setEdge(y + A.h * 0.26); }
        L = { tw: w * 0.19, homeY: p ? S.H * 0.78 : S.H * 0.8 };
      } else {
        const s = p ? 215 : Math.min(250, S.H * 0.38);
        const y = p ? S.H * 0.2 : S.H * 0.34;
        A.set(p ? S.W * 0.26 : S.W * 0.24, y, s); B.set(p ? S.W * 0.74 : S.W * 0.76, y, s);
        setEdge(y + s * 0.45);
        L = { tw: s * 0.38, homeY: p ? S.H * 0.76 : S.H * 0.79 };
      }
      things.forEach((t) => { size(t, L.tw); const pt = active.includes(t) ? posOf(t) : { x: -200, y: -200 }; jump(t, pt.x, pt.y); });
    }
    BB.onLayout(layout);

    function moveTo(t, h) {
      holders.forEach((x) => { const l = lists.get(x), i = l.indexOf(t); if (i >= 0) l.splice(i, 1); });
      if (h) lists.get(h).push(t);
      t.dataset.at = h ? (h === A ? 'A' : 'B') : '';
      arrange();
      if (h) sfx.count(lists.get(h).length); else sfx.drop();
      holders.forEach((x) => x.face('neutral'));
      schedule();
    }

    /* Når alt er delt ut, ser vi om det ble likt. */
    function schedule() {
      const my = ++evalNo;
      if (phase !== 'play' || atHome().length) return;
      const tryIt = () => {
        if (my !== evalNo || phase !== 'play') return;
        if (BB.isDragging()) later(tryIt, 400); else evaluate();
      };
      later(tryIt, 900);
    }

    function evaluate() {
      const a = lists.get(A).length, b = lists.get(B).length;
      if (a === b) { success(a); return; }
      const more = a > b ? A : B, less = other(more);
      const hi = Math.max(a, b), lo = Math.min(a, b);
      less.face('sad');
      less.glow(true); later(() => less.glow(false), 1800);
      sfx.nope();
      say(`${stor(more.name)} fikk ${num(hi)}. ${stor(less.name)} fikk ${lo === 0 ? 'ingen' : 'bare ' + num(lo)}. Det er ikke like mange! Kan du flytte ${one} til ${less.name}?`);
    }

    async function success(k) {
      phase = 'done';
      A.face('happy'); B.face('happy');
      sfx.yes();
      await say(`${stor(A.name)} fikk ${num(k)}, og ${B.name} fikk ${num(k)}. Like mange!`);
      await say(k === 1 ? 'Det ble rettferdig.' : 'Begge fikk halvparten.');
      if (biler) {
        sfx.honk(); await wait(500); sfx.vroom();
        const dx = S.W * 1.5;
        active.forEach((t) => { t.classList.add('drive'); place(t, t._x + dx, t._y); });
        holders.forEach((h) => place(h.el, h.x + dx, h.y));
        await wait(600);
      } else {
        A.face('chew'); B.face('chew');
        [0, 380, 760].forEach((t) => later(sfx.chomp, t));
        active.forEach((t) => t.classList.add('gone'));
        await wait(1200);
        A.face('happy'); B.face('happy');
      }
      sfx.fanfare();
      await wait(1600);
      round++;
      if (round >= ROUNDS.length) { BB.finish(); return; }
      if (biler) {
        holders.forEach((h) => jump(h.el, h.x - S.W * 1.5, h.y));
        later(() => holders.forEach((h) => place(h.el, h.x, h.y)), 60);
        await wait(1250);
      }
      deal();
    }

    function deal() {
      const m = ROUNDS[round];
      lists.get(A).length = 0; lists.get(B).length = 0;
      active = things.slice(0, m);
      A.face('neutral'); B.face('neutral');
      things.forEach((t) => {
        t.classList.remove('gone', 'drive', 'nope');
        t.dataset.at = '';
        t.classList.toggle('hide', !active.includes(t));
        const pt = active.includes(t) ? homeOf(t) : { x: -200, y: -200 };
        jump(t, pt.x, pt.y);
      });
      phase = 'play';
      const who = biler ? 'lastebilene' : `${A.name} og ${B.name}`;
      say(round === 0 ? `Her er to ${many}. Kan du dele, så ${who} får like mange?`
        : `Nå er det ${num(m)} ${many}. Del dem, så ${who} får like mange.`);
    }

    for (let i = 0; i < MAX; i++) {
      const t = item(art.svg(biler ? art.box() : art.strawberry()), 10, 10, 'hide');
      things.push(t);
      draggable(t, {
        enabled: () => phase === 'play' && active.includes(t),
        start() { t._from = whereIs(t); evalNo++; },
        move(x, y) { const o = hit(holders, x, y); holders.forEach((h) => h.glow(h === o)); },
        drop(x, y) { holders.forEach((h) => h.glow(false)); moveTo(t, hit(holders, x, y)); },
        // Trykk i stedet for å dra: fra bunken går tingen til den som har færrest
        // («en til deg, en til meg»). Fra en venn går den over til den andre.
        tap() {
          if (t._from) { moveTo(t, other(t._from)); return; }
          moveTo(t, lists.get(A).length <= lists.get(B).length ? A : B);
        },
      });
    }

    BB.setHint(() => {
      if (phase !== 'play') return;
      const home = atHome();
      if (home.length) {
        const t = home[0];
        t.classList.remove('pulse'); void t.offsetWidth; t.classList.add('pulse');
        say(biler ? 'Dra en kasse bort til en lastebil. En til hver.' : 'Dra et jordbær til en av vennene. En til deg, og en til deg.');
      } else evaluate();
    });

    layout();
    deal();
  },
};
