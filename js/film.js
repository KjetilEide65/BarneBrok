/* MatteGYM – filmspilleren.
   Spiller manusene i data/filmer.js: en voksenhånd og en barnehånd flytter
   tingene på et bord, mens en fortellerstemme sier hva den voksne gjør og sier.
   Stemmen bruker de samme lydfilene som lekene (lyd/indeks.js). */

(() => {
  'use strict';
  const D = window.BBS, A = BB.art;
  const $ = (s, r = document) => r.querySelector(s);
  const main = $('main');
  const LYD = (window.BB_LYD && window.BB_LYD.aktiv && window.BB_LYD.filer) || {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const vent = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Fortellerstemmen ---------- */
  let actx = null, lop = 0, stoppLyd = null;
  const tidslinje = [];                       // når hver lydfil startet (brukes når filmen lagres som video)
  const setninger = (t) => (t.match(/[^.!?]+[.!?]*/g) || [t]).map((x) => x.trim()).filter(Boolean);
  const buffere = new Map();
  function lydmotor() {
    try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { actx = null; }
    return actx;
  }
  function hent(fil) {
    if (!buffere.has(fil)) {
      buffere.set(fil, fetch(`lyd/${fil}.mp3`).then((r) => { if (!r.ok) throw new Error('lyd'); return r.arrayBuffer(); })
        .then((d) => new Promise((ok, feil) => { const c = lydmotor(); if (!c) feil(new Error('ingen lyd')); else c.decodeAudioData(d, ok, feil); })));
    }
    return buffere.get(fil);
  }
  function spill(buf, fil) {
    return new Promise((ferdig) => {
      const c = lydmotor(); if (!c) { ferdig(); return; }
      const k = c.createBufferSource(); k.buffer = buf; k.connect(c.destination);
      let vakt = null;
      const slutt = () => { clearTimeout(vakt); if (stoppLyd === stopp) stoppLyd = null; ferdig(); };
      const stopp = () => { k.onended = null; try { k.stop(); } catch (e) { /* ok */ } slutt(); };
      k.onended = slutt; stoppLyd = stopp;
      tidslinje.push({ t: performance.now(), fil, s: buf.duration });
      k.start();
      vakt = setTimeout(slutt, buf.duration * 1000 + 1500);
    });
  }
  function stille() {
    if (stoppLyd) stoppLyd();
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ok */ }
  }
  /* Leser en replikk. Uten lydfiler brukes enhetens norske stemme, eller bare tiden det tar å lese teksten. */
  async function les(tekst, nr) {
    const filer = setninger(tekst).map((x) => LYD[x]);
    if (filer.length && filer.every(Boolean)) {
      try {
        for (const f of filer) {
          const buf = await hent(f); if (nr !== lop) return;
          await spill(buf, f); if (nr !== lop) return;
          await vent(140);
        }
        return;
      } catch (e) { /* prøv talesyntese */ }
    }
    await new Promise((ferdig) => {
      const tid = Math.max(1600, tekst.length * 75);
      const stemmer = 'speechSynthesis' in window ? speechSynthesis.getVoices() : [];
      const norsk = stemmer.find((v) => /^(nb|no|nn)/i.test(v.lang));
      if (!norsk) { setTimeout(ferdig, tid); return; }
      const u = new SpeechSynthesisUtterance(tekst); u.voice = norsk; u.lang = norsk.lang; u.rate = 0.9;
      u.onend = ferdig; u.onerror = ferdig; speechSynthesis.speak(u); setTimeout(ferdig, tid + 3000);
    });
  }

  /* ---------- Tegningene ---------- */
  const haand = (s, erme) => `<g transform="scale(${s})"><rect x="-25" y="16" width="50" height="460" rx="24" fill="${erme}"/><ellipse cx="0" cy="0" rx="33" ry="37" fill="#eebf99"/><ellipse cx="-31" cy="8" rx="11" ry="19" fill="#eebf99" transform="rotate(-28 -31 8)"/></g>`;
  const TEGN = {
    eple: () => A.nest(A.food('apple'), -58, -58, 116, 116),
    halvV: () => A.nest(A.food('apple', 'left'), -29, -58, 58, 116),
    halvH: () => A.nest(A.food('apple', 'right'), -29, -58, 58, 116),
    tallerken: () => '<ellipse rx="104" ry="29" fill="#ffffff"/><ellipse rx="78" ry="19" fill="none" stroke="#d9e2ec" stroke-width="3"/>',
    bamse: () => `<g class="figur" data-face="neutral">${A.nest(A.bear(), -75, -75, 150, 150)}</g>`,
    kanin: () => `<g class="figur" data-face="neutral">${A.nest(A.rabbit(), -75, -75, 150, 150)}</g>`,
    katt: () => `<g class="figur" data-face="neutral">${A.nest(A.cat(), -75, -75, 150, 150)}</g>`,
    hund: () => `<g class="figur" data-face="neutral">${A.nest(A.dog(), -75, -75, 150, 150)}</g>`,
    kloss: () => '<rect x="-21" y="-21" width="42" height="42" rx="8" fill="#163f78"/><rect x="-21" y="-21" width="42" height="13" rx="7" fill="#2f66ab"/>',
    skaal: () => A.nest(A.bowl(), -62, -50, 124, 100),
    bolle: () => '<path d="M-100 -14 C -96 52, -56 74, 0 74 C 56 74, 96 52, 100 -14 Z" fill="#e4eaf1"/><ellipse cy="-14" rx="100" ry="22" fill="#f6f9fc" stroke="#c9d4e0" stroke-width="3"/>',
    kniv: () => '<rect x="-7" y="-78" width="14" height="48" rx="6" fill="#7a4a21"/><path d="M-10 -30 H10 V44 Q0 70 -10 44 Z" fill="#e3e9ef"/><path d="M-10 -30 H-4 V52 Q-9 50 -10 44 Z" fill="#b8c4d0"/>',
    voksen: () => haand(1.15, '#2a6fb0'),
    barn: () => haand(0.8, '#f0a500'),
  };

  /* ---------- Scenen ---------- */
  let ob = {};
  function tegn(o) { o.el.setAttribute('transform', `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(${o.s.toFixed(3)})`); o.el.setAttribute('opacity', o.o.toFixed(2)); }
  function byggScene(film) {
    const svg = $('#scene'); ob = {};
    svg.setAttribute('viewBox', (film.utsnitt || [0, 0, 960, 540]).join(' '));
    svg.innerHTML = '<rect width="960" height="540" fill="#e9f4fc"/><rect y="352" width="960" height="188" fill="#d9a066"/><rect y="352" width="960" height="10" fill="#b97b3d"/>';
    const ny = (id, type, x, y, v = {}) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      el.innerHTML = TEGN[type]();
      svg.append(el);
      ob[id] = { el, x, y, s: v.s || 1, s0: v.s || 1, o: v.o === undefined ? 1 : v.o, hx: x };
      tegn(ob[id]);
    };
    for (const [id, type, x, y, v] of film.ting) ny(id, type, x, y, v);
    ny('voksen', 'voksen', 800, 700); ny('barn', 'barn', 200, 700);
  }
  function anim(o, til, ms = 650, nr = lop) {
    return new Promise((ferdig) => {
      const fra = { x: o.x, y: o.y, s: o.s, o: o.o }, t0 = performance.now();
      const steg = (t) => {
        if (nr !== lop) { ferdig(); return; }
        const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        for (const n in til) o[n] = fra[n] + (til[n] - fra[n]) * e;
        tegn(o);
        if (k < 1) requestAnimationFrame(steg); else ferdig();
      };
      requestAnimationFrame(steg);
    });
  }
  async function utfor(a, nr) {
    if (nr !== lop) return;
    const [hva, ...p] = a;
    if (hva === 'sammen') { await Promise.all(p.map((x) => utfor(x, nr))); return; }
    if (hva === 'pause') { await vent(p[0]); return; }
    const o = ob[p[0]];
    if (hva === 'flytt') await anim(o, { x: p[1], y: p[2] }, p[3] || 750, nr);
    else if (hva === 'haand') await anim(o, { x: p[1], y: p[2] }, p[3] || 650, nr);
    else if (hva === 'vis') await anim(o, { o: 1 }, 260, nr);
    else if (hva === 'skjul') await anim(o, { o: 0 }, 260, nr);
    else if (hva === 'bort') await anim(o, { x: o.hx, y: 700 }, 650, nr);
    else if (hva === 'puls') { await anim(o, { s: o.s0 * 1.16 }, 190, nr); await anim(o, { s: o.s0 }, 220, nr); }
    else if (hva === 'fjes') { const f = o.el.querySelector('.figur'); if (f) f.dataset.face = p[1]; }
    else if (hva === 'baer') {
      const t = ob[p[1]];
      await anim(o, { x: t.x, y: t.y + 12 }, 520, nr);
      await Promise.all([anim(o, { x: p[2], y: p[3] + 12 }, p[4] || 850, nr), anim(t, { x: p[2], y: p[3] }, p[4] || 850, nr)]);
    } else if (hva === 'pek') {
      const t = ob[p[1]];
      await anim(o, { x: t.x + 8, y: t.y + 40 }, 430, nr);
      await anim(t, { s: t.s0 * 1.22 }, 150, nr); await anim(t, { s: t.s0 }, 170, nr);
      await vent(330);
    }
  }

  /* ---------- Avspilling ---------- */
  let id = null;
  async function spillAv() {
    const film = D.filmer[id], nr = ++lop;
    stille(); tidslinje.length = 0; lydmotor();
    byggScene(film);
    $('#filmstart').hidden = true;
    const prikker = [...document.querySelectorAll('.stegprikker span')];
    for (let i = 0; i < film.steg.length; i++) {
      if (nr !== lop) return;
      const s = film.steg[i];
      prikker.forEach((p, j) => p.classList.toggle('pa', j <= i));
      $('#filmtekst').textContent = s.tekst;
      const lest = les(s.si || s.tekst, nr);
      for (const a of s.gjor || []) await utfor(a, nr);
      await lest;
      if (nr !== lop) return;
      await vent(700);
    }
    if (nr !== lop) return;
    document.body.dataset.filmferdig = '1';
    $('#filmstart').hidden = false; $('#filmstart').textContent = 'Se filmen en gang til';
  }

  function visSide() {
    const onsket = decodeURIComponent((location.hash || '').slice(1));
    id = D.filmer[onsket] ? onsket : Object.keys(D.filmer)[0];
    lop++; stille(); delete document.body.dataset.filmferdig;
    const akt = D.aktiviteter.find((a) => a.id === id) || { navn: id, maal: '' };
    const film = D.filmer[id];
    main.innerHTML = `<div class="wrap stack-l">
      <div class="sidehode"><span class="del-nr">Film til del 4</span><h1>${esc(akt.navn)}</h1>
        <p class="ingress">En kort film som viser aktiviteten steg for steg: hva du gjør, og hva du sier. Den blå hånden er din, den gule er barnets.</p></div>
      <div class="stack">
        <div class="filmramme"><svg id="scene" viewBox="0 0 960 540" role="img" aria-label="Animasjon av aktiviteten ${esc(akt.navn)}"></svg>
          <button id="filmstart" class="knapp hoved">Spill av filmen</button></div>
        <p id="filmtekst" class="filmtekst" aria-live="polite">${esc(akt.maal)}</p>
        <div class="stegprikker" aria-hidden="true">${film.steg.map(() => '<span></span>').join('')}</div>
        <p class="merker"><a class="knapp" href="bruk.html#${id}">Til aktivitetskortet</a><a class="knapp" href="film/${id}.mp4">Åpne som video</a></p>
      </div>
      <section class="stack"><h2>Flere filmer</h2><div class="merker">${Object.keys(D.filmer).filter((f) => f !== id).map((f) => {
        const a = D.aktiviteter.find((x) => x.id === f); return `<a class="knapp" href="#${f}">${esc(a ? a.navn : f)}</a>`; }).join('')}</div>
        <p class="antall">Filmene er laget for den voksne, ikke for barnet. Stemmen er en maskinstemme.</p></section>
    </div>`;
    byggScene(film);
    $('#filmstart').addEventListener('click', spillAv);
  }
  window.addEventListener('hashchange', visSide);
  visSide();
  window.BBFILM = { tidslinje, spillAv };
})();
