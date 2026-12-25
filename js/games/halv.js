/* Hel og halv
   Én mat, to venner. Barnet trykker for å dele, gir en halv til hver,
   og ser at to halve blir en hel igjen. */

BB.games.halv = {
  id: 'halv',
  title: 'Hel og halv',
  age: 'fra 3 år',
  scene: () => 'table',

  start() {
    const { S, art, sfx, say, later, wait, place, jump, item, size, draggable, hit, setEdge, el, layer } = BB;

    const FOODS = [
      { kind: 'apple',  name: 'eplet' },
      { kind: 'orange', name: 'appelsinen' },
      { kind: 'bread',  name: 'brødskiva' },
      { kind: 'pear',   name: 'pæra' },
    ];
    const ROUNDS = 4;
    let round = 0, phase = 'idle', L = null;

    const A = art.friend('bear'), B = art.friend('rabbit');
    const friends = [A, B];
    const whole = item('', 10);
    const halves = { left: item('', 10), right: item('', 10) };
    const spot = { left: 'home', right: 'home' };       // 'home' eller en venn
    const knife = el('div', 'knife',
      '<svg viewBox="0 0 40 120"><rect x="14" y="2" width="12" height="40" rx="5" fill="#7a4a21"/><path d="M11 42 H29 V98 Q20 120 11 98 Z" fill="#e3e9ef"/><path d="M11 42 H17 V106 Q12 104 11 98 Z" fill="#b8c4d0"/></svg>');
    layer.append(knife);

    const other = (f) => (f === A ? B : A);
    const holds = (f) => Object.keys(spot).find((k) => spot[k] === f) || null;
    const food = () => FOODS[round % FOODS.length];

    function posOf(side) {
      const s = spot[side];
      if (s === 'home') return { x: L.cx + (side === 'left' ? -1 : 1) * L.fsz * 0.37, y: L.cy };
      return { x: s.x, y: s.py() - L.fsz * 0.13 };
    }

    function layout() {
      const p = S.portrait;
      const fs = p ? 215 : Math.min(260, S.H * 0.42);
      const fsz = p ? 230 : Math.min(230, S.H * 0.36);
      const fy = p ? S.H * 0.2 : S.H * 0.43;
      const edge = fy + fs * 0.45;
      L = { fs, fsz, cx: S.W * 0.5, cy: p ? S.H * 0.66 : edge + 46 - fsz / 2 };
      A.set(p ? S.W * 0.26 : S.W * 0.17, fy, fs);
      B.set(p ? S.W * 0.74 : S.W * 0.83, fy, fs);
      setEdge(edge);
      size(whole, fsz); jump(whole, L.cx, L.cy);
      size(knife, fsz * 0.2, fsz * 0.6); knife.style.left = L.cx + 'px'; knife.style.top = L.cy + 'px';
      for (const side of ['left', 'right']) {
        size(halves[side], fsz / 2, fsz);
        const pt = posOf(side); jump(halves[side], pt.x, pt.y);
      }
    }
    BB.onLayout(layout);
    layout();

    function startRound(first) {
      const f = food();
      spot.left = spot.right = 'home';
      A.face('neutral'); B.face('neutral');
      whole.innerHTML = art.svg(art.food(f.kind));
      halves.left.innerHTML = art.svg(art.food(f.kind, 'left'));
      halves.right.innerHTML = art.svg(art.food(f.kind, 'right'));
      for (const h of Object.values(halves)) { h.classList.remove('gone', 'nope', 'onplate'); h.classList.add('hide'); }

      if (first) {
        jump(whole, L.cx, L.cy);
        whole.classList.remove('hide'); whole.classList.add('wiggle');
        phase = 'whole';
        say(`Hei! ${A.name} og ${B.name} er sultne. Kan du dele ${f.name}, så begge får like mye?`);
        return;
      }
      // «To halve blir en hel»: de nye halvdelene glir sammen til en hel mat.
      phase = 'join';
      whole.classList.add('hide'); whole.classList.remove('wiggle');
      jump(halves.left, -L.fsz, L.cy); jump(halves.right, S.W + L.fsz, L.cy);
      halves.left.classList.remove('hide'); halves.right.classList.remove('hide');
      later(() => { place(halves.left, L.cx - L.fsz / 4, L.cy); place(halves.right, L.cx + L.fsz / 4, L.cy); }, 60);
      later(() => {
        sfx.join();
        halves.left.classList.add('hide'); halves.right.classList.add('hide');
        jump(whole, L.cx, L.cy);
        whole.classList.remove('hide'); whole.classList.add('wiggle');
        phase = 'whole';
        say(`To halve blir en hel! Kan du dele ${f.name}, så begge får like mye?`);
      }, 780);
    }

    function cut() {
      if (phase !== 'whole') return;
      phase = 'cutting';
      whole.classList.remove('wiggle', 'pulse');
      knife.classList.remove('chop'); void knife.offsetWidth; knife.classList.add('chop');
      later(() => {
        sfx.cut();
        whole.classList.add('hide');
        jump(halves.left, L.cx - L.fsz / 4, L.cy); jump(halves.right, L.cx + L.fsz / 4, L.cy);
        halves.left.classList.remove('hide'); halves.right.classList.remove('hide');
        phase = 'halves';
        later(() => { for (const side of ['left', 'right']) { const pt = posOf(side); place(halves[side], pt.x, pt.y); } }, 60);
        say('Snitt! Nå er det to halve. De er like store. Gi en halv til hver.');
      }, 330);
    }
    whole.addEventListener('pointerdown', (e) => { e.preventDefault(); BB.touch(); cut(); });

    function give(side, f) {
      const h = halves[side];
      if (!f) { spot[side] = 'home'; const pt = posOf(side); place(h, pt.x, pt.y); return; }
      const o = other(f);
      if (holds(f)) {
        // Samme venn har allerede en halv. Den andre blir lei seg, og biten spretter tilbake.
        sfx.nope();
        spot[side] = 'home'; const pt = posOf(side); place(h, pt.x, pt.y);
        h.classList.remove('nope'); void h.offsetWidth; h.classList.add('nope');
        o.face('sad');
        say(`Å nei, ${o.name} fikk ingenting! Kan du gi en halv til ${o.name}?`);
        return;
      }
      spot[side] = f; h.classList.add('onplate');
      const pt = posOf(side); place(h, pt.x, pt.y);
      sfx.drop(); f.face('happy');
      if (holds(o)) eat();
      else { o.face('neutral'); say(`${BB.stor(f.name)} fikk en halv. Og ${o.name}?`); }
    }

    for (const side of ['left', 'right']) {
      const h = halves[side];
      draggable(h, {
        enabled: () => phase === 'halves',
        start() {
          const s = spot[side];
          if (s !== 'home') s.face('neutral');
          spot[side] = 'home';
          h.classList.remove('onplate', 'nope');
        },
        move(x, y) { const t = hit(friends, x, y); friends.forEach((f) => f.glow(f === t)); },
        drop(x, y) { friends.forEach((f) => f.glow(false)); give(side, hit(friends, x, y)); },
        // De minste kan trykke i stedet for å dra: biten går til den som mangler.
        tap() { give(side, friends.find((f) => !holds(f)) || null); },
      });
    }

    async function eat() {
      phase = 'eating';
      A.face('chew'); B.face('chew');
      [0, 380, 760, 1140].forEach((t) => later(sfx.chomp, t));
      later(() => { halves.left.classList.add('gone'); halves.right.classList.add('gone'); }, 300);
      await say('Begge fikk en halv. Like mye!');
      A.face('happy'); B.face('happy');
      sfx.fanfare();
      await say('Nam, nam! Takk for maten!');
      await wait(900);
      round++;
      if (round >= ROUNDS) BB.finish(); else startRound(false);
    }

    BB.setHint(() => {
      if (phase === 'whole') {
        whole.classList.remove('wiggle'); whole.classList.add('pulse');
        later(() => { whole.classList.remove('pulse'); if (phase === 'whole') whole.classList.add('wiggle'); }, 1500);
        say(`Trykk på ${food().name} for å dele.`);
      } else if (phase === 'halves') {
        const free = friends.filter((f) => !holds(f));
        free.forEach((f) => f.glow(true));
        later(() => free.forEach((f) => f.glow(false)), 1600);
        say('Dra en halv til hver av vennene.');
      }
    });

    startRound(true);
  },
};
