/* MatteGYM – meny, voksenmodus og avslutning av økter. */

(() => {
  'use strict';
  const { $, el, art, games, settings } = BB;

  // Rekkefølgen følger progresjonen: én til én og størrelse først, antall, så deling.
  const ORDER = ['enhver', 'storrelse', 'tell', 'halv', 'delelikt'];

  /* Veiledning til den voksne, per lek. */
  const GUIDE = {
    halv: {
      goal: 'At en hel kan deles i to like store deler, at hver del heter «en halv», og at to halve blir en hel igjen. De yngste opplever delingen og hører ordene. Forståelsen kommer for de fleste rundt fire–fem år.',
      words: ['hel', 'halv', 'halvparten', 'like mye', 'like store'],
      ask: ['«Fikk begge like mye?»', '«Hva skjer hvis Balder får begge bitene?»'],
      off: 'Del en banan, en brødskive eller et eple i to ved bordet, og si «nå får du halvparten». Legg bitene sammen igjen: «to halve blir en hel».',
    },
    enhver: {
      goal: 'Én-til-én-kobling: én ting til hver. Det er grunnlaget for å telle og for å sammenligne mengder. Siste runde har én for mye, så barnet møter «til overs» og «flere enn».',
      words: ['en til hver', 'like mange', 'flere', 'til overs', 'alle'],
      ask: ['«Har alle fått?»', '«Er det like mange gulrøtter som venner?»'],
      off: 'La barnet dekke bordet: én tallerken til hver, én kopp til hver. Spør «har vi like mange kopper som tallerkener?»',
    },
    tell: {
      goal: 'At tallordet forteller hvor mange det er. Hver ting telles høyt idet den legges på, og mengden får navn til slutt: «en, to, tre – tre epler». Antallet øker når barnet treffer, og går ned når det blir for mange.',
      words: ['hvor mange', 'en, to, tre', 'en til', 'for mange', 'akkurat så mange'],
      ask: ['«Hvor mange har Balder nå?»', '«Trenger han en til?»'],
      off: 'Be om et antall i hverdagen: «Kan du hente to skjeer?» Tell sammen, og si antallet til slutt: «en, to – to skjeer».',
    },
    storrelse: {
      goal: 'Å sammenligne og ordne etter størrelse: stor og liten, så stor, mellomstor og liten. Bare størrelsen skiller tingene fra hverandre.',
      words: ['stor', 'liten', 'størst', 'minst', 'mellomst', 'for stor', 'for liten', 'passer'],
      ask: ['«Hvem er størst?»', '«Er den for stor eller for liten?»'],
      off: 'Sorter sko, skjeer eller bamser etter størrelse. Fortell Gullhår og de tre bjørnene, og la barnet finne riktig skål til hver bjørn.',
    },
    delelikt: {
      goal: 'Rettferdig deling av en mengde: begge skal ha like mange. Blir det ulikt, ser og hører barnet forskjellen og kan flytte en over. Når begge har like mange, har hver fått halvparten.',
      words: ['dele likt', 'like mange', 'flere', 'færre', 'halvparten', 'rettferdig'],
      ask: ['«Ble det rettferdig?»', '«Hvem har flest?»', '«Hva kan vi gjøre så det blir likt?»'],
      off: 'Del klosser, bær eller kjeks mellom to: «en til deg, en til meg». Tell hver haug etterpå, og si «like mange».',
    },
  };

  const menu = $('#menu'), cards = $('#cards'), endEl = $('#end'), info = $('#info');
  let lastId = null, played = 0;

  /* ---------- Meny ---------- */
  function renderMenu() {
    cards.innerHTML = '';
    for (const id of ORDER) {
      const g = games[id];
      const b = el('button', 'card');
      b.dataset.id = id;
      b.setAttribute('aria-label', g.title);
      b.innerHTML = `<div class="pic">${art.card(id, settings.theme)}</div><div class="cap"><span>${g.title}</span><small>${g.age}</small></div>`;
      b.addEventListener('click', () => open(id));
      cards.append(b);
    }
    document.querySelectorAll('.theme-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === settings.theme)));
  }
  document.querySelectorAll('.theme-btn').forEach((b) => {
    b.innerHTML = b.dataset.theme === 'dyr' ? art.svg(art.bear()) : art.svg(art.car('#e3342f'));
    b.addEventListener('click', () => {
      settings.theme = b.dataset.theme; BB.save();
      BB.audio(); BB.sfx.pick();
      renderMenu();
    });
  });

  function open(id) {
    BB.audio(); BB.pickVoice();
    lastId = id;
    menu.classList.add('hidden'); endEl.classList.add('hidden');
    BB.start(games[id]);
  }
  function home() {
    BB.stop();
    endEl.classList.add('hidden'); info.classList.add('hidden');
    renderMenu();
    menu.classList.remove('hidden');
  }

  /* ---------- Slutten på en økt ---------- */
  BB.finish = () => {
    const id = lastId;
    BB.stop();
    played++;
    const lastebil = settings.theme === 'biler' && id !== 'halv';
    $('#endPic').classList.toggle('venner', !lastebil);          // fire venner trenger mer bredde enn én lastebil
    $('#endPic').innerHTML = lastebil
      ? `<svg viewBox="0 0 220 120">${art.nest(art.truckArt(), 0, 0, 220, 120)}</svg>`
      : `<svg viewBox="0 0 480 120">${['bear', 'cat', 'rabbit', 'dog'].map((k, i) => art.nest(art[k](), i * 120, 0, 120, 120)).join('')}</svg>`;
    $('#endTip').innerHTML = `<strong>Til den voksne:</strong> ${GUIDE[id].off}`;
    endEl.classList.remove('hidden');
    BB.sfx.fanfare(); BB.confetti();
    BB.say(played >= 3 ? 'Takk for hjelpen! Nå har vi lekt lenge. Skal vi finne noe å dele på ordentlig?' : 'Takk for hjelpen! Vil du leke en gang til?');
  };
  $('#endAgain').innerHTML = art.icon.again;
  $('#endHome').innerHTML = art.icon.home;
  $('#endAgain').addEventListener('click', () => open(lastId));
  $('#endHome').addEventListener('click', home);

  /* ---------- Voksenmodus ---------- */
  function showInfo(id) {
    BB.hush();
    const g = id && GUIDE[id];
    let h = '';
    if (g) {
      h += `<h1>${games[id].title} <span class="muted">· ${games[id].age}</span></h1>`;
      h += `<h2>Hva barnet øver på</h2><p>${g.goal}</p>`;
      h += `<h2>Ord å bruke høyt</h2><p>${g.words.map((w) => `«${w}»`).join(', ')}</p>`;
      h += `<h2>Spør, ikke forklar</h2><ul>${g.ask.map((a) => `<li>${a}</li>`).join('')}</ul>`;
      h += `<h2>Uten skjerm</h2><p>${g.off}</p>`;
    } else {
      h += `<h1>Til den voksne</h1>
        <p>MatteGYM er fem korte leker for barn fra to til fire år. De øver på det brøk og regning bygger på: å koble én til én, å vite hvor mange, å sammenligne størrelser, å dele likt, og å se at en hel kan bli to halve.</p>
        <h2>Slik får barnet mest ut av det</h2>
        <ul>
          <li><strong>Sitt sammen.</strong> Små barn lærer av skjermen når en voksen er med og snakker om det som skjer.</li>
          <li><strong>Bruk ordene høyt:</strong> «like mange», «flere», «halvparten», «en til hver», «størst».</li>
          <li><strong>Spør, ikke forklar:</strong> «Fikk begge like mye?» «Hvem har flest?»</li>
          <li><strong>Feil finnes ikke.</strong> Blir det galt, viser vennene hvorfor, og barnet prøver igjen.</li>
          <li><strong>Hold det kort.</strong> Én eller to leker er en fin økt. Hver lek slutter av seg selv etter noen runder.</li>
          <li><strong>Gjør det samme uten skjerm.</strong> Hver lek slutter med et forslag til noe dere kan gjøre ved bordet.</li>
        </ul>
        <h2>Figurene</h2>
        <p>Øverst i menyen kan barnet velge mellom dyr og mat eller biler. Matematikken er den samme. Figurene gir oppgaven mening, mens tingene som telles og deles er enkle og like, så det er antallet og størrelsen barnet ser.</p>
        <p class="muted">Replikkene er lest inn på forhånd. Mangler en lydfil, brukes enhetens norske talesyntese. Finnes det ingen norsk stemme, vises replikkene som tekst øverst, så du kan si dem selv.</p>`;
    }
    $('#infoBody').innerHTML = h;
    $('#subsToggle').checked = BB.subsOn();
    $('#tapToggle').checked = settings.tap;
    $('#infoClose').textContent = id ? 'Tilbake til leken' : 'Tilbake';
    info.classList.remove('hidden');
  }
  $('#homeBtn').innerHTML = art.icon.home;
  $('#homeBtn').addEventListener('click', home);
  $('#infoBtn').addEventListener('click', () => showInfo(BB.current ? BB.current.id : null));
  $('#menuInfo').addEventListener('click', () => showInfo(null));
  $('#infoClose').addEventListener('click', () => { info.classList.add('hidden'); BB.touch(); });
  $('#subsToggle').addEventListener('change', (e) => { settings.subs = e.target.checked ? 'on' : 'off'; BB.save(); });
  $('#tapToggle').addEventListener('change', (e) => { settings.tap = e.target.checked; BB.save(); });

  // Hindre at siden ruller eller zoomer mens barnet leker.
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  BB.fit();
  renderMenu();

  // Direkte til en lek med #halv, #enhver osv. (nyttig ved utprøving).
  const direct = (location.hash || '').replace('#', '');
  if (games[direct]) { lastId = direct; menu.classList.add('hidden'); BB.start(games[direct]); }
})();
