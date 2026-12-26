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
    ['ting.html', '3 Tingene', 'ting'], ['bruk.html', '4 Bruken', 'bruk'], ['vennene.html', 'Vennene', 'vennene'], ['film.html', 'Filmer', 'film'], ['utskrift.html', 'Utskrift', 'utskrift'],
  ];
  const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M15 9C10 5 3 9 3.5 17S10 29 15 27Z" fill="#cf3830"/><path d="M17 9c5-4 12 0 11.500 8S22 29 17 27Z" fill="#cf3830"/><path d="M15 12c-4-2-8 1-7.800 6s4 8 7.800 7Z" fill="#fff3c4"/><path d="M17 12c4-2 8 1 7.800 6s-4 8-7.800 7Z" fill="#fff3c4"/><path d="M16 8c.400-3 1.500-4.500 3-5.500" stroke="#5b3a1e" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

  /* ---------- Felles ramme ---------- */
  function ramme() {
    const t = document.createElement('header');
    t.className = 'topp';
    t.innerHTML = `<div class="wrap"><a class="merke" href="index.html">${LOGO}MatteGYM</a><nav class="meny" aria-label="Deler">${
      NAV.map(([href, navn, id]) => `<a href="${href}"${id === side ? ' aria-current="page"' : ''}>${navn}</a>`).join('')}</nav></div>`;
    document.body.prepend(t);
    const f = document.createElement('footer');
    f.className = 'fot';
    f.innerHTML = `<div class="wrap"><span>MatteGYM. Tall, mengder og deling fra to år til skolestart.</span><span><a href="hefte.html">Hele heftet på ett sted</a> · <a href="forskning.html">Forskningen bak</a></span></div>`;
    document.body.append(f);
  }

  const trinnLapp = (id) => { const t = by(D.trinn, id); return `<span class="merkelapp trinn">Trinn ${t.nr}</span>`; };
  const kildeLapp = (id) => `<span class="merkelapp ${id}">${esc(by(D.kilder, id).navn)}</span>`;
  const sporLapp = (id) => `<span class="merkelapp">${esc(by(D.spor, id).navn)}</span>`;
  const ul = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const ol = (a) => `<ol>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const blokk = (tittel, inn) => `<div class="blokk"><h4>${tittel}</h4>${inn}</div>`;

  /* ---------- Vennene og Eplehagen ---------- */
  const fjes = (v) => (art && art[v.tegning] ? `<span class="fjes figur" aria-hidden="true">${art.svg(art[v.tegning]())}</span>` : '');
  // Merkelapp på et spor: hvilken venn som hører til der.
  const venneLapp = (sporId, lenke = true) => {
    const vs = D.vennespor && D.vennespor[sporId]; if (!vs) return '';
    const v = by(D.vennene, vs[0]);
    return lenke ? `<a class="vennelapp" href="vennene.html#${v.id}">${fjes(v)}${esc(vs[1])}</a>` : `<span class="vennelapp">${fjes(v)}${esc(vs[1])}</span>`;
  };
  const stedKort = (st) => {
    const v = by(D.vennene, st.venn);
    return `<div class="kort sted stack" id="${st.id}"><div class="sted-hode">${fjes(v)}<div><h3>${esc(st.navn)}</h3><span class="slag">${esc(v.navn)} ${esc(v.gjor)}</span></div></div>
      <p>${esc(st.tekst)}</p><p class="hjemme"><b>Hjemme hos dere:</b> ${esc(st.hjemme)}</p></div>`;
  };
  const venneKort = (v, lenker = true) => {
    const akt = v.akt.map((id) => by(D.aktiviteter, id)).filter(Boolean);
    return `<article class="kort venn" id="${v.id}">
      <div class="venn-bilde figur" style="background:${v.farge}" aria-hidden="true">${art ? art.svg(art[v.tegning]()) : ''}</div>
      <div class="stack">
        <div><h3>${esc(v.navn)}</h3><span class="slag">${esc(v.slag)} · ${esc(v.gjor)}</span></div>
        <p>${esc(v.hvem)}</p>
        <div class="merker">${v.matte.map((m) => `<span class="merkelapp">${esc(m)}</span>`).join('')}</div>
        <div class="hjelp"><b>Her trenger ${esc(v.navn)} hjelp.</b> ${esc(v.hjelp)}<br><span class="spill">${esc(v.spill)}</span></div>
        ${lenker ? `<div class="lenker"><span>Med ekte ting:</span> ${akt.map((a) => `<a href="bruk.html#${a.id}">${esc(a.navn)}</a>`).join('')}</div>
        <div class="lenker"><span>På skjerm:</span> ${v.leker.map((l) => `<a href="lek.html">${esc(LEKER[l])}</a>`).join('')}</div>`
        : `<p class="liten"><b>Aktiviteter:</b> ${akt.map((a) => esc(a.navn)).join(', ')}</p>`}
      </div></article>`;
  };
  const venneRegler = () => `<div class="regler to">${D.venneregler.map((r) => `<div class="regel"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div>`).join('')}</div>`;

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
      // Et epletre, og bildet av den ekte Saga. Hun er modell for hunden i Eplehagen.
      const eple = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e3342f"/><circle cx="${x - r * 0.33}" cy="${y - r * 0.33}" r="${r * 0.3}" fill="#ff9a92"/>`;
      const bilde = art ? `<svg viewBox="0 0 440 320" role="img" aria-label="Et epletre med røde epler. Ved siden av er et bilde av Saga, en brun labrador.">
          <defs><linearGradient id="fs-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eef8ff"/></linearGradient>
            <clipPath id="fs-rund"><circle cx="320" cy="176" r="84"/></clipPath></defs>
          <rect width="440" height="320" fill="url(#fs-himmel)"/>
          <circle cx="388" cy="46" r="24" fill="#ffd95a"/>
          <g fill="#fff" opacity=".85"><ellipse cx="282" cy="40" rx="34" ry="11"/><ellipse cx="306" cy="31" rx="22" ry="10"/></g>
          <path d="M0 236 Q110 214 220 226 T440 218 V320 H0Z" fill="#c4e6ad"/>
          <path d="M0 276 Q150 256 300 268 T440 262 V320 H0Z" fill="#aad88f"/>
          ${art.nest(art.epletre(), 0, 12, 270, 288)}
          ${eple(206, 292)}${eple(42, 286, 8)}${eple(232, 304, 7)}
          <circle cx="320" cy="176" r="91" fill="#fff"/>
          <image href="bilder/saga.jpg" x="236" y="92" width="168" height="168" preserveAspectRatio="xMidYMid slice" clip-path="url(#fs-rund)"/>
          <rect x="282" y="252" width="76" height="32" rx="16" fill="#fff"/>
          <text x="320" y="274" text-anchor="middle" font-weight="800" font-size="18" fill="#17324a">Saga</text>
        </svg>` : '';
      main.innerHTML = `<div class="wrap stack-l">
        <section class="hero">
          <div class="stack">
            <h1>Tall, mengder og deling for de minste</h1>
            <p class="ingress">Et opplegg for deg som vil lære bort matematikk til barn fra to år til skolestart. Med ekte ting fra huset, samtale, og litt skjerm sammen.</p>
            <div class="merker"><a class="knapp hoved" href="mentor.html">Start med mentorkurset</a><a class="knapp" href="bruk.html">Se aktivitetene</a></div>
          </div>
          <figure class="hero-bilde">${bilde}<figcaption><b>Saga er en tolmodig venn som lytter når du leser og er i MatteGYM.</b> Hun finnes på ordentlig, og er modell for hunden i Eplehagen.</figcaption></figure>
        </section>

        ${D.vennene ? `<section class="stack">
          <div class="gruppe-tittel"><h2>Vennene i Eplehagen</h2><small>De som får det barnet teller og deler</small></div>
          <div class="eplehage-rad">
            ${art ? `<a class="eplehagen figur" href="vennene.html" aria-label="Eplehagen: et lite hus med kjøkkenbord og hylle, en sti med ti heller, og en hage med epletrær.">${art.svg(art.eplehagen())}</a>` : ''}
            <ul class="roller">${D.vennene.map((v) => `<li><a href="vennene.html#${v.id}">${fjes(v)}<span><b>${esc(v.navn)} ${esc(v.gjor)}</b><small>${esc(v.hvor)}</small></span></a></li>`).join('')}</ul>
          </div>
          <p>Fire faste venner i lekene, filmene og tallbøkene. Hver av dem har sitt sted i Eplehagen, og én ting barnet kan hjelpe til med. <a href="vennene.html">Møt vennene</a></p>
        </section>` : ''}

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
          return akt.length ? `<section class="stack"><div class="gruppe-tittel"><h2>${esc(s.navn)}</h2><small>${esc(s.kort)}</small>${venneLapp(s.id)}</div>${akt.map((a) => aktPost(a)).join('')}</section>` : '';
        }).join('');
        $('#antall').textContent = `${n} aktiviteter`;
        aapneFraAdresse();
      });
      window.addEventListener('hashchange', aapneFraAdresse);
    },

    /* ------------------- Heftet: del 3 og 4 samlet, for papir ------------------- */
    hefte() {
      main.innerHTML = `<div class="wrap stack-l">
        <section class="forside-ark"><span class="del-nr">Instruksjonshefte</span><h1>MatteGYM: tingene og hvordan du bruker dem</h1>
          <p class="ingress">Hva du kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert, og aktiviteter steg for steg for barn fra to år til skolestart.</p>
          <p class="ikke-utskrift"><button class="knapp hoved" id="skriv">Skriv ut heftet</button></p></section>
        <section class="stack ny-side"><h2>Fire trinn</h2><div class="rute fire">${D.trinn.map((t) => `<div class="kort trinnkort stack"><div><span class="tnr">Trinn ${t.nr} · ${esc(t.alder)}</span><h3>${esc(t.navn)}</h3></div><p>${esc(t.kort)}</p>${ul(t.tegn)}<p><b>Videre når:</b> ${esc(t.videre)}</p></div>`).join('')}</div></section>
        <section class="stack"><h2>Seks regler for bruk av tingene</h2><div class="regler">${D.regler.map((r) => `<div class="regel"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div>`).join('')}</div></section>
        ${D.vennene ? `<section class="stack ny-side"><h2>Vennene i Eplehagen</h2>
          <p>Fire faste venner i lekene, filmene og tallbøkene. De gir tellingen og delingen en grunn: noen skal ha, og noen trenger hjelp. Hver venn har sitt sted i Eplehagen, og det samme stedet finnes hjemme hos dere.</p>
          ${art ? `<figure class="eplehagen figur">${art.svg(art.eplehagen())}<figcaption>Balder ved kjøkkenbordet, Mille ved hylla, Iver på stien med ti heller og Saga i hagen.</figcaption></figure>` : ''}
          <div class="venner">${D.eplehagen.map(stedKort).join('')}</div></section>
        <section class="stack ny-side"><h2>De fire vennene</h2><div class="venner">${D.vennene.map((v) => venneKort(v, false)).join('')}</div>
          <div class="kort stack regelliste"><h3>Fire regler for vennene</h3><ul>${D.venneregler.map((r) => `<li><b>${esc(r.h)}.</b> ${esc(r.p)}</li>`).join('')}</ul></div></section>` : ''}
        ${D.kilder.map((k) => `<section class="stack ny-side"><div class="gruppe-tittel"><h2>Tingene: ${esc(k.navn.toLowerCase())}</h2><small>${esc(k.kort)}</small></div>${k.merk ? `<div class="spec">${esc(k.merk)}</div>` : ''}${D.ting.filter((t) => t.kilde === k.id).map((t) => tingPost(t, true)).join('')}</section>`).join('')}
        ${D.spor.map((s) => `<section class="stack ny-side"><div class="gruppe-tittel"><h2>Aktiviteter: ${esc(s.navn.toLowerCase())}</h2><small>${esc(s.kort)}</small>${venneLapp(s.id, false)}</div>${D.aktiviteter.filter((a) => a.spor === s.id).map((a) => aktPost(a, true)).join('')}</section>`).join('')}
      </div>`;
      const b = $('#skriv'); if (b) b.addEventListener('click', () => { try { window.print(); } catch (e) { /* ok */ } });
    },

    /* ------------------------------ Vennene ------------------------------ */
    vennene() {
      main.innerHTML = `<div class="wrap stack-l">
        <div class="sidehode"><span class="del-nr">Vennene</span><h1>Vennene i Eplehagen</h1>
          <p class="ingress">Fire venner i et lite hus med eplehage. De gir tellingen og delingen en grunn: noen skal ha, og noen trenger hjelp. Hjelperen er barnet.</p></div>
        ${art ? `<figure class="eplehagen figur">${art.svg(art.eplehagen())}
          <figcaption>Balder ved kjøkkenbordet, Mille ved hylla, Iver på stien med ti heller og Saga i hagen.</figcaption></figure>` : ''}
        <section class="stack"><div class="gruppe-tittel"><h2>Fire faste steder</h2><small>Hvert sted finnes hjemme hos dere også</small></div>
          <div class="venner">${D.eplehagen.map(stedKort).join('')}</div></section>
        <section class="stack"><div class="gruppe-tittel"><h2>De fire vennene</h2><small>Hva de liker, og hva de trenger hjelp til</small></div>
          <div class="venner">${D.vennene.map((v) => venneKort(v)).join('')}</div></section>
        <section class="stack"><h2>Slik presenterer du vennene</h2>
          <blockquote class="les-hoyt">«${esc(D.venneintro)}»</blockquote>
          <p class="liten">Si det med dine egne ord, og vis fram én venn om gangen. Barnets egne kosedyr kan spille rollene. Da heter de det barnet vil.</p></section>
        <section class="stack"><h2>Fire regler for vennene</h2>${venneRegler()}</section>
        <section class="stack"><h2>Ut av skjermen</h2>
          <div class="rute">
            <div class="kort stack"><h3>Bordfigurer</h3><p>Skriv ut de fire vennene, klipp og brett. Da kan de sitte ved kjøkkenbordet deres.</p><p><a href="utskrift.html#vennene">Arket «Vennene»</a></p></div>
            <div class="kort stack"><h3>Tallbøkene</h3><p>«Balder og Iver pakker sekken» og «Mille har fest» har få, like ting på hver side.</p><p><a href="utskrift.html#tallbok">Arket «Tallbok»</a></p></div>
            <div class="kort stack"><h3>Lekene og filmene</h3><p>Vennene er de som får i lekene på skjerm, og i filmene som viser aktivitetene.</p><p><a href="lek.html">Barnets lek</a> · <a href="film.html">Filmer</a></p></div>
          </div></section>
      </div>`;
      // Lenker hit peker på en venn eller et sted. Siden tegnes etter at adressen er lest, så vi blar dit selv.
      const til = document.getElementById(decodeURIComponent((location.hash || '').slice(1)));
      if (til) til.scrollIntoView({ block: 'start' });
    },

    utskrift() { /* tegnes av js/ark.js */ },
  };

  ramme();
  if (SIDER[side]) SIDER[side]();
})();
