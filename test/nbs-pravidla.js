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
  dti: {zaklad: 8, odVeku: 40, krok: 0.25, najmenej: 3, dochodok: 65},   // najviac 8 ročných príjmov; nad 40 rokov o 0,25 menej za každý rok, ak splácanie presahuje 65 rokov
  /* živnostník: suma „od“ = (základ dane − daň) / 12, suma „do“ = podiel z ročných tržieb / 12.
     Zdroje: podiel z tržieb slsp.sk (hypotéka pre živnosť a s. r. o., 26. 12. 2026), daň financnasprava.sk (rok 2026) */
  zivnost: {
    podielPausal: 0.6, podielSkutocne: 0.3,      // podiel z tržieb, ktorý banka uzná (paušálne / skutočné výdavky); pri skutočných je to 20 – 40 % podľa odboru, berieme opatrných 30 %
    pausal: 0.6, pausalMax: 20000,               // paušálne výdavky: 60 % z tržieb, najviac 20 000 € ročne
    dan: 0.15, danDo: 100000,                    // sadzba 15 % pri ročných príjmoch do 100 000 €
    danNad: 0.19, danPasmo: 43983.32, danVyssia: 0.25,   // nad 100 000 €: 19 % / 25 % (zjednodušene)
    nczd: 5966.73, nczdKratenie: 14661.11,       // nezdaniteľná časť; pri vyššom základe 14 661,11 − základ / 3
    /* povinné odvody za rok 2026 (pri paušálnych výdavkoch sa odpočítajú navyše); banky posudzujú priznanie za rok 2026, meniť až s ďalším priznaním */
    odvody: {koef: 1.486, soc: 0.3315, zdr: 0.16, socMin: 914.40, socMax: 16764, zdrMin: 762,
      bezSoc: 2876.90, mikroDo: 9144, mikro: 131.34}   // ročný príjem: do 2 876,90 € bez sociálneho, do 9 144 € mikroodvod mesačne
  }
};
