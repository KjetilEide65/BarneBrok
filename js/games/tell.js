/* Gi så mange
   Balder, bamsen, ber om et bestemt antall (lastebilen skal ha et bestemt antall kasser).
   Hvert eple telles høyt idet det legges på, og mengden får navn til slutt:
   «en, to, tre – tre epler!». Antallet øker når barnet treffer uten hjelp,
   og går ned igjen når det blir for mange. */

BB.games.tell = {
  id: 'tell',
  title: 'Gi så mange',
  age: 'fra 2½ år',
  scene: (theme) => (theme === 'biler' ? 'road' : 'table'),

  start(theme) {
    const { S, art, sfx, say, later, wait, place, jump, item, size, draggable, hit, setEdge, tall, stor, el, layer } = BB;
    const biler = theme === 'biler';

    const ROUNDS = 5, POOL = 6, MAXN = 5;
    const noun = (k) => (biler ? (k === 1 ? 'kasse' : 'kasser') : (k === 1 ? 'eple' : 'epler'));
    const num = (k) => tall(k, !biler);                 // «ett eple», men «en kasse»
    const thingArt = () => (biler ? art.box() : art.food('apple'));

    // Nivået huskes fra forrige økt, så barnet begynner der det slapp.
    let n = Math.max(1, Math.min(MAXN, BB.settings.tellN || 2)), round = 0, phase = 'idle', clean = true, checkNo = 0, L = null;
    const holder = biler ? art.truck('#e3342f') : art.friend('bear', { pw: 2.1, perRow: 5 });
    const holders = [holder];
    const bubble = el('div', 'bubble'); layer.append(bubble);
    const things = [];
    const on = [];                                      // tingene som ligger hos mottakeren, i rekkefølge

    function homeOf(t) {
      const i = things.indexOf(t);
      if (S.portrait) {
        const col = i % 3, row = Math.floor(i / 3);
        return { x: S.W / 2 + (col - 1) * L.tw * 1.6, y: S.H * 0.66 + row * L.tw * 1.3 };
      }
      const gap = Math.min(L.tw * 1.6, (S.W * 0.86) / POOL);
      return { x: S.W / 2 + (i - (POOL - 1) / 2) * gap, y: S.H * 0.79 };
    }
    function posOf(t) {
      const i = on.indexOf(t);
      return i < 0 ? homeOf(t) : holder.slot(i, on.length, L.tw);
    }
    function arrange() { things.forEach((t) => { if (!t.classList.contains('dragging')) { const pt = posOf(t); place(t, pt.x, pt.y); } }); }

    function layout() {
      const p = S.portrait;
      let bx, by;
      if (biler) {
        const w = p ? 470 : Math.min(470, S.H * 0.72);
        const y = p ? S.H * 0.36 : S.H * 0.44;
        holder.set(p ? S.W * 0.5 : S.W * 0.4, y, w);
        L = { tw: w * 0.19 };
        setEdge(y + holder.h * 0.26);
        bx = p ? S.W * 0.72 : S.W * 0.8; by = p ? S.H * 0.11 : S.H * 0.2;
      } else {
        const s = p ? 225 : Math.min(250, S.H * 0.38);
        const y = p ? S.H * 0.28 : S.H * 0.34;
        holder.set(p ? S.W * 0.42 : S.W * 0.38, y, s);
        L = { tw: s * 0.4 };
        setEdge(y + s * 0.45);
        bx = p ? S.W * 0.76 : S.W * 0.72; by = p ? S.H * 0.11 : S.H * 0.22;
      }
      bubble.style.setProperty('--d', Math.round(L.tw * 0.62) + 'px');
      bubble.classList.add('nomv'); bubble.style.left = bx + 'px'; bubble.style.top = by + 'px';
      void bubble.offsetWidth; bubble.classList.remove('nomv');
      things.forEach((t) => { size(t, L.tw); const pt = posOf(t); jump(t, pt.x, pt.y); });
    }
    BB.onLayout(layout);

    /* Tankeboblen viser antallet som et prikkemønster, som på en terning. */
    function renderBubble() {
      const cols = n <= 3 ? n : n === 4 ? 2 : 3;
      bubble.style.gridTemplateColumns = `repeat(${cols}, auto)`;
      bubble.innerHTML = '';
      for (let i = 0; i < n; i++) bubble.append(el('div', 'dot', art.svg(thingArt())));
    }
    function lightDot(i) {
      const d = bubble.children[i]; if (!d) return;
      d.classList.remove('lit'); void d.offsetWidth; d.classList.add('lit');
    }
    function bump(node) { node.classList.remove('count'); void node.offsetWidth; node.classList.add('count'); }

    function ask(first) {
      clean = true; phase = 'play';
      holder.face('neutral');
      renderBubble();
      if (biler) say(`${first ? 'Lastebilen skal ha' : 'Nå skal lastebilen ha'} ${num(n)} ${noun(n)}. Kan du gi den ${num(n)}?`);
      else say(`${first ? 'Balder vil ha' : 'Nå vil Balder ha'} ${num(n)} ${noun(n)}. Kan du gi ham ${num(n)}?`);
    }

    function schedule() {
      const my = ++checkNo;
      if (phase !== 'play') return;
      if (on.length > n) later(() => { if (my === checkNo && phase === 'play') tooMany(); }, 900);
      else if (on.length === n) {
        const tryIt = () => {
          if (my !== checkNo || phase !== 'play') return;
          if (BB.isDragging()) later(tryIt, 500); else success(false);
        };
        later(tryIt, 1900);
      }
    }

    function add(t) {
      if (phase === 'more') { addOneMore(t); return; }
      on.push(t); arrange();
      const k = on.length;
      sfx.count(k); lightDot(k - 1);
      holder.face(k === n ? 'happy' : 'neutral');
      say(tall(k));
      schedule();
    }
    function takeOff(t) {
      const i = on.indexOf(t); if (i >= 0) on.splice(i, 1);
      holder.face('neutral');
    }

    async function recount() {
      for (let i = 0; i < on.length; i++) {
        bump(on[i]); lightDot(i); sfx.count(i + 1);
        await say(tall(i + 1));
        await wait(120);
      }
    }

    async function tooMany() {
      phase = 'fix'; clean = false;
      holder.face('sad');
      await say(biler ? `Oi, nå ble det ${tall(on.length)}. Lastebilen skulle bare ha ${num(n)}.`
                      : `Oi, nå ble det ${tall(on.length)}. Balder ville bare ha ${num(n)}.`);
      while (on.length > n) {
        const t = on.pop(); const pt = posOf(t); place(t, pt.x, pt.y); sfx.pick();
        await wait(480);
      }
      arrange();
      holder.face('neutral');
      await wait(300);
      await recount();
      success(true);
    }

    async function success(helped) {
      phase = 'done';
      holder.face('happy');
      sfx.yes();
      await say(`${stor(num(n))} ${noun(n)}! ${helped ? 'Nå ble det riktig.' : (biler ? 'Akkurat så mange skulle den ha.' : 'Akkurat så mange ville Balder ha.')}`);
      // Litt regning med hendene: «en til» gir neste tall. Bare med små antall, og bare noen ganger.
      if (!helped && n <= 3 && (round === 1 || round === 3)) { askOneMore(); return; }
      wrapUp();
    }

    function askOneMore() {
      phase = 'more';
      const d = el('div', 'dot more', art.svg(thingArt()));
      bubble.style.gridTemplateColumns = `repeat(${n + 1 <= 3 ? n + 1 : n + 1 === 4 ? 2 : 3}, auto)`;
      bubble.append(d);
      say(biler ? 'Vent! Lastebilen har plass til en til. Kan du gi den en kasse til?' : 'Balder er fortsatt sulten! Kan du gi ham ett eple til?');
    }
    async function addOneMore(t) {
      phase = 'done';
      on.push(t); arrange();
      const m = on.length;
      sfx.count(m); lightDot(m - 1);
      await wait(500);
      const en = biler ? 'en' : 'ett';
      await say(`${stor(num(m - 1))} og ${en} til blir ${tall(m)}. ${stor(tall(m))} ${noun(m)}!`);
      wrapUp();
    }

    async function wrapUp() {
      holder.face('happy');
      if (biler) {
        sfx.honk(); await wait(500); sfx.vroom();
        const dx = S.W * 1.4;
        on.forEach((t) => { t.classList.add('drive'); place(t, t._x + dx, t._y); });
        place(holder.el, holder.x + dx, holder.y);
      } else {
        holder.face('chew');
        on.forEach((_, i) => later(sfx.chomp, i * 300));
        on.forEach((t) => t.classList.add('gone'));
        await wait(Math.max(900, on.length * 300));
        holder.face('happy');
        await say('Nam, nam! Takk!');
      }
      sfx.fanfare();
      await wait(1400);

      round++;
      // Tilpasning: ett mer når barnet traff uten hjelp, ett mindre når det ble for mange.
      n = clean ? Math.min(MAXN, n + 1) : Math.max(1, n - 1);
      // Neste økt starter ett under det barnet sist ble spurt om, så den begynner med noe barnet får til.
      BB.settings.tellN = Math.max(1, n - 1); BB.save();
      if (round >= ROUNDS) { BB.finish(); return; }
      on.length = 0;
      things.forEach((t) => { t.classList.remove('gone', 'drive'); t.classList.add('hide'); const pt = homeOf(t); jump(t, pt.x, pt.y); });
      if (biler) { jump(holder.el, -S.W * 0.5, holder.y); later(() => place(holder.el, holder.x, holder.y), 60); await wait(1250); }
      things.forEach((t) => t.classList.remove('hide'));
      ask(false);
    }

    for (let i = 0; i < POOL; i++) {
      const t = item(art.svg(thingArt()), 10);
      things.push(t);
      draggable(t, {
        enabled: () => phase === 'play' || (phase === 'more' && on.indexOf(t) < 0),
        // Husk om tingen lå hos mottakeren da fingeren traff, så et trykk kan sende den hjem.
        start() { t._wasOn = on.indexOf(t) >= 0; takeOff(t); arrange(); checkNo++; },
        move(x, y) { holder.glow(!!hit(holders, x, y)); },
        drop(x, y) { holder.glow(false); if (hit(holders, x, y)) add(t); else { arrange(); schedule(); } },
        // Trykk i stedet for å dra: tingen hopper bort til mottakeren (eller hjem igjen).
        tap() { if (t._wasOn) { arrange(); schedule(); } else add(t); },
      });
    }

    BB.setHint(() => {
      if (phase === 'more') {
        const x = things.find((y) => on.indexOf(y) < 0);
        if (x) { x.classList.remove('pulse'); void x.offsetWidth; x.classList.add('pulse'); }
        say(biler ? 'Lastebilen vil ha en kasse til.' : 'Balder vil ha ett eple til.');
        return;
      }
      if (phase !== 'play') return;
      const k = on.length;
      const t = things.find((x) => on.indexOf(x) < 0);
      if (t && k < n) { t.classList.remove('pulse'); void t.offsetWidth; t.classList.add('pulse'); }
      const who = biler ? 'Lastebilen' : 'Balder';
      if (k === 0) say(`${who} ${biler ? 'skal' : 'vil'} ha ${num(n)} ${noun(n)}. Dra ${biler ? 'en kasse' : 'et eple'} bort til ${biler ? 'lastebilen' : 'Balder'}.`);
      else if (k < n) say(`${who} har fått ${num(k)}. ${biler ? 'Den skal' : 'Han vil'} ha ${num(n)}.`);
    });

    layout();
    ask(true);
  },
};
