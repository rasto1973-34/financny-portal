/* VSG online.sk – spoločná hlavička, päta, cookies a údaje poradcu */
{
const S = window.SPOLOCNE || {};
const ALL = window.PORADCOVIA || {};
const q = new URLSearchParams(location.search);
const findAny = v => { v = String(v || '').trim().toLowerCase(); return Object.keys(ALL).find(k => k.toLowerCase() === v && !ALL[k].firma) || null; };
const findKey = v => { const k = findAny(v); return k && ALL[k].aktivny !== false ? k : null; };   // neaktívny kód = zatiaľ nefunguje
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
/* stránka poradcu aj tipéra = poistenie, investície, hypotéka (+ právne stránky) */
if (isAdv && !['poistenie','investicie','hypoteka','ochrana','cookies'].includes(page)) {   // poradca aj tipér: poistenie, investície, hypotéka
  const h = location.hash === '#kontakt' ? '' : location.hash;
  location.replace('poistenie.html?p=' + encodeURIComponent(slug) + h);
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NM = (AG.meno || '').trim().split(/\s+/);
const advLbl = isMe ? 'Prihlásený: ' + esc(slug) : 'Pre poradcov';   // rovnaký text v pätičke aj v menu
const badge = !isAdv ? '' : isTip
  ? (RAW.vzor ? `<span class="adv vzt" id="adv" title="Vzorová stránka tipéra ${esc(slug)}"><em class="vz">VZOR</em><small>${esc(slug)}</small></span>`
     : isMe ? `<span class="adv vzt" id="adv" title="Prihlásený tipér ${esc(slug)}"><small>${esc(slug)}</small></span>` : '')   // tipér: kód vidí len on sám (prihlásený); vzor so štítkom
  : AG.meno
  ? `<span class="adv nm" id="adv"><b>${esc(NM[0])}</b><b>${esc(NM.slice(1).join(' '))}</b><small>${esc(slug)}${AG.vzor ? ' <em class="vz">VZOR</em>' : ''}</small></span>`
  : `<span class="adv" id="adv" title="Stránka poradcu ${esc(slug)}"><b>${esc(AG.inicialy || '')}</b><small>${esc(slug)}</small></span>`;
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
const navHtml = (isAdv ? NAV.slice(0, 3) : NAV).map(([h,l,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join('');

/* header */
const hdr = $('hdr');
if (hdr) hdr.outerHTML = `
<div id="test"${S.test ? '' : ' hidden'} role="note"><button type="button" id="tT" aria-expanded="false" aria-controls="tD"><b><i></i>Testovací režim</b><span class="ts"><span class="td">·</span>Tréningové zmluvy si môžete skúšať na seba.</span><em>Viac ▾</em></button><div id="tD" hidden><p>Uzavrite si tréningovú zmluvu na seba alebo na rodinu a vyskúšajte celý proces. Nezaplatená zmluva nevznikne. Po odladení sa web presunie na vsgonline.sk.</p><p>Ak už máte podpísanú zmluvu a ste odoslaní na registráciu do NBS, prihláste sa svojím ID číslom: <a class="tl" href="#poradca">Pre poradcov</a></p><p>Nemáte ešte kód? Pozrite si, ako stránka vyzerá pre poradcu PFA – kód <b>V7777</b>, alebo pre tipéra – kód <b>V9999</b>.</p><p class="tk">Postrehy a nápady posielajte Rastovi: <span class="tb"><a class="te" href="mailto:rastislav.uhlir@vsg-slovakia.sk?subject=Postrehy%20k%20webu"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>E-mail</a> <a class="tw" href="https://wa.me/421905910910" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>WhatsApp</a></span></p></div></div>
<header class="top${isAdv ? ' am' : ''}"><div class="w hd">
  <a class="lg" href="${isAdv ? 'poistenie.html' : 'index.html'}"><img src="vsg-logo-biele.svg" alt="VSG online.sk" width="212" height="108"></a>
  ${badge}
  <nav aria-label="Hlavné menu">${navHtml}</nav>
  ${isMe ? `<button class="pgb" type="button" id="pgB" aria-expanded="false" aria-controls="pgS" title="Poslať stránku"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg><span>Poslať stránku</span></button>` : `<a class="tel" href="${telHref(tel)}">${esc(tel)}</a>`}
  <button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
</div>
<div id="menu">${navHtml}<a class="tel" href="${telHref(tel)}">${isAdv ? 'Zavolať' : 'Infolinka'} ${esc(tel)}</a>
  <div class="mz"><button type="button" id="advMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11.5 10.5H23v3h-1.5v3.5h-3v-3.5h-7z"/></svg>${advLbl}</button><a href="${esc(S.partnerskaZona)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg>Partnerská zóna</a></div>
</div>
</header>
${isMe ? '<div class="pgs" id="pgS" hidden><div class="w"><div id="pgSb"></div></div></div>' : ''}`;

/* footer */
const ftr = $('ftr');
/* pás „späť" pred pätičkou: verejne → hlavná stránka, na stránke poradcu → jeho poistenie */
const homeH = isAdv ? 'poistenie.html' : 'index.html';
const back = page && !(isAdv && page === 'poistenie')
  ? `<div class="bk"><div class="w"><a class="btn bkh" href="${homeH}">← ${isAdv ? 'Späť na poistenie' : 'Späť na hlavnú stránku'}</a><button class="bku" type="button" onclick="scrollTo({top:0})">↑ Hore</button></div></div>` : '';
if (ftr) ftr.outerHTML = back + `
<footer><div class="w">
  <span>© ${Math.max(2027, new Date().getFullYear())} ${(S.fakturacne || []).length ? `<button class="fakt" type="button" id="fakT" aria-controls="fak" aria-expanded="false"><b>${esc(S.firma)}</b><i>▾</i></button>` : esc(S.firma)}</span>
  <a href="ochrana-udajov.html">Ochrana osobných údajov</a>
  <a href="cookies.html">Cookies</a>
  ${isAdv ? '' : '<a href="spolupraca.html">Spolupráca</a>'}
  <div class="fbt"><button class="pz pa" type="button" id="advBtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11.5 10.5H23v3h-1.5v3.5h-3v-3.5h-7z"/></svg>${advLbl}</button>
  <a class="pz" href="${esc(S.partnerskaZona)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg>Partnerská zóna</a></div>
  ${(S.fakturacne || []).length ? `<details class="fak" id="fak"><summary>Fakturačné údaje</summary><p>${S.fakturacne.filter(Boolean).map(esc).join('<br>')}</p><button class="btn s fakc" type="button" id="fakC">Kopírovať všetko</button><span class="fako" role="status"></span></details>` : ''}
  <p class="law">${isAdv && AG.meno && AG.nbs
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
if (isAdv && !isTip && !AG.meno) { const z = document.createElement('script'); z.src = 'znak.js';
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
  if (!k && findAny($('advc').value)) { $('advm').textContent = 'Váš kód ešte nie je aktivovaný. Medzitým si stránku môžete vyskúšať so vzorovým kódom V7777 (PFA) alebo V9999 (tipér).'; $('otp').classList.add('bad'); return; }
  if (!k) { $('advm').textContent = 'Tento kód nepoznáme. Skontrolujte ho, prosím.'; $('otp').classList.add('bad'); return; }
  try { localStorage.setItem('vsgPoradca', k); } catch(_) {}
  location.href = 'poistenie.html?p=' + encodeURIComponent(k);
});
const advOpen = () => { const d = $('advD'); if (!d.open) d.showModal(); setTimeout(() => (box.find(b => !b.value) || box[0])?.focus(), 50); };
$('advBtn').addEventListener('click', advOpen);
/* testovacia lišta: zbalená / rozbalená, voľba sa pamätá */
const tSet = o => { $('tD').hidden = !o; $('tT').setAttribute('aria-expanded', o); $('test').classList.toggle('op', o); $('tT').querySelector('em').textContent = o ? 'Menej ▴' : 'Viac ▾'; try { localStorage.setItem('vsgTest', o ? '1' : '0'); } catch(_) {} };
try { if (localStorage.getItem('vsgTest') === '1') tSet(true); } catch(_) {}
$('tT').addEventListener('click', () => tSet($('tD').hidden));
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
if (location.hash === '#odhlaseny') { history.replaceState(null, '', location.pathname); addEventListener('load', () => { scrollTo({top: document.body.scrollHeight, behavior: 'instant'}); advOpen(); }); }
addEventListener('hashchange', () => { if (location.hash === '#poradca') advOpen();
if (location.hash === '#odhlaseny') { history.replaceState(null, '', location.pathname); addEventListener('load', () => { scrollTo({top: document.body.scrollHeight, behavior: 'instant'}); advOpen(); }); } });
$('advOut')?.addEventListener('click', () => { try { localStorage.removeItem('vsgPoradca'); } catch(_) {} location.href = 'index.html#odhlaseny'; });   // po odhlásení: dole pri pätičke a hneď okno na prihlásenie iným kódom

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


/* zdieľanie výpočtu: Kopírovať, WhatsApp, Zdieľať (telefón) / E-mail (počítač) */
const ICO = {
  cp: '<svg class="i-cp" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg><svg class="i-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
  em: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  sh: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg>'
};
const phone = matchMedia('(pointer:coarse)').matches && !!navigator.share;
/* správa pre WhatsApp: *tučné*, _kurzíva_; pre e-mail a iné appky sa značky odstránia */
const plain = t => t.replace(/[*_]/g, '');
const tidy = t => t.replace(/(\d)[ \u00a0](\d{3})/g, '$1\u202f$2');
/* kontakt do správ: PFA s vlastným číslom → jeho číslo, inak infolinka firmy (tá neprijíma SMS) */
const loc = t => (t || '').replace(/^\+421\s?/, '0');
/* tipér posiela simuláciu hypotéky/investície kamarátsky (tykanie), bez kontaktu na firmu */
const TIPS = isTip && isMe && {
  hypoteka: 'Ahoj 👋\n\nPýtal si sa, koľko by sa platilo za hypotéku. Našiel som stránku, kde si to vieš spočítať sám – tu je príklad:\n\n',
  investicie: 'Ahoj 👋\n\nBavili sme sa o investovaní. Našiel som stránku, kde si vieš spočítať, ako by ti rástli peniaze – tu je príklad:\n\n'
}[page];
const ASK = () => isTip && isMe   // tipér (prihlásený) píše kamarátom – bez kontaktu na firmu
  ? ({ hypoteka: 'Majú to dobre urobené – nastavíš si, koľko potrebuješ, a hneď vidíš splátku.',
       investicie: 'Dá sa s tým pohrať – nastavíš si vklad aj výnos a hneď vidíš graf. Fakt pecka.'
     }[page] || 'Porovnáš si ponuky poisťovní a vyberieš si podľa seba, kľudne aj tú najlacnejšiu. Nikam nemusíš chodiť, spravíš to aj cez telefón – zadáš pár údajov a máš to.') + '\n\nPotom mi daj vedieť, čo na to hovoríš.'   // tipér nedáva kontakt na firmu
  : isAdv && !isTip && !isMe
  ? 'Máte otázky? Váš poradca ' + (AG.meno || '') + ': ' + loc(tel) + '.'
  : isAdv && !isTip
  ? 'Neváhajte ma kontaktovať – zavolajte mi na ' + (RAW.telefon ? loc(RAW.telefon) : '(telefón doplníme)') + ' alebo napíšte na ' + (RAW.email || '(e-mail doplníme)') + '.'
  : 'Máte otázky? Kontaktujte nás: ' + loc(S.telefon) + (S.emailSpravy ? ' alebo ' + S.emailSpravy : '') + '.';
const tyk = t => TIPS ? t.replace(/splatíte/g, 'splatíš').replace(/ušetríte/g, 'ušetríš') : t;   // tipér tyká
const msg = (d, md) => { const sim = TIPS && !d.page;   // d.page = celá stránka (bez úvodu k simulácii)
  const t = (sim ? TIPS : '') + tyk(tidy(d.text)) + '\n\n👉 ' + (sim ? 'Pozri si to celé aj s grafom:\n' : d.cta ?? 'Celá simulácia aj s grafom:\n') + d.url + '\n\n' + ASK(); return md ? t : plain(t); };
function shareBox(el, label, get){
  el.className = 'share'; el.hidden = false;
  el.innerHTML = `<span class="lbl">${label}</span>
    <button class="ic cp" type="button" title="Kopírovať" aria-label="Kopírovať">${ICO.cp}</button>
    <a class="ic wa" target="_blank" rel="noopener" title="Poslať cez WhatsApp" aria-label="Poslať cez WhatsApp">${ICO.wa}</a>
    ${phone ? `<button class="ic sh" type="button" title="Zdieľať" aria-label="Zdieľať">${ICO.sh}</button>`
            : `<a class="ic em" title="Poslať e-mailom" aria-label="Poslať e-mailom">${ICO.em}</a>`}
    <span class="ok" role="status"></span>`;
  const q = c => el.querySelector(c), full = (md = true) => msg(get(), md);
  const upd = () => { const d = get();
    q('.wa').href = 'https://wa.me/?text=' + encodeURIComponent(full());
    if (q('.em')) q('.em').href = 'mailto:?subject=' + encodeURIComponent(d.subject) + '&body=' + encodeURIComponent(full(false) + '\n'); };
  el.addEventListener('pointerdown', upd); el.addEventListener('focusin', upd); upd();
  q('.cp').addEventListener('click', async () => {
    const v = full();
    try { await navigator.clipboard.writeText(v); }
    catch(_) { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    q('.ok').textContent = 'Skopírované'; q('.cp').classList.add('done'); clearTimeout(el._t);
    el._t = setTimeout(() => { q('.cp').classList.remove('done'); q('.ok').textContent = ''; }, 2000);
  });
  q('.sh')?.addEventListener('click', () => { const d = get(); navigator.share({ title: d.subject, text: plain((TIPS && !d.page ? TIPS : '') + tyk(tidy(d.text))) + '\n\n' + ASK() + (TIPS && !d.page ? '\n\n👉 Pozri si to celé aj s grafom:' : d.cta ?? '\n\n👉 Celá simulácia aj s grafom:'), url: d.url }).catch(() => {}); });
  return upd;
}

/* Chcem viac informácií: priamo zavolať (formulár „Napíšte mi" odstránený – kontakt je v správe aj na stránke) */
function moreInfo(el){
  el.className = 'more';
  el.innerHTML = `<a class="btn t" href="${telHref(tel)}">${isAdv && !isTip && RAW.telefon ? 'Zavolajte mi' : 'Zavolajte nám'}: ${esc(loc(tel))}</a>`;
}

/* prihlásený PFA aj tipér: poslať celú stránku, na ktorej je (tipér kamarátsky, pri poistení rozcestník Universal) */
if ($('pgB')) {
  /* posiela stránku, na ktorej PFA práve je (poistenie / investície / hypotéka) */
  const PGT = {
    investicie: ['Investície online', 'investicie', '*Investície online* 📈\nPozrite sa, ako môžu rásť vaše úspory – jednorazovo aj pravidelne, s grafom po rokoch.'],
    hypoteka: ['Hypotéka online', 'hypoteka', '*Hypotéka online* 🏠\nSpočítajte si mesačnú splátku a o koľko skôr splatíte úver s mimoriadnymi splátkami.'],
  }[page] || ['Poistenie online', 'poistenie', '*Poistenie online* 🛡️\nPZP, havarijné, cestovné, domácnosť aj zodpovednosť – porovnajte ponuky poisťovní a uzavrite poistenie online za pár minút.'];
  const TPG = {
    investicie: 'Ahoj 👋\n\nNašiel som stránku, kde si vieš spočítať, ako by ti rástli peniaze.',
    hypoteka: 'Ahoj 👋\n\nNašiel som stránku, kde si vieš spočítať hypotéku.'
  }[page] || 'Ahoj 👋\n\nNašiel som stránku na poistenie online – PZP, havarijné, cestovné aj domácnosť.';
  const PG = () => ({ subject: PGT[0], cta: '', page: true,
    text: isTip ? TPG : 'Dobrý deň,\n\n' + PGT[2],
    url: isTip && PGT[1] === 'poistenie' ? link('rozcestnik') : new URL(PGT[1] + '.html?p=' + encodeURIComponent(slug), location.href).href });
  shareBox($('pgSb'), 'Poslať celú stránku', PG);
  $('pgB').addEventListener('click', () => {
    if (phone) { navigator.share({ title: PGT[0], text: plain(PG().text) + '\n\n' + ASK() + '\n\n👉', url: PG().url }).catch(() => {}); return; }
    const o = $('pgS').hidden; $('pgS').hidden = !o; $('pgB').setAttribute('aria-expanded', o); });
}
/* fakturačné údaje: kopírovať všetko */
/* klik na názov firmy v pätičke otvorí fakturačné údaje */
const fakD = $('fak');
if (fakD && $('fakT')) {
  const fs = () => { $('fakT').setAttribute('aria-expanded', fakD.open); $('fakT').querySelector('i').textContent = fakD.open ? '▴' : '▾'; };
  $('fakT').addEventListener('click', () => { fakD.open = !fakD.open; if (fakD.open) fakD.scrollIntoView({block: 'nearest', behavior: 'smooth'}); });
  fakD.addEventListener('toggle', fs);
}
$('fakC')?.addEventListener('click', async () => {
  const v = (S.fakturacne || []).filter(Boolean).join('\n');
  try { await navigator.clipboard.writeText(v); }
  catch(_) { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  document.querySelector('.fako').textContent = '✓ Skopírované'; setTimeout(() => { document.querySelector('.fako').textContent = ''; }, 2000);
});
window.VSG = {ASK,
  AG, S, slug, isAdv, isMe, isTip, link, tel, esc, shareBox, moreInfo,
  consent: () => consent,
  setConsent: setC,
  onConsent: fn => subs.push(fn),
  openConsent: () => { $('cF').checked = !!consent?.f; $('cb').classList.add('on'); }
};
}
