/* MatteGYM – del 3 og 4: tingene.
   Hva man kan bruke hjemmefra, skrive ut, kjøpe inn eller få produsert,
   og hvordan hver ting brukes best mulig.
   kilde: hjem | utskrift | kjop | produser */

window.BBS = window.BBS || {};

BBS.trinn = [
  { id: 't1', nr: 1, navn: 'Oppdage', alder: 'rundt 2–3 år',
    kort: 'Sortere, pare, en til hver. Stor og liten. En og to. Dele en ting mellom to.',
    tegn: ['Deler ut én til hver når du viser det', 'Peker ut den store og den lille', 'Henter én, og etter hvert to, når du ber om det', 'Sier tallramsa, men teller ikke ennå'],
    videre: 'Barnet henter to ting sikkert, og deler ut én til hver uten hjelp.' },
  { id: 't2', nr: 2, navn: 'Telle', alder: 'rundt 3–4 år',
    kort: 'Telle og vite hvor mange, opp til tre–fem. Flere og færre. Dele likt mellom to.',
    tegn: ['Teller ting ved å peke på én om gangen', 'Henter tre når du ber om tre', 'Ser hvem som har flest når forskjellen er tydelig', 'Deler ut «en til deg, en til meg»', 'Ordner tre ting etter størrelse med litt prøving'],
    videre: 'Barnet henter fire og fem ting sikkert, og sjekker selv om to hauger er like.' },
  { id: 't3', nr: 3, navn: 'Sette sammen', alder: 'rundt 4–5 år',
    kort: 'Mengder til ti. Fem er tre og to. Tallene 1–10. Hel og halv.',
    tegn: ['Ser to, tre og fire prikker uten å telle', 'Kjenner igjen de fleste tallene fra 1 til 10', 'Vet at en halv er én av to like deler', 'Fortsetter et enkelt mønster', 'Sammenligner lengder ved å legge ting inntil hverandre'],
    videre: 'Barnet teller ti ting sikkert, legger riktig tallkort til mengden, og deler en hel i to like deler selv.' },
  { id: 't4', nr: 4, navn: 'Regne', alder: 'rundt 5–6 år',
    kort: 'Legge til og ta bort med ting. Tallvenner til ti. Halv og kvart. Måle.',
    tegn: ['Løser «tre og to til» med ting eller fingre', 'Vet hvor mange som er gjemt når noen av fem er synlige', 'Deler likt mellom tre og fire', 'Vet at en halv er større enn en kvart av det samme', 'Måler med skjeer, skritt eller klosser og sier hvor mange'],
    videre: 'Barnet er klart for skolen. Fortsett med de samme tingene, og la skolen ta seg av tegnene.' },
];

BBS.spor = [
  { id: 'antall',    navn: 'Antall',            kort: 'Telle, vite hvor mange, sammenligne mengder' },
  { id: 'storrelse', navn: 'Størrelse og måling', kort: 'Stor og liten, lang og kort, full og tom' },
  { id: 'form',      navn: 'Form, rom og mønster', kort: 'Like og ulike, former, plass og rekkefølge' },
  { id: 'dele',      navn: 'Dele, del og hel',   kort: 'Dele likt, hel, halv og kvart' },
  { id: 'regne',     navn: 'Legge til og ta bort', kort: 'En til, til sammen, tallvenner' },
];

BBS.kilder = [
  { id: 'hjem',     navn: 'Bruk det du har',  kort: 'Ting de fleste har hjemme eller i barnehagen' },
  { id: 'utskrift', navn: 'Skriv ut',         kort: 'Ark du skriver ut og klipper til' },
  { id: 'kjop',     navn: 'Kjøp inn',         kort: 'Rimelige ting som er verdt å kjøpe' },
  { id: 'produser', navn: 'Få produsert',     kort: 'Forslag til et eget materiellsett',
    merk: 'Et materiellsett som barn skal bruke, regnes mest sannsynlig som leketøy etter leketøyforskriften. Den som får det produsert og gir det ut i eget navn, er da produsent, og har ansvar for sikkerhetsvurdering, teknisk dokumentasjon, samsvarserklæring og CE-merking. Dette gjelder også når settet deles ut gratis. Avklar med Direktoratet for samfunnssikkerhet og beredskap (DSB) før produksjon, og lag gjerne ett sett for 2–3 år og ett for 3–6 år, siden ting til barn under tre år har strengere krav. Dette er en orientering, ikke juridisk rådgivning.' },
];

/* Seks regler som gjelder alle tingene. */
BBS.regler = [
  { h: 'Ekte før bilde, bilde før tall', p: 'Start alltid med noe barnet kan holde. Bruk arkene når huset ikke har det dere trenger. Tall og tegn kommer sist, og legges ved siden av mengden.' },
  { h: 'Én vanske om gangen', p: 'Skal barnet se størrelse, skal tingene være like i alt annet enn størrelse. Skal det se antall, skal tingene være helt like. Da er det bare én ting å oppdage.' },
  { h: 'Vis først, la så barnet gjøre', p: 'Gjør aktiviteten selv, langsomt og med få ord. Gi så tingene til barnet. Det barnet gjør med hendene, er det som læres.' },
  { h: 'La tingene vise om det ble riktig', p: 'Velg oppsett som retter seg selv: akkurat nok kopper, en tallerken til hver, et lokk som bare passer én boks. Da trenger ikke du å si «feil».' },
  { h: 'Få ting framme, fast plass', p: 'To eller tre brett på en lav hylle. Alt som hører til en aktivitet, ligger på samme brett. Bytt ut ett i uka.' },
  { h: 'Trygt for alderen', p: 'Ingen smådeler under tre år: det som går gjennom en dorull, er for lite. Du bruker den skarpe kniven. Mat som kan sette seg fast, deles opp, og barnet sitter når det spiser. Spør om allergier. En voksen er alltid med.' },
];

BBS.ting = [
  /* ------------------------- Bruk det du har ------------------------- */
  { id: 'eple', navn: 'Eple, banan og kniv', kilde: 'hjem', trinn: ['t1', 't2', 't3', 't4'], spor: ['dele'],
    hva: 'En hel som blir to halve foran øynene på barnet, kan settes sammen igjen, og kan spises etterpå. De yngste opplever delingen og hører ordene. At en halv er én av to like store deler, forstår de fleste rundt fire–fem år.',
    skaff: 'Et eple, en pære eller en appelsin. En banan eller en skive brød til barnets egen kniv. Et skjærebrett.',
    bruk: [
      'Del midt på, slik at de to delene blir like store. Det er hele poenget med en halv.',
      'Sett delene sammen igjen før noen spiser: «To halve blir en hel.»',
      'Del også skjevt en gang, og spør om det ble rettferdig. Ulike deler er ikke halve.',
      'La barnet dele ut: en halv til deg og en halv til meg.',
      'Fra trinn 4: del de halve en gang til. «Fire like deler. Hver del er en kvart.»',
    ],
    trygt: 'Spør om allergier, og la barnet sitte når det spiser. Du deler eplet med skarp kniv. Barnet kan dele banan eller myk frukt med smørkniv eller barnekniv mens du sitter ved siden av. Skjær eple i tynne skiver eller riv det til barn under tre år, siden harde biter kan sette seg fast.',
    akt: ['eplet-i-to', 'hel-halv-kvart'] },

  { id: 'servise', navn: 'Tallerkener, kopper og skjeer', kilde: 'hjem', trinn: ['t1', 't2', 't3'], spor: ['antall', 'dele'],
    hva: 'Borddekking er én-til-én-kobling i ren form: én tallerken til hver person, én kopp til hver tallerken.',
    skaff: 'Plast- eller melamintallerkener som tåler å falle. To like tallerkener er også det dere trenger når noe skal deles likt.',
    bruk: [
      'Ha akkurat så mange som trengs de første gangene. Da går det opp.',
      'Legg senere fram én for mye eller én for lite. «Har vi nok? Hva mangler?»',
      'Si «en til hver» og «like mange» mens barnet dekker.',
      'Tell stolene først, og hent så koppene: da må barnet huske et antall.',
    ],
    akt: ['dekke-bordet', 'hent-to', 'gi-meg-tre', 'en-til-deg', 'mer-og-ingen'] },

  { id: 'stort-smatt', navn: 'Ting i tre størrelser', kilde: 'hjem', trinn: ['t1', 't2', 't3'], spor: ['storrelse'],
    hva: 'Tre skjeer, tre skåler, tre kasseroller med lokk, tre par sko. Samme slags ting i ulik størrelse lar barnet se nettopp størrelsen.',
    skaff: 'Let i kjøkkenskuffen og i gangen: teskje, spiseskje og sleiv. Målebeger i sett. Bokser som går inni hverandre. Familiens sko.',
    bruk: [
      'Begynn med to: en stor og en liten. Legg til den mellomste når det går lett.',
      'Tingene bør være like i form og farge, så bare størrelsen skiller dem.',
      'Bruk alle ordene: stor, liten, større, mindre, størst, minst, mellomst.',
      'Kasseroller med lokk retter seg selv: lokket passer bare på én.',
    ],
    akt: ['stor-og-liten', 'tre-bjorner', 'taarnet', 'lokk-paa-boks'] },

  { id: 'bokser', navn: 'Bokser med lokk', kilde: 'hjem', trinn: ['t1', 't2', 't3'], spor: ['storrelse', 'form'],
    hva: 'Tre bokser i ulik størrelse, hver med sitt lokk. Lokket passer bare på én boks, så barnet ser selv om det ble riktig. Lokk er også de enkleste runde og firkantede formene i huset.',
    skaff: 'Tre matbokser eller bokser fra kjøkkenskapet, av samme slag og i tydelig ulik størrelse. Velg lokk som er lette å legge eller trykke på. Syltetøyglass med skrulokk passer fra rundt fire år, ved bordet.',
    bruk: [
      'Begynn med to bokser, en stor og en liten. Legg til den mellomste når det går lett.',
      'Boksene bør være like i alt annet enn størrelse. Da er det bare størrelsen som skiller dem.',
      'Si «passer», «for stort» og «for lite» idet barnet prøver.',
      'La barnet ta av og sette på mange ganger. Det er øvingen.',
      'Fra trinn 2: bruk lokkene som forbilder for rund og firkant, og tegn rundt dem på et ark.',
    ],
    trygt: 'Bruk plast eller metall uten skarpe kanter til de yngste, ikke glass. Lokk som går gjennom en dorull, er for små for barn under tre år.',
    akt: ['lokk-paa-boks', 'formjakt', 'tegn-rundt'] },

  { id: 'sokker', navn: 'Sokker, votter og sko', kilde: 'hjem', trinn: ['t1', 't2'], spor: ['form', 'antall'],
    hva: 'Par er barnets første møte med «to som hører sammen». Klesvasken er en ferdig sorteringsoppgave.',
    skaff: 'En haug rene sokker i ulike farger og størrelser.',
    bruk: [
      'Start med tre par som er tydelig ulike.',
      'Si «to like» og «et par». «En til hver fot.»',
      'La barnet finne ut hvem som eier dem: de store til pappa, de små til barnet.',
    ],
    akt: ['sortere', 'finn-makkeren'] },

  { id: 'tellebrikker', navn: 'Tellebrikker: klosser, korker, knapper', kilde: 'hjem', trinn: ['t1', 't2', 't3', 't4'], spor: ['antall', 'regne', 'dele'],
    hva: 'Noe likt som kan telles, flyttes og deles ut. Dette er det viktigste materiellet i hele opplegget.',
    skaff: 'Store duploklosser, skjeer eller kopper for barn under tre år. Flaskekorker, klesklyper, knapper, bønner, tørket pasta og små steiner fra barnet er tre år. Ha minst tjue like.',
    bruk: [
      'Bruk helt like brikker. Ulike farger og fasonger tar oppmerksomheten bort fra antallet.',
      'Flytt én brikke for hvert tallord. Den som er telt, skyves til siden.',
      'Legg brikkene på rekke når dere teller, og i terningmønster når barnet skal se antallet uten å telle.',
      'To farger er nyttig fra trinn 3: tre røde og to blå er fem.',
    ],
    trygt: 'Barn under tre år skal ikke ha smådeler. Det gjelder også korker og tørket pasta. Tommelfingerregel: det som går gjennom en dorull, er for lite. Bruk store klosser, skjeer og kopper.',
    akt: ['hent-to', 'gi-meg-tre', 'eggekartongen', 'tall-og-mengde', 'en-til-deg', 'del-til-flere', 'halvparten-av-haugen', 'en-til', 'skjul-og-finn', 'tallvenner', 'butikken', 'mer-og-ingen', 'ti-og-noen', 'gjett-og-tell', 'regnefortellinger', 'tell-videre'] },

  { id: 'eggekartong', navn: 'Eggekartong', kilde: 'hjem', trinn: ['t3', 't4'], spor: ['antall', 'regne'],
    hva: 'En kartong til ti egg er en ferdig tiramme: to rader med fem. Den viser ti som fem og fem, og hvor mange som mangler.',
    skaff: 'En tom kartong til ti egg. Klipp av lokket. En kartong til seks kan brukes som seksramme for de yngste.',
    bruk: [
      'Fyll alltid øverste rad først, fra venstre. Da blir mønstrene de samme hver gang.',
      'Spør «hvor mange er det plass til?» før dere spør «hvor mange er det?».',
      'Sju ser ut som en full rad og to til. La barnet oppdage det.',
      'Bruk samme kartong til tallvenner: «Seks er fylt. Hvor mange tomme?»',
      'Fra trinn 4: to kartonger viser tallene over ti. En full kartong og tre til er tretten.',
    ],
    akt: ['eggekartongen', 'tallvenner', 'ti-og-noen', 'gjett-og-tell'] },

  { id: 'muffinsform', navn: 'Muffinsform og isbitbrett', kilde: 'hjem', trinn: ['t1', 't2'], spor: ['form', 'antall'],
    hva: 'Rom som skal fylles. Én ting i hvert rom er én-til-én-kobling, og hvert sitt slag i hvert rom er sortering.',
    skaff: 'Et muffinsbrett med seks eller tolv hull, eller et isbitbrett.',
    bruk: [
      'Én i hvert hull: barnet ser selv når det er fullt og når noe mangler.',
      'Sorter to slag først, så tre.',
      'Si «like» og «ulike», «her» og «der».',
    ],
    trygt: 'Bruk store ting til barn under tre år.',
    akt: ['sortere'] },

  { id: 'mugge', navn: 'Mugge, glass og vann', kilde: 'hjem', trinn: ['t1', 't2', 't3'], spor: ['storrelse'],
    hva: 'Å helle gir barnet full, halvfull og tom i hendene. Det er første møte med mengder som ikke kan telles, og med «halv» som et nivå.',
    skaff: 'En liten mugge barnet klarer å løfte, to like gjennomsiktige glass, et brett som tar søl, en klut. Havregryn kan brukes i stedet for vann. Ris bare til barn over tre år.',
    bruk: [
      'De yngste begynner med å øse med skje fra én skål til en annen. Å helle fra mugge kommer etterpå.',
      'To like glass gjør det mulig å sammenligne: «Like mye? Hvem har mest?»',
      'Sett en strikk rundt glasset på midten. «Hell til strikken. Nå er det halvfullt.»',
      'Fra trinn 3: hell det samme vannet over i et høyt, smalt glass. Snakk om det dere ser, uten å forklare.',
    ],
    akt: ['ose-og-helle', 'full-halv-tom'] },

  { id: 'trolldeig', navn: 'Trolldeig eller modelleire', kilde: 'hjem', trinn: ['t2', 't3'], spor: ['dele'],
    hva: 'En klump som kan deles, rulles og trykkes sammen igjen. Deig kan ikke telles, så barnet må sammenligne størrelsen på delene for å se om de er like.',
    skaff: 'Trolldeig: bland to kopper hvetemel og én kopp salt. Rør inn én kopp vann og en spiseskje matolje, og elt til deigen er jevn og ikke klisser. Den holder seg noen dager i en tett boks i kjøleskapet. Modelleire fra lekebutikken gjør samme nytte.',
    bruk: [
      'Bruk én farge. Da er det bare størrelsen som skiller delene.',
      'Del med hendene først. Smørkniv eller barnekniv kan komme senere.',
      'Rull delene til kuler eller pølser før dere sammenligner. Like former er lettere å sammenligne.',
      'Ble delene ulike, flytter dere litt fra den store til den lille, og sammenligner på nytt.',
      'Trykk delene sammen igjen til slutt: «En hel klump.»',
    ],
    trygt: 'Trolldeig inneholder så mye salt at den kan være farlig å spise, også i små mengder. Sitt ved siden av, bruk den ikke sammen med barn som putter ting i munnen, og oppbevar den utenfor rekkevidde for barn og dyr. Har barnet spist av deigen, ring Giftinformasjonen på 22 59 13 00. Deigen inneholder hvete: bruk modelleire hvis et barn har cøliaki eller hveteallergi.',
    akt: ['del-deigen'] },

  { id: 'papir', navn: 'Papir og saks', kilde: 'hjem', trinn: ['t2', 't3', 't4'], spor: ['dele', 'form'],
    hva: 'Et ark som brettes kant mot kant, blir to like deler. Barnet kan legge delene oppå hverandre og se at de er like store.',
    skaff: 'Vanlige ark, gjerne fargede. Barnesaks fra rundt fire år.',
    bruk: [
      'Brett kant mot kant og stryk hardt langs bretten.',
      'Åpne og tell delene. «To like deler. Hver del er en halv.»',
      'Brett en gang til: fire like deler, fire kvarte.',
      'Klipp langs bretten, og legg delene oppå hverandre for å sjekke at de er like.',
      'Papir er også til form og rom: klipp ut former, tegn rundt ting, og tegn et kart over rommet.',
    ],
    akt: ['brett-i-to', 'formjakt', 'puslespill', 'tegn-rundt', 'skattekart', 'speilbilde'] },

  { id: 'hyssing', navn: 'Hyssing, teip og skjeer å måle med', kilde: 'hjem', trinn: ['t3', 't4'], spor: ['storrelse', 'antall'],
    hva: 'Måling begynner med å sammenligne direkte, og fortsetter med å telle hvor mange like enheter som får plass.',
    skaff: 'En hyssingbit, malerteip til gulvet, og ti like skjeer, klosser eller klesklyper som måleenhet.',
    bruk: [
      'Sammenlign først direkte: legg to ting inntil hverandre med endene på linje.',
      'Mål med hyssing det som ikke kan flyttes: «Er døra bredere enn bordet?»',
      'Legg enhetene tett i tett uten mellomrom, og tell dem.',
      'Mål det samme med en større enhet. «Hvorfor ble det færre?»',
      'Teip en tallinje på gulvet, med like langt mellom stripene. Barnet tar ett hopp for hvert tall.',
    ],
    akt: ['hvor-mange-skjeer', 'tallstavene', 'hopp-paa-tallinja'] },

  { id: 'klosser', navn: 'Klosser', kilde: 'hjem', trinn: ['t1', 't2', 't3', 't4'], spor: ['storrelse', 'form', 'regne', 'antall'],
    hva: 'Tårn, rekker og mønstre. Like klosser som settes sammen i staver, viser at fire er én lengre enn tre.',
    skaff: 'Duplo eller treklosser. Minst tjue like, i to farger.',
    bruk: [
      'Bygg staver med én, to, tre klosser og legg dem som en trapp.',
      'Lag et mønster med to farger og la barnet fortsette.',
      'Bygg to tårn. «Hvilket er høyest? Hvor mange flere?»',
    ],
    akt: ['monsterrekka', 'en-til', 'taarnet', 'rydde-paa-plass', 'bygg-som-meg', 'trappemonster', 'telle-baklengs', 'regnefortellinger'] },

  { id: 'pappeske', navn: 'Pappeske og en bamse', kilde: 'hjem', trinn: ['t1', 't2', 't3'], spor: ['form'],
    hva: 'En eske bamsen får plass i, gir plassordene noe å handle om: oppi, oppå, under, bak, foran og ved siden av. Esker er også ryddekasser, og forsiden av en eske frokostblanding blir et puslespill.',
    skaff: 'En skoeske eller en annen pappeske uten stifter. En bamse eller dukke barnet kjenner. Ta vare på tomme esker fra frokostblanding.',
    bruk: [
      'Sitt på samme side som barnet. Da er bak og foran det samme for dere begge.',
      'Ett nytt ord om gangen. Begynn med oppi, oppå og under.',
      'La barnet flytte bamsen selv. Det er ikke nok å se på.',
      'Én eske til hvert slag gjør rydding til sortering. Fest et bilde av innholdet på esken.',
      'Klipp forsiden av en eske frokostblanding i to biter, senere i fire og seks.',
    ],
    trygt: 'Fjern stifter og løs plast fra esken. Barn under tre år får en bamse uten løse øyne eller knapper. Du klipper.',
    akt: ['oppi-under-bak', 'rydde-paa-plass', 'puslespill'] },

  { id: 'fingre', navn: 'Fingrene', kilde: 'hjem', trinn: ['t2', 't3', 't4'], spor: ['antall', 'regne'],
    hva: 'Ti tellebrikker barnet alltid har med seg. Fingermønstre lar barnet se og kjenne tall som deler av fem og ti.',
    skaff: 'Følger med.',
    bruk: [
      'Vis antall med fingrene alle på en gang, ikke én og én.',
      'Vis samme tall på flere måter: fire kan være to og to, eller tre og en.',
      '«Vis meg fem. Skjul to. Hvor mange ser du?»',
    ],
    akt: ['fingrene-mine', 'telle-baklengs'] },

  { id: 'natur', navn: 'Kongler, steiner og pinner', kilde: 'hjem', trinn: ['t1', 't2', 't3', 't4'], spor: ['antall', 'storrelse', 'dele', 'form'],
    hva: 'Alt som gjøres ved kjøkkenbordet, kan gjøres ute. Naturen har tellebrikker, lengder og ting å dele i store mengder.',
    skaff: 'Det dere finner på tur.',
    bruk: [
      'Samle, sortere og dele likt. Velg store kongler og pinner til de minste.',
      'Legg pinner fra kortest til lengst.',
      'Lag mønster: kongle, stein, kongle, stein.',
      'Tell trappetrinn, og steinene og stubbene dere går på: ett tallord for hvert steg.',
    ],
    trygt: 'Pass på småstein og bær med de minste.',
    akt: ['en-til-deg', 'monsterrekka', 'stor-og-liten', 'telle-i-trappa'] },

  /* ----------------------------- Skriv ut ----------------------------- */
  { id: 'vennene', navn: 'Vennene som bordfigurer', kilde: 'utskrift', ark: 'vennene', trinn: ['t1', 't2', 't3', 't4'], spor: ['dele', 'antall'],
    hva: 'Balder, Iver, Mille og Saga fra lekene, som fire figurer av papir som står på bordet. De gir delingen og tellingen en grunn: noen skal ha. Barnets egne kosedyr gjør samme nytte.',
    skaff: 'Skriv ut arket «Vennene» på tykt papir, eller lim det på kartong. Klipp ut de fire kortene, og brett hvert kort på den prikkete linja.',
    bruk: [
      'Vennene er de som får. De skal aldri telles selv. Det som telles, er like ting: klosser, korker eller eplebiter.',
      'Sett en venn ved hver tallerken, og la barnet dele ut: «En til Balder, en til Iver.»',
      'Bruk to venner med de yngste. Ta med alle fire når barnet deler og teller sikkert til to.',
      'La en venn be om et antall: «Saga vil ha tre.» Vent, og la barnet hente.',
    ],
    trygt: 'Figurene er av papir og tåler ikke å bli tygget på. Rydd dem bort etter leken hos de yngste. Du klipper.',
    akt: ['en-til-deg', 'gi-meg-tre'] },

  { id: 'tallbok', navn: 'Tallbok med få ting på hver side', kilde: 'utskrift', ark: 'tallbok', trinn: ['t1', 't2', 't3'], spor: ['antall'],
    hva: 'To små bøker med en fortelling: én med en, to og tre like ting på hver side, og én med fire, fem og seks. Å lese en slik bok sammen noen ganger i uka er noe av det som har best støtte i forskning for barn mellom to og fire år.',
    skaff: 'Skriv ut arket «Tallbok», klipp på midten og stift sammen. Dere kan også lage egne sider med klistremerker eller tegninger.',
    bruk: [
      'Velg boka som passer: en til tre for barn som ennå ikke henter tre sikkert, fire til seks for dem som gjør det.',
      'Les linja øverst, og pek så på én ting om gangen. Si antallet før og etter: «Tre jordbær. En, to, tre. Tre jordbær.»',
      'Ti minutter, fire ganger i uka i en måned ga framgang i forsøket boka bygger på.',
      'La barnet peke og telle selv når det vil. Ikke press.',
    ],
    akt: ['tallboka'] },

  { id: 'prikkekort', navn: 'Prikkekort', kilde: 'utskrift', ark: 'prikkekort', trinn: ['t2', 't3', 't4'], spor: ['antall', 'regne'],
    hva: 'Kort med én til seks prikker i terningmønster, og kort der fem er delt i to farger. De øver barnet i å se et antall uten å telle.',
    skaff: 'Skriv ut arket «Prikkekort» på tykt papir og klipp ut. To sett gir et spill.',
    bruk: [
      'Vis ett kort i to sekunder og snu det. «Hvor mange så du?»',
      'Start med en, to og tre. Legg til fire, fem og seks når det går lett.',
      'Spør «hvordan så du det?» fra trinn 3: «to og to» er et like godt svar som «fire».',
      'Legg tellebrikker i samme mønster som kortet.',
    ],
    akt: ['prikkekort-blunk', 'flest-vinner'] },

  { id: 'tallkort', navn: 'Tallkort', kilde: 'utskrift', ark: 'tallkort', trinn: ['t3', 't4'], spor: ['antall'],
    hva: 'Kort med tallene fra 0 til 10. Tallet er et tegn for en mengde, og skal alltid møte mengden det står for.',
    skaff: 'Skriv ut arket «Tallkort» og klipp ut. Vent til barnet teller sikkert til fem med ting.',
    bruk: [
      'Lær bort to eller tre tall om gangen med tre-trinns navnelek.',
      'Legg riktig antall brikker under hvert kort, to og to i rekke.',
      'La barnet følge tallet med to fingre i den retningen det skrives.',
      'Null: kortet som ikke får noen brikker. «Null er ingen.»',
    ],
    akt: ['tall-og-mengde', 'flest-vinner', 'hopp-paa-tallinja'] },

  { id: 'tiramme', navn: 'Femramme og tiramme', kilde: 'utskrift', ark: 'tiramme', trinn: ['t3', 't4'], spor: ['antall', 'regne'],
    hva: 'Fem ruter på rekke, og ti ruter i to rader. Rammene viser tall som «fem og noen til» og «ti uten noen».',
    skaff: 'Skriv ut arket «Femramme og tiramme». En eggekartong til ti gjør samme jobb.',
    bruk: [
      'Én brikke i hver rute, fra venstre, øverste rad først.',
      'Begynn med femramma. Gå til tiramma når fem sitter.',
      'Spør både «hvor mange?» og «hvor mange tomme?».',
    ],
    akt: ['eggekartongen', 'tallvenner', 'ti-og-noen'] },

  { id: 'tallsti', navn: 'Tallsti-spill', kilde: 'utskrift', ark: 'tallsti', trinn: ['t3', 't4'], spor: ['antall', 'regne'],
    hva: 'Et brettspill med ti like store ruter på rekke, nummerert fra 1 til 10. Spillet lærer barnet at tall ligger på rekke, og at større tall ligger lenger borte.',
    skaff: 'Skriv ut arket «Tallsti» med brett og snurreskive. Bruk to ulike knapper eller korker som spillebrikker, en binders og en blyant til snurreskiva.',
    bruk: [
      'Snurr. Flytt ett eller to steg.',
      'Si tallene i rutene høyt mens dere flytter: står brikken på 3 og du får 2, sier du «fire, fem».',
      'Ikke tell «en, to» på stegene. Det er tallene i rutene som skal sies.',
      'Fire eller fem korte spill fordelt på to uker gir mer enn ett langt.',
    ],
    akt: ['tallstien'] },

  { id: 'broksirkler', navn: 'Brøksirkler', kilde: 'utskrift', ark: 'broksirkler', trinn: ['t3', 't4'], spor: ['dele'],
    hva: 'Tre like store sirkler: en hel, en delt i to halve og en delt i fire kvarte. Enkle former uten pynt gjør at barnet ser delene.',
    skaff: 'Skriv ut arket «Brøksirkler», lim på kartong og klipp ut delene.',
    bruk: [
      'Bruk dem etter at dere har delt ekte mat mange ganger, ikke i stedet for.',
      'Legg delene oppå den hele: «To halve dekker en hel. Fire kvarte dekker en hel.»',
      'Legg en halv ved siden av en kvart. «Hvilken er størst?»',
      'Ikke skriv brøktegn. Ordene hel, halv og kvart er nok før skolen.',
    ],
    akt: ['hel-halv-kvart'] },

  { id: 'delematte', navn: 'Delematter', kilde: 'utskrift', ark: 'delematte', trinn: ['t2', 't3', 't4'], spor: ['dele'],
    hva: 'Ark med to, tre og fire tallerkener. De gir delingen en tydelig ramme: alt skal ut, og alle skal ha like mange.',
    skaff: 'Skriv ut arket «Delematter». Ekte tallerkener er like bra.',
    bruk: [
      'Sett en bamse eller dukke ved hver tallerken. Da har delingen en grunn.',
      'La barnet dele ut én om gangen, rundt og rundt.',
      'Tell hver tallerken etterpå, og si antallet: «to og to, like mange».',
      'Bruk helt like ting å dele.',
    ],
    akt: ['en-til-deg', 'del-til-flere', 'halvparten-av-haugen'] },

  { id: 'tallstaver', navn: 'Tallstaver av papir', kilde: 'utskrift', ark: 'tallstaver', trinn: ['t3', 't4'], spor: ['storrelse', 'antall', 'regne'],
    hva: 'Ti strimler fra én til ti ruter lange, med annenhver rute rød og blå. De viser tall som lengder: seks er én rute lengre enn fem.',
    skaff: 'Skriv ut arket «Tallstaver», lim på kartong og klipp ut. Stavene bygger på Montessoris tellestaver. I tre er de bedre fordi barnet kjenner lengden og tyngden, men papir viser det samme mønsteret.',
    bruk: [
      'Bygg trappa: kortest øverst, lengst nederst, alle kant i kant til venstre.',
      'Tell rutene med fingeren fra venstre.',
      'Legg to staver etter hverandre: «Tre og to blir like lang som fem.»',
    ],
    akt: ['tallstavene', 'tallvenner'] },

  { id: 'observasjonsark', navn: 'Observasjonsark', kilde: 'utskrift', ark: 'observasjon', trinn: ['t1', 't2', 't3', 't4'], spor: ['antall', 'storrelse', 'form', 'dele', 'regne'],
    hva: 'Ett ark med det du kan se etter på hvert trinn. Det er til deg, ikke til barnet.',
    skaff: 'Skriv ut arket «Dette ser jeg».',
    bruk: [
      'Skriv dato når du har sett noe to ganger, i to ulike situasjoner.',
      'Bruk det til å velge neste aktivitet, ikke til å sammenligne barn.',
      'Vis det gjerne til barnehagen eller til den som ellers er sammen med barnet.',
    ],
    akt: [] },

  /* ----------------------------- Kjøp inn ----------------------------- */
  { id: 'terninger', navn: 'Store terninger med prikker', kilde: 'kjop', trinn: ['t2', 't3', 't4'], spor: ['antall', 'regne'],
    hva: 'Terningmønstrene er de første tallbildene barn lærer å kjenne igjen på et blunk.',
    skaff: 'To store skumterninger eller treterninger med prikker, ikke tall. Finnes i leke- og bokhandler for rundt 50–150 kroner.',
    bruk: [
      'Trill og hent så mange: «Fire prikker. Hent fire klosser.»',
      'Dekk til sidene fire, fem og seks med teip for de yngste.',
      'To terninger fra trinn 4: «Tre og to. Hvor mange til sammen?»',
    ],
    akt: ['prikkekort-blunk', 'terningene'] },

  { id: 'barnekniv', navn: 'Barnekniv', kilde: 'kjop', trinn: ['t1', 't2', 't3', 't4'], spor: ['dele'],
    hva: 'En kniv med butt egg som skjærer myk mat. Den lar barnet dele selv, og det barnet deler selv, husker det.',
    skaff: 'Barnekniv i nylon eller tre, eller en bølgekutter med håndtak. En vanlig smørkniv fungerer også på banan. En eggedeler er et godt første redskap. Rundt 50–200 kroner.',
    bruk: [
      'Start med eggedeler på kokt potet eller banan. Gå videre til barnekniv på myk frukt.',
      'Vis grepet: én hånd holder maten, den andre skjærer. Fingrene på holdehånden krummes.',
      'Sitt ved siden av hele tiden.',
    ],
    trygt: 'Barnekniver er butte, men ikke ufarlige. Skarpe kniver bruker bare du.',
    akt: ['eplet-i-to', 'hel-halv-kvart'] },

  { id: 'kortstokk', navn: 'Vanlig kortstokk', kilde: 'kjop', trinn: ['t3', 't4'], spor: ['antall'],
    hva: 'Kortene fra ess til ti har både tall og riktig antall symboler. De egner seg til sammenligning.',
    skaff: 'En vanlig kortstokk. Ta ut bildekortene.',
    bruk: [
      'Spill «flest vinner»: begge snur ett kort, og den med flest tar begge.',
      'La barnet telle symbolene når dere er uenige.',
      'Start med kortene fra en til fem.',
    ],
    akt: ['flest-vinner'] },

  { id: 'vekt', navn: 'Skålvekt', kilde: 'kjop', trinn: ['t3', 't4'], spor: ['storrelse'],
    hva: 'To skåler som vipper. Barnet ser hva som er tyngst, og når to ting veier like mye.',
    skaff: 'En enkel skålvekt for barn, eller lag en av en kleshenger med to like poser. Rundt 150–300 kroner.',
    bruk: [
      'La barnet gjette først: «Hvilken tror du er tyngst?»',
      'Store ting er ikke alltid tyngst. Vei en stor svamp mot en liten stein.',
      'Fra trinn 4: «Hvor mange klosser veier like mye som eplet?»',
    ],
    akt: ['hvor-mange-skjeer'] },

  { id: 'stabletaarn', navn: 'Stablekopper eller esker i størrelser', kilde: 'kjop', trinn: ['t1', 't2', 't3'], spor: ['storrelse'],
    hva: 'Fem til ti kopper eller esker som blir jevnt mindre. De kan stables i tårn og settes inni hverandre, og begge deler krever riktig rekkefølge.',
    skaff: 'Et sett stablekopper for småbarn, rundt 100–200 kroner. Målebeger i sett og plastbokser som går inni hverandre gjør samme nytte.',
    bruk: [
      'Start med tre kopper som er tydelig ulike. Legg til flere etter hvert.',
      'Vis hvordan du leter: «Hvilken er størst av dem som er igjen?»',
      'Tårnet velter når rekkefølgen er feil. Det er hele rettingen.',
    ],
    akt: ['taarnet'] },

  /* --------------------------- Få produsert --------------------------- */
  { id: 'tallstenger-tre', navn: 'Tellestaver i tre', kilde: 'produser', trinn: ['t3', 't4'], spor: ['storrelse', 'antall', 'regne'],
    hva: 'Ti staver fra 10 til 100 cm, med røde og blå felt på 10 cm. Dette er tellestavene fra Montessori-pedagogikken. I tre kjenner barnet lengden med hele armen, og bærer «ti» med begge hender.',
    skaff: 'Kvadratisk list på 2,5 × 2,5 cm i bøk eller bjørk, kappet i ti lengder og lakkert i to farger. Et bordsett i halv størrelse, fra 5 til 50 cm, er billigere og får plass på et brett.',
    spec: 'Bøk eller bjørk, slipte kanter, maling og lakk som oppfyller kravene til leketøy. Den korteste staven må være for stor til å gå ned i smådelssylinderen (31,7 mm i diameter) hvis settet skal kunne brukes av barn under tre år.',
    bruk: [
      'Bær én stav om gangen med begge hender.',
      'Bygg trappa med røde ender på linje til venstre.',
      'Tell feltene ved å ta på hvert felt.',
      'Legg tallkort ved hver stav når trappa sitter.',
    ],
    akt: ['tallstavene', 'tallvenner'] },

  { id: 'broksett-tre', navn: 'Brøksirkler i tre', kilde: 'produser', trinn: ['t3', 't4'], spor: ['dele'],
    hva: 'Tre sirkler i hver sin ramme: hel, to halve og fire kvarte. Delene passer bare på plass når de ligger riktig.',
    skaff: 'Heltre, 8–10 mm, sirkel på 10 cm i en ramme på 14 × 14 cm med fingergrep i kanten. Én farge på alle delene.',
    spec: 'Heltre i stedet for kryssfiner, avrundede kanter, og ingen knotter: delene løftes ut med et fingergrep i rammen. Løse knotter er det som oftest gjør slike sett til smådeler.',
    bruk: [
      'La barnet ta ut og legge i delene som et puslespill først.',
      'Gi delene navn med tre-trinns navnelek: hel, halv, kvart.',
      'Bytt deler mellom rammene: «Går to kvarte i plassen til en halv?»',
    ],
    akt: ['hel-halv-kvart'] },

  { id: 'folekort', navn: 'Føletall', kilde: 'produser', trinn: ['t3', 't4'], spor: ['antall'],
    hva: 'Tallene 0 til 9 i ru overflate på glatte plater. Barnet følger tallet med to fingre og lærer formen med hånden før det skriver. Montessori kaller dem sandpapirtall.',
    skaff: 'Plater på 10 × 12 cm i 3 mm trefiber eller tykk kartong, med tall i finkornet sandpapir eller ru lakk. Kan lages hjemme med sandpapir og lim.',
    spec: 'Tallformer som i norsk skoleskrift. Startpunkt markert med en liten prikk. Avrundede hjørner.',
    bruk: [
      'Vis med to fingre, langsomt, i skriveretningen. Si navnet etterpå.',
      'Tre tall om gangen, med tre-trinns navnelek.',
      'Legg riktig antall brikker ved siden av.',
    ],
    akt: ['tall-og-mengde'] },

  { id: 'kortsett', navn: 'Trykte kort og spillbrett', kilde: 'produser', trinn: ['t2', 't3', 't4'], spor: ['antall', 'dele', 'regne'],
    hva: 'Prikkekort, tallkort, tiramme, tallsti og delematter i holdbar utgave, samlet i en eske sammen med aktivitetskortene.',
    skaff: 'Kortspilltjenester på nett trykker enkeltsett uten minstekvantum, fra rundt hundre kroner per kortstokk og langt mindre per stokk ved noen hundre. Spillfabrikker starter gjerne på 500–1000 sett. Kort i 300–350 grams kartong med matt laminat og runde hjørner, brett i 2 mm gråpapp. Innhent tilbud. Prisene her er omtrentlige.',
    spec: 'Samme motiver som arkene til utskrift. Kortstørrelse 9 × 9 cm for prikkekort og 7 × 10 cm for tallkort. Eske med skillerom per aktivitet.',
    bruk: [
      'Ta ut ett kortsett om gangen, og legg resten bort.',
      'Aktivitetskortet ligger i samme rom som tingene det beskriver.',
    ],
    akt: ['prikkekort-blunk', 'tall-og-mengde', 'tallstien', 'eggekartongen', 'en-til-deg'] },
];
