/*
  ÚDAJE FIRMY A PORADCOV

  Firemná verzia webu:      https://.../                       (prvý záznam, 'vsg')
  Verzia poradcu:           https://.../?p=KOD                 (napr. ?p=V0009)
  Konkrétne poistenie:      https://.../poistenie.html?p=V0009#pzp
                            (#pzp, #kasko, #cp, #dbd, #pzz)

  Poradca môže aj dole na stránke kliknúť „Som poradca“ a zadať svoj kód.
  Potom vidí pri kalkulačkách tlačidlo na skopírovanie odkazu pre klienta.

  Nový poradca: skopírujte celý blok { ... }, zmeňte kód, iniciály a kódy kalkulačiek.
  Meno poradcu sa na stránke nezobrazuje, len iniciály a kód.
  Kódy kalkulačiek (dlhé id) a promo kód sú v brokerportáli pri každej kalkulačke.
  Prázdny kód ('') = kalkulačka sa nezobrazí.
*/
window.SPOLOCNE = {
  firma:   'VSG – ÚVERY s.r.o.',
  adresa:  'Hurbanovo nám. 61/68, 972 01 Bojnice',
  telefon: '+421 948 166 000',
  email:   'podpora@vsg-slovakia.sk',
  nbsFirmy:'',                                   // registračné číslo firmy v NBS
  sfa:     'Universal maklérsky dom a.s.',
  partnerskaZona: 'https://umd.universal.sk/user/login?destination=oauth2/authorize',
  test:    true                                  // false = skryje žltý pruh „Testovacia verzia“
};

const KODY_VSG = {
  pzp:   '853ce8103a733efab4c864717ba76ab20012031d',
  kasko: '555ca537833bc4767dcb5e66c525e7920751a35b',
  cp:    'a334e117a0c7948cad619957d25f57ace65758a9',
  dbd:   '683435e95ed2eb1a14a47fc5a53a80d44dc91b8d',
  pzz:   'eb250bf756a5dd5d1306343fc90d13804d605d62'
};

window.PORADCOVIA = {

  // FIRMA – predvolená verzia webu
  'vsg': {
    firma:   true,
    meno:    'VSG – ÚVERY s.r.o.',
    telefon: '+421 948 166 000',
    email:   'podpora@vsg-slovakia.sk',
    promo:   '3407-P3659',
    kody:    KODY_VSG
  },

  // PORADCOVIA – kód = interné číslo UNIVERSAL, na webe sa zobrazia len iniciály a kód.
  // TEST: promo kódy sú zatiaľ vymyslené (3710, 3711, ...) a kódy kalkulačiek sú firemné.
  // Keď poradca dodá svoje kódy, nahraďte KODY_VSG jeho kódmi: kody: { pzp:'...', kasko:'...', cp:'...', dbd:'...', pzz:'...' }
  'V0002': { inicialy: 'RU', promo: '3711-P3659', kody: KODY_VSG },
  'V0001': { inicialy: 'MB', promo: '3712-P3659', kody: KODY_VSG },
  'V1172': { inicialy: 'AL', promo: '3713-P3659', kody: KODY_VSG },
  'V0009': { inicialy: 'RC', promo: '3710-P3659', kody: KODY_VSG },
  'V0015': { inicialy: 'JŠ', promo: '3714-P3659', kody: KODY_VSG },
  'V0022': { inicialy: 'JT', promo: '3715-P3659', kody: KODY_VSG },
  'V1111': { inicialy: 'RH', promo: '3716-P3659', kody: KODY_VSG },
  'V0018': { inicialy: 'VM', promo: '3717-P3659', kody: KODY_VSG },
  'V1601': { inicialy: 'RB', promo: '3718-P3659', kody: KODY_VSG },
  'V1679': { inicialy: 'MP', promo: '3719-P3659', kody: KODY_VSG },
  'V1071': { inicialy: 'NS', promo: '3720-P3659', kody: KODY_VSG },
  'V1198': { inicialy: 'MV', promo: '3721-P3659', kody: KODY_VSG },
  'V1194': { inicialy: 'LC', promo: '3722-P3659', kody: KODY_VSG },
  'V1792': { inicialy: 'AP', promo: '3723-P3659', kody: KODY_VSG },

};
