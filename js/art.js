/* MatteGYM – tegninger og figurer.
   All grafikk er SVG tegnet i koden, så den er lett å bytte ut med tegnet
   grafikk senere. Hver tegning er et objekt { vb, body } som kan brukes
   alene (svg) eller settes inn i et større bilde (nest). */

window.BB = window.BB || {};   // sidene for den voksne bruker tegningene uten spillmotoren

BB.art = (() => {
  'use strict';
  const { el, layer, place, jump, size } = BB;

  let uid = 0;
  const svg = (a) => `<svg viewBox="${a.vb}" xmlns="http://www.w3.org/2000/svg">${a.body}</svg>`;
  const nest = (a, x, y, w, h) =>
    `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a.vb}" overflow="visible">${a.body}</svg>`;

  /* ---------- Mat som kan deles i to ---------- */
  function food(kind, part = 'whole') {
    const id = 'c' + (++uid);
    const clip = part === 'whole' ? '' :
      `<clipPath id="${id}"><rect x="${part === 'left' ? 0 : 50}" y="-10" width="50" height="120"/></clipPath>`;
    const g = part === 'whole' ? '<g>' : `<g clip-path="url(#${id})">`;
    let b = '';
    if (kind === 'apple') {
      const skin = 'M50 20 C 32 6, 8 22, 10 50 C 12 78, 30 96, 50 90 C 70 96, 88 78, 90 50 C 92 22, 68 6, 50 20 Z';
      b += `<path d="${skin}" fill="#e3342f"/>`;
      b += `<ellipse cx="32" cy="40" rx="9" ry="13" fill="#ff8a80" opacity=".45" transform="rotate(20 32 40)"/>`;
      if (part !== 'whole') {
        b += `<g transform="translate(50 52) scale(.84) translate(-50 -52)"><path d="${skin}" fill="#fff3c4"/></g>`;
        b += `<ellipse cx="45" cy="52" rx="3.5" ry="6" fill="#4a2b12" transform="rotate(-15 45 52)"/>`;
        b += `<ellipse cx="55" cy="52" rx="3.5" ry="6" fill="#4a2b12" transform="rotate(15 55 52)"/>`;
      }
      b += `<path d="M50 20 C 52 12, 54 8, 57 3" stroke="#5b3a1e" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      b += `<path d="M53 13 C 59 4, 70 5, 73 12 C 66 17, 57 17, 53 13 Z" fill="#3ba55d"/>`;
    } else if (kind === 'orange') {
      b += `<circle cx="50" cy="52" r="41" fill="#ff9f1c"/>`;
      b += `<circle cx="36" cy="38" r="10" fill="#ffc35c" opacity=".6"/>`;
      if (part !== 'whole') {
        b += `<circle cx="50" cy="52" r="36" fill="#fff4d6"/><circle cx="50" cy="52" r="32" fill="#ffcf5c"/>`;
        for (let a = 0; a < 360; a += 45) {
          const r = a * Math.PI / 180;
          b += `<line x1="50" y1="52" x2="${(50 + 32 * Math.cos(r)).toFixed(1)}" y2="${(52 + 32 * Math.sin(r)).toFixed(1)}" stroke="#fff4d6" stroke-width="2.5"/>`;
        }
      }
      b += `<path d="M50 11 C 54 6, 60 6, 62 10 C 58 13, 53 13, 50 11 Z" fill="#3ba55d"/>`;
    } else if (kind === 'pear') {
      const skin = 'M50 16 C 40 16, 36 26, 36 37 C 36 47, 22 53, 20 69 C 18 87, 34 96, 50 93 C 66 96, 82 87, 80 69 C 78 53, 64 47, 64 37 C 64 26, 60 16, 50 16 Z';
      b += `<path d="${skin}" fill="#b5cf3c"/>`;
      b += `<ellipse cx="34" cy="68" rx="7" ry="12" fill="#dcec8a" opacity=".55" transform="rotate(12 34 68)"/>`;
      if (part !== 'whole') {
        b += `<g transform="translate(50 56) scale(.84) translate(-50 -56)"><path d="${skin}" fill="#fbf6d5"/></g>`;
        b += `<ellipse cx="45.5" cy="68" rx="3.2" ry="5.5" fill="#4a2b12" transform="rotate(-12 45.5 68)"/>`;
        b += `<ellipse cx="54.5" cy="68" rx="3.2" ry="5.5" fill="#4a2b12" transform="rotate(12 54.5 68)"/>`;
      }
      b += `<path d="M50 17 C 51 11, 53 7, 56 3" stroke="#5b3a1e" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    } else { // brødskive med ost
      const crust = 'M24 32 C 9 32, 9 11, 28 11 L72 11 C 91 11, 91 32, 76 32 L76 86 Q76 93 69 93 L31 93 Q24 93 24 86 Z';
      b += `<path d="${crust}" fill="#b9762f"/>`;
      b += `<g transform="translate(50 52) scale(.86) translate(-50 -52)"><path d="${crust}" fill="#f3dca6"/></g>`;
      b += `<rect x="31" y="34" width="38" height="46" rx="6" fill="#ffd23f"/>`;
      b += `<circle cx="40" cy="47" r="4" fill="#f0b90b"/><circle cx="60" cy="47" r="4" fill="#f0b90b"/>`;
      b += `<circle cx="41" cy="67" r="3" fill="#f0b90b"/><circle cx="59" cy="67" r="3" fill="#f0b90b"/>`;
    }
    // Halvdelene får halv bredde, så midtpunktet i boksen er midt på biten.
    const vb = part === 'whole' ? '0 0 100 100' : part === 'left' ? '0 0 50 100' : '50 0 50 100';
    return { vb, body: `${clip}${g}${b}</g>` };
  }

  /* ---------- Ting å telle, dele og sortere ---------- */
  const carrot = () => ({ vb: '0 0 100 100', body:
    `<g fill="#3ba55d"><path d="M50 30 C 42 14, 32 8, 24 10 C 30 20, 40 27, 50 30Z"/>
       <path d="M50 30 C 46 12, 48 5, 50 1 C 55 6, 56 20, 50 30Z"/>
       <path d="M50 30 C 58 14, 68 8, 76 10 C 70 20, 60 27, 50 30Z"/></g>
     <path d="M50 97 C 40 76, 30 52, 33 36 C 36 24, 64 24, 67 36 C 70 52, 60 76, 50 97 Z" fill="#ff8c1a"/>
     <path d="M39 44 h11 M52 58 h9 M43 70 h8" stroke="#e06c00" stroke-width="3" stroke-linecap="round" fill="none"/>
     <ellipse cx="42" cy="38" rx="4" ry="7" fill="#ffb866" opacity=".7"/>` });

  const strawberry = () => ({ vb: '0 0 100 100', body:
    `<path d="M50 95 C 22 80, 8 54, 16 34 C 24 18, 76 18, 84 34 C 92 54, 78 80, 50 95 Z" fill="#e3342f"/>
     <ellipse cx="33" cy="42" rx="7" ry="11" fill="#ff8a80" opacity=".45" transform="rotate(18 33 42)"/>
     <g fill="#ffe08a">${[[38, 58], [56, 46], [64, 64], [48, 74], [30, 46], [70, 44], [50, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.2"/>`).join('')}</g>
     <path d="M50 30 L26 20 L40 15 L44 3 L50 13 L56 3 L60 15 L74 20 Z" fill="#3ba55d"/>` });

  const box = () => ({ vb: '0 0 100 100', body:
    `<rect x="8" y="14" width="84" height="80" rx="7" fill="#c98f4e"/>
     <rect x="8" y="14" width="84" height="20" rx="7" fill="#b37a3a"/>
     <rect x="43" y="14" width="14" height="80" fill="#ecc98f"/>
     <rect x="8" y="88" width="84" height="6" rx="3" fill="#a56b2e"/>` });

  const bowl = () => ({ vb: '0 0 100 80', body:
    `<path d="M4 30 C 6 62, 26 78, 50 78 C 74 78, 94 62, 96 30 Z" fill="#4a90d9"/>
     <path d="M22 54 Q50 66 78 54" stroke="#7fb8f2" stroke-width="4" fill="none" stroke-linecap="round"/>
     <ellipse cx="50" cy="30" rx="46" ry="13" fill="#fff6dc" stroke="#3a78b8" stroke-width="3"/>
     <ellipse cx="50" cy="30" rx="36" ry="8" fill="#fdecc0"/>
     <circle cx="50" cy="29" r="6" fill="#ffd23f"/>` });

  const car = (c = '#3b82f6') => ({ vb: '0 0 120 70', body:
    `<path d="M6 50 L6 38 Q6 32 14 31 L30 28 L42 13 Q45 9 52 9 L80 9 Q86 9 90 14 L101 28 Q114 30 114 40 L114 50 Q114 54 110 54 L10 54 Q6 54 6 50 Z" fill="${c}"/>
     <path d="M47 15 L37 28 L60 28 L60 15 Z" fill="#d7f0ff"/>
     <path d="M66 15 L66 28 L95 28 L86 15 Z" fill="#d7f0ff"/>
     <rect x="106" y="36" width="8" height="7" rx="2" fill="#ffe066"/>
     <rect x="6" y="38" width="5" height="7" rx="2" fill="#ff6b6b"/>
     <circle cx="32" cy="54" r="12" fill="#2b2f36"/><circle cx="32" cy="54" r="5" fill="#cbd5e1"/>
     <circle cx="88" cy="54" r="12" fill="#2b2f36"/><circle cx="88" cy="54" r="5" fill="#cbd5e1"/>` });

  const truckArt = (c = '#e3342f') => ({ vb: '0 0 220 120', body:
    `<rect x="10" y="62" width="128" height="12" rx="3" fill="#9aa5b4"/>
     <rect x="8" y="50" width="7" height="24" rx="2" fill="#6b7280"/>
     <rect x="132" y="36" width="7" height="38" rx="2" fill="#6b7280"/>
     <path d="M142 86 L142 34 Q142 26 150 26 L178 26 Q185 26 189 32 L204 54 Q212 56 212 66 L212 86 Z" fill="${c}"/>
     <path d="M152 34 L177 34 L191 54 L152 54 Z" fill="#d7f0ff"/>
     <rect x="6" y="74" width="206" height="14" rx="4" fill="#374151"/>
     <rect x="204" y="62" width="8" height="8" rx="2" fill="#ffe066"/>
     ${[40, 78, 176].map((x) => `<circle cx="${x}" cy="94" r="15" fill="#2b2f36"/><circle cx="${x}" cy="94" r="6" fill="#cbd5e1"/>`).join('')}` });

  const garageArt = (roof = '#c0392b') => ({ vb: '0 0 120 100', body:
    `<rect x="8" y="34" width="104" height="66" fill="#f4ecd8"/>
     <path d="M0 40 L60 6 L120 40 Z" fill="${roof}"/>
     <rect x="18" y="44" width="84" height="56" rx="4" fill="#3d4756"/>
     <rect x="18" y="44" width="84" height="9" rx="4" fill="#2b323d"/>` });

  /* ---------- Vennene ---------- */
  const bear = () => ({ vb: '0 0 120 120', body:
    `<g class="head">
      <circle cx="28" cy="34" r="17" fill="#d79a4c"/><circle cx="28" cy="34" r="9" fill="#f7e1b8"/>
      <circle cx="92" cy="34" r="17" fill="#d79a4c"/><circle cx="92" cy="34" r="9" fill="#f7e1b8"/>
      <circle cx="60" cy="66" r="42" fill="#d79a4c"/>
      <ellipse cx="60" cy="80" rx="20" ry="14" fill="#f7e1b8"/>
      <ellipse cx="60" cy="73" rx="7" ry="5" fill="#3b2416"/>
      <circle class="eye" cx="45" cy="58" r="4.5" fill="#222"/><circle class="eye" cx="75" cy="58" r="4.5" fill="#222"/>
      <circle cx="46.5" cy="56.5" r="1.4" fill="#fff"/><circle cx="76.5" cy="56.5" r="1.4" fill="#fff"/>
      <path class="mouth mouth-neutral" d="M52 85 Q60 89 68 85" stroke="#3b2416" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="mouth mouth-happy" d="M49 82 Q60 96 71 82 Z" fill="#5a2d1a"/>
      <path class="mouth mouth-sad" d="M52 90 Q60 82 68 90" stroke="#3b2416" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse class="mouth mouth-chew" cx="60" cy="87" rx="9" ry="6" fill="#5a2d1a"/>
      <circle cx="34" cy="72" r="6" fill="#ff8a80" opacity=".5"/><circle cx="86" cy="72" r="6" fill="#ff8a80" opacity=".5"/>
    </g>` });

  const rabbit = () => ({ vb: '0 0 120 120', body:
    `<g class="head">
      <ellipse cx="44" cy="26" rx="10" ry="27" fill="#f2f2f2" transform="rotate(-8 44 26)"/>
      <ellipse cx="44" cy="28" rx="5" ry="19" fill="#f7b7c4" transform="rotate(-8 44 28)"/>
      <ellipse cx="76" cy="26" rx="10" ry="27" fill="#f2f2f2" transform="rotate(8 76 26)"/>
      <ellipse cx="76" cy="28" rx="5" ry="19" fill="#f7b7c4" transform="rotate(8 76 28)"/>
      <circle cx="60" cy="70" r="38" fill="#f2f2f2"/>
      <circle class="eye" cx="46" cy="64" r="4.5" fill="#222"/><circle class="eye" cx="74" cy="64" r="4.5" fill="#222"/>
      <circle cx="47.5" cy="62.5" r="1.4" fill="#fff"/><circle cx="75.5" cy="62.5" r="1.4" fill="#fff"/>
      <path d="M55 76 L65 76 L60 82 Z" fill="#f28c9f"/>
      <g stroke="#bbb" stroke-width="1.6" stroke-linecap="round">
        <line x1="28" y1="76" x2="48" y2="79"/><line x1="28" y1="84" x2="48" y2="82"/>
        <line x1="92" y1="76" x2="72" y2="79"/><line x1="92" y1="84" x2="72" y2="82"/>
      </g>
      <path class="mouth mouth-neutral" d="M53 88 Q60 92 67 88" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="mouth mouth-happy" d="M50 86 Q60 100 70 86 Z" fill="#c2455f"/>
      <path class="mouth mouth-sad" d="M53 94 Q60 86 67 94" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse class="mouth mouth-chew" cx="60" cy="90" rx="8" ry="6" fill="#c2455f"/>
      <circle cx="34" cy="78" r="6" fill="#f7b7c4" opacity=".7"/><circle cx="86" cy="78" r="6" fill="#f7b7c4" opacity=".7"/>
    </g>` });

  // Katten: gråstripet, med grønne øyne.
  const cat = () => ({ vb: '0 0 120 120', body:
    `<g class="head">
      <path d="M24 50 L29 15 L57 35 Z" fill="#7f8b9a" stroke="#7f8b9a" stroke-width="6" stroke-linejoin="round"/>
      <path d="M31.500 41 L34 24 L47 34 Z" fill="#f7b7c4"/>
      <path d="M96 50 L91 15 L63 35 Z" fill="#7f8b9a" stroke="#7f8b9a" stroke-width="6" stroke-linejoin="round"/>
      <path d="M88.500 41 L86 24 L73 34 Z" fill="#f7b7c4"/>
      <ellipse cx="60" cy="69" rx="43" ry="38" fill="#7f8b9a"/>
      <g stroke="#5d6978" stroke-width="3.6" stroke-linecap="round" fill="none">
        <path d="M60 33 L60 45"/><path d="M49 35 L51 45"/><path d="M71 35 L69 45"/>
      </g>
      <circle cx="51" cy="83" r="11.5" fill="#f5f6f8"/><circle cx="69" cy="83" r="11.5" fill="#f5f6f8"/>
      <ellipse cx="60" cy="93" rx="9" ry="7" fill="#f5f6f8"/>
      <ellipse cx="43" cy="62" rx="6.4" ry="6.8" fill="#9ccc5f"/><ellipse cx="77" cy="62" rx="6.4" ry="6.8" fill="#9ccc5f"/>
      <ellipse class="eye" cx="43" cy="62" rx="2.9" ry="5.2" fill="#222"/><ellipse class="eye" cx="77" cy="62" rx="2.9" ry="5.2" fill="#222"/>
      <circle cx="44.6" cy="59.600" r="1.4" fill="#fff"/><circle cx="78.600" cy="59.600" r="1.4" fill="#fff"/>
      <path d="M55.500 74 L64.500 74 L60 79.500 Z" fill="#f28c9f"/>
      <g stroke="#f5f6f8" stroke-width="1.6" stroke-linecap="round">
        <line x1="20" y1="77" x2="40" y2="81"/><line x1="20" y1="87" x2="40" y2="85"/>
        <line x1="100" y1="77" x2="80" y2="81"/><line x1="100" y1="87" x2="80" y2="85"/>
      </g>
      <path class="mouth mouth-neutral" d="M53 86 Q56.500 90.500 60 86 Q63.500 90.500 67 86" stroke="#555" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="mouth mouth-happy" d="M51 85 Q60 99 69 85 Z" fill="#c2455f"/>
      <path class="mouth mouth-sad" d="M53 93 Q60 86 67 93" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse class="mouth mouth-chew" cx="60" cy="90" rx="8" ry="6" fill="#c2455f"/>
      <circle cx="29" cy="74" r="6" fill="#f7b7c4" opacity=".6"/><circle cx="91" cy="74" r="6" fill="#f7b7c4" opacity=".6"/>
    </g>` });

  // Hunden: sjokoladebrun labrador med ravgule øyne, brun snute og rosa halsbånd.
  const dog = () => ({ vb: '0 0 120 120', body:
    `<g class="head">
      <path d="M35 100 Q60 113 85 100" stroke="#e0607e" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="110" r="4.5" fill="#f2c94c"/>
      <ellipse cx="60" cy="62" rx="42" ry="40" fill="#5e3b2b"/>
      <path d="M33 25 C 16 24, 7 41, 9 60 C 10.500 75, 21 82, 27 73 C 31 65, 33 49, 43 35 Z" fill="#47291c"/>
      <path d="M87 25 C 104 24, 113 41, 111 60 C 109.500 75, 99 82, 93 73 C 89 65, 87 49, 77 35 Z" fill="#47291c"/>
      <ellipse cx="60" cy="82" rx="23" ry="17" fill="#74493a"/>
      <ellipse cx="60" cy="73" rx="10" ry="7.2" fill="#93695b"/>
      <ellipse cx="57" cy="71" rx="3" ry="1.6" fill="#b08b7e"/>
      <circle cx="45" cy="57" r="6.4" fill="#dfa53a"/><circle cx="75" cy="57" r="6.4" fill="#dfa53a"/>
      <circle class="eye" cx="45" cy="57" r="3.6" fill="#241510"/><circle class="eye" cx="75" cy="57" r="3.6" fill="#241510"/>
      <circle cx="46.500" cy="55.300" r="1.4" fill="#fff"/><circle cx="76.500" cy="55.300" r="1.4" fill="#fff"/>
      <path class="mouth mouth-neutral" d="M52 88 Q60 92.500 68 88" stroke="#2c1810" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="mouth mouth-happy"><path d="M49 85 Q60 100 71 85 Z" fill="#2c1810"/><ellipse cx="60" cy="93" rx="5.500" ry="4.200" fill="#f28c9f"/></g>
      <path class="mouth mouth-sad" d="M52 93 Q60 86 68 93" stroke="#2c1810" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse class="mouth mouth-chew" cx="60" cy="90" rx="9" ry="6" fill="#2c1810"/>
    </g>` });

  const VENN = { bear, rabbit, cat, dog };
  const VENNENAVN = { bear: 'Balder', rabbit: 'Iver', cat: 'Mille', dog: 'Saga' };   // bamsen, kaninen, katten og hunden

  /* ---------- Knappesymboler ---------- */
  const icon = {
    home: `<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10.5V20h4.5v-5h3v5H18v-9.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    again: `<svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M17.5 2.5v4.5H13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };

  /* ================================================================== */
  /* Mottakere: noen som kan få ting. Alle har samme grensesnitt:        */
  /*   set(x, y, størrelse)   plasser                                    */
  /*   zone()                 treffsone for slipp                        */
  /*   slot(i, n, tingstr)    hvor ting nr. i av n skal ligge            */
  /*   face(uttrykk)          neutral | happy | sad | chew               */
  /* ================================================================== */

  function friend(kind, opt = {}) {
    const node = el('div', 'friend'); node.dataset.face = 'neutral';
    node.innerHTML = `<div class="body">${svg((VENN[kind] || rabbit)())}</div>`;
    const plate = el('div', 'plate');
    layer.append(plate, node);
    const f = {
      type: 'friend', kind, el: node, plate, x: 0, y: 0, s: 100,
      pw: opt.pw || 1.2, ph: opt.ph || 0.27, perRow: opt.perRow || 5,
      name: opt.name || VENNENAVN[kind] || 'vennen',
      set(x, y, s) {
        f.x = x; f.y = y; f.s = s;
        size(node, s); jump(node, x, y);
        size(plate, s * f.pw, s * f.ph); jump(plate, x, f.py());
      },
      py: () => f.y + f.s * (0.5 + f.ph * 0.42),
      zone: () => ({ x: f.x, y: f.y + f.s * 0.22, rx: f.s * 0.74, ry: f.s * 0.9 }),
      slot(i, n, isz) {
        const row = Math.floor(i / f.perRow), col = i % f.perRow;
        const inRow = Math.min(f.perRow, n - row * f.perRow);
        const gap = Math.min(isz * 0.95, (f.s * f.pw * 0.82) / Math.max(inRow, 1));
        return { x: f.x + (col - (inRow - 1) / 2) * gap, y: f.py() - isz * 0.16 + row * isz * 0.62 };
      },
      face(v) { node.dataset.face = v; },
      glow(on) { plate.classList.toggle('target', !!on); },
      mouth: () => ({ x: f.x, y: f.y + f.s * 0.22 }),
      remove() { node.remove(); plate.remove(); },
    };
    return f;
  }

  function truck(color = '#e3342f', opt = {}) {
    const node = el('div', 'truck', svg(truckArt(color))); node.dataset.face = 'neutral';
    layer.append(node);
    const f = {
      type: 'truck', el: node, x: 0, y: 0, s: 100, h: 55, perRow: 3,
      name: opt.name || 'lastebilen',
      set(x, y, s) { f.x = x; f.y = y; f.s = s; f.h = s * 120 / 220; size(node, s, f.h); jump(node, x, y); },
      zone: () => ({ x: f.x - f.s * 0.08, y: f.y - f.h * 0.15, rx: f.s * 0.62, ry: f.h * 1.15 }),
      slot(i, n, isz) {
        const row = Math.floor(i / f.perRow), col = i % f.perRow;
        const left = f.x - f.s / 2 + f.s * (17 / 220);
        const top = f.y - f.h / 2 + f.h * (62 / 120);
        return { x: left + isz * 0.5 + col * isz * 0.98, y: top - isz * 0.44 - row * isz * 0.86 };
      },
      face(v) { node.dataset.face = v; },
      glow(on) { node.classList.toggle('target', !!on); },
      remove() { node.remove(); },
    };
    return f;
  }

  function garage(roof = '#c0392b', opt = {}) {
    const node = el('div', 'garage', svg(garageArt(roof))); node.dataset.face = 'neutral';
    layer.append(node);
    const f = {
      type: 'garage', el: node, x: 0, y: 0, s: 100, h: 83,
      name: opt.name || 'garasjen',
      set(x, y, s) { f.x = x; f.y = y; f.s = s; f.h = s * 100 / 120; size(node, s, f.h); jump(node, x, y); },
      zone: () => ({ x: f.x, y: f.y + f.h * 0.1, rx: f.s * 0.6, ry: f.h * 0.85 }),
      slot(i, n, isz) { return { x: f.x, y: f.y + f.h / 2 - (isz * 70 / 120) / 2 - f.h * 0.02 }; },
      carW: () => f.s * 0.6,
      face(v) { node.dataset.face = v; },
      glow(on) { node.classList.toggle('target', !!on); },
      remove() { node.remove(); },
    };
    return f;
  }

  /* ---------- Bilder til menyen ---------- */
  function card(id, theme) {
    const biler = theme === 'biler';
    let b = '';
    if (id === 'halv') {
      b += nest(food('apple', 'left'), 48, 16, 49, 98) + nest(food('apple', 'right'), 103, 16, 49, 98);
    } else if (id === 'enhver') {
      if (biler) [14, 74, 134].forEach((x, i) => { b += nest(garageArt(['#c0392b', '#2f7fd1', '#e0a100'][i]), x, 30, 54, 45) + nest(car(['#3b82f6', '#e3342f', '#3ba55d'][i]), x + 9, 88, 36, 21); });
      else [12, 73, 134].forEach((x) => { b += nest(rabbit(), x, 8, 56, 56) + nest(carrot(), x + 12, 68, 32, 50); });
    } else if (id === 'tell') {
      if (biler) b += nest(truckArt(), 20, 28, 165, 90) + nest(box(), 34, 44, 32, 32) + nest(box(), 67, 44, 32, 32) + nest(box(), 100, 44, 32, 32);
      else b += nest(bear(), 18, 14, 96, 96) + nest(food('apple'), 118, 28, 34, 34) + nest(food('apple'), 152, 28, 34, 34) + nest(food('apple'), 135, 70, 34, 34);
    } else if (id === 'storrelse') {
      if (biler) b += nest(car('#3b82f6'), 12, 46, 110, 64) + nest(car('#e3342f'), 132, 78, 56, 33);
      else b += nest(bear(), 14, 12, 100, 100) + nest(bear(), 128, 60, 54, 54);
    } else if (id === 'delelikt') {
      const a = biler ? box() : strawberry();
      [[34, 30], [34, 72], [74, 51]].forEach(([x, y]) => { b += nest(a, x - 18, y - 6, 36, 36); });
      [[166, 30], [166, 72], [126, 51]].forEach(([x, y]) => { b += nest(a, x - 18, y - 6, 36, 36); });
      b += `<line x1="100" y1="14" x2="100" y2="116" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  }

  /* ---------- Et epletre, til forsiden ---------- */
  function epletre() {
    const krone = [[150, 122, 92, '#2f9e58'], [84, 150, 62, '#2f9e58'], [220, 152, 64, '#3ba55d'], [112, 92, 62, '#3ba55d'], [194, 88, 64, '#46b56a'], [150, 136, 74, '#46b56a'], [150, 70, 50, '#58c27a']];
    const epler = [[92, 118], [138, 76], [196, 104], [236, 150], [156, 150], [70, 166], [114, 176], [206, 182], [182, 52]];
    const body = `<path d="M134 318 C 140 276, 140 240, 132 196 L150 208 L170 194 C 162 240, 162 276, 170 318 Z" fill="#8a5a2b"/>
      <path d="M144 318 C 148 280, 148 246, 144 214" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      ${krone.map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('')}
      <g fill="#6fd08d" opacity=".55"><circle cx="118" cy="62" r="16"/><circle cx="196" cy="66" r="13"/><circle cx="70" cy="128" r="12"/></g>
      ${epler.map(([x, y]) => `<path d="M${x} ${y - 11} q2 -6 6 -7" stroke="#6b4320" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="12" fill="#e3342f"/><circle cx="${x - 4}" cy="${y - 4}" r="3.6" fill="#ff9a92"/>`).join('')}`;
    return { vb: '0 0 300 320', body };
  }

  /* ---------- Eplehagen: huset, stien med ti heller og hagen ---------- */
  /* Hver venn står på sitt faste sted: Balder ved kjøkkenbordet, Mille ved hylla,
     Iver på stien og Saga i hagen. Brukes på sidene for den voksne. */
  function eplehagen() {
    const tre = (x, y, s) => {
      const epler = [[-26, -112], [18, -126], [34, -84], [-40, -74], [2, -92]];
      return `<rect x="${x - 8 * s}" y="${y - 62 * s}" width="${16 * s}" height="${64 * s}" rx="${4 * s}" fill="#8a5a2b"/>`
        + `<circle cx="${x - 32 * s}" cy="${y - 82 * s}" r="${36 * s}" fill="#2f9e58"/><circle cx="${x + 34 * s}" cy="${y - 84 * s}" r="${38 * s}" fill="#46b56a"/>`
        + `<circle cx="${x}" cy="${y - 108 * s}" r="${50 * s}" fill="#3ba55d"/>`
        + epler.map(([dx, dy]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${7.5 * s}" fill="#e3342f"/><circle cx="${x + (dx - 2.5) * s}" cy="${y + (dy - 2.5) * s}" r="${2.2 * s}" fill="#ff9a92"/>`).join('');
    };
    const eple = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e3342f"/><circle cx="${x - r * 0.33}" cy="${y - r * 0.33}" r="${r * 0.3}" fill="#ff9a92"/>`;
    // Ti heller langs en bue fra døra til hagen.
    const heller = [];
    for (let i = 0; i < 10; i++) {
      const t = i / 9, u = 1 - t;
      heller.push({ x: u * u * 432 + 2 * u * t * 560 + t * t * 668, y: u * u * 346 + 2 * u * t * 340 + t * t * 432, r: 14 + 5 * t });
    }
    const h = heller[4];
    const body = `<defs><linearGradient id="eh-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eef8ff"/></linearGradient></defs>
      <rect width="960" height="470" fill="url(#eh-himmel)"/>
      <circle cx="884" cy="64" r="36" fill="#ffd95a"/>
      <g fill="#fff" opacity=".85"><ellipse cx="520" cy="70" rx="46" ry="15"/><ellipse cx="552" cy="58" rx="30" ry="14"/><ellipse cx="690" cy="118" rx="34" ry="11"/></g>
      <path d="M0 326 Q240 300 480 316 T960 306 V470 H0Z" fill="#c4e6ad"/>
      <path d="M0 392 Q300 364 600 384 T960 376 V470 H0Z" fill="#aad88f"/>
      ${tre(930, 322, 0.62)}${tre(640, 310, 0.6)}
      <rect x="302" y="74" width="28" height="56" rx="3" fill="#b5302a"/>
      <path d="M36 160 L230 58 L424 160 Z" fill="#cf3830" stroke="#cf3830" stroke-width="10" stroke-linejoin="round"/>
      <rect x="60" y="154" width="340" height="182" rx="8" fill="#fff6e6" stroke="#e6cfa6" stroke-width="3"/>
      <rect x="76" y="168" width="308" height="152" rx="6" fill="#fdf1dc"/>
      <rect x="76" y="296" width="308" height="24" fill="#d9a066"/>
      <rect x="262" y="204" width="86" height="6" rx="2" fill="#b37a3a"/><rect x="262" y="242" width="86" height="6" rx="2" fill="#b37a3a"/>
      <g fill="#2f7fd1"><rect x="268" y="194" width="10" height="10" rx="2"/><rect x="284" y="190" width="14" height="14" rx="2"/><rect x="304" y="185" width="19" height="19" rx="3"/></g>
      <g fill="#e3342f"><circle cx="273" cy="235" r="7"/><circle cx="289" cy="235" r="7"/></g>
      <g fill="#ffc93c"><circle cx="320" cy="235" r="7"/><circle cx="336" cy="235" r="7"/></g>
      ${nest(cat(), 276, 250, 58, 58)}
      <rect x="352" y="226" width="28" height="70" rx="3" fill="#a56b2e"/><circle cx="358" cy="264" r="2.6" fill="#ffd23f"/>
      ${nest(bear(), 134, 178, 74, 74)}
      <rect x="86" y="262" width="170" height="10" rx="4" fill="#b37a3a"/><rect x="98" y="272" width="8" height="26" fill="#a56b2e"/><rect x="236" y="272" width="8" height="26" fill="#a56b2e"/>
      <ellipse cx="111" cy="260" rx="21" ry="5.5" fill="#fff" stroke="#e3d5bd" stroke-width="1.5"/><ellipse cx="231" cy="260" rx="21" ry="5.5" fill="#fff" stroke="#e3d5bd" stroke-width="1.5"/>
      ${nest(food('apple', 'left'), 95, 231, 32, 32)}${nest(food('apple', 'right'), 215, 231, 32, 32)}
      ${heller.map((p) => `<ellipse cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${p.r.toFixed(1)}" ry="${(p.r * 0.46).toFixed(1)}" fill="#efe9dc" stroke="#cfc6b3" stroke-width="2"/>`).join('')}
      <ellipse cx="${h.x.toFixed(1)}" cy="${(h.y - 1).toFixed(1)}" rx="11" ry="3.5" fill="#000" opacity=".14"/>
      ${nest(rabbit(), h.x - 31, h.y - 76, 62, 62)}
      ${tre(800, 330, 1)}
      ${eple(716, 420)}${eple(900, 398, 6)}${eple(752, 372, 6)}
      <path d="M826 386 h52 l-7 30 h-38 z" fill="#c98a3c" stroke="#a56b2e" stroke-width="3" stroke-linejoin="round"/>
      ${eple(840, 384)}${eple(853, 379)}${eple(866, 384)}
      <path d="M826 386 h52" stroke="#a56b2e" stroke-width="4" stroke-linecap="round"/>
      ${nest(dog(), 742, 338, 78, 78)}`;
    return { vb: '0 0 960 470', body };
  }

  return { svg, nest, food, carrot, strawberry, box, bowl, car, truckArt, garageArt, bear, rabbit, cat, dog, eplehagen, epletre, icon, friend, truck, garage, card };
})();
