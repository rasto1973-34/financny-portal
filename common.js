/* VSG online.sk – spoločná hlavička, päta, cookies a údaje poradcu */
{
const S = window.SPOLOCNE || {};
const ALL = window.PORADCOVIA || {};
const q = new URLSearchParams(location.search);
const slug = ALL[q.get('p')] ? q.get('p') : null;
const AG = ALL[slug] || ALL.vsg || Object.values(ALL)[0] || {kody:{}};
const isAdv = !!slug && !AG.firma;
const tel = AG.telefon || S.telefon || '';
const mail = AG.email || S.email || '';
const page = document.body.dataset.page || '';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const telHref = v => 'tel:' + String(v).replace(/\s/g, '');
const $ = id => document.getElementById(id);

const NAV = [['poistenie.html','Poistenie','poistenie'],['investicie.html','Investície','investicie'],['hypoteka.html','Hypotéka','hypoteka'],['spolupraca.html','Spolupráca','spolupraca'],['index.html#kontakt','Kontakt','']];
const navHtml = NAV.map(([h,l,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join('');

/* header */
const hdr = $('hdr');
if (hdr) hdr.outerHTML = `
<div id="test"${S.test ? '' : ' hidden'}>Testovacia verzia webu.</div>
<header class="top"><div class="w hd">
  <a class="lg" href="index.html"><img src="vsg-logo-biele.svg" alt="VSG online.sk" width="212" height="108"></a>
  <nav aria-label="Hlavné menu">${navHtml}</nav>
  <a class="tel" href="${telHref(tel)}">${esc(tel)}</a>
  <button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
</div>
<div id="menu">${navHtml}<a class="tel" href="${telHref(tel)}">Infolinka ${esc(tel)}</a></div>
</header>
${isAdv ? `<div class="me"><div class="w">Váš poradca: <b>${esc(AG.meno)}</b> · <a href="${telHref(tel)}">${esc(tel)}</a></div></div>` : ''}`;

/* footer */
const ftr = $('ftr');
if (ftr) ftr.outerHTML = `
<footer><div class="w">
  <span>© ${new Date().getFullYear()} ${esc(S.firma)}</span>
  <a href="ochrana-udajov.html">Ochrana osobných údajov</a>
  <a href="cookies.html">Cookies</a>
  <a href="spolupraca.html">Spolupráca</a>
  <a class="pz" href="${esc(S.partnerskaZona)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg>Partnerská zóna</a>
  <p class="law">${isAdv
    ? `${esc(AG.meno)}, finančný agent${AG.nbs ? ', registrácia NBS č. ' + esc(AG.nbs) : ''}. Finančné sprostredkovanie vykonáva v mene samostatného finančného agenta ${esc(S.sfa)}`.replace(/\.?$/, '.')
    : `${esc(S.firma)}, ${esc(S.adresa)}. Podriadený finančný agent samostatného finančného agenta ${esc(S.sfa)}${S.nbsFirmy ? ', registrácia NBS č. ' + esc(S.nbsFirmy) : ''}`.replace(/\.?$/, '.')}
    Výpočty na tomto webe sú orientačné a nie sú ponukou ani odporúčaním.</p>
</div></footer>
<div id="cb" role="dialog" aria-label="Nastavenia cookies">
  <p>Web používa nevyhnutné cookies. Kalkulačky poistenia od partnera môžu ukladať vlastné cookies, preto ich načítame len s vaším súhlasom. <a href="cookies.html">Viac o cookies</a></p>
  <div class="opts"><label><input type="checkbox" checked disabled> Nevyhnutné</label><label><input type="checkbox" id="cF"> Kalkulačky partnera</label></div>
  <div class="bt"><button class="btn t" type="button" id="cAll">Prijať všetko</button><button class="btn s" type="button" id="cSave">Uložiť výber</button><button class="btn s" type="button" id="cNec">Len nevyhnutné</button></div>
</div>`;

/* keep ?p= on internal links */
if (slug) document.querySelectorAll('a[href]').forEach(a => {
  const h = a.getAttribute('href');
  if (/^[a-z-]+\.html/.test(h)) { const [base, hash] = h.split('#'); a.setAttribute('href', base + '?p=' + encodeURIComponent(slug) + (hash ? '#' + hash : '')); }
});

/* fill contact data */
const F = {meno: AG.meno, firma: S.firma, adresa: S.adresa, telefon: tel, email: mail, rola: AG.rola || ''};
document.querySelectorAll('[data-f]').forEach(e => {
  const v = F[e.dataset.f] || '';
  e.textContent = v;
  if (e.tagName === 'A') e.href = e.dataset.f === 'telefon' ? telHref(v) : e.dataset.f === 'email' ? 'mailto:' + v : e.href;
});
document.querySelectorAll('[data-adv]').forEach(e => e.hidden = !isAdv);
document.querySelectorAll('[data-firm]').forEach(e => e.hidden = isAdv);

/* menu */
$('burger').addEventListener('click', () => { const on = $('menu').classList.toggle('on'); $('burger').setAttribute('aria-expanded', on); });

/* forms: no sending yet */
document.querySelectorAll('form.frm').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const m = f.querySelector('.msg');
  if (m) m.textContent = 'Ďakujeme. Formulár je zatiaľ v testovacom režime a správu ešte neodosiela. Zavolajte nám prosím na ' + tel + '.';
  f.reset();
}));

/* cookies consent */
let consent = null;
try { consent = JSON.parse(localStorage.getItem('cookieConsent')); } catch(_) {}
const subs = [];
const setC = f => { consent = {f, t: Date.now()}; try { localStorage.setItem('cookieConsent', JSON.stringify(consent)); } catch(_) {} $('cb').classList.remove('on'); subs.forEach(fn => fn(consent)); };
$('cAll').addEventListener('click', () => setC(true));
$('cNec').addEventListener('click', () => setC(false));
$('cSave').addEventListener('click', () => setC($('cF').checked));
if (!consent) $('cb').classList.add('on');

window.VSG = {
  AG, S, slug, isAdv, tel, esc,
  consent: () => consent,
  setConsent: setC,
  onConsent: fn => subs.push(fn),
  openConsent: () => { $('cF').checked = !!consent?.f; $('cb').classList.add('on'); }
};
}
