/* Pravidlá NBS pre záložku „Podľa príjmu“ (hypoteka.html). Tu sa menia iba hodnoty, vzorce sú v hypoteka.html.
   Zdroje: nbs.sk/en/financial-stability/fs-instruments/dsti/ a /dti/, životné minimum: opatrenie MPSVR č. 155/2026 Z. z. */
window.NBS_PRAVIDLA = {
  overene: '2026-12-26', platneK: '12/2026',
  dsti: 0.6,             // splátky najviac 60 % príjmu po odpočítaní životného minima
  stres: 2,              // rezerva k úroku v percentuálnych bodoch
  stresStrop: 6,         // zvýšená sadzba najviac 6 %
  maxRokov: 30,          // najdlhšia bežná doba splácania
  maxVek: 70,            // vek, do ktorého má byť hypotéka splatená (prieskum 26. 12. 2026: SLSP, Tatra banka, mBank, 365.bank 70; VÚB 72 / 70 / 68 podľa veku; ČSOB 65; UniCredit 65 alebo 70; Prima banka 75)
  minimum: {od: '2026-07-01', do: '2027-06-30', dospely: 295.22, dalsi: 205.96, dieta: 134.80},
  dti: {zaklad: 8, odVeku: 40, krok: 0.25, najmenej: 3, dochodok: 65}   // najviac 8 ročných príjmov; nad 40 rokov o 0,25 menej za každý rok, ak splácanie presahuje 65 rokov
};
