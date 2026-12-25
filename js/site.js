/* MatteGYM – sidene for den voksne.
   Leser innholdet fra data/*.js og tegner forside, mentorkurs, tingene,
   bruksveiledningen og det samlede heftet. Hvilken side som tegnes,
   styres av <body data-side="...">. */

(() => {
  'use strict';
  const D = window.BBS;
  const art = window.BB && BB.art;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const by = (list, id) => list.find((x) => x.id === id);
  const side = document.body.dataset.side;
  const main = $('main');

  const LEKER = { halv: 'Hel og halv', enhver: 'En til hver', tell: 'Gi så mange', storrelse: 'Stor og liten', delelikt: 'Del likt' };
  const NAV = [
    ['index.html', 'Forside', 'forside'], ['mentor.html', '1 Mentorkurs', 'mentor'], ['lek.html', '2 Barnets lek', 'lek'],
    ['ting.html', '3 Tingene', 'ting'], ['bruk.html', '4 Bruken', 'bruk'], ['film.html', 'Filmer', 'film'], ['utskrift.html', 'Utskrift', 'utskrift'],
  ];
  const AVSENDER = 'Akademiet Realfagsskole';
  const logo = (variant, w, h, klasse = '') => `<img${klasse ? ` class="${klasse}"` : ''} src="logo/akademiet-realfagsskole-${variant}.svg" alt="${AVSENDER}" width="${w}" height="${h}">`;

  /* Fjellet fra Akademiets profil: et nett av tynne streker, med noen få fargebiter.
     Tegnes fra et fast frø, så det blir likt hver gang. */
  function fjell(w, h, fro, topper, lose = 0) {
    let s = fro;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const n = Math.round(w / 62);
    const profil = (t) => topper.reduce((sum, [hvor, hoyde, bredde]) => sum + hoyde * Math.exp(-(((t - hvor) / bredde) ** 2)), 0.06);
    const rad = (f) => Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n, kant = i === 0 || i === n;
      const x = t * w + (kant ? 0 : (r() - 0.5) * (w / n) * 0.8);
      const topp = h * (1 - Math.min(0.96, profil(t) + (r() - 0.5) * 0.07));
      return [x, topp + (h - topp) * f * (0.82 + r() * 0.36)];
    });
    const A = rad(0), B = rad(0.45), C = rad(1.02);
    const p = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const linje = (a, b) => `M${p(a)}L${p(b)}`;
    let d = '';
    const biter = [];
    for (let i = 0; i < n; i++) {
      d += linje(A[i], A[i + 1]);
      if (r() > 0.12) d += linje(A[i], B[i]);
      if (r() > 0.2) d += linje(B[i], B[i + 1]);
      const skraa = r() > 0.5;
      if (r() > 0.15) d += skraa ? linje(A[i], B[i + 1]) : linje(A[i + 1], B[i]);
      if (r() > 0.35) d += linje(B[i], C[i]);
      if (r() > 0.45) d += r() > 0.5 ? linje(B[i], C[i + 1]) : linje(B[i + 1], C[i]);
      biter.push(skraa ? [A[i], A[i + 1], B[i + 1]] : [A[i], A[i + 1], B[i]]);
    }
    d += linje(A[n], B[n]);
    // Løse trekanter ved siden av fjellet, som i profilen.
    for (let k = 0; k < lose; k++) {
      const x = r() * w * 0.9, y = h * (0.1 + r() * 0.35), z = 14 + r() * 26;
      const t = [[x, y], [x + z * (0.8 + r()), y + z * (r() - 0.3)], [x + z * r() * 0.6, y + z * (0.7 + r() * 0.5)]];
      if (y < h * (1 - profil(x / w)) - z * 1.6) d += `M${p(t[0])}L${p(t[1])}L${p(t[2])}Z`;
    }
    const FARGER = ['#f08920', '#fecf05', '#347d76'];
    const valgt = [Math.floor(n * 0.3), Math.floor(n * 0.58), Math.floor(n * 0.8)];
    return `<svg class="fjell" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="${d}"/>${
      valgt.map((i, k) => `<polygon points="${biter[i].map(p).join(' ')}" fill="${FARGER[k]}"/>`).join('')}</svg>`;
  }
  const FJELL_BRED = (lose = 0) => fjell(1440, 300, 2011, [[0.7, 0.62, 0.11], [0.9, 0.38, 0.07], [0.44, 0.24, 0.09]], lose);
  const FJELL_LITEN = () => fjell(620, 110, 1991, [[0.62, 0.7, 0.16], [0.24, 0.3, 0.12]]);

  /* ---------- Felles ramme ---------- */
  function ramme() {
    const t = document.createElement('header');
    t.className = 'topp';
    t.innerHTML = `<div class="wrap"><a class="merke" href="index.html" aria-label="MatteGYM fra ${AVSENDER}. Til forsiden">${logo('liggende-oransje', 221, 34)}<span class="produkt">MatteGYM</span></a><nav class="meny" aria-label="Deler">${
      NAV.map(([href, navn, id]) => `<a href="${href}"${id === side ? ' aria-current="page"' : ''}>${navn}</a>`).join('')}</nav></div>`;
    document.body.prepend(t);
    const f = document.createElement('footer');
    f.className = 'fot';
    f.innerHTML = `${FJELL_LITEN()}<div class="wrap">${logo('hvit', 183, 86)}
      <div class="om"><b>MatteGYM</b><span>Tall, mengder og deling fra to år til skolestart. Et læresystem fra ${AVSENDER}.</span></div>
      <div class="lenker"><a href="hefte.html">Hele heftet på ett sted</a><a href="forskning.html">Forskningen bak</a></div></div>`;
    document.body.append(f);
  }

  const trinnLapp = (id) => { const t = by(D.trinn, id); return `<span class="merkelapp trinn">Trinn ${t.nr}</span>`; };
  const kildeLapp = (id) => `<span class="merkelapp ${id}">${esc(by(D.kilder, id).navn)}</span>`;
  const sporLapp = (id) => `<span class="merkelapp">${esc(by(D.spor, id).navn)}</span>`;
  const ul = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const ol = (a) => `<ol>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const blokk = (tittel, inn) => `<div class="blokk"><h4>${tittel}</h4>${inn}</div>`;

  /* ---------- En ting ---------- */
  function tingPost(t, open) {
    const akt = t.akt.map((id) => by(D.aktiviteter, id)).filter(Boolean);
    return `<details class="post" id="${t.id}"${open ? ' open' : ''}>
      <summary><span class="tittel"><h3>${esc(t.navn)}</h3></span>
        <span class="merker">${kildeLapp(t.kilde)}${t.trinn.map(trinnLapp).join('')}</span>
        <span class="kortfattet">${esc(t.hva)}</span></summary>
      <div class="inn">
        <div class="to-kol">
          ${blokk(t.kilde === 'produser' ? 'Slik kan den lages' : 'Slik skaffer du den', `<p>${esc(t.skaff)}</p>`)}
          ${blokk('Slik bruker du den best', ul(t.bruk))}
        </div>
        ${t.spec ? `<div class="spec"><b>Krav til utførelse.</b> ${esc(t.spec)}</div>` : ''}
        ${t.trygt ? `<div class="trygt"><b>Trygt.</b> ${esc(t.trygt)}</div>` : ''}
        <div class="lenkeliste ikke-utskrift">${t.ark ? `<a href="utskrift.html#${t.ark}">Skriv ut arket</a>` : ''}${
          akt.map((a) => `<a href="bruk.html#${a.id}">${esc(a.navn)}</a>`).join('')}</div>
        ${akt.length ? `<p class="bare-utskrift"><b>Aktiviteter:</b> ${akt.map((a) => esc(a.navn)).join(', ')}</p>` : ''}
      </div></details>`;
  }

  /* ---------- En aktivitet ---------- */
  function aktPost(a, open) {
    const ting = a.ting.map((id) => by(D.ting, id)).filter(Boolean);
    return `<details class="post" id="${a.id}"${open ? ' open' : ''}>
      <summary><span class="tittel"><h3>${esc(a.navn)}</h3></span>
        <span class="merker">${sporLapp(a.spor)}${a.trinn.map(trinnLapp).join('')}<span class="merkelapp">${esc(a.tid)}</span>${
          a.lek ? `<span class="merkelapp lek">Lek: ${LEKER[a.lek]}</span>` : ''}${D.filmer && D.filmer[a.id] ? '<span class="merkelapp utskrift">Film</span>' : ''}</span>
        <span class="kortfattet">${esc(a.maal)}</span></summary>
      <div class="inn">
        <div class="to-kol">
          ${blokk('Dette trenger dere', ul(a.trenger))}
          ${blokk('Slik gjør du', ol(a.slik))}
        </div>
        <div class="to-kol">
          ${blokk('Ord å bruke høyt', `<div class="si">${a.si.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`)}
          ${blokk('Spør', ul(a.spm))}
        </div>
        ${blokk('Se etter', ul(a.se))}
        <div class="to-kol">
          ${blokk('Lettere', `<p>${esc(a.lettere)}</p>`)}
          ${blokk('Vanskeligere', `<p>${esc(a.vanskeligere)}</p>`)}
        </div>
        ${a.trygt ? `<div class="trygt"><b>Trygt.</b> ${esc(a.trygt)}</div>` : ''}
        ${D.filmer && D.filmer[a.id] ? `<p class="ikke-utskrift"><a class="knapp gronn" href="film.html#${a.id}">Se filmen som viser aktiviteten</a></p>` : ''}
        <div class="lenkeliste ikke-utskrift">${ting.map((t) => `<a href="ting.html#${t.id}">${esc(t.navn)}</a>`).join('')}${
          a.lek ? `<a href="lek.html#${a.lek}">Spill «${LEKER[a.lek]}» sammen</a>` : ''}</div>
      </div></details>`;
  }

  function chips(lbl, gruppe, valg, alle = 'Alle') {
    return `<div class="filter" data-gruppe="${gruppe}"><span class="lbl">${lbl}</span>
      <button class="chip" aria-pressed="true" data-v="">${alle}</button>${
      valg.map(([v, navn]) => `<button class="chip" aria-pressed="false" data-v="${v}">${esc(navn)}</button>`).join('')}</div>`;
  }
  function koblFilter(tegn) {
    const valgt = {};
    $$('.filter').forEach((f) => {
      valgt[f.dataset.gruppe] = '';
      f.addEventListener('click', (e) => {
        const b = e.target.closest('.chip'); if (!b) return;
        $$('.chip', f).forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
        valgt[f.dataset.gruppe] = b.dataset.v;
        tegn(valgt);
      });
    });
    tegn(valgt);
  }
  function aapneFraAdresse() {
    const id = decodeURIComponent((location.hash || '').slice(1));
    const el = id && document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'start' }); }
  }

  const SIDER = {
    /* ------------------------------ Forside ------------------------------ */
    forside() {
      const n = { m: D.kurs.length, min: D.kurs.reduce((s, m) => s + m.min, 0), t: D.ting.length, a: D.aktiviteter.length };
      const bilde = art ? `<svg viewBox="0 0 360 232" role="img" aria-label="En bamse og en kanin deler et eple i to halve">
          ${art.nest(art.bear(), 14, 26, 132, 132)}${art.nest(art.rabbit(), 214, 26, 132, 132)}
          <ellipse cx="80" cy="192" rx="76" ry="17" fill="#fff"/><ellipse cx="280" cy="192" rx="76" ry="17" fill="#fff"/>
          ${art.nest(art.food('apple', 'left'), 64, 146, 28, 56)}${art.nest(art.food('apple', 'right'), 268, 146, 28, 56)}
        </svg>` : '';
      main.innerHTML = `<section class="hero-band">${FJELL_BRED()}<div class="wrap"><div class="hero">
          <div class="stack">
            <span class="avsender">MatteGYM fra ${AVSENDER}</span>
            <h1>Tall, mengder og deling for de minste</h1>
            <p class="ingress">Et opplegg for deg som vil lære bort matematikk til barn fra to år til skolestart. Med ekte ting fra huset, samtale, og litt skjerm sammen.</p>
            <div class="merker"><a class="knapp hoved" href="mentor.html">Start med mentorkurset</a><a class="knapp" href="bruk.html">Se aktivitetene</a></div>
          </div>
          <div class="hero-bilde figur">${bilde}</div>
        </div></div></section>
        <div class="wrap stack-l etter-hero">

        <section class="stack">
          <h2>Fire deler</h2>
          <div class="dorer">
            <a class="dor" href="mentor.html"><span class="nr">1</span><h3>Mentorkurs</h3><p>Lær å være lærer for de minste. Hva små barn kan forstå, hva du sier, og når du lar være å hjelpe.</p><span class="mer">${n.m} korte moduler · rundt ${n.min} minutter</span></a>
            <a class="dor" href="lek.html"><span class="nr">2</span><h3>Barnets lek</h3><p>Fem korte leker på skjerm om å dele, telle og sammenligne. Laget for at dere sitter sammen.</p><span class="mer">3–5 minutter per lek · fra 2 år</span></a>
            <a class="dor" href="ting.html"><span class="nr">3</span><h3>Tingene</h3><p>Hva du kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert, og hva hver ting er god til.</p><span class="mer">${n.t} ting · de fleste har du allerede</span></a>
            <a class="dor" href="bruk.html"><span class="nr">4</span><h3>Slik bruker du tingene</h3><p>Aktiviteter steg for steg: hva du gjør, hva du sier, og hva du ser etter.</p><span class="mer">${n.a} aktiviteter · 2–10 minutter hver</span></a>
          </div>
        </section>

        <section class="stack">
          <h2>Slik henger det sammen</h2>
          <ol class="steg">
            <li><b>Ta mentorkurset</b>Du trenger ikke å kunne mer matematikk enn å telle til ti og dele et eple. Kurset handler om hvordan.</li>
            <li><b>Finn barnets trinn</b>Tre små observasjoner viser hvor dere begynner. Alderen er bare en pekepinn.</li>
            <li><b>Velg en aktivitet</b>Sett fram tingene på et brett. Vis langsomt, og la barnet gjøre.</li>
            <li><b>Bruk skjermen som krydder</b>En kort lek sammen, og så det samme med ekte ting.</li>
          </ol>
        </section>

        <section class="stack">
          <h2>Fire trinn fram mot skolestart</h2>
          <div class="rute fire">${D.trinn.map((t) => `<div class="kort trinnkort stack">
            <div><span class="tnr">Trinn ${t.nr} · ${esc(t.alder)}</span><h3>${esc(t.navn)}</h3></div>
            <p>${esc(t.kort)}</p>${ul(t.tegn)}
            <a href="bruk.html" class="ikke-utskrift" data-trinn="${t.id}">Aktiviteter for trinn ${t.nr}</a></div>`).join('')}</div>
          <p class="antall">Aldrene er omtrentlige. Barn er ofte på ulike trinn i ulike spor. Det barnet gjør, forteller hva som passer nå.</p>
        </section>
      </div>`;
    },

    /* ----------------------------- Mentorkurs ----------------------------- */
    mentor() {
      const KEY = 'barnebrok-kurs';
      let ferdig = [];
      try { ferdig = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { ferdig = []; }
      const lagre = () => { try { localStorage.setItem(KEY, JSON.stringify(ferdig)); } catch (e) { /* ok */ } };
      const del = (d) => `${d.h ? `<h3>${esc(d.h)}</h3>` : ''}${d.p ? `<p>${esc(d.p)}</p>` : ''}${d.ul ? ul(d.ul) : ''}${d.ol ? ol(d.ol) : ''}`;
      const modul = (m, i) => `<article class="modul" id="${m.id}" data-modul>
          <div class="sidehode"><span class="del-nr">Modul ${i + 1} av ${D.kurs.length} · ${m.min} minutter</span><h2>${esc(m.navn)}</h2><p class="ingress">${esc(m.ingress)}</p></div>
          <div class="kort">${m.deler.map(del).join('')}</div>
          <div class="prov"><h3>Prøv dette i dag</h3><p>${esc(m.prov)}</p></div>
          <div class="kort sjekk"><h3>Hva ville du gjort?</h3>${m.sjekk.map((s) => `<details><summary>${esc(s.q)}</summary><p>${esc(s.a)}</p></details>`).join('')}</div>
          <div class="modulnav">
            <button class="knapp gronn" data-ferdig="${m.id}"></button>
            <span>${i > 0 ? `<a class="knapp" href="#${D.kurs[i - 1].id}">Forrige</a> ` : ''}${i < D.kurs.length - 1 ? `<a class="knapp hoved" href="#${D.kurs[i + 1].id}">Neste modul</a>` : '<a class="knapp hoved" href="bruk.html">Til aktivitetene</a>'}</span>
          </div></article>`;
      main.innerHTML = `<div class="wrap">
        <section class="forside-ark bare-utskrift">${logo('oransje', 234, 110, 'logo-ark')}<span class="del-nr">Mentorkurs</span><h1>MatteGYM: lær å være lærer for de minste</h1>
          <p class="ingress">Åtte korte moduler for deg som skal lede barn fra to år til skolestart inn i tall, mengder og deling.</p>${FJELL_BRED(5)}<span class="avsender-ark">${AVSENDER}</span></section>
        <div class="sidehode"><span class="del-nr">Del 1</span><h1>Mentorkurs</h1>
          <p class="ingress">Åtte korte moduler som gjør deg til en god lærer for de minste. Les én om gangen, og prøv det ut samme dag.</p></div>
        <div class="kurs">
          <div><ol class="modulliste">${D.kurs.map((m, i) => `<li><a href="#${m.id}" data-lenke="${m.id}"><span class="ring">${i + 1}</span><span>${esc(m.navn)}</span></a></li>`).join('')}</ol>
            <p class="framdrift" id="framdrift"></p></div>
          <div id="moduler">${D.kurs.map(modul).join('')}</div>
        </div></div>`;
      const vis = () => {
        const id = (location.hash || '').slice(1);
        const aktiv = by(D.kurs, id) ? id : D.kurs[0].id;
        $$('[data-modul]').forEach((m) => { m.hidden = m.id !== aktiv; });
        $$('[data-lenke]').forEach((a) => {
          a.setAttribute('aria-current', String(a.dataset.lenke === aktiv));
          a.classList.toggle('ferdig', ferdig.includes(a.dataset.lenke));
        });
        $$('[data-ferdig]').forEach((b) => { b.textContent = ferdig.includes(b.dataset.ferdig) ? 'Gjennomført ✓' : 'Jeg har lest og prøvd dette'; });
        $('#framdrift').textContent = `${ferdig.length} av ${D.kurs.length} moduler gjennomført`;
      };
      main.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ferdig]'); if (!b) return;
        const id = b.dataset.ferdig;
        ferdig = ferdig.includes(id) ? ferdig.filter((x) => x !== id) : [...ferdig, id];
        lagre(); vis();
      });
      window.addEventListener('hashchange', () => { vis(); window.scrollTo(0, 0); });
      // På papir skal alle modulene med.
      window.addEventListener('beforeprint', () => $$('[data-modul]').forEach((m) => { m.hidden = false; $$('details', m).forEach((d) => { d.open = true; }); }));
      window.addEventListener('afterprint', vis);
      vis();
      if (location.hash) setTimeout(() => window.scrollTo(0, 0), 0);
    },

    /* ------------------------------ Tingene ------------------------------ */
    ting() {
      main.innerHTML = `<div class="wrap stack-l">
        <div class="sidehode"><span class="del-nr">Del 3</span><h1>Tingene</h1>
          <p class="ingress">Det meste du trenger, har du allerede. Resten kan skrives ut, kjøpes for en liten sum, eller produseres som et eget sett.</p></div>
        <div class="stack">
          ${chips('Hvor fra', 'kilde', D.kilder.map((k) => [k.id, k.navn]))}
          ${chips('Trinn', 'trinn', D.trinn.map((t) => [t.id, `${t.nr} · ${t.alder.replace('rundt ', '')}`]))}
          <p class="antall" id="antall"></p>
        </div>
        <div id="liste" class="stack-l"></div></div>`;
      koblFilter((v) => {
        let n = 0;
        $('#liste').innerHTML = D.kilder.filter((k) => !v.kilde || k.id === v.kilde).map((k) => {
          const ting = D.ting.filter((t) => t.kilde === k.id && (!v.trinn || t.trinn.includes(v.trinn)));
          n += ting.length;
          return ting.length ? `<section class="stack"><div class="gruppe-tittel"><h2>${esc(k.navn)}</h2><small>${esc(k.kort)}</small></div>${k.merk ? `<div class="spec">${esc(k.merk)}</div>` : ''}${ting.map((t) => tingPost(t)).join('')}</section>` : '';
        }).join('');
        $('#antall').textContent = `${n} ting`;
        aapneFraAdresse();
      });
      window.addEventListener('hashchange', aapneFraAdresse);
    },

    /* ------------------------------- Bruken ------------------------------- */
    bruk() {
      main.innerHTML = `<div class="wrap stack-l">
        <div class="sidehode"><span class="del-nr">Del 4</span><h1>Slik bruker du tingene</h1>
          <p class="ingress">Seks regler som gjelder alt dere gjør, og aktiviteter steg for steg. Velg trinn, finn fram tingene, og vis langsomt.</p></div>
        <section class="stack"><h2>Seks regler</h2><div class="regler">${D.regler.map((r) => `<div class="regel"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div>`).join('')}</div></section>
        <section class="stack"><h2>Aktivitetene</h2>
          ${chips('Trinn', 'trinn', D.trinn.map((t) => [t.id, `${t.nr} · ${t.alder.replace('rundt ', '')}`]))}
          ${chips('Spor', 'spor', D.spor.map((s) => [s.id, s.navn]))}
          <p class="antall" id="antall"></p>
        </section>
        <div id="liste" class="stack-l"></div></div>`;
      koblFilter((v) => {
        let n = 0;
        $('#liste').innerHTML = D.spor.filter((s) => !v.spor || s.id === v.spor).map((s) => {
          const akt = D.aktiviteter.filter((a) => a.spor === s.id && (!v.trinn || a.trinn.includes(v.trinn)));
          n += akt.length;
          return akt.length ? `<section class="stack"><div class="gruppe-tittel"><h2>${esc(s.navn)}</h2><small>${esc(s.kort)}</small></div>${akt.map((a) => aktPost(a)).join('')}</section>` : '';
        }).join('');
        $('#antall').textContent = `${n} aktiviteter`;
        aapneFraAdresse();
      });
      window.addEventListener('hashchange', aapneFraAdresse);
    },

    /* ------------------- Heftet: del 3 og 4 samlet, for papir ------------------- */
    hefte() {
      main.innerHTML = `<div class="wrap stack-l">
        <section class="forside-ark">${logo('oransje', 234, 110, 'logo-ark')}<span class="del-nr">Instruksjonshefte</span><h1>MatteGYM: tingene og hvordan du bruker dem</h1>
          <p class="ingress">Hva du kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert, og aktiviteter steg for steg for barn fra to år til skolestart.</p>
          <p class="ikke-utskrift"><button class="knapp hoved" id="skriv">Skriv ut heftet</button></p>${FJELL_BRED(5)}<span class="avsender-ark">${AVSENDER}</span></section>
        <section class="stack ny-side"><h2>Fire trinn</h2><div class="rute fire">${D.trinn.map((t) => `<div class="kort trinnkort stack"><div><span class="tnr">Trinn ${t.nr} · ${esc(t.alder)}</span><h3>${esc(t.navn)}</h3></div><p>${esc(t.kort)}</p>${ul(t.tegn)}<p><b>Videre når:</b> ${esc(t.videre)}</p></div>`).join('')}</div></section>
        <section class="stack"><h2>Seks regler for bruk av tingene</h2><div class="regler">${D.regler.map((r) => `<div class="regel"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div>`).join('')}</div></section>
        ${D.kilder.map((k) => `<section class="stack ny-side"><div class="gruppe-tittel"><h2>Tingene: ${esc(k.navn.toLowerCase())}</h2><small>${esc(k.kort)}</small></div>${k.merk ? `<div class="spec">${esc(k.merk)}</div>` : ''}${D.ting.filter((t) => t.kilde === k.id).map((t) => tingPost(t, true)).join('')}</section>`).join('')}
        ${D.spor.map((s) => `<section class="stack ny-side"><div class="gruppe-tittel"><h2>Aktiviteter: ${esc(s.navn.toLowerCase())}</h2><small>${esc(s.kort)}</small></div>${D.aktiviteter.filter((a) => a.spor === s.id).map((a) => aktPost(a, true)).join('')}</section>`).join('')}
      </div>`;
      const b = $('#skriv'); if (b) b.addEventListener('click', () => { try { window.print(); } catch (e) { /* ok */ } });
    },

    utskrift() { /* tegnes av js/ark.js */ },
  };

  ramme();
  if (SIDER[side]) SIDER[side]();
})();
