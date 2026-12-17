/*
  ZOZNAM PORADCOV (PFA)
  Každý poradca má vlastný záznam. Web daného poradcu sa otvorí na adrese:
    https://rasto1973-34.github.io/financny-portal/?p=SKRATKA   (napr. ?p=andrea-lackovicova)
  Bez ?p=... sa zobrazí prvý poradca v zozname.

  Nový poradca: skopírujte celý blok { ... } a zmeňte skratku, meno a kódy.
  Kódy kalkulačiek (dlhé id) a promo kód sú v brokerportáli pri každej kalkulačke.
  Prázdny kód ('') = kalkulačka sa nezobrazí, ukáže sa len informácia.
*/
window.PORADCOVIA = {

  'andrea-lackovicova': {
    meno:    'Andrea Lackovičová',
    rola:    'Finančný agent pre poistenie',
    telefon: '+421 915 337 323',
    email:   'andrea.lackovicova@universal.sk',
    nbs:     '',
    promo:   '3407-P3659',
    kody: {
      pzp:   '853ce8103a733efab4c864717ba76ab20012031d',
      kasko: '555ca537833bc4767dcb5e66c525e7920751a35b',
      dbd:   '683435e95ed2eb1a14a47fc5a53a80d44dc91b8d',
      cp:    'a334e117a0c7948cad619957d25f57ace65758a9',
      pzz:   'eb250bf756a5dd5d1306343fc90d13804d605d62',
      vse:   'd37e3e8e5900efd05481eef3a5aa4512772910ed'
    }
  },

  'novy-poradca': {
    meno:    'Nový Poradca',
    rola:    'Finančný agent pre poistenie',
    telefon: '',
    email:   '',
    nbs:     '',
    promo:   '',
    kody: { pzp: '', kasko: '', dbd: '', cp: '', pzz: '', vse: '' }
  }

};

/* Spoločné pre všetkých */
window.SPOLOCNE = {
  sfa:  'Universal maklérsky dom a.s.',
  test: true   // false = skryje žltý pruh „Testovacia verzia“
};
