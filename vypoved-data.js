/* Výpoveď PZP – údaje overené 19. 12. 2026: § 9 zákona 381/2001 Z. z. (znenie od 1. 10. 2026) a § 800 Občianskeho zákonníka (slov-lex.sk); adresy z oficiálnych webov poisťovní.
   Zdroje adries: allianz.sk/kontakty, csob.sk/kontakty/poistovna, generali.sk/kontakt, genertel.sk kontakt, kpas.sk/stranka/kontakt,
   koop.sk/stranka/elektronicka-komunikacia, union.sk/union-kontakty, uniqa.sk/kontakt, wuestenrot.sk/kontakt, pillow.sk/caste-otazky/kontakty */
window.VP_POIST = [
  {k: 'Allianz', n: 'Allianz – Slovenská poisťovňa', l: ['Allianz – Slovenská poisťovňa, a.s.'], a: ['Pribinova 19', '811 09 Bratislava']},
  {k: 'ČSOB', n: 'ČSOB Poisťovňa, a.s.', a: ['Žižkova 11', '811 02 Bratislava']},
  {k: 'Generali', n: 'Generali Poisťovňa', l: ['Generali Poisťovňa,', 'pobočka poisťovne z iného členského štátu'], a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {k: 'Genertel', n: 'Genertel (Generali Poisťovňa)', l: ['Generali Poisťovňa,', 'pobočka poisťovne z iného členského štátu'], a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {k: 'Komunálna', n: 'KOMUNÁLNA poisťovňa', l: ['KOMUNÁLNA poisťovňa, a.s.', 'Vienna Insurance Group'], a: ['Štefánikova 17', '811 05 Bratislava']},
  {k: 'Kooperativa', n: 'KOOPERATIVA poisťovňa', l: ['KOOPERATIVA poisťovňa, a.s.', 'Vienna Insurance Group'], a: ['Mlynské nivy 16', '821 09 Bratislava']},
  {k: 'Pillow', n: 'Pillow pojišťovna, a.s.', a: ['P.O. BOX 2/13', '908 51 Holíč']},
  {k: 'Union', n: 'Union poisťovňa, a.s.', a: ['Karadžičova 10', '813 60 Bratislava']},
  {k: 'UNIQA', n: 'UNIQA poisťovňa a.s.', a: ['Krasovského 3986/15', '851 01 Bratislava']},
  {k: 'Wüstenrot', n: 'Wüstenrot poisťovňa, a.s.', a: ['Einsteinova 21', '851 01 Bratislava']}
];
const vpAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const VP_PZP = 'povinné zmluvné poistenie zodpovednosti za škodu spôsobenú prevádzkou motorového vozidla s evidenčným číslom {ecv}';
window.VP_DOVODY = [
  {t: 'Ku koncu poistného obdobia', s: 'výpoveď musí byť doručená aspoň 6 týždňov pred koncom poistného obdobia (§ 800 ods. 1 OZ)',
   f: {l: 'Koniec poistného obdobia (výročie zmluvy)'},
   tip: (x, f) => `Výpoveď musí byť v poisťovni najneskôr <b>${f(vpAdd(x, -42))}</b> (6 týždňov pred ${f(x)}). Rozhoduje deň doručenia, nie odoslania.`,
   text: o => `týmto vypovedám ${VP_PZP} ku koncu poistného obdobia${o.x ? ', t. j. k ' + o.x : ''}.`},
  {t: 'Do 2 mesiacov od uzavretia zmluvy', s: 'len ak to umožňuje vaša zmluva; výpovedná lehota je 8 dní (§ 800 ods. 2 OZ)',
   text: () => `týmto vypovedám ${VP_PZP} v lehote do dvoch mesiacov od uzavretia poistnej zmluvy, s osemdňovou výpovednou lehotou.`},
  {t: 'Po poistnej udalosti', s: 'do 1 mesiaca od nahlásenia škodovej udalosti, výpovedná lehota je 1 mesiac (§ 9 ods. 3 zákona o PZP)',
   f: {l: 'Dátum oznámenia škodovej udalosti poisťovni'},
   tip: (x, f) => `Výpoveď musí byť v poisťovni najneskôr <b>${f(new Date(x.getFullYear(), x.getMonth() + 1, x.getDate()))}</b> (1 mesiac od oznámenia ${f(x)}).`,
   text: o => `týmto vypovedám ${VP_PZP} po vzniku škodovej udalosti${o.x ? ' oznámenej dňa ' + o.x : ''}, s jednomesačnou výpovednou lehotou.`},
  {t: 'Predaj, zmena držiteľa alebo vyradenie vozidla', s: 'poistenie zanikne samo zápisom v evidencii vozidiel a poisťovňu informuje SKP (§ 9 zákona o PZP) – list je len žiadosť o vrátenie nespotrebovaného poistného',
   f: {l: 'Dátum zápisu zmeny v evidencii vozidiel'},
   text: o => `oznamujem, že${o.x ? ' dňa ' + o.x : ''} bol v evidencii vozidiel zapísaný prevod držby (alebo vyradenie) vozidla s evidenčným číslom {ecv}, čím ${VP_PZP.replace(' s evidenčným číslom {ecv}', '')} zaniklo.`}
];
