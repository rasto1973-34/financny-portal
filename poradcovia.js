/*
  ÚDAJE FIRMY A PORADCOV

  Firemná verzia webu:   https://.../                 (záznam 'vsg')
  Stránka poradcu:       https://.../?p=V0009         (otvorí rovno kalkulačky poistenia)
  Vstup pre poradcov:    https://.../#poradca         (poradca zadá svoj kód)

  Každý riadok = jeden človek:
    rola: 'PFA'   – licencovaný agent; má iniciály a kód v hlavičke a zónu pre PFA
    rola: 'tiper' – tipér; nič v hlavičke, len oznam v päte; kopíruje rozcestník svojho PFA
    aktivny:      – false = čaká na registráciu: kód sa zatiaľ nedá použiť (prihlásenie ani stránka ?p=)
    telefon:      – (nepovinné) číslo PFA do správ pri zdieľaní; bez neho sa uvedie infolinka firmy
    email:        – (nepovinné) e-mail PFA do správ pri zdieľaní
    pod:          – pri tipérovi kód jeho PFA alebo 'vsg' = priamo pod firmou (promo a kalkulačky sa berú odtiaľ)
    promo:        – promo kód z brokerportálu; z neho sa skladajú všetky odkazy
*/
window.SPOLOCNE = {
  firma:   'VSG – ÚVERY s.r.o.',
  adresa:  'Hurbanovo nám. 61/68, 972 01 Bojnice',
  telefon: '+421 948 166 000',
  email:   'podpora@vsg-slovakia.sk',
  emailSpravy: 'vsg@universal.sk',   // e-mail do správ pri zdieľaní z hlavnej stránky
  // fakturačné údaje (verejné, z obchodného registra) – v päte s tlačidlom Kopírovať všetko; prázdne riadky sa nezobrazia
  fakturacne: [
    'VSG - ÚVERY s.r.o.',
    'Hurbanovo námestie 61/68',
    '972 01 Bojnice',
    'IČO: 50160087',
    'DIČ: 2120192833',
    'IČ DPH: SK2120192833',
    'IBAN: SK22 1100 0000 0029 4901 7000',
  ],
  pfaText: 'Podriadený finančný agent samostatného finančného agenta Universal maklérsky dom a.s., registrácia NBS č. 213488.',
  orZapis: 'Zapísaná v Obchodnom registri Okresného súdu Trenčín, oddiel Sro, vložka č. 32553/R.',
  nbsFirmy:'213488',                                   // registračné číslo firmy v NBS
  sfa:     'Universal maklérsky dom a.s.',
  kalkulacka: 'https://mojakalkulacka.universal.sk/',   // oficiálne odkazy Universal
  partnerskaZona: 'https://umd.universal.sk/user/login?destination=oauth2/authorize',
  webmail: 'https://webmail.universal.sk/',   // webmail (pošta)
  pocitadlo: '/api/udalost',   // anonymné počítadlo udalostí (prihlásenia, zdieľania…); prázdne = vypnuté
  statistika: 'f0f2684dadda4a6498c99c347bd66a41',   // Cloudflare Web Analytics – token z kódu (nie je tajný); prázdne = štatistika vypnutá
  test:    true                                  // false = skryje žltý pruh „Testovacia verzia“
};

const PROMO_VSG = '3517-P3659';   // firemný promo kód: má ho každý, kto ešte nemá vlastný od Universalu (kódy sa nikdy nevymýšľajú)
const KODY_VSG = {
  pzp:   '853ce8103a733efab4c864717ba76ab20012031d',
  kasko: '555ca537833bc4767dcb5e66c525e7920751a35b',
  cp:    'a334e117a0c7948cad619957d25f57ace65758a9',
  dbd:   '683435e95ed2eb1a14a47fc5a53a80d44dc91b8d',
  pzz:   'eb250bf756a5dd5d1306343fc90d13804d605d62',
  rozcestnik: 'd37e3e8e5900efd05481eef3a5aa4512772910ed'
};

// časť adresy oficiálneho odkazu pre každú kalkulačku: mojakalkulacka.universal.sk/pzp?promo_kod=...
window.ODKAZY = { pzp:'pzp', kasko:'kasko', cp:'cp', dbd:'dbd', pzz:'zodp', rozcestnik:'dashboard' };

window.PORADCOVIA = {

  // FIRMA – predvolená verzia webu
  'vsg': {
    firma:   true,
    meno:    'VSG – ÚVERY s.r.o.',
    telefon: '+421 948 166 000',
    email:   'vsg@universal.sk',
    promo:   '3517-P3659',
    kody:    KODY_VSG
  },

  // PORADCOVIA – kód = interné číslo UNIVERSAL. Zatiaľ všetci ako PFA, kým nepríde databáza.
  // Príklad tipéra: 'V0123': { rola: 'tiper', pod: 'V0009' },
  // Promo kódy poradcov sú skutočné (brokerportál). Kódy kalkulačiek sú firemné – poradcu identifikuje promo kód (data-promo).
  // nbs = registračné číslo v NBS (pod Universalom), nbsFirma = firma, na ktorú je zápis.
  // Keď poradca dodá svoje kódy, nahraďte KODY_VSG jeho kódmi: kody: { pzp:'...', kasko:'...', cp:'...', dbd:'...', pzz:'...' }
  'V0002': { rola: 'PFA', inicialy: 'RU', meno: 'Rastislav Uhlíř', telefon: '0905 910 910', email: 'rastislav.uhlir@universal.sk', foto: 'foto/V0002.jpg', fotoSuhlas: 'ano', promo: '3471-V0002', kody: KODY_VSG },
  'V0001': { rola: 'tiper', pod: 'vsg', promo: '3516-V0002' },       // tipér priamo pod VSG – ÚVERY s.r.o.
  'V1172': { rola: 'PFA', inicialy: 'AL', meno: 'Andrea Lackovičová', foto: 'foto/V1172.jpg', fotoSuhlas: 'ano', telefon: '0915 337 323', nbs: '296507', nbsFirma: 'LA OFFICE s.r.o.', promo: '3477-V1172', kody: KODY_VSG },
  'V0009': { rola: 'PFA', inicialy: 'RC', meno: 'Roman Chilý', foto: 'foto/V0009.jpg?v=3', fotoSuhlas: 'ano', telefon: '0915 883 425', nbs: '296500', promo: '3474-V0009', kody: KODY_VSG },
  'V0015': { rola: 'PFA', inicialy: 'JŠ', meno: 'Jaroslav Švantner', foto: 'foto/V0015.jpg?v=4', fotoSuhlas: 'ano', telefon: '0915 983 819', nbs: '296501', promo: '3473-V0015', kody: KODY_VSG },
  'V0022': { rola: 'PFA', inicialy: 'JT', meno: 'Jaroslav Tunák', foto: 'foto/V0022.jpg?v=3', fotoSuhlas: 'ano', telefon: '0907 663 920', nbs: '296505', promo: '3478-V0022', kody: KODY_VSG },
  'V1111': { rola: 'PFA', inicialy: 'RH', meno: 'Richard Hudec', telefon: '0905 910 986', nbs: '296508', promo: '3485-V1111', kody: KODY_VSG },
  'V0018': { rola: 'PFA', inicialy: 'VM', meno: 'Vladimír Mulik', foto: 'foto/V0018.jpg?v=2', fotoSuhlas: 'ano', telefon: '0905 240 927', promo: '3515-V0018', kody: KODY_VSG },
  'V1198': { aktivny: false, rola: 'PFA', inicialy: 'MV', meno: 'Miloš Vágner', telefon: '0911 542 450', promo: PROMO_VSG, kody: KODY_VSG },
  'V1194': { rola: 'PFA', inicialy: 'LC', meno: 'Lívia Csóka', telefon: '0907 218 457', promo: '3488-V1194', kody: KODY_VSG },
  'V1792': { aktivny: false, rola: 'PFA', inicialy: 'AP', meno: 'Andrii Poida', telefon: '0950 773 196', nbs: '296520', nbsFirma: 'AYP Management s. r. o.', promo: PROMO_VSG, kody: KODY_VSG },

  // TIPÉRI s vlastným promo kódom (skutočné kódy, zapnutí 30. 12. 2026); kontakt a kalkulačky má firma
  'V1601': { rola: 'tiper', pod: 'vsg', promo: '3511-P3659' },
  'V1679': { rola: 'tiper', pod: 'vsg', promo: '3512-P3659' },
  'V2001': { rola: 'tiper', pod: 'vsg', promo: '3492-P3659' },
  'V2002': { rola: 'tiper', pod: 'vsg', promo: '3493-P3659' },
  'V2003': { rola: 'tiper', pod: 'vsg', promo: '3494-P3659' },
  'V2004': { rola: 'tiper', pod: 'vsg', promo: '3495-P3659' },
  'V2005': { rola: 'tiper', pod: 'vsg', promo: '3496-P3659' },
  'V2006': { rola: 'tiper', pod: 'vsg', promo: '3497-P3659' },
  'V2007': { rola: 'tiper', pod: 'vsg', promo: '3513-P3659' },
  'V2008': { rola: 'tiper', pod: 'vsg', promo: '3498-P3659' },
  'V2009': { rola: 'tiper', pod: 'vsg', promo: '3491-P3659' },
  'V2010': { rola: 'tiper', pod: 'vsg', promo: '3499-P3659' },
  'V2011': { rola: 'tiper', pod: 'vsg', promo: '3510-P3659' },
  'V2012': { rola: 'tiper', pod: 'vsg', promo: '3500-P3659' },
  'V2013': { rola: 'tiper', pod: 'vsg', promo: '3501-P3659' },
  'V2015': { rola: 'tiper', pod: 'vsg', promo: '3502-P3659' },
  'V2016': { rola: 'tiper', pod: 'vsg', promo: '3503-P3659' },
  'V2017': { rola: 'tiper', pod: 'vsg', promo: '3504-P3659' },
  'V2018': { rola: 'tiper', pod: 'vsg', promo: '3505-P3659' },
  'V2019': { rola: 'tiper', pod: 'vsg', promo: '3509-P3659' },
  'V2020': { rola: 'tiper', pod: 'vsg', promo: '3506-P3659' },
  'V2021': { rola: 'tiper', pod: 'vsg', promo: '3508-P3659' },
  'V2022': { rola: 'tiper', pod: 'vsg', promo: '3507-P3659' },

  // VZOROVÝ PORADCA na skúšanie (napr. pre tých, čo čakajú na registráciu) – firemný promo kód, zmluvy idú firme
  'V9999': { rola: 'tiper', pod: 'vsg', vzor: true },   // vzorový tipér – na ukážku, ako stránka vyzerá pre tipéra
  'V7777': { rola: 'PFA', vzor: true, meno: 'Janko Mrkvička', telefon: '0999 123 456', email: 'janko.mrkvicka@vsgonline.sk', promo: '3517-P3659', kody: KODY_VSG },

};
