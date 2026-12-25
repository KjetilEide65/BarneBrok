/* MatteGYM – filmene som viser aktivitetene.
   Hver film hører til en aktivitet (samme id som i aktiviteter.js) og er et manus:
   ting på scenen, og steg med bildetekst, fortellerstemme og bevegelser.

   utsnitt: [x, y, bredde, høyde]  den delen av scenen som vises (16:9)
   ting:  [id, type, x, y, { s: størrelse, o: synlighet }]   scenen er 960 × 540
   steg:  { tekst: bildeteksten, si: det stemmen sier, gjor: [bevegelser] }
   bevegelser:
     ['baer', hvem, ting, x, y]   hånden henter tingen og bærer den dit
     ['pek', hvem, ting]          hånden peker på tingen
     ['bort', hvem]               hånden trekkes tilbake
     ['haand', hvem, x, y]        hånden flyttes
     ['flytt', ting, x, y]        tingen flytter seg selv
     ['vis', ting] ['skjul', ting] ['puls', ting] ['fjes', ting, 'happy'|'sad'|'neutral']
     ['pause', ms]  ['sammen', [..], [..]]  flere bevegelser samtidig
   hvem er 'voksen' eller 'barn'. */

window.BBS = window.BBS || {};

BBS.filmer = {
  'eplet-i-to': {
    utsnitt: [150, 150, 660, 371],
    ting: [
      ['t1', 'tallerken', 280, 440], ['t2', 'tallerken', 680, 440],
      ['eple', 'eple', 480, 330], ['hv', 'halvV', 452, 330, { o: 0 }], ['hh', 'halvH', 508, 330, { o: 0 }],
      ['kniv', 'kniv', 480, 170, { o: 0 }],
    ],
    steg: [
      { tekst: 'Hold eplet fram. «Et helt eple.»', si: 'Hold eplet fram, og si: Et helt eple.',
        gjor: [['baer', 'voksen', 'eple', 480, 250], ['pause', 900], ['baer', 'voksen', 'eple', 480, 330], ['bort', 'voksen']] },
      { tekst: 'Del det midt på. «Halv. Og halv.»', si: 'Del eplet midt på, så delene blir like store. Si: Halv. Og halv.',
        gjor: [['vis', 'kniv'], ['flytt', 'kniv', 480, 320, 450], ['sammen', ['skjul', 'eple'], ['vis', 'hv'], ['vis', 'hh'], ['skjul', 'kniv']],
          ['sammen', ['flytt', 'hv', 410, 330], ['flytt', 'hh', 550, 330]], ['puls', 'hv'], ['puls', 'hh']] },
      { tekst: 'Sett delene sammen. «Helt.» Ta dem fra hverandre. «To halve.»', si: 'Sett delene sammen igjen, og si: Helt. Ta dem fra hverandre, og si: To halve.',
        gjor: [['sammen', ['flytt', 'hv', 452, 330], ['flytt', 'hh', 508, 330]], ['pause', 1100], ['sammen', ['flytt', 'hv', 410, 330], ['flytt', 'hh', 550, 330]], ['pause', 500]] },
      { tekst: 'La barnet gjøre det samme.', si: 'La barnet gjøre det samme. Vent, og hjelp så lite som mulig.',
        gjor: [['haand', 'barn', 430, 390], ['sammen', ['flytt', 'hv', 452, 330], ['flytt', 'hh', 508, 330], ['haand', 'barn', 470, 380]], ['pause', 900],
          ['sammen', ['flytt', 'hv', 410, 330], ['flytt', 'hh', 550, 330], ['haand', 'barn', 420, 390]], ['pause', 400]] },
      { tekst: '«En halv til deg, og en halv til meg.»', si: 'Del ut til slutt. Si: En halv til deg, og en halv til meg.',
        gjor: [['baer', 'barn', 'hv', 280, 405], ['baer', 'voksen', 'hh', 680, 405], ['sammen', ['bort', 'barn'], ['bort', 'voksen']]] },
      { tekst: 'Spør: «Fikk vi like mye?»', si: 'Spør: Fikk vi like mye? Og vent på svaret.', gjor: [['puls', 'hv'], ['puls', 'hh'], ['pause', 600]] },
    ],
  },

  'en-til-deg': {
    utsnitt: [130, 150, 700, 394],
    ting: [
      ['saga', 'hund', 280, 250], ['mille', 'katt', 680, 250],
      ['t1', 'tallerken', 280, 420, { s: 1.15 }], ['t2', 'tallerken', 680, 420, { s: 1.15 }],
      ['k1', 'kloss', 430, 450], ['k2', 'kloss', 480, 450], ['k3', 'kloss', 530, 450],
      ['k4', 'kloss', 430, 500], ['k5', 'kloss', 480, 500], ['k6', 'kloss', 530, 500],
    ],
    steg: [
      { tekst: 'Saga og Mille ved hver sin tallerken, og seks like klosser.', si: 'Sett et kosedyr ved hver tallerken, og legg fram seks like klosser. Her er det Saga og Mille. Si: De vil ha like mange.',
        gjor: [['puls', 'saga'], ['puls', 'mille'], ['pause', 600]] },
      { tekst: 'Vis de to første. «En til deg. En til deg.»', si: 'Vis de to første selv. En til deg. En til deg.',
        gjor: [['baer', 'voksen', 'k3', 230, 410], ['baer', 'voksen', 'k6', 630, 410], ['bort', 'voksen']] },
      { tekst: 'La barnet dele ut resten.', si: 'La så barnet dele ut resten. Ikke hjelp.',
        gjor: [['baer', 'barn', 'k1', 280, 410], ['baer', 'barn', 'k2', 680, 410], ['baer', 'barn', 'k4', 330, 410], ['baer', 'barn', 'k5', 730, 410], ['bort', 'barn']] },
      { tekst: 'Tell hver tallerken sammen. «En, to, tre. En, to, tre.»', si: 'Tell hver tallerken sammen. Pek på én om gangen. En, to, tre. En, to, tre.',
        gjor: [['pause', 2300], ['pek', 'voksen', 'k3'], ['pek', 'voksen', 'k1'], ['pek', 'voksen', 'k4'], ['pause', 250], ['pek', 'voksen', 'k6'], ['pek', 'voksen', 'k2'], ['pek', 'voksen', 'k5'], ['bort', 'voksen']] },
      { tekst: '«Tre og tre. Like mange.» Spør: «Ble det rettferdig?»', si: 'Si til slutt: Tre og tre. Like mange. Og spør: Ble det rettferdig?',
        gjor: [['sammen', ['fjes', 'saga', 'happy'], ['fjes', 'mille', 'happy']], ['puls', 't1'], ['puls', 't2'], ['pause', 500]] },
    ],
  },

  'gi-meg-tre': {
    utsnitt: [200, 140, 720, 405],
    ting: [
      ['balder', 'bamse', 400, 240], ['t1', 'tallerken', 400, 420, { s: 1.5 }],
      ['bolle', 'bolle', 780, 450],
      ['k1', 'kloss', 745, 425], ['k2', 'kloss', 790, 418], ['k3', 'kloss', 830, 428], ['k4', 'kloss', 765, 392], ['k5', 'kloss', 812, 390],
    ],
    steg: [
      { tekst: '«Balder er sulten. Han vil ha tre.»', si: 'Sett et kosedyr ved tallerkenen. Her er det Balder. Si: Balder er sulten. Han vil ha tre.',
        gjor: [['puls', 'balder'], ['pause', 700]] },
      { tekst: 'La barnet legge på tallerkenen. Ikke hjelp.', si: 'La barnet legge på tallerkenen. Ikke hjelp, og ikke tell for barnet.',
        gjor: [['baer', 'barn', 'k4', 330, 408], ['baer', 'barn', 'k5', 385, 408], ['baer', 'barn', 'k2', 440, 408], ['baer', 'barn', 'k1', 495, 408], ['bort', 'barn']] },
      { tekst: 'For mange? Si det du ser. «Nå har han fire. Han ville ha tre.»', si: 'Ble det for mange, sier du bare det du ser. Nå har han fire. Han ville ha tre. Og så venter du.',
        gjor: [['pause', 4200], ['baer', 'barn', 'k1', 745, 425], ['bort', 'barn']] },
      { tekst: 'Pek og tell sammen. «En, to, tre. Tre til Balder.»', si: 'Pek og tell sammen når barnet er ferdig. En, to, tre. Tre til Balder.',
        gjor: [['pause', 2500], ['pek', 'voksen', 'k4'], ['pek', 'voksen', 'k5'], ['pek', 'voksen', 'k2'], ['bort', 'voksen'], ['fjes', 'balder', 'happy']] },
      { tekst: 'Det høyeste antallet barnet treffer to ganger, kan det.', si: 'Det høyeste antallet barnet treffer to ganger, kan det. Neste tall er det dere jobber med.',
        gjor: [['puls', 'balder'], ['pause', 600]] },
    ],
  },

  'tre-bjorner': {
    utsnitt: [80, 112, 760, 428],
    ting: [
      ['stor', 'bamse', 220, 228, { s: 1.25 }], ['mellom', 'bamse', 500, 250, { s: 0.95 }], ['liten', 'bamse', 740, 272, { s: 0.68 }],
      ['sStor', 'skaal', 740, 480, { s: 1.2 }], ['sMellom', 'skaal', 240, 486, { s: 0.9 }], ['sLiten', 'skaal', 500, 492, { s: 0.62 }],
    ],
    steg: [
      { tekst: 'Bamsene på rekke, størst til venstre. «Tre bjørner skal ha grøt.»', si: 'Sett bamsene på rekke, med den største til venstre. Si: Tre bjørner skal ha grøt.',
        gjor: [['puls', 'stor'], ['puls', 'mellom'], ['puls', 'liten'], ['pause', 400]] },
      { tekst: '«Hvilken skål skal store bjørn ha?» La barnet dele ut.', si: 'Spør: Hvilken skål skal store bjørn ha? La barnet dele ut.',
        gjor: [['pause', 1500], ['baer', 'barn', 'sStor', 220, 400], ['baer', 'barn', 'sLiten', 500, 404], ['baer', 'barn', 'sMellom', 740, 402], ['bort', 'barn']] },
      { tekst: 'Byttet om? Si det du ser. «Lille bjørn fikk en ganske stor skål.»', si: 'Ble noe byttet om, sier du det du ser. Lille bjørn fikk en ganske stor skål. Ikke rett. Vent.',
        gjor: [['fjes', 'liten', 'sad'], ['puls', 'sMellom'], ['pause', 4200], ['baer', 'barn', 'sMellom', 620, 486], ['baer', 'barn', 'sLiten', 740, 404], ['baer', 'barn', 'sMellom', 500, 402], ['bort', 'barn'], ['fjes', 'liten', 'neutral']] },
      { tekst: '«Størst, mellomst og minst. Alle fikk en som passer.»', si: 'Sett ord på det til slutt. Størst, mellomst og minst. Alle fikk en som passer.',
        gjor: [['sammen', ['fjes', 'stor', 'happy'], ['fjes', 'mellom', 'happy'], ['fjes', 'liten', 'happy']], ['puls', 'sStor'], ['puls', 'sMellom'], ['puls', 'sLiten']] },
    ],
  },
};
