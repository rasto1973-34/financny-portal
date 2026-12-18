/* VSG online.sk – spoločná hlavička, päta, cookies a údaje poradcu */
{
const S = window.SPOLOCNE || {};
const ALL = window.PORADCOVIA || {};
const q = new URLSearchParams(location.search);
const findKey = v => { v = String(v || '').trim().toLowerCase(); return Object.keys(ALL).find(k => k.toLowerCase() === v && !ALL[k].firma) || null; };
const slug = findKey(q.get('p'));
const RAW = ALL[slug] || ALL.vsg || Object.values(ALL)[0] || {kody:{}};
const isTip = !!slug && RAW.rola === 'tiper';
const PFA = isTip ? (ALL[RAW.pod] || ALL.vsg) : RAW;     // tipér používa promo a kalkulačky svojho PFA
const AG = isTip ? Object.assign({}, PFA, RAW, {promo: PFA.promo, kody: PFA.kody, inicialy: '', meno: '', firma: false}) : RAW;
const isAdv = !!slug && !AG.firma;
const link = (k, promo) => (S.kalkulacka || '') + ((window.ODKAZY || {})[k] || k) + '?promo_kod=' + encodeURIComponent(promo || AG.promo || '');
let me = null; try { me = localStorage.getItem('vsgPoradca'); } catch(_) {}
const isMe = isAdv && me === slug;              // poradca prihlásený na svojej stránke
const tel = AG.telefon || S.telefon || '';
const mail = AG.email || S.email || '';
const page = document.body.dataset.page || '';
/* stránka poradcu = len kalkulačky poistenia (okrem právnych stránok) */
if (isAdv && !['poistenie','ochrana','cookies'].includes(page)) {
  const h = location.hash === '#kontakt' ? '' : location.hash;
  location.replace('poistenie.html?p=' + encodeURIComponent(slug) + h);
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const badge = isAdv && !isTip ? `<span class="adv" id="adv" title="Stránka poradcu ${esc(slug)}"><b>${esc(AG.inicialy || '')}</b><small>${esc(slug)}</small></span>` : '';
/* iniciály a kód v písme loga: rovnaká výška a rozloženie ako VSG / ONLINE.SK */
const mark = (top, bot) => {
  const G = window.VSG_GLYPHS; if (!G) return '';
  const run = (f, txt, size, tr) => { const k = size / G[f].upm; let x = 0, p = '';
    for (const ch of txt) { const g = G[f].g[ch]; if (!g) continue; p += `<path transform="translate(${x.toFixed(1)} 0) scale(${k.toFixed(4)})" d="${g[1]}"/>`; x += g[0] * k + tr; }
    return {p, w: x - tr}; };
  top = String(top).toUpperCase(); bot = String(bot).toUpperCase();
  const capT = G.b.cap * 100 / G.b.upm, capB = G.x.cap * 27 / G.x.upm, H = capT + 12 + capB + 4;
  const t = run('b', top, 100, -4); let b = run('x', bot, 27, 6);
  if (b.w < t.w && bot.length > 1) b = run('x', bot, 27, 6 + (t.w - b.w) / (bot.length - 1));
  const W = Math.max(t.w, b.w);
  return `<svg viewBox="0 0 ${(W + 4).toFixed(1)} ${H.toFixed(1)}" aria-hidden="true"><g fill="#fff" transform="translate(${(2 + (W - t.w) / 2).toFixed(1)} ${(capT + 2).toFixed(1)})">${t.p}</g><g fill="#7fd9cc" transform="translate(${(2 + (W - b.w) / 2).toFixed(1)} ${(H - 2).toFixed(1)})">${b.p}</g></svg>`;
};
const telHref = v => 'tel:' + String(v).replace(/\s/g, '');
const $ = id => document.getElementById(id);

const NAV = [['poistenie.html','Poistenie','poistenie'],['investicie.html','Investície','investicie'],['hypoteka.html','Hypotéka','hypoteka'],['spolupraca.html','Spolupráca','spolupraca'],['index.html#kontakt','Kontakt','']];
const navHtml = isAdv ? '' : NAV.map(([h,l,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join('');

/* header */
const hdr = $('hdr');
if (hdr) hdr.outerHTML = `
<div id="test"${S.test ? '' : ' hidden'}>Testovacia verzia webu.</div>
<header class="top${isAdv ? ' am' : ''}"><div class="w hd">
  <a class="lg" href="${isAdv ? 'poistenie.html' : 'index.html'}"><img src="vsg-logo-biele.svg" alt="VSG online.sk" width="212" height="108"></a>
  ${badge}
  <nav aria-label="Hlavné menu">${navHtml}</nav>
  <a class="tel" href="${telHref(tel)}">${esc(tel)}</a>
  <button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
</div>
<div id="menu">${navHtml}<a class="tel" href="${telHref(tel)}">Infolinka ${esc(tel)}</a>
  <div class="mz"><a href="${esc(S.partnerskaZona)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg>Partnerská zóna</a><button type="button" id="advMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11.5 10.5H23v3h-1.5v3.5h-3v-3.5h-7z"/></svg>Pre poradcov</button></div>
</div>
</header>
${isMe && !isTip ? `<div class="me"><div class="w">Ste na svojej stránke <b>${esc(AG.inicialy || '')} · ${esc(slug)}</b>. Pri kalkulačkách poistenia môžete odkaz kopírovať alebo rovno poslať.</div></div>` : ''}`;

/* footer */
const ftr = $('ftr');
if (ftr) ftr.outerHTML = `
<footer><div class="w">
  <span>© ${new Date().getFullYear()} ${esc(S.firma)}</span>
  <a href="ochrana-udajov.html">Ochrana osobných údajov</a>
  <a href="cookies.html">Cookies</a>
  ${isAdv ? '' : '<a href="spolupraca.html">Spolupráca</a>'}
  <div class="fbt"><a class="pz" href="${esc(S.partnerskaZona)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg>Partnerská zóna</a>
  <button class="pz pa" type="button" id="advBtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11.5 10.5H23v3h-1.5v3.5h-3v-3.5h-7z"/></svg>${isMe ? (isTip ? 'Prihlásený: ' : esc(AG.inicialy || '') + ' · ') + esc(slug) : 'Pre poradcov'}</button></div>
  <p class="law">${isAdv && AG.meno
    ? `${esc(AG.meno)}, finančný agent${AG.nbs ? ', registrácia NBS č. ' + esc(AG.nbs) : ''}. Finančné sprostredkovanie vykonáva v mene samostatného finančného agenta ${esc(S.sfa)}`.replace(/\.?$/, '.')
    : `${esc(S.firma)}, ${esc(S.adresa)}. Podriadený finančný agent samostatného finančného agenta ${esc(S.sfa)}${S.nbsFirmy ? ', registrácia NBS č. ' + esc(S.nbsFirmy) : ''}`.replace(/\.?$/, '.')}
    Výpočty na tomto webe sú orientačné a nie sú ponukou ani odporúčaním.</p>
</div></footer>
<div id="cb" role="dialog" aria-label="Nastavenia cookies">
  <p>Web používa nevyhnutné cookies. Kalkulačky poistenia od partnera môžu ukladať vlastné cookies, preto ich načítame len s vaším súhlasom. <a href="cookies.html">Viac o cookies</a></p>
  <div class="opts"><label><input type="checkbox" checked disabled> Nevyhnutné</label><label><input type="checkbox" id="cF"> Kalkulačky partnera</label></div>
  <div class="bt"><button class="btn t" type="button" id="cAll">Prijať všetko</button><button class="btn s" type="button" id="cSave">Uložiť výber</button><button class="btn s" type="button" id="cNec">Len nevyhnutné</button></div>
</div>
<dialog id="advD" aria-labelledby="advT">
  <button class="x" type="button" id="advX" aria-label="Zavrieť">×</button>
  <img src="vsg-logo-biele.svg" alt="" width="212" height="108">
  ${isMe ? `
  <h2 id="advT">Ste prihlásený</h2>
  <p class="kod">${esc(AG.inicialy || '')} <span>${esc(slug)}</span></p>
  <p>${isTip ? 'Pri kalkulačkách môžete poslať <b>rozcestník</b>, v ktorom si každý sám vyberie poistenie; zmluva sa uzavrie cez vášho PFA.' : 'Kalkulačky na tejto stránke uzatvárajú zmluvy na váš promo kód. Pri každom poistení môžete odkaz <b>kopírovať</b> alebo poslať cez WhatsApp, SMS či e-mail.'}</p>
  <a class="btn t" href="poistenie.html?p=${encodeURIComponent(slug)}">Kalkulačky poistenia</a>
  <button class="lnk" type="button" id="advOut">Odhlásiť sa z tohto zariadenia</button>` : `
  <h2 id="advT">Vstup pre poradcov</h2>
  <p>Zadajte svoj kód poradcu. Otvorí sa vaša stránka s kalkulačkami a odkazmi, ktoré môžete posielať.</p>
  <form id="advf" novalidate>
    <div class="otp" id="otp" role="group" aria-label="Kód poradcu: písmeno a 4 číslice">
      <input maxlength="1" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Písmeno">
      <input maxlength="1" inputmode="numeric" autocomplete="off" aria-label="1. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" aria-label="2. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" aria-label="3. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" aria-label="4. číslica">
    </div>
    <input type="hidden" id="advc">
    <button class="btn t" type="submit">Otvoriť moju stránku →</button>
    <p id="advm" role="status"></p>
  </form>`}
  <a class="pzl" href="${esc(S.partnerskaZona)}" rel="noopener">Hľadáte zmluvy a provízie? Partnerská zóna UMD →</a>
</dialog>`;

/* badge v písme loga (znak.js sa načíta len na stránke poradcu) */
if (isAdv && !isTip) { const z = document.createElement('script'); z.src = 'znak.js';
  z.onload = () => { const svg = mark(AG.inicialy || '', slug); const a = $('adv'); if (svg && a) { a.innerHTML = svg + `<span class="sr">${esc(AG.inicialy || '')} ${esc(slug)}</span>`; a.classList.add('svg'); } };
  document.head.appendChild(z); }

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
const showAdv = isAdv && !!AG.meno;
document.querySelectorAll('[data-adv]').forEach(e => e.hidden = !showAdv);
document.querySelectorAll('[data-firm]').forEach(e => e.hidden = showAdv);

/* Som poradca */
$('advf')?.addEventListener('submit', e => {
  e.preventDefault();
  const k = findKey($('advc').value);
  if (!/^[A-Z]\d{4}$/i.test($('advc').value)) { $('advm').textContent = 'Zadajte písmeno a 4 číslice, napríklad V0009.'; $('otp').classList.add('bad'); return; }
  if (!k) { $('advm').textContent = 'Tento kód nepoznáme. Skontrolujte ho, prosím.'; $('otp').classList.add('bad'); return; }
  try { localStorage.setItem('vsgPoradca', k); } catch(_) {}
  location.href = 'poistenie.html?p=' + encodeURIComponent(k);
});
const advOpen = () => { const d = $('advD'); if (!d.open) d.showModal(); setTimeout(() => (box.find(b => !b.value) || box[0])?.focus(), 50); };
$('advBtn').addEventListener('click', advOpen);
$('advMenu')?.addEventListener('click', () => { $('menu').classList.remove('on'); $('burger').setAttribute('aria-expanded', false); advOpen(); });
$('advX').addEventListener('click', () => $('advD').close());
$('advD').addEventListener('click', e => { if (e.target === $('advD')) $('advD').close(); });
/* 5 okienok: písmeno + 4 číslice, posun kurzora, vloženie celého kódu */
const box = [...document.querySelectorAll('#otp input')];
const ok = (i, c) => i === 0 ? /^[a-zA-ZÀ-ž]$/.test(c) : /^\d$/.test(c);
const sync = () => { $('advc').value = box.map(b => b.value).join(''); $('otp').classList.remove('bad'); $('advm').textContent = ''; };
const fill = (from, txt) => {
  let i = from;
  for (const c of String(txt).replace(/\s/g, '')) { if (i >= box.length) break; if (ok(i, c)) box[i++].value = c.toUpperCase(); }
  sync(); box[Math.min(i, box.length - 1)].focus();
  if (box.every(b => b.value)) $('advf').requestSubmit();
};
box.forEach((b, i) => {
  b.addEventListener('input', () => { const v = b.value; b.value = ''; fill(i, v); });
  b.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !b.value && i) { box[i - 1].value = ''; box[i - 1].focus(); sync(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' && i) box[i - 1].focus();
    if (e.key === 'ArrowRight' && i < box.length - 1) box[i + 1].focus();
  });
  b.addEventListener('paste', e => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); });
  b.addEventListener('focus', () => b.select());
});
if (location.hash === '#poradca') advOpen();
addEventListener('hashchange', () => { if (location.hash === '#poradca') advOpen(); });
$('advOut')?.addEventListener('click', () => { try { localStorage.removeItem('vsgPoradca'); } catch(_) {} location.reload(); });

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
  AG, S, slug, isAdv, isMe, isTip, link, tel, esc,
  consent: () => consent,
  setConsent: setC,
  onConsent: fn => subs.push(fn),
  openConsent: () => { $('cF').checked = !!consent?.f; $('cb').classList.add('on'); }
};
}
