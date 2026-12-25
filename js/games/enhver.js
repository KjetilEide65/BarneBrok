/* En til hver
   Én-til-én-kobling: hver venn skal ha én gulrot (hver garasje én bil).
   Vennene kommer én om gangen: først Balder og Iver, så Mille, så Saga.
   Til slutt telles begge mengdene høyt, og barnet hører «like mange».
   I siste runde er det én for mye, så barnet møter «til overs» og «flere enn». */

BB.games.enhver = {
  id: 'enhver',
  title: 'En til hver',
  age: 'fra 2 år',
  scene: (theme) => (theme === 'biler' ? 'road' : 'table'),

  start(theme) {
    const { S, art, sfx, say, later, wait, place, jump, item, size, draggable, hit, setEdge, tall, stor } = BB;
    const biler = theme === 'biler';

    const ROUNDS = [{ n: 2, extra: 0 }, { n: 3, extra: 0 }, { n: 4, extra: 0 }, { n: 3, extra: 1 }];
    const VENNER = [['bear', 'rabbit'], ['bear', 'rabbit', 'cat'], ['bear', 'rabbit', 'cat', 'dog'], ['dog', 'cat', 'rabbit']];
    const ROOFS = ['#c0392b', '#2f7fd1', '#e0a100', '#2f9e58'];
    const CARS = ['#3b82f6', '#e3342f', '#3ba55d', '#f59e0b', '#8b5cf6'];

    let round = 0, phase = 'idle', L = null;
    let holders = [], things = [];
    const where = new Map();                       // ting → mottaker eller null (hjemme)

    const thingOn = (h) => things.find((t) => where.get(t) === h) || null;
    const empty = () => holders.filter((h) => !thingOn(h));

    function posOf(t) {
      const h = where.get(t);
      if (h) return h.slot(0, 1, L.tw);
      const i = things.indexOf(t), m = things.length;
      const gap = Math.min(L.tw * 1.45, (S.W * 0.9) / m);
      return { x: S.W / 2 + (i - (m - 1) / 2) * gap, y: L.homeY };
    }

    function layout() {
      const p = S.portrait, n = holders.length;
      if (!n) return;
      const span = S.W * (p ? 0.94 : 0.88);
      const hs = Math.min(biler ? 230 : 200, (span / n) * (biler ? 0.9 : 0.84), S.H * (p ? 1 : 0.34));
      const hy = p ? S.H * 0.25 : S.H * 0.34;
      holders.forEach((h, i) => h.set(S.W / 2 + (i - (n - 1) / 2) * (span / n), hy, hs));
      const tw = biler ? holders[0].carW() : hs * 0.62;
      L = { tw, th: biler ? tw * 70 / 120 : tw, homeY: p ? S.H * 0.76 : S.H * 0.78 };
      setEdge(biler ? hy + holders[0].h * 0.3 : hy + hs * 0.45);
      things.forEach((t) => { size(t, L.tw, L.th); const pt = posOf(t); jump(t, pt.x, pt.y); });
    }
    BB.onLayout(layout);

    function bump(node) { if (!node) return; node.classList.remove('count'); void node.offsetWidth; node.classList.add('count'); }

    function give(t, h) {
      if (!h) { where.set(t, null); const pt = posOf(t); place(t, pt.x, pt.y); return; }
      if (thingOn(h)) {
        // Mottakeren har allerede fått. Tingen spretter tilbake, og de som mangler lyser.
        sfx.nope();
        where.set(t, null); const pt = posOf(t); place(t, pt.x, pt.y);
        t.classList.remove('nope'); void t.offsetWidth; t.classList.add('nope');
        const miss = empty();
        miss.forEach((m) => m.glow(true));
        later(() => miss.forEach((m) => m.glow(false)), 1600);
        say(biler ? 'Den garasjen er full. Hvilken garasje er tom?' : `${h.name} har fått en gulrot. Hvem har ikke fått?`);
        return;
      }
      where.set(t, h);
      const pt = posOf(t); place(t, pt.x, pt.y);
      sfx.drop(); h.face('happy');
      if (empty().length === 0) done();
      else say(biler ? 'En bil i garasjen.' : 'En til deg!');
    }

    function build() {
      holders.forEach((h) => h.remove()); things.forEach((t) => t.remove());
      holders = []; things = []; where.clear();
      const r = ROUNDS[round];
      for (let i = 0; i < r.n; i++) holders.push(biler ? art.garage(ROOFS[round % ROOFS.length]) : art.friend(VENNER[round][i], { pw: 1.0 }));
      for (let i = 0; i < r.n + r.extra; i++) {
        const t = item(art.svg(biler ? art.car(CARS[round % CARS.length]) : art.carrot()), 10);
        things.push(t); where.set(t, null);
        draggable(t, {
          enabled: () => phase === 'play',
          start() { const h = where.get(t); if (h) h.face('neutral'); where.set(t, null); t.classList.remove('nope'); },
          move(x, y) { const o = hit(holders, x, y); holders.forEach((h) => h.glow(h === o)); },
          drop(x, y) { holders.forEach((h) => h.glow(false)); give(t, hit(holders, x, y)); },
          tap() { give(t, empty()[0] || null); },
        });
      }
      layout();
      phase = 'play';
      const first = round === 0;
      if (biler) say(first ? 'Bilene skal hjem. Kan du kjøre en bil inn i hver garasje?' : `Nå er det ${tall(r.n)} garasjer. En bil i hver!`);
      else say(first ? 'Her er Balder og Iver. De er sultne. Kan du gi en gulrot til hver?'
        : `${round === 1 ? 'Her kommer Mille. ' : round === 2 ? 'Her kommer Saga. ' : ''}Nå er det ${tall(r.n)} venner. En gulrot til hver!`);
    }

    async function done() {
      phase = 'done';
      const n = holders.length;
      await say(biler ? 'Alle garasjene fikk en bil. En i hver garasje!' : 'Alle vennene fikk en gulrot. En til hver!');
      // Tell høyt, én for én, og gi mengden navn etterpå.
      for (let i = 0; i < n; i++) {
        bump(holders[i].el); bump(thingOn(holders[i]));
        sfx.count(i + 1);
        await say(tall(i + 1));
        await wait(140);
      }
      await say(biler ? `${stor(tall(n))} garasjer og ${tall(n)} biler. Like mange!` : `${stor(tall(n))} venner og ${tall(n)} gulrøtter. Like mange!`);
      const over = things.filter((t) => !where.get(t));
      if (over.length) {
        over.forEach((t) => t.classList.add('pulse'));
        await say(biler ? 'Oi, det ble en bil til overs! Det var flere biler enn garasjer.' : 'Oi, det ble en gulrot til overs! Det var flere gulrøtter enn venner.');
      }
      if (biler) { sfx.honk(); }
      else {
        holders.forEach((h) => h.face('chew'));
        [0, 380, 760].forEach((t) => later(sfx.chomp, t));
        things.forEach((t) => { if (where.get(t)) t.classList.add('gone'); });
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
      const miss = empty();
      miss.forEach((m) => m.glow(true));
      later(() => miss.forEach((m) => m.glow(false)), 1600);
      const t = things.find((x) => !where.get(x));
      if (t) { t.classList.remove('pulse'); void t.offsetWidth; t.classList.add('pulse'); }
      say(biler ? 'Dra en bil til en tom garasje.' : 'Dra en gulrot til en venn som ikke har fått.');
    });

    build();
  },
};
