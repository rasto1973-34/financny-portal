/* Výpoveď poistenia – § 800, § 802a, § 803 a § 812 Občianskeho zákonníka (znenie od 31. 7. 2026) overené 31. 12. 2026; PZP overené 19. 12. 2026: § 9 zákona 381/2001 Z. z. (znenie od 1. 10. 2026) a § 800 Občianskeho zákonníka (slov-lex.sk); adresy z oficiálnych webov poisťovní.
   Zdroje adries: allianz.sk/kontakty, csob.sk/kontakty/poistovna, generali.sk/kontakt, genertel.sk kontakt, kpas.sk/stranka/kontakt,
   koop.sk/stranka/elektronicka-komunikacia, union.sk/union-kontakty, uniqa.sk/kontakt, wuestenrot.sk/kontakt, pillow.sk/caste-otazky/kontakty, nn.sk, youplus.sk/kontakt, MetLife orsr.sk (31. 12. 2026) */
/* zo: 1 = iba poistenie osôb (ukáže sa len pri životnom, úrazovom a inom) */
window.VP_POIST = [
  {k: 'Allianz', n: 'Allianz – Slovenská poisťovňa', l: ['Allianz – Slovenská poisťovňa, a.s.'], a: ['Pribinova 19', '811 09 Bratislava']},
  {k: 'ČSOB', n: 'ČSOB Poisťovňa, a.s.', a: ['Žižkova 11', '811 02 Bratislava']},
  {k: 'Generali', n: 'Generali Poisťovňa', l: ['Generali Poisťovňa,', 'pobočka poisťovne z iného členského štátu'], a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {k: 'Genertel', n: 'Genertel (Generali Poisťovňa)', l: ['Generali Poisťovňa,', 'pobočka poisťovne z iného členského štátu'], a: ['Lamačská cesta 3/A', '841 04 Bratislava']},
  {k: 'Komunálna', n: 'KOMUNÁLNA poisťovňa', l: ['KOMUNÁLNA poisťovňa, a.s.', 'Vienna Insurance Group'], a: ['Štefánikova 17', '811 05 Bratislava']},
  {k: 'Kooperativa', n: 'KOOPERATIVA poisťovňa', l: ['KOOPERATIVA poisťovňa, a.s.', 'Vienna Insurance Group'], a: ['Mlynské nivy 16', '821 09 Bratislava']},
  {k: 'MetLife', zo: 1, n: 'MetLife Europe d.a.c.', l: ['MetLife Europe d.a.c.,', 'pobočka poisťovne z iného členského štátu'], a: ['Pribinova 10', '811 09 Bratislava']},
  {k: 'NN', zo: 1, n: 'NN Životná poisťovňa, a.s.', a: ['Jesenského 4/C', '811 02 Bratislava']},
  {k: 'Pillow', n: 'Pillow pojišťovna, a.s.', a: ['P.O. BOX 2/13', '908 51 Holíč']},
  {k: 'Union', n: 'Union poisťovňa, a.s.', a: ['Karadžičova 10', '813 60 Bratislava']},
  {k: 'UNIQA', n: 'UNIQA poisťovňa a.s.', a: ['Krasovského 3986/15', '851 01 Bratislava']},
  {k: 'YOUPLUS', zo: 1, n: 'YOUPLUS Životná poisťovňa', l: ['YOUPLUS Životná poisťovňa,', 'pobočka poisťovne z iného členského štátu'], a: ['Mlynské nivy 5', '821 09 Bratislava']},
  {k: 'Wüstenrot', n: 'Wüstenrot poisťovňa, a.s.', a: ['Einsteinova 21', '851 01 Bratislava']}
];
const vpAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/* dôvody: vec = nadpis listu (inak Výpoveď poistnej zmluvy), z = záver listu; {co} = názov poistenia v 4. páde */
const VP_R = {
  vyr: {t: 'Ku koncu poistného obdobia (výročie zmluvy)', s: 'výpoveď musí byť v poisťovni aspoň 6 týždňov pred výročím zmluvy (§ 800 ods. 1 OZ)',
    text: () => 'týmto vypovedám {co} ku koncu poistného obdobia.'},
  vyrZ: {t: 'Ku koncu poistného obdobia', s: 'výpoveď musí byť v poisťovni aspoň 6 týždňov pred jeho koncom (§ 800 ods. 1 OZ); dĺžku obdobia nájdete v zmluve',
    text: () => 'týmto vypovedám {co} ku koncu poistného obdobia.'},
  dva: {t: 'Do 2 mesiacov od uzavretia zmluvy', s: 'len ak to umožňuje vaša zmluva; výpovedná lehota je 8 dní (§ 800 ods. 2 OZ)',
    text: () => 'týmto vypovedám {co} v lehote do dvoch mesiacov od uzavretia poistnej zmluvy, s osemdňovou výpovednou lehotou.'},
  ods: {t: 'Odstúpenie do 30 dní od uzavretia zmluvy', s: 'zmluva sa zruší a poisťovňa vráti zaplatené poistné, môže si však odpočítať, čo už plnila (§ 802a a § 803 ods. 4 OZ)',
    f: {l: 'Dátum uzavretia zmluvy'}, vec: 'Odstúpenie od poistnej zmluvy',
    tip: (x, f) => { const d = vpAdd(x, 30); return new Date().setHours(0, 0, 0, 0) > d ? `Lehota na odstúpenie uplynula <b>${f(d)}</b>. Vyberte iný dôvod.` : `Odstúpiť môžete najneskôr <b>${f(d)}</b> (30 dní od uzavretia zmluvy).`; },
    text: o => `týmto odstupujem od poistnej zmluvy na {co}${o.x ? ' uzavretej dňa ' + o.x : ''}, v lehote do tridsiatich dní od jej uzavretia podľa § 802a Občianskeho zákonníka.`,
    z: 'Prosím o písomné potvrdenie a o vrátenie zaplateného poistného podľa § 803 ods. 4 Občianskeho zákonníka.'},
  uda: {t: 'Po poistnej udalosti', s: 'len ak to umožňujú poistné podmienky vašej zmluvy, lehotu nájdete v nich',
    f: {l: 'Dátum oznámenia poistnej udalosti poisťovni'},
    text: o => `týmto vypovedám {co} po poistnej udalosti${o.x ? ' oznámenej dňa ' + o.x : ''}, s výpovednou lehotou podľa poistných podmienok.`},
  udaP: {t: 'Po poistnej udalosti', s: 'do 1 mesiaca od nahlásenia škodovej udalosti, výpovedná lehota je 1 mesiac (§ 9 ods. 3 zákona o PZP)',
    f: {l: 'Dátum oznámenia škodovej udalosti poisťovni'},
    tip: (x, f) => { let d = new Date(x.getFullYear(), x.getMonth() + 1, x.getDate()); if (d.getDate() !== x.getDate()) d = new Date(x.getFullYear(), x.getMonth() + 2, 0); return `Výpoveď musí byť v poisťovni najneskôr <b>${f(d)}</b> (1 mesiac od oznámenia ${f(x)}).`; },
    text: o => `týmto vypovedám {co} po vzniku škodovej udalosti${o.x ? ' oznámenej dňa ' + o.x : ''}, s jednomesačnou výpovednou lehotou.`},
  preP: {t: 'Predaj, zmena držiteľa alebo vyradenie vozidla', s: 'poistenie zanikne samo zápisom v evidencii vozidiel a poisťovňu informuje SKP (§ 9 zákona o PZP) – list je len žiadosť o vrátenie nespotrebovaného poistného',
    f: {l: 'Dátum zápisu zmeny v evidencii vozidiel'}, vec: 'Oznámenie o zániku poistenia',
    text: o => `oznamujem, že${o.x ? ' dňa ' + o.x : ''} bol v evidencii vozidiel zapísaný prevod držby (alebo vyradenie) vozidla s evidenčným číslom {ecv}, čím povinné zmluvné poistenie zodpovednosti za škodu spôsobenú prevádzkou motorového vozidla zaniklo.`},
  preH: {t: 'Predaj vozidla', s: 'zmenou vlastníka poistenie zanikne, ak poistné podmienky neurčujú inak (§ 812 OZ) – list je oznámenie a žiadosť o vrátenie nespotrebovaného poistného',
    f: {l: 'Dátum zmeny vlastníka vozidla'}, vec: 'Oznámenie o zániku poistenia',
    text: o => `oznamujem, že${o.x ? ' dňa ' + o.x : ''} sa zmenil vlastník vozidla s evidenčným číslom {ecv}, čím havarijné poistenie vozidla podľa § 812 Občianskeho zákonníka zaniklo.`},
  preD: {t: 'Predaj nehnuteľnosti', s: 'zmenou vlastníka poistenie nehnuteľnosti zanikne, ak poistné podmienky neurčujú inak (§ 812 OZ); domácnosť vo vlastnej zmluve treba vypovedať',
    f: {l: 'Dátum zmeny vlastníka v katastri'}, vec: 'Oznámenie o zániku poistenia',
    text: o => `oznamujem, že${o.x ? ' dňa ' + o.x : ''} sa zmenil vlastník poistenej nehnuteľnosti{adr}, čím jej poistenie podľa § 812 Občianskeho zákonníka zaniklo.`}
};
const VP_NOVA = '<b>Starú zmluvu vypovedzte, až keď máte novú schválenú.</b> Nová poisťovňa vás pre zdravie nemusí prijať alebo môže niektoré riziká vylúčiť.';
const VP_BANKA = 'Ak je poistenie založené v banke alebo pri lízingu (vinkulácia), výpoveď s nimi najprv dohodnite.';
/* druhy poistenia: k = tlačidlo, h = do nadpisu listu, co = do vety, ecv/adr/naz = pole navyše, u = upozornenie, r = dôvody */
const VP_IK = {
  auto: '<path d="M3 16.500v-3.200l1.600-.8L6.300 8a1.800 1.800 0 0 1 1.700-1.200h8A1.800 1.800 0 0 1 17.700 8l1.700 4.500 1.600.8v3.200z"/><path d="M4.600 12.500h14.800M5.500 16.500v2M18.500 16.500v2M6.800 14.600h.1M17.100 14.600h.1"/>',
  hav: '<path d="M2.500 19v-2.700l1.300-.7 1.400-3.700a1.500 1.500 0 0 1 1.400-1h6.800a1.500 1.500 0 0 1 1.400 1l1.400 3.700 1.300.7V19z"/><path d="M3.800 15.600h12.400M4.700 19v1.600M15.300 19v1.600"/><path d="M19 2.500l-2.300 3.800h3.600L18 10"/>',
  dom: '<path d="M3.500 11.500L12 4l8.500 7.500"/><path d="M5.800 9.800V20h12.400V9.800"/><path d="M10 20v-5.500h4V20"/>',
  zod: '<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7l-2.700 6.500a2.800 2.800 0 0 0 5.400 0zM19 7l-2.700 6.500a2.800 2.800 0 0 0 5.400 0z"/>',
  ziv: '<path d="M12 20s-8-4.700-8-10.600A4.400 4.400 0 0 1 12 6.800a4.400 4.400 0 0 1 8 2.600C20 15.300 12 20 12 20z"/>',
  ura: '<rect x="1.800" y="8" width="20.400" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M12 9.800v4.400M9.800 12h4.400"/>',
  ine: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 14h.1M12 14h.1M15 14h.1"/>'
};
window.VP_DRUHY = {
  pzp: {i: VP_IK.auto, k: 'PZP', h: 'povinné zmluvné poistenie', co: 'povinné zmluvné poistenie zodpovednosti za škodu spôsobenú prevádzkou motorového vozidla s evidenčným číslom {ecv}', ecv: 1, r: ['vyr', 'dva', 'udaP', 'preP']},
  havarijne: {i: VP_IK.hav, k: 'Havarijné', h: 'havarijné poistenie', co: 'havarijné poistenie vozidla s evidenčným číslom {ecv}', ecv: 1, u: VP_BANKA, r: ['vyr', 'dva', 'uda', 'preH']},
  dom: {i: VP_IK.dom, k: 'Dom a byt', h: 'poistenie majetku', co: 'poistenie majetku{adr}', adr: 1, u: VP_BANKA, r: ['vyr', 'dva', 'uda', 'preD']},
  zodpovednost: {i: VP_IK.zod, k: 'Zodpovednosť', h: 'poistenie zodpovednosti za škodu', co: 'poistenie zodpovednosti za škodu', r: ['vyr', 'dva', 'uda']},
  zivotne: {i: VP_IK.ziv, k: 'Životné', h: 'životné poistenie', co: 'životné poistenie', u: VP_NOVA + ' Pri zmluve so sporením si najprv overte, koľko vám poisťovňa vyplatí. ' + VP_BANKA, r: ['vyrZ', 'dva', 'ods'],
    z: 'Prosím o písomné potvrdenie zániku poistenia, o vrátenie prípadného nespotrebovaného poistného a o vyplatenie odkupnej hodnoty, ak na ňu vznikol nárok.'},
  urazove: {i: VP_IK.ura, k: 'Úrazové', h: 'úrazové poistenie', co: 'úrazové poistenie', u: VP_NOVA, r: ['vyr', 'dva']},
  ine: {i: VP_IK.ine, k: 'Iné poistenie', h: '{naz}', co: 'uvedenú poistnú zmluvu ({naz})', naz: 1, r: ['vyr', 'dva', 'uda']}
};
window.VP_R = VP_R;
