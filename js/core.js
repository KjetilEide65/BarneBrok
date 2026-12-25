/* MatteGYM – felles motor.
   Lyd, stemme, scene, dra-og-slipp og øktflyt som alle lekene bruker.
   Ingen avhengigheter. Alt ligger i det globale objektet BB. */

window.BB = (() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls = '', html = '') => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  };

  const stage = $('#stage');
  const layer = $('#layer');
  const subEl = $('#sub');

  /* ------------------------------------------------------------------ */
  /* Innstillinger (huskes på enheten hvis nettleseren tillater det)      */
  const settings = { theme: 'dyr', subs: 'auto', tap: true };
  try {
    const saved = JSON.parse(localStorage.getItem('barnebrok') || '{}');
    if (saved.theme === 'dyr' || saved.theme === 'biler') settings.theme = saved.theme;
    if (saved.subs === 'on' || saved.subs === 'off' || saved.subs === 'auto') settings.subs = saved.subs;
    if (saved.tap === false) settings.tap = false;
    if (saved.tellN >= 1 && saved.tellN <= 5) settings.tellN = saved.tellN;
  } catch (e) { /* uten lagring fungerer alt likevel */ }
  function save() {
    try { localStorage.setItem('barnebrok', JSON.stringify(settings)); } catch (e) { /* ok */ }
  }

  /* ------------------------------------------------------------------ */
  /* Lyd: alt er syntetisert, så prototypen trenger ingen lydfiler.       */
  let actx = null;
  function audio() {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { actx = null; }
    return actx;
  }
  function tone(freq, dur, type = 'sine', vol = 0.2, when = 0, slideTo = null) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + when;
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol = 0.3, when = 0, cutoff = 1200) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + when;
    const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(c.destination); src.start(t);
  }
  // Telletonene stiger ett trinn for hvert tall: «en til» høres som «litt høyere».
  const SCALE = [392, 440, 494, 523, 587, 659, 698, 784];
  const sfx = {
    cut()     { noise(0.14, 0.4, 0, 3500); tone(900, 0.18, 'triangle', 0.15, 0, 250); },
    pick()    { tone(500, 0.08, 'sine', 0.15, 0, 850); },
    drop()    { tone(340, 0.14, 'sine', 0.22, 0, 200); },
    nope()    { tone(330, 0.16, 'sine', 0.12, 0, 280); tone(262, 0.24, 'sine', 0.12, 0.16, 220); },
    chomp()   { noise(0.1, 0.35, 0, 700); tone(170, 0.1, 'sine', 0.18, 0, 110); },
    fanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'triangle', 0.16, i * 0.14)); tone(1047, 0.6, 'triangle', 0.14, 0.6); },
    join()    { tone(400, 0.12, 'sine', 0.15, 0, 620); tone(620, 0.18, 'sine', 0.15, 0.12, 900); },
    count(n)  { tone(SCALE[Math.max(0, Math.min(SCALE.length - 1, n - 1))], 0.22, 'triangle', 0.2); },
    yes()     { tone(659, 0.12, 'triangle', 0.16); tone(880, 0.2, 'triangle', 0.16, 0.1); },
    honk()    { tone(392, 0.16, 'square', 0.07); tone(392, 0.3, 'square', 0.07, 0.22); },
    vroom()   { noise(0.9, 0.22, 0, 260); tone(90, 0.9, 'sawtooth', 0.06, 0, 160); },
  };

  /* ------------------------------------------------------------------ */
  /* Stemme. Først innleste replikker: lyd/indeks.js kobler hver setning   */
  /* til en lydfil. Mangler en setning, brukes enhetens norske             */
  /* talesyntese. Finnes ingen av delene, vises replikken som tekst        */
  /* øverst, så den voksne kan si den.                                     */
  /* Lydfilene brukes bare når lyd/indeks.js sier «aktiv». Slik kan en stemme ligge klar uten å være tatt i bruk. */
  const LYD = (window.BB_LYD && window.BB_LYD.aktiv && window.BB_LYD.filer) || {};
  let lydAv = !Object.keys(LYD).length;       // settes også hvis lydfilene ikke lar seg hente
  const lydMangler = new Set();               // setninger uten lydfil (til testing)
  const setninger = (t) => (t.match(/[^.!?]+[.!?]*/g) || [t]).map((x) => x.trim()).filter(Boolean);
  const buffere = new Map();
  function hentLyd(fil) {
    if (!buffere.has(fil)) {
      buffere.set(fil, fetch(`lyd/${fil}.mp3`)
        .then((r) => { if (!r.ok) throw new Error('lyd ' + r.status); return r.arrayBuffer(); })
        .then((data) => new Promise((ok, feil) => { const c = audio(); if (!c) feil(new Error('ingen lyd')); else c.decodeAudioData(data, ok, feil); })));
    }
    return buffere.get(fil);
  }
  function forhaandslast(tekster) {
    if (lydAv) return;
    for (const t of tekster) for (const x of setninger(t)) if (LYD[x]) hentLyd(LYD[x]).catch(() => { lydAv = true; });
  }
  let stoppLyd = null;                        // stopper setningen som spilles nå
  function spillBuffer(buf) {
    return new Promise((ferdig) => {
      const c = audio(); if (!c) { ferdig(); return; }
      const kilde = c.createBufferSource(); const g = c.createGain();
      kilde.buffer = buf; g.gain.value = 0.95;
      kilde.connect(g).connect(c.destination);
      let vakt = null;
      const slutt = () => { clearTimeout(vakt); if (stoppLyd === stopp) stoppLyd = null; ferdig(); };
      const stopp = () => { kilde.onended = null; try { kilde.stop(); } catch (e) { /* ok */ } slutt(); };
      kilde.onended = slutt; stoppLyd = stopp;
      kilde.start();
      // Sikkerhetsnett: går ikke lyden (for eksempel fordi enheten har stoppet lydmotoren), skal leken likevel gå videre.
      vakt = setTimeout(slutt, buf.duration * 1000 + 1500);
    });
  }

  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /^(nb|no)/i.test(v.lang)) || vs.find(v => /^nn/i.test(v.lang)) ||
            vs.find(v => /norsk|norwegian/i.test(v.name)) || null;
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }
  const hasVoice = () => !lydAv || !!voice;
  const subsOn = () => settings.subs === 'on' || (settings.subs === 'auto' && !hasVoice());

  let sayNo = 0, subTimer = null;
  function showSub(text) {
    clearTimeout(subTimer);
    if (!subsOn()) { subEl.classList.remove('show'); return; }
    subEl.textContent = text;
    subEl.classList.add('show');
  }
  function hideSub(ms = 900) {
    clearTimeout(subTimer);
    subTimer = setTimeout(() => subEl.classList.remove('show'), ms);
  }
  function stillStemme() {
    if (stoppLyd) stoppLyd();
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ok */ }
  }
  /* say() gir et løfte som innfris når replikken er ferdig. Byttes leken
     mens stemmen snakker, innfris løftet aldri, så gammel kode stopper. */
  function say(text) {
    stillStemme();
    const my = ++sayNo; const run = alive;
    showSub(text);
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        if (my === sayNo) hideSub(hasVoice() ? 700 : 1600);
        if (run === alive) resolve();
      };
      const est = Math.max(650, text.length * 78);
      const syntese = () => {
        if (my !== sayNo) { finish(); return; }
        showSub(text);
        if (!('speechSynthesis' in window) || !voice) { setTimeout(finish, Math.min(est, 2400)); return; }
        try {
          const u = new SpeechSynthesisUtterance(text);
          u.lang = voice.lang || 'nb-NO'; u.voice = voice;
          u.rate = 0.86; u.pitch = 1.1;
          u.onend = finish; u.onerror = finish;
          speechSynthesis.speak(u);
          setTimeout(finish, est + 2500);
        } catch (e) { setTimeout(finish, 300); }
      };
      const filer = setninger(text).map((x) => LYD[x]);
      if (lydAv || !filer.every(Boolean)) {
        if (!lydAv) lydMangler.add(text);
        syntese();
        return;
      }
      (async () => {
        try {
          for (let i = 0; i < filer.length; i++) {
            const buf = await hentLyd(filer[i]);
            if (my !== sayNo) break;
            await spillBuffer(buf);
            if (my !== sayNo) break;
            if (i < filer.length - 1) await new Promise((r) => setTimeout(r, 110));
          }
          finish();
        } catch (e) {
          // Lydfilene lar seg ikke hente (for eksempel når siden åpnes rett fra disk). Bruk talesyntese heretter.
          lydAv = true;
          syntese();
        }
      })();
    });
  }
  function hush() {
    sayNo++;
    stillStemme();
    clearTimeout(subTimer); subEl.classList.remove('show');
  }

  /* Tallord. Intetkjønn får «ett» (ett eple), ellers «en». */
  const NUM = ['null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte'];
  const tall = (n, neuter = false) => (n === 1 && neuter ? 'ett' : NUM[n]);
  const stor = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ------------------------------------------------------------------ */
  /* Scene: en logisk flate som skaleres til skjermen. Liggende er den   */
  /* 1000 bred, stående 625 bred. Høyden følger skjermens form.          */
  const S = { W: 1000, H: 625, scale: 1, portrait: false };
  const layoutFns = new Set();
  function fit() {
    const vw = window.innerWidth || 1000, vh = window.innerHeight || 625;
    S.portrait = vh > vw * 1.05;
    if (S.portrait) { S.W = 625; S.H = Math.max(900, Math.min(1250, 625 * vh / vw)); }
    else { S.W = 1000; S.H = Math.max(450, Math.min(780, 1000 * vh / vw)); }
    S.scale = Math.min(vw / S.W, vh / S.H);
    stage.style.width = S.W + 'px'; stage.style.height = S.H + 'px';
    stage.style.transform = `translate(-50%, -50%) scale(${S.scale})`;
    stage.dataset.orient = S.portrait ? 'portrait' : 'landscape';
    layoutFns.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 250));

  function toStage(e) {
    const r = stage.getBoundingClientRect();
    return { x: (e.clientX - r.left) / S.scale, y: (e.clientY - r.top) / S.scale };
  }
  function place(node, x, y) {
    node._x = x; node._y = y;
    node.style.left = x + 'px'; node.style.top = y + 'px';
  }
  /* Flytt uten animasjon (ved oppsett og når skjermen snus). */
  function jump(node, x, y) {
    node.classList.add('nomv');
    place(node, x, y);
    void node.offsetWidth;
    node.classList.remove('nomv');
  }
  /* Kanten mellom bakgrunn og bord/bakke. */
  function setEdge(y) { stage.style.setProperty('--edge', y + 'px'); }

  function item(svg, w, h = w, cls = '') {
    const d = el('div', 'item ' + cls, svg);
    d.style.width = w + 'px'; d.style.height = h + 'px';
    layer.appendChild(d);
    return d;
  }
  function size(node, w, h = w) { node.style.width = w + 'px'; node.style.height = h + 'px'; }

  /* ------------------------------------------------------------------ */
  /* Dra og slipp. Et kort trykk uten bevegelse teller som «tap», slik   */
  /* at de minste kan trykke i stedet for å dra.                         */
  let dragging = null;
  function draggable(node, o) {
    node.classList.add('grab');
    node.addEventListener('pointerdown', (e) => {
      if (dragging || (o.enabled && !o.enabled())) return;
      e.preventDefault();
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
      const p = toStage(e);
      dragging = { node, id: e.pointerId, dx: p.x - node._x, dy: p.y - node._y, sx: p.x, sy: p.y, moved: false, ox: node._x, oy: node._y };
      node.classList.add('dragging');
      sfx.pick();
      if (o.start) o.start();
      touch();
    });
    node.addEventListener('pointermove', (e) => {
      const d = dragging; if (!d || d.node !== node || d.id !== e.pointerId) return;
      const p = toStage(e);
      if (!d.moved && Math.hypot(p.x - d.sx, p.y - d.sy) > 16) d.moved = true;
      if (d.moved) { place(node, p.x - d.dx, p.y - d.dy); if (o.move) o.move(node._x, node._y); }
    });
    const end = (e) => {
      const d = dragging; if (!d || d.node !== node || d.id !== e.pointerId) return;
      dragging = null; node.classList.remove('dragging');
      touch();
      // Trykkhjelpen kan slås av i voksenveiledningen. Da må tingen dras helt fram.
      if (!d.moved && o.tap && settings.tap) o.tap();
      else if (o.drop) o.drop(node._x, node._y);
    };
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
  }
  const isDragging = () => !!dragging;

  /* Finn målet fingeren er over. Treffsonene er romslige: små hender er upresise. */
  function hit(targets, x, y) {
    let best = null, bestD = 1;
    for (const t of targets) {
      const z = t.zone(); if (!z) continue;
      const d = Math.hypot((x - z.x) / z.rx, (y - z.y) / z.ry);
      if (d < bestD) { bestD = d; best = t; }
    }
    return best;
  }

  /* ------------------------------------------------------------------ */
  /* Øktflyt                                                              */
  let alive = 0, current = null;
  const timers = new Set();
  function later(fn, ms) {
    const run = alive;
    const t = setTimeout(() => { timers.delete(t); if (run === alive) fn(); }, ms);
    timers.add(t);
    return t;
  }
  /* wait() innfris aldri hvis leken er byttet i mellomtiden. */
  const wait = (ms) => new Promise((res) => later(res, ms));

  let idleT = null, hintFn = null;
  function touch() {
    clearTimeout(idleT);
    if (hintFn) idleT = setTimeout(() => { if (hintFn && !dragging) hintFn(); touch(); }, 11000);
  }
  function setHint(fn) { hintFn = fn; touch(); }
  stage.addEventListener('pointerdown', touch);

  function confetti() {
    const box = $('#confetti'); box.innerHTML = '';
    const colors = ['#f08920', '#fecf05', '#212c60', '#347d76', '#77240e', '#b0aeb7'];   // Akademiets profilfarger
    for (let i = 0; i < 50; i++) {
      const s = el('span');
      s.style.left = Math.random() * 100 + '%';
      s.style.background = colors[i % colors.length];
      s.style.animationDuration = (2 + Math.random() * 1.5) + 's';
      s.style.animationDelay = (Math.random() * 0.6) + 's';
      s.style.borderRadius = Math.random() > .5 ? '50%' : '4px';
      box.appendChild(s);
    }
    setTimeout(() => { box.innerHTML = ''; }, 4200);
  }

  function stop() {
    alive++;
    timers.forEach(clearTimeout); timers.clear();
    clearTimeout(idleT); hintFn = null; dragging = null;
    layoutFns.clear();
    hush();
    layer.innerHTML = '';
    $('#confetti').innerHTML = '';
    current = null;
  }
  function start(game) {
    stop();
    current = game;
    stage.dataset.scene = game.scene ? game.scene(settings.theme) : 'table';
    stage.dataset.game = game.id;
    fit();
    forhaandslast(['en', 'to', 'tre', 'fire', 'fem', 'seks']);
    game.start(settings.theme);
    fit();
  }
  function onLayout(fn) { layoutFns.add(fn); }

  const games = {};

  return {
    $, el, stage, layer, settings, save,
    audio, sfx, say, hush, hasVoice, subsOn, pickVoice, tall, stor, forhaandslast, lydMangler,
    S, fit, place, jump, setEdge, item, size, toStage,
    draggable, isDragging, hit,
    later, wait, setHint, touch, confetti,
    start, stop, onLayout, games,
    get current() { return current; },
  };
})();
