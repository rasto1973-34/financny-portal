/* Výpoveď PZP – údaje (overené z webov poisťovní a NBS, december 2026; znenie zákona na slov-lex ešte overiť).
   Zdroje adries: allianz.sk/kontakty, csob.sk/kontakty/poistovna, generali.sk/kontakt, genertel.sk kontakt, kpas.sk/stranka/kontakt,
   koop.sk (PZP poistné podmienky), union.sk/union-kontakty, uniqa.sk/kontakt, wuestenrot.sk/kontakt, pillow.sk/caste-otazky/kontakty */
window.VP_POIST = [
  {n: 'Allianz – Slovenská poisťovňa, a.s.', a: ['Pribinova 19', '811 09 Bratislava']},
  {n: 'ČSOB Poisťovňa, a.s.', a: ['Žižkova 11', '811 02 Bratislava']},
  {n: 'Generali Poisťovňa, pobočka poisťovne z iného členského štátu', a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {n: 'Generali Poisťovňa, pobočka poisťovne z iného členského štátu (Genertel)', a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {n: 'KOMUNÁLNA poisťovňa, a.s. Vienna Insurance Group', a: ['Štefánikova 17', '811 05 Bratislava']},
  {n: 'KOOPERATIVA poisťovňa, a.s. Vienna Insurance Group', a: ['Štefanovičova 4', '816 23 Bratislava']},
  {n: 'Pillow pojišťovna, a.s.', a: ['P.O. BOX 2/13', '908 51 Holíč']},
  {n: 'Union poisťovňa, a.s.', a: ['Karadžičova 10', '813 60 Bratislava']},
  {n: 'UNIQA poisťovňa', a: ['Krasovského 3986/15', '851 01 Bratislava']},
  {n: 'Wüstenrot poisťovňa, a.s.', a: ['Einsteinova 21', '851 01 Bratislava']}
];
const vpAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const VP_PZP = 'povinné zmluvné poistenie zodpovednosti za škodu spôsobenú prevádzkou motorového vozidla s evidenčným číslom {ecv}';
window.VP_DOVODY = [
  {t: 'Ku koncu poistného obdobia', s: 'výpoveď musí byť doručená poisťovni aspoň 6 týždňov pred koncom poistného obdobia',
   f: {l: 'Koniec poistného obdobia (výročie zmluvy)'},
   tip: (x, f) => `Výpoveď musí byť v poisťovni najneskôr <b>${f(vpAdd(x, -42))}</b> (6 týždňov pred ${f(x)}). Rozhoduje deň doručenia, nie odoslania.`,
   text: o => `týmto vypovedám ${VP_PZP} ku koncu poistného obdobia${o.x ? ', t. j. k ' + o.x : ''}.`},
  {t: 'Do 2 mesiacov od uzavretia zmluvy', s: 'výpovedná lehota je 8 dní od doručenia',
   text: () => `týmto vypovedám ${VP_PZP} v lehote do dvoch mesiacov od uzavretia poistnej zmluvy, s osemdňovou výpovednou lehotou.`},
  {t: 'Po poistnej udalosti', s: 'do 1 mesiaca od nahlásenia poistnej udalosti, výpovedná lehota je 1 mesiac',
   f: {l: 'Dátum nahlásenia poistnej udalosti'},
   tip: (x, f) => `Výpoveď musí byť v poisťovni najneskôr <b>${f(new Date(x.getFullYear(), x.getMonth() + 1, x.getDate()))}</b> (1 mesiac od nahlásenia ${f(x)}).`,
   text: o => `týmto vypovedám ${VP_PZP} po vzniku poistnej udalosti${o.x ? ' nahlásenej dňa ' + o.x : ''}, s jednomesačnou výpovednou lehotou.`},
  {t: 'Predaj, zmena držiteľa alebo vyradenie vozidla', s: 'poistenie zaniká samo zápisom do evidencie vozidiel – posielate oznámenie a žiadosť o vrátenie poistného',
   f: {l: 'Dátum zápisu zmeny v evidencii vozidiel'},
   text: o => `oznamujem, že${o.x ? ' dňa ' + o.x : ''} bol v evidencii vozidiel zapísaný prevod držby (alebo vyradenie) vozidla s evidenčným číslom {ecv}, čím ${VP_PZP.replace(' s evidenčným číslom {ecv}', '')} zaniklo.`}
];
