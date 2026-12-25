/* MatteGYM – del 1: mentorkurset.
   Åtte korte moduler som lærer den voksne å være lærer for de minste.
   Hver modul har en kort forklaring, konkrete grep, én ting å prøve i dag
   og to situasjoner å tenke gjennom. */

window.BBS = window.BBS || {};

BBS.kurs = [
  {
    id: 'm1',
    navn: 'Slik lærer små barn matematikk',
    min: 6,
    ingress: 'Små barn lærer matematikk med hendene, i samtale med en voksen de er trygge på. Regnearket kommer mange år senere.',
    deler: [
      { h: 'Hendene først', p: 'Et barn på to, tre og fire år forstår det som kan løftes, flyttes, deles og settes sammen igjen. Et eple som blir to halve sier mer enn et bilde av en halv, og et bilde sier mer enn tegnet ½. Hovedregelen er: først ekte ting, så bilder av tingene, til slutt tall og tegn. Hopper vi over det første trinnet, lærer barnet ord uten innhold.' },
      { h: 'Å telle er ikke det samme som å vite hvor mange', p: 'Mange toåringer kan si «en, to, tre, fire, fem» som en regle. Det betyr ikke at de vet hva «tre» er. Barn lærer tallordene ett om gangen: først hva «en» betyr, måneder senere «to», så «tre». Først etter det går det opp for dem at det siste tallet de sier når de teller, forteller hvor mange det er. Fra ramse til forståelse tar det ofte mer enn et år.' },
      { h: 'Barn er svært forskjellige', p: 'En treåring kan forstå antall bedre enn en fireåring. Begge deler er vanlig. Aldersangivelsene i dette opplegget er omtrentlige. Det er det barnet gjør, ikke alderen, som forteller hva som passer nå.' },
      { h: 'Det som teller mest', ul: [
        'Én til én: en kopp til hver, en sokk til hver fot.',
        'Hvor mange: å kunne hente akkurat to, akkurat tre.',
        'Sammenligne: flere, færre, like mange. Større, mindre, like stor.',
        'Dele: en til deg og en til meg. En hel som blir to halve.',
        'Språket: ordene for alt dette, brukt mange ganger i ekte situasjoner.',
      ] },
      { h: 'Det som er best dokumentert for de yngste', p: 'For barn mellom to og fire år er det ikke et program eller en app som har best støtte i forskningen. Det er små ting en voksen gjør sammen med barnet: å telle en liten mengde dere ser og si hvor mange det ble, å lese en bok med få ting på hver side, og å legge tellingen inn i noe som har en grunn, som å gi bamsen mat.' },
      { h: 'Korte stunder, ofte', p: 'Fem gode minutter ved kjøkkenbenken hver dag gir mer enn en lang økt i uka. Slutt mens det ennå er gøy.' },
    ],
    prov: 'Legg merke til én situasjon i dag der barnet møter mengde eller størrelse helt av seg selv: ved bordet, i gangen eller i badekaret. Si det du ser høyt: «Du har to sko. En til hver fot.»',
    sjekk: [
      { q: 'Barnet teller stolt til ti, men når du ber om tre klosser, får du en neve. Hva forteller det?', a: 'At barnet kan telleramsa, men ennå ikke vet hva «tre» betyr. Det er helt vanlig. Gå tilbake til små mengder: be om én, så to. Tell sammen, og si antallet til slutt: «en, to – to klosser».' },
      { q: 'Du har lyst til å vise barnet tallet 5 på et kort. Hva bør komme først?', a: 'Fem ekte ting som kan telles og flyttes. Deretter et bilde av fem, for eksempel et prikkekort. Tallet 5 kommer til slutt, og legges ved siden av mengden det hører til.' },
    ],
  },
  {
    id: 'm2',
    navn: 'Din rolle: se, vis, vent',
    min: 6,
    ingress: 'Du skal ikke forelese. Du skal legge til rette, vise én ting om gangen, og så la barnet arbeide.',
    deler: [
      { h: 'Se først', p: 'Bruk et halvt minutt på å se hva barnet gjør før du sier noe. Hva er det opptatt av? Hva får det til alene? Det du ser, bestemmer hva du viser.' },
      { h: 'Vis langsomt, med få ord', p: 'Når du viser en ny aktivitet, gjør du den selv først. Langsomt, med tydelige bevegelser og nesten uten å snakke. Små barn har nok med å følge hendene dine. Derfor viser Montessori-lærere først, og snakker etterpå. Si navnet på det viktige, og ikke mer: «Halv. Og halv.»' },
      { h: 'La barnet gjøre, og gjøre igjen', p: 'Når du har vist, er det barnets tur. Gjentakelse er ikke kjedelig for små barn. Det er slik de øver. Vil barnet dele eplet fem dager på rad, er det et godt tegn.' },
      { h: 'Hjelp så lite som mulig', ul: [
        'Vent. Tell stille til fem før du griper inn.',
        'Still et spørsmål før du gir et svar: «Har alle fått?»',
        'Vis en liten del på nytt, ikke hele oppgaven.',
        'Trekk deg tilbake så snart barnet er i gang igjen.',
      ] },
      { h: 'Følg interessen', p: 'Er barnet opptatt av biler, lar dere bilene få noe: tre klosser på lasteplanet, en garasje til hver. Er det opptatt av å helle, heller dere. Matematikken er den samme. Interessen er motoren.' },
      { h: 'Slutt i tide', p: 'Når barnet ser bort, begynner å tulle med tingene eller går, er økten over. Rydd sammen, og si at dere kan gjøre det igjen i morgen. Det er ikke et nederlag. Det er slik små barn regulerer seg.' },
    ],
    prov: 'Velg én aktivitet fra «Slik bruker du tingene». Vis den uten å forklare. Tell stille til fem hver gang du får lyst til å hjelpe.',
    sjekk: [
      { q: 'Barnet legger to gulrøtter til den ene bamsen og ingen til den andre. Du ser det. Hva gjør du?', a: 'Vent litt. Ofte ser barnet det selv. Hvis ikke, spør: «Har alle fått?» La barnet rette det. Det barnet oppdager selv, sitter bedre enn det du påpeker.' },
      { q: 'Du viser hvordan man bretter et ark i to, og forklarer underveis hva en halv er. Barnet ser på ansiktet ditt, ikke på hendene. Hva kan du endre?', a: 'Vis først, uten ord. Si «halv» når arket er brettet og du peker på delen. Få ord, sagt akkurat når barnet ser det ordet betyr.' },
    ],
  },
  {
    id: 'm3',
    navn: 'Ordene bærer matematikken',
    min: 7,
    ingress: 'Barn som hører ordene for mengde, størrelse og deling i ekte situasjoner, får et forsprang. Det viktigste verktøyet ditt er stemmen din.',
    deler: [
      { h: 'Ordene du trenger', ul: [
        'Antall: en, to, tre … hvor mange, ingen, alle, en til.',
        'Sammenligne: flere, færre, like mange, flest, færrest.',
        'Størrelse: stor, liten, større, mindre, størst, minst, like stor, for stor, for liten, lang, kort, tung, lett, full, tom.',
        'Dele: dele likt, en til hver, hel, halv, halvparten, del, til overs, rettferdig.',
      ] },
      { h: 'Tell, og si antallet til slutt', p: 'Pek på én ting om gangen mens du teller. Si så hvor mange det ble, sammen med hva det er: «En, to, tre. Tre biler.» Det siste leddet er det som lærer barnet at tallordet gjelder hele mengden. Å bare telle, eller bare si antallet, virker dårligere.' },
      { h: 'Snakk om ting dere ser', p: 'Tallprat virker best når mengden er synlig og liten: to sko, tre trinn, fire hjul. Barn under fire lærer lite av tall de ikke kan se.' },
      { h: 'Tre-trinns navnelek', p: 'Dette er en gammel og god måte å lære bort et nytt ord på. Den kommer fra Montessori-pedagogikken.' },
      { ol: [
        'Dette er … Du peker og sier navnet: «Dette er en hel. Dette er en halv.»',
        'Vis meg … Barnet peker eller gir deg: «Vis meg en halv. Gi meg den hele.» Bli lenge på dette trinnet. Det er her barnet øver.',
        'Hva er dette? Først når trinn to går lett, peker du og spør. Kan ikke barnet svare, går du rolig tilbake til trinn to. Ikke rett.',
      ] },
      { h: 'Bruk hendene', p: 'Vis to fingre når du sier «to». Før hendene sammen når du sier «til sammen», og fra hverandre når du sier «dele». Barn leser gester lenge før de forstår setningene.' },
    ],
    prov: 'Velg to ord fra lista, for eksempel «flere» og «like mange». Bruk dem minst tre ganger hver ved neste måltid.',
    sjekk: [
      { q: 'Dere har telt «en, to, tre, fire» epler. Hva sier du rett etterpå?', a: '«Fire epler.» Gjerne mens du gjør en sirkel rundt alle fire med hånden. Det er dette som knytter det siste tallordet til hele mengden.' },
      { q: 'Du spør «Hva er dette?» og peker på en halv brødskive. Barnet svarer ikke. Hva gjør du?', a: 'Gå tilbake til trinn to uten å lage noe nummer av det: «Vis meg den halve.» Spørsmålet «hva er dette?» kommer igjen en annen dag.' },
    ],
  },
  {
    id: 'm4',
    navn: 'Spørsmål, feil og ros',
    min: 7,
    ingress: 'Måten du spør og svarer på, avgjør om barnet tør å prøve. Feil er informasjon, ikke noe som må rettes med en gang.',
    deler: [
      { h: 'Be om, ikke forhør', p: '«Kan du gi meg tre?» forteller deg mer enn «hvor mange er det?». Barn lærer tidlig å svare med det siste tallordet uten å forstå det. Når de skal hente eller lage en mengde, viser de hva de faktisk kan.' },
      { h: 'Spør åpent, og vent', ul: [
        '«Hva tror du skjer hvis …?»',
        '«Hvordan kan vi finne det ut?»',
        '«Ble det rettferdig?»',
        '«Hvordan visste du det?»',
      ] },
      { p: 'Vent minst fem sekunder etter et spørsmål. Det kjennes lenge. Det er så lang tid små barn trenger.' },
      { h: 'La tingene vise feilen', p: 'Gode aktiviteter retter seg selv. Blir det en gulrot til overs, eller en bamse uten, ser barnet det. Da trenger ikke du å si «feil». Si heller det du ser: «Bamsen har tre. Kaninen har en.» Og vent.' },
      { h: 'Når du ikke retter', p: 'Får ikke barnet det til, er oppgaven for vanskelig akkurat nå. Gjør den lettere, eller vis den på nytt en annen dag. Mer forklaring hjelper sjelden når oppgaven er for vanskelig.' },
      { h: 'Ros det barnet gjør, ikke det barnet er', p: '«Du prøvde en gang til» og «du telte hver eneste en» gir mer enn «så flink du er». Barn som roses for innsats og framgangsmåte, ser ut til å velge vanskeligere oppgaver senere.' },
      { h: 'Din egen mattefølelse', p: 'Si aldri «jeg var aldri noe god i matte» når barnet hører det. Voksnes uro for matematikk kan smitte over på barna. Du trenger ikke å kunne mer enn dette opplegget krever: å telle til ti, dele et eple og sammenligne to hauger. Og gi gutter og jenter like mye tallprat.' },
    ],
    prov: 'Bytt ut «hvor mange?» med «kan du gi meg …?» i dag. Legg merke til hva barnet gjør.',
    sjekk: [
      { q: 'Barnet deler seks druer: fire til seg selv og to til deg, og sier «like mange». Hva gjør du?', a: 'Ikke si at det er feil. Legg haugene på rekke ved siden av hverandre og si det du ser: «Du har fire. Jeg har to.» Spør: «Ble det rettferdig?» La barnet flytte.' },
      { q: 'Barnet har lagt riktig antall og ser på deg. Du har lyst til å si «flink jente». Hva kan du si i stedet?', a: 'Noe om det barnet gjorde: «Du telte én om gangen, og stoppet på tre.» Det forteller barnet hva som virket.' },
    ],
  },
  {
    id: 'm5',
    navn: 'Trinnene: hva passer nå?',
    min: 6,
    ingress: 'Opplegget har fire trinn fra to år til skolestart. Du finner barnets trinn ved å se på hva det gjør, ikke ved å spørre om alderen.',
    deler: [
      { h: 'Fire trinn', ul: [
        'Trinn 1, Oppdage (rundt 2–3 år): sortere, pare, en til hver, stor og liten, en og to. Dele en ting mellom to, og høre ordene hel og halv.',
        'Trinn 2, Telle (rundt 3–4 år): telle og vite hvor mange opp til tre–fem, flere og færre, dele likt mellom to, tre størrelser.',
        'Trinn 3, Sette sammen (rundt 4–5 år): mengder til ti, se fem som tre og to, tallene 1–10, hel og halv, mønster, måle ved å sammenligne.',
        'Trinn 4, Regne (rundt 5–6 år): legge til og ta bort med ting, tallvenner til ti, dele mellom tre og fire, halv og kvart, måle med enheter.',
      ] },
      { h: 'Tre små observasjoner', p: 'Disse tre forteller deg mye, og de tar til sammen fem minutter. Gjør dem som lek, aldri som en prøve.' },
      { ol: [
        'Gi meg så mange: Legg ti ting foran barnet. Be om én. Så to. Så tre. Det høyeste antallet barnet treffer to ganger, kan det. Neste tall er det dere jobber med.',
        'Del likt: Gi barnet seks ting og to tallerkener. «Kan du dele, så bamsen og kaninen får like mange?» Se om barnet deler ut en og en, og om det sjekker til slutt.',
        'Størst og minst: Legg fram tre ting i ulik størrelse. «Hvilken er størst? Hvilken er minst?» Be så barnet legge dem på rekke.',
      ] },
      { h: 'Ett steg opp', p: 'Velg aktiviteter barnet nesten får til. Går det lett tre ganger på rad, er det tid for neste steg. Blir det strev eller tull, går dere ett steg ned. Barn er ofte på ulike trinn i ulike spor, for eksempel langt framme i størrelse og tidlig i telling.' },
      { h: 'Ikke hast mot skolen', p: 'Målet er ikke at barnet skal kunne førsteklassepensum før skolestart. Målet er at det har holdt, delt, telt og sammenlignet så mye at tallene på skolen betyr noe. Skolen lærer bort tegnene. Du gir dem innholdet.' },
      { h: 'Slik møter barnet det igjen på skolen', p: 'Læreplanen har ingen mål etter første trinn. De første kommer etter andre trinn, og handler om å telle, gruppere, legge sammen og trekke fra. Dobling og halvering kommer på tredje trinn, deling på fjerde, og brøk og prosent først på femte. Et barn som har delt epler og hauger i årevis, kjenner igjen alt dette når det kommer.' },
    ],
    prov: 'Gjør «Gi meg så mange» med ting dere har på bordet. Skriv ned hvor langt barnet kom, og datoen. Gjenta om en måned.',
    sjekk: [
      { q: 'Barnet på fire og et halvt gir deg riktig for én og to, men en tilfeldig neve for tre. Hvilket trinn jobber dere på i antall?', a: 'Rundt trinn 2: dere arbeider med tre. Alderen sier trinn 3, men det er det barnet gjør som gjelder. Samme barn kan godt være på trinn 3 i størrelse.' },
      { q: 'En aktivitet går lett for tredje dag på rad, og barnet ber om den igjen. Skal du gå videre?', a: 'Ja, tilby neste steg. Men la gjerne den gamle stå framme. Å gjenta noe man mestrer, bygger trygghet.' },
    ],
  },
  {
    id: 'm6',
    navn: 'Tingene og plassen',
    min: 5,
    ingress: 'Få ting, ekte ting, og en fast plass. Ordenen rundt barnet gjør halve jobben.',
    deler: [
      { h: 'Få ting framme', p: 'To eller tre aktiviteter på en lav hylle er nok. Bytt ut én i uka. Mange valg gjør små barn urolige, og ting som alltid står framme, blir usynlige.' },
      { h: 'Ett brett, én aktivitet', p: 'Legg alt som hører til en aktivitet på et brett eller i en kurv: tallerkenene, bærene og ingenting annet. Barnet ser hva oppgaven er, kan bære den til bordet selv, og kan rydde den tilbake.' },
      { h: 'Ekte ting foran bilder', p: 'Et ekte eple slår et tegnet eple, og en tegning slår et tall. Bruk arkene til utskrift når dere trenger noe huset ikke har, som prikkekort og tallsti. Bruk ekte ting til alt som kan holdes.' },
      { h: 'Enkle, like ting å telle', p: 'Det dere teller, bør være likt og kjedelig: ti like knapper, ikke ti forskjellige dyr. Da ser barnet antallet og ikke figurene. Bamser og dukker gjør nytte som de som skal få noe, ikke som det som telles.' },
      { h: 'Vennene i Eplehagen', p: 'Balder, Iver, Mille og Saga er faste venner i lekene, filmene og tallbøkene. De er de som får det barnet teller og deler, og hver av dem har én ting barnet kan hjelpe til med: Iver teller for fort, og Saga henter for mange. Barnets egne kosedyr gjør samme nytte. Siden «Vennene» viser hvordan du bruker dem.' },
      { h: 'Rydding hører med', p: 'Å legge fem skjeer tilbake i skuffen, sortere bestikk og stable bokser etter størrelse er matematikk. La det ta tid.' },
      { h: 'Trygt', ul: [
        'Barn under tre år skal ikke ha smådeler. Det gjelder også korker, tørket pasta, knapper, bønner, perler og mynter. Tommelfingerregel: det som går gjennom en dorull, er for lite. Bruk store klosser, skjeer, kopper og sokker.',
        'Du deler eplet. Barnet kan dele en banan med smørkniv mens du sitter ved siden av.',
        'Mat som kan sette seg fast, som druer, nøtter og biter av rå gulrot og eple, deles opp, rives eller byttes ut for de minste. Del druer i fire. La barnet sitte når det spiser.',
        'Spør om allergier før dere bruker mat sammen med andres barn. Alle aktivitetene kan gjøres med klosser i stedet.',
        'Vær til stede. Dette er aktiviteter for en voksen og et barn sammen.',
      ] },
    ],
    prov: 'Rydd én hylle eller én skuff i barnehøyde. Sett fram to brett med hver sin aktivitet. Se hva barnet velger.',
    sjekk: [
      { q: 'Barnet er fire år. Du har ti fine dyrefigurer og ti like flaskekorker. Hva teller dere med, og hvorfor?', a: 'Korkene. Like ting gjør at barnet ser hvor mange det er. Dyrene trekker oppmerksomheten mot hvem som er hvem. Bruk heller ett av dyrene som den som skal få korkene.' },
      { q: 'Barnet er to år og vil være med og sortere knapper. Hva gjør du?', a: 'Bytt til noe stort som ikke kan svelges, for eksempel store klosser, skjeer eller sokker. Smådeler venter til barnet er over tre, og også da med en voksen til stede.' },
    ],
  },
  {
    id: 'm7',
    navn: 'Hverdagen er timeplanen',
    min: 5,
    ingress: 'Dere trenger ikke egne mattetimer. Måltider, påkledning, rydding og turer har alt som trengs.',
    deler: [
      { h: 'Ved bordet', ul: [
        'Dekke på: en tallerken til hver, en kopp til hver. «Har vi like mange?»',
        'Dele: brødskiva i to, eplet i fire. «Hel, halv, halv.»',
        'Sammenligne: «Hvem har mest melk? Hvem har minst?»',
      ] },
      { h: 'I gangen og på badet', ul: [
        'Par: to sokker, to votter, to støvler. «En til hver fot.»',
        'Størrelse: «Hvilken sko er størst? Hvem eier den?»',
        'I badekaret: full kopp, halvfull kopp, tom kopp.',
      ] },
      { h: 'Når dere rydder', ul: [
        'Sortere bestikk, klær og leker.',
        'Telle det dere legger på plass: «En, to, tre biler. Tre biler i kassa.»',
      ] },
      { h: 'Ute', ul: [
        'Telle trappetrinn mens dere går.',
        'Samle kongler og dele dem likt.',
        'Finne den lengste pinnen og den korteste.',
      ] },
      { h: 'En fast liten stund', p: 'Velg ett tidspunkt som finnes hver dag, for eksempel mens middagen lages. Fem minutter med ett brett. Tre slike stunder i uka er nok til å begynne med. Når det er blitt en vane, trenger ingen å huske på det.' },
    ],
    prov: 'Bestem deg for én fast hverdagssituasjon denne uka, og hva du vil si høyt i den. Skriv det på en lapp på kjøleskapet.',
    sjekk: [
      { q: 'Dere har dårlig tid om morgenen. Finnes det plass til matematikk?', a: 'Ja, uten at det tar ekstra tid: «To sko. En til hver fot.» «Tre knapper i jakka: en, to, tre.» Det er språket som er læringen.' },
      { q: 'Barnet teller trappetrinn og hopper over tallet seks hver gang. Bør du rette?', a: 'Nei. Tell sammen med barnet i takt med trinnene, tydelig og rolig. Barnet hører den riktige rekka mange ganger, og tar den inn når det er klart.' },
    ],
  },
  {
    id: 'm8',
    navn: 'Skjermen: lite, sammen, og så ekte ting',
    min: 4,
    ingress: 'Lekene i barnets del er et lite tillegg. De virker best når du sitter ved siden av, og når dere gjør det samme med ekte ting etterpå.',
    deler: [
      { h: 'Hva de offisielle rådene sier', p: 'Helsedirektoratet anbefaler at barn under to år ikke bruker skjerm, og at barn fra to til fem år har høyst en halv til én time om dagen på fritiden, helst mindre. Innholdet bør være pedagogisk og uten reklame, og brukes sammen med en voksen.' },
      { h: 'Slik bruker dere barnets del', ol: [
        'Sitt sammen. Barn under tre lærer lite av en skjerm alene. De trenger at du viser og setter ord på det som skjer.',
        'Én eller to leker er nok. Hver lek varer tre til fem minutter og slutter av seg selv.',
        'Si ordene høyt selv også: «like mange», «halvparten», «for stor».',
        'Gjør det samme med ekte ting rett etterpå. Hver lek slutter med et forslag.',
      ] },
      { h: 'Det skjermen ikke kan', p: 'Den kan ikke la barnet kjenne at en halv er lettere enn en hel, eller at ti knapper fyller hånden. Den kan heller ikke se hva barnet lurer på. Det kan du.' },
      { h: 'Ikke som trøst eller barnevakt', p: 'Lekene er laget for å brukes sammen. Trenger du ti minutter for deg selv, er klosser og en bok et bedre valg.' },
    ],
    prov: 'Spill «Hel og halv» sammen én gang. Del så et ekte eple i to, og la barnet gi en halv til hver av dere.',
    sjekk: [
      { q: 'Barnet vil spille en gang til, og en gang til. Hva gjør du?', a: 'Si at leken er ferdig, og foreslå det samme med ekte ting: «Nå deler vi et ordentlig eple.» Lekene har en tydelig slutt nettopp for å gjøre dette lett.' },
      { q: 'Barnet er to år og trykker tilfeldig rundt på skjermen. Lærer det noe?', a: 'Lite på egen hånd. Vis selv først: trykk, dra, og si hva som skjer. For de yngste er det samtalen med deg som gir læringen, og ekte ting gir enda mer.' },
    ],
  },
];
