/* VSG online.sk – spoločná hlavička, päta, cookies a údaje poradcu */
{
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 211.6 108.4" width="212" height="108" class="lgsvg" role="img" aria-label="VSG online.sk"><path fill="#fff" transform="translate(-0.25 74.75) scale(0.04883 -0.04883)" d="M546 0H1098L1582 1490H1130L965 912C912 726 867 536 825 341C780 536 733 726 677 912L504 1490H46Z"/><path fill="var(--ac,#fff)" transform="translate(75.25 74.75) scale(0.04883 -0.04883)" d="M702 -18C1079 -18 1306 145 1306 440C1306 666 1169 826 840 896L718 922C577 952 518 993 518 1064C518 1130 573 1178 698 1178C829 1178 891 1121 898 1024H1286C1284 1316 1059 1510 698 1510C344 1510 96 1319 96 1036C96 803 257 672 520 616L670 584C835 549 894 507 894 440C894 366 825 314 696 314C540 314 449 387 442 524H58C60 150 313 -18 702 -18Z"/><path fill="#fff" transform="translate(137.85 74.75) scale(0.04883 -0.04883)" d="M800 -20C1190 -20 1470 218 1470 626V832H810V544H1080C1076 414 984 332 804 332C594 332 486 486 486 748C486 1006 603 1158 806 1158C933 1158 1019 1100 1044 998H1452C1421 1297 1149 1510 798 1510C396 1510 70 1233 70 742C70 271 365 -20 800 -20Z"/><path fill="#fff" transform="translate(0.92 106.40) scale(0.01318 -0.01318)" d="M792 -20C1191 -20 1500 253 1500 744C1500 1236 1191 1510 792 1510C391 1510 82 1236 82 744C82 255 391 -20 792 -20ZM792 290C575 290 443 450 443 744C443 1039 575 1200 792 1200C1008 1200 1140 1040 1140 744C1140 450 1008 290 792 290Z"/><path fill="#fff" transform="translate(29.34 106.40) scale(0.01318 -0.01318)" d="M116 0H478V617C478 711 468 873 456 1050C539 872 594 760 682 617L1063 0H1452V1490H1090V856C1090 752 1101 581 1111 432C1048 594 986 707 920 817L504 1490H116Z"/><path fill="#fff" transform="translate(57.56 106.40) scale(0.01318 -0.01318)" d="M116 0H1092V288H469V1490H116Z"/><path fill="#fff" transform="translate(80.38 106.40) scale(0.01318 -0.01318)" d="M469 1490H116V0H469Z"/><path fill="#fff" transform="translate(95.65 106.40) scale(0.01318 -0.01318)" d="M116 0H478V617C478 711 468 873 456 1050C539 872 594 760 682 617L1063 0H1452V1490H1090V856C1090 752 1101 581 1111 432C1048 594 986 707 920 817L504 1490H116Z"/><path fill="#fff" transform="translate(123.87 106.40) scale(0.01318 -0.01318)" d="M116 0H1149V288H469V612H1096V894H469V1202H1150V1490H116Z"/><path fill="#fff" transform="translate(147.89 106.40) scale(0.01318 -0.01318)" d="M361 -21C468 -21 550 59 550 165C550 271 468 352 361 352C254 352 172 271 172 165C172 59 254 -21 361 -21Z"/><path fill="#fff" transform="translate(164.96 106.40) scale(0.01318 -0.01318)" d="M691 -20C1060 -20 1280 149 1280 432C1280 670 1113 814 825 877L696 907C563 937 476 981 476 1073C476 1156 549 1217 690 1217C832 1217 911 1154 921 1046H1260C1256 1322 1036 1510 691 1510C353 1510 111 1325 111 1049C111 825 267 696 524 637L682 600C845 563 923 518 923 433C923 338 833 273 687 273C526 273 419 347 411 492H72C78 148 318 -20 691 -20Z"/><path fill="#fff" transform="translate(190.34 106.40) scale(0.01318 -0.01318)" d="M116 0H469V400L659 615L1048 0H1463L902 847L1442 1490H1018L686 1083C586 958 521 866 463 764L469 1124V1490H116Z"/></svg>`;
const S = window.SPOLOCNE || {};
const ALL = window.PORADCOVIA || {};
const findAny = v => { v = String(v || '').trim().toLowerCase(); return Object.keys(ALL).find(k => k.toLowerCase() === v && !ALL[k].firma) || null; };
const findKey = v => { const k = findAny(v); return k && ALL[k].aktivny !== false ? k : null; };   // neaktívny kód = zatiaľ nefunguje
/* Cloudflare: kto je prihlásený, určuje server (overený kód z e-mailu) – VSG_JA = kód poradcu alebo prázdne. Na GitHube VSG_JA nie je a platí pôvodné správanie. Vzorové kódy fungujú bez overenia. */
const SRV = typeof window.VSG_JA === 'string', JA = SRV ? findKey(window.VSG_JA) : null;
if (SRV) try { const m = findKey(localStorage.getItem('vsgPoradca')); if (JA) localStorage.setItem('vsgPoradca', JA); else if (!m || !ALL[m].vzor) localStorage.removeItem('vsgPoradca'); } catch (_) {}
const srvOut = () => SRV && JA ? Promise.race([Promise.allSettled([fetch('/odhlasenie', {method: 'POST', keepalive: true}), fetch('/cdn-cgi/access/logout', {redirect: 'manual'})]), new Promise(r => setTimeout(r, 3000))]) : Promise.resolve();   // zruší prihlásenie aj na serveri
/* prihlásený poradca na adrese bez kódu (záložka, odkaz na úvod): doplní sa jeho kód, aby nevidel stránku pre návštevníkov */
try { const d = /[?&]p=([^?&#]*)\?p=/.exec(location.search); if (d) history.replaceState(null, '', location.pathname + '?p=' + d[1] + location.hash); const u = new URL(location.href), k = u.searchParams.has('p') ? null : findKey(localStorage.getItem('vsgPoradca')); if (k) { u.searchParams.set('p', k); history.replaceState(null, '', u.href); } } catch (_) {}
const q = new URLSearchParams(location.search);
const slug = findKey(q.get('p'));
const RAW = ALL[slug] || ALL.vsg || Object.values(ALL)[0] || {kody:{}};
const isTip = !!slug && RAW.rola === 'tiper';
const PFA = isTip ? (ALL[RAW.pod] || ALL.vsg) : RAW;     // tipér: kalkulačky a kontakt svojho PFA alebo firmy; promo kód vlastný, ak ho má
const TLM_H = '<label class="tlm"><input type="range" min="0" max="100" step="10" value="100" aria-label="Sila farieb: vľavo jemnejšie, vpravo plné farby"></label>';   // posuvník tlmenia farieb
const AG = isTip ? Object.assign({}, PFA, RAW, {promo: RAW.promo || PFA.promo, kody: PFA.kody, inicialy: '', meno: '', firma: false}) : RAW;
const isAdv = !!slug && !AG.firma;
const link = (k, promo) => (S.kalkulacka || '') + ((window.ODKAZY || {})[k] || k) + '?promo_kod=' + encodeURIComponent(promo || AG.promo || '');
let me = null; try { me = localStorage.getItem('vsgPoradca'); } catch(_) {}
const isMe = isAdv && me === slug, stOK = isMe && JA === slug && !!window.VSG_ST;              // poradca prihlásený na svojej stránke
// anonymné počítadlo udalostí (Cloudflare Worker): žiadne osobné údaje, len kód poradcu, stránka a názov udalosti
const statPg = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
const statRef = (() => { try { const h = document.referrer ? new URL(document.referrer).hostname : ''; return h && h !== location.hostname ? h : ''; } catch (_) { return ''; } })();
const statZ = isMe ? '' : String(q.get('z') || '').replace(/[^a-z-]/g, '').slice(0, 8);   // odkiaľ poradca odkaz poslal: wa/em/kp + m(obil)/p(očítač)
/* doplní do odkazu, ako bol poslaný: kanál (wa = WhatsApp, em = e-mail, kp = kopírovanie) a zariadenie (m = mobil, p = počítač) */
const zLink = (u, ch) => { try { const x = new URL(u, location.href); if (x.hostname !== location.hostname || !x.searchParams.get('p')) return u;
  x.searchParams.set('z', ch + '-' + (matchMedia('(pointer:coarse)').matches ? 'm' : 'p')); return x.href; } catch (_) { return u; } };
const stat = (e, x, k) => { try {
  if (!S.pocitadlo || (location.protocol === 'file:' && !window.__statTest)) return;
  if ((/\/test\//.test(location.pathname) || /^(vsg-)?test\./.test(location.hostname)) && e !== 'suhlas-foto') return;   // záloha webu sa do štatistiky nepočíta (okrem súhlasu s fotkou)
  const kk = k || (isMe ? slug : ''), r = kk ? ((ALL[kk] || {}).vzor ? 'test ' : '') + ((ALL[kk] || {}).rola === 'tiper' ? 'tiper' : 'PFA') : '';
  const pal = window.VSGPaleta, f = pal ? ((pal.list[pal.get()] || [])[0] || '') : '';
  const b = JSON.stringify({e, x: x || '', k: kk, r, pg: statPg, p: !isMe && slug ? slug : '', ref: statRef, f, z: statZ});
  if (!(navigator.sendBeacon && navigator.sendBeacon(S.pocitadlo, new Blob([b], {type: 'text/plain'})))) fetch(S.pocitadlo, {method: 'POST', body: b, keepalive: true, headers: {'Content-Type': 'text/plain'}}).catch(() => {});
} catch (_) {} };
stat('navsteva', isMe ? '' : (location.hash || '').slice(1));
{ let vis = Date.now(), gone = false;   // odchod: zatvorí stránku / prehliadač, prepne kartu alebo aplikáciu (mobil); návrat späť
  const out = () => { if (gone) return; gone = true; stat('odchod', Math.round((Date.now() - vis) / 1000) + ' s'); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') out(); else if (gone) { gone = false; vis = Date.now(); stat('navrat'); } });
  addEventListener('pagehide', out); }   // klient z odkazu: ktoré poistenie (prázdne = celá stránka)
if (window.VSGPaleta) { const ps = VSGPaleta.set.bind(VSGPaleta); VSGPaleta.set = n => { ps(n); stat('farba', (VSGPaleta.list[n] || [])[0] || ''); }; }   // zmena farebnej palety
document.addEventListener('click', ev => { const t = ev.target.closest ? ev.target : ev.target.parentElement; if (!t) return;
  const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  let m;
  if (m = t.closest('.tile[data-k]')) stat('produkt', m.dataset.k);
  else if (m = t.closest('#askW')) stat('udaje-klient', m.dataset.k || '');
  else if (m = t.closest('a[href*="api.whatsapp.com/send"]')) stat('zdielanie', 'whatsapp ' + (location.hash || '').slice(1));
  else if (m = t.closest('#shC')) stat('zdielanie', 'kopia ' + (location.hash || '').slice(1));
  else if (m = t.closest('a[href^="mailto:"]')) stat('zdielanie', 'email ' + (location.hash || '').slice(1));
  else if (m = t.closest('.ic.pdf')) stat('pdf');
  else if (m = t.closest('#puW button[data-k]')) stat('pu-poistovna', m.dataset.k);
  else if (m = t.closest('#vpW button')) stat('vypoved-poistovna', txt(m));
  else if (m = t.closest('#vpG')) stat('vypoved-vytvorena', txt(document.querySelector('#vpW [aria-pressed=true]') || {}));
  else if (m = t.closest('a[href^="tel:"]')) stat('volanie', statPg === 'poistna-udalost' ? txt(m) : 'kontakt');
  else if (m = t.closest('a[href^="http"]')) { try { const h = new URL(m.href).hostname; if (h !== location.hostname) stat('odkaz-von', h); } catch (_) {} }
}, true);
{ let sim = false; document.addEventListener('input', ev => { if (sim || !(statPg === 'hypoteka' || statPg === 'investicie')) return; sim = true; stat('simulacia'); }, true); }

const tel = AG.telefon || S.telefon || '';
const telL = String(tel).replace(/^\+421\s?/, '0');   // zobrazenie: 0948 166 000 (volá sa zo Slovenska)
const mail = AG.email || S.email || '';
const page = document.body.dataset.page || '';
/* stránka poradcu aj tipéra = poistenie, investície, hypotéka (+ právne stránky) */
if (isAdv && !['poistenie','investicie','hypoteka','pu','vp','ochrana','cookies','statistika','tim','grafy'].includes(page)) {   // poradca aj tipér: poistenie, investície, hypotéka
  const h = location.hash === '#kontakt' ? '' : location.hash;
  location.replace('poistenie.html?p=' + encodeURIComponent(slug) + h);
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NM = (AG.meno || '').trim().split(/\s+/);
const advLbl = isMe ? 'Prihlásený: ' + esc(slug) : 'Pre poradcov';   // rovnaký text v pätičke aj v menu
const FT_TEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
/* súhlas PFA so zverejnením fotky: platné pre všetkých je fotoSuhlas 'ano' / 'nie' v poradcovia.js, dovtedy voľba v tomto zariadení */
let ftV = AG.fotoSuhlas || ''; if (isMe && !isTip) try { ftV = localStorage.getItem('vsgFoto' + slug) || ftV; } catch (_) {}
const ftNie = isAdv && !isTip && ftV === 'nie';   // nesúhlasí = v hlavičke len telefón
if (ftNie) AG.foto = '';
const menoK = m => { const w = String(m || '').trim().split(/\s+/); return w.length > 1 ? w[0][0] + '.\u00a0' + w.slice(1).join(' ') : w[0]; };   // Partnerská zóna: krstné meno len iniciála
const INI = AG.inicialy || NM.map(x => x[0] || '').join('').toUpperCase();
const ftOwn = !!AG.telefon;   // poradca má vlastný telefón (inak naša infolinka, len Zavolať)
const jeN = !isAdv || isTip;   // návštevník aj tipér: rovnaká hlavička, okno Infolinka aj texty
const badge = jeN ? `<button type="button" class="adv ft nv" id="adv" aria-haspopup="dialog" aria-label="Zavolať na infolinku ${esc(telL)}"><span class="fk"><i class="fp">${FT_TEL}</i><i class="fg"></i></span></button>`
  : AG.meno   // poradca: fotka, alebo iniciály; strieda sa s telefónom
  ? `<button type="button" class="adv ft${ftNie ? ' nv' : ''}" id="adv" aria-haspopup="dialog" aria-label="Kontakt: ${esc(AG.meno)}, ${esc(telL)}"><span class="fk">${AG.foto ? `<img src="../${esc(AG.foto)}" alt="" width="56" height="56">` : ftNie ? '' : `<b class="fi">${esc(INI)}</b>`}<i class="fp">${FT_TEL}</i><i class="fg"></i></span></button>`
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

const SHARE_PAGE = false;
const PDF_ON = true;   /* PDF zo simulácie (Hypotéka, Investície) pre každého – návštevník, klient aj poradca */ //   /* PDF zo simulácie len pre prihláseného poradcu PFA aj tipéra */   // tlačidlá PDF vypnuté na celom webe (Hypotéka, Investície; Poistná udalosť a Výpoveď majú vlastné)   // tlačidlo „Poslať stránku" v hlavičke vypnuté – zdieľajú sa len odkazy (WhatsApp pri kalkulačkách a poisťovniach)
const NAV = [['poistenie.html','Poistenie online','poistenie'],['investicie.html','Investície','investicie'],['hypoteka.html','Hypotéka','hypoteka'],['poistna-udalost.html','Poistná udalosť','pu']];
const navHtml = NAV.slice(0, 3).map(([h,l,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join('') + `<a href="vypoved.html" class="nsv" id="svNav"${page === 'pu' || page === 'vp' ? ' aria-current="page"' : ''}>Servis pre klienta</a>`;

/* Partnerská zóna: tretia dlaždica – prihlásiť / odhlásiť */
const PZ_IN = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21M17.5 12v3.5M20.5 12v2.5"/></svg></i><b>Prihlásiť sa</b><span>VSGONLINE.SK</span>', PZ_OUT = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/></svg></i><b>Odhlásiť sa</b>';
/* header */
const hdr = $('hdr');
if (hdr) hdr.outerHTML = `
<div id="test"${S.test ? '' : ' hidden'} role="note"><button type="button" id="tT" aria-expanded="false" aria-controls="tD"><b><i></i>Testovacia verzia</b><span class="ts"><span class="td">·</span>Tu pripravujeme novinky pred ostrým spustením.</span><em>Viac ▾</em></button><div id="tD" hidden><p><b>Ste v testovacej verzii.</b> Slúži ako záloha webu a na skúšanie noviniek pred ostrým uvedením do prevádzky. Klientom posielajte iba odkazy z originálu.</p><p>Uzavrite si tréningovú zmluvu na seba alebo na rodinu a vyskúšajte celý proces. Nezaplatená zmluva nevznikne. Po odladení sa web presunie na vsgonline.sk.</p><p>Ak už máte podpísanú zmluvu a ste odoslaní na registráciu do NBS, prihláste sa svojím ID číslom: <a class="tl" href="#poradca">Pre poradcov</a></p><p>Nemáte ešte kód? Pozrite si, ako stránka vyzerá pre poradcu PFA – kód <b>V7777</b>, alebo pre tipéra – kód <b>V9999</b>.</p><p class="tk">Postrehy a nápady posielajte Rastovi: <span class="tb"><a class="tw" href="https://wa.me/421905910910" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>WhatsApp</a></span></p></div></div>
<header class="top${jeN ? '' : ' am'}"><div class="w hd">
  <a class="lg" href="${isAdv ? 'poistenie.html' : 'index.html'}">${LOGO}</a>
  ${badge}
  <nav aria-label="Hlavné menu">${navHtml}</nav>
  ${isMe ? (SHARE_PAGE ? `<button class="pgb" type="button" id="pgB" title="Poslať stránku cez WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg><span>Poslať stránku</span></button>` : '') : `<a class="tel" href="${telHref(tel)}">${esc(telL)}</a>`}
  <button class="thb" type="button" id="thm" aria-label="Prepnúť tmavý / svetlý režim"></button>
  <button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
</div>
<div id="menu">
  <nav class="mnav" aria-label="Menu">${[NAV[1], NAV[0], NAV[2]].map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<button type="button" class="msv" id="svMenu"${page === 'pu' || page === 'vp' ? ' aria-current="page"' : ''}>Servis pre klienta</button></nav>
  <div class="msec"><button type="button" class="mpz" id="pzMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg><span>Partnerská zóna${isMe ? ' · ' + esc(slug) : ''}</span>${isMe ? '<i class="pzdot" aria-label="Prihlásený"></i>' : ''}</button></div>
</div>
</header>
`;

/* footer */
const ftr = $('ftr');
/* pás „späť" pred pätičkou: verejne → hlavná stránka, na stránke poradcu → jeho poistenie */
const homeH = isAdv ? 'poistenie.html' : 'index.html';
const back = page   // dole už len nenápadné „Hore"
  ? `<div class="bk"><div class="w">${page !== 'poistenie' ? '<a class="bkl" href="poistenie.html">‹ Poistenie online</a>' : ''}<button class="bku" type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑ Hore</button></div></div>` : '';
if (ftr) ftr.outerHTML = back + `
<footer><div class="w">
  ${(S.fakturacne || []).length
    ? `<div class="fco"><button class="fakt" type="button" id="fakT" aria-haspopup="dialog"><span class="fy">© 2007–${new Date().getFullYear()}</span><b>${esc(S.firma)}</b><i aria-hidden="true">›</i></button>${tel ? `<a class="ftel" href="${telHref(tel)}">${esc(telL)}</a>` : ''}</div>
  <dialog id="fakD" aria-label="Údaje o firme"><button class="x" type="button" id="fakX" aria-label="Zavrieť">×</button><p><b>${esc(S.fakturacne[0])}</b><br>${S.fakturacne.slice(1).filter(Boolean).map(esc).join('<br>')}</p>${S.orZapis ? `<p>${esc(S.orZapis)}</p>` : ''}${S.pfaText ? `<p class="fkpfa">${esc(S.pfaText)}</p>` : ''}<div class="fkcp"><button class="fakc" type="button" id="fakC" title="Kopírovať údaje" aria-label="Kopírovať údaje"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg></button><span class="fako" role="status"></span></div></dialog>`
    : `<span class="cpy">© 2007–${new Date().getFullYear()} ${esc(S.firma)}</span>`}
  <nav class="fl" aria-label="Pätička"><a href="ochrana-udajov.html">Ochrana osobných údajov</a><a href="cookies.html">Cookies</a><button type="button" id="palB" class="palb" title="Farba stránky" aria-label="Farba stránky"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11.5" r="1.9" style="fill:#ff6577"/><circle cx="10.5" cy="7.2" r="1.9" style="fill:#ffd24a"/><circle cx="15" cy="7.5" r="1.9" style="fill:#2ee68a"/></svg></button></nav>
  <dialog id="palD" aria-labelledby="palT"><button class="x" type="button" id="palX" aria-label="Zavrieť">×</button><h2 id="palT">Farba stránky</h2><p>Vyberte si farbu, ktorú budete mať na tomto zariadení pri každej návšteve.</p><div class="pals" id="palL"></div>${TLM_H}<button class="lnk" type="button" id="palN">Neskôr</button></dialog>
  <div class="fbt${stOK ? ' fst' : ''}">${isMe && JA === slug && window.VSG_TIM ? `<a class="pzs" href="tim.html" data-st title="Môj tím" aria-label="Môj tím"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M15.800 4.800a3.400 3.400 0 0 1 0 6.300M18 14.200c2.200.8 3.500 2.800 3.500 5.800"/></svg></a><a class="pzs" href="tim.html#statistika" data-st title="Návštevnosť webu" aria-label="Návštevnosť webu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-7M12 20V4M19 20v-11"/></svg></a>` : stOK ? `<a class="pzs" href="statistika.html" data-st title="Návštevnosť webu" aria-label="Návštevnosť webu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-7M12 20V4M19 20v-11"/></svg></a>` : ''}<button class="pz pzw" type="button" id="pzFoot"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 23c0-5.5 4-9 9-9s9 3.5 9 9z"/></svg><span>${isMe ? `Partner<s>ská zóna</s> · ${esc(slug)}` : 'Partnerská zóna'}</span>${isMe ? '<i class="pzdot" title="Prihlásený" aria-label="Prihlásený"></i>' : ''}</button></div>
  <p class="law">${isAdv && AG.meno && AG.nbs
    ? `${esc(AG.meno)}${AG.nbsFirma ? ' (' + esc(AG.nbsFirma) + ')' : ''}, finančný agent${AG.nbs ? ', registrácia NBS č. ' + esc(AG.nbs) : ''}. Finančné sprostredkovanie vykonáva v mene samostatného finančného agenta ${esc(S.sfa)}`.replace(/\.?$/, '.')
    : `Podriadený finančný agent ${esc(S.sfa)}${S.nbsFirmy ? ', NBS č. <button class="nbsl" type="submit" form="nbsF" title="Overiť v registri NBS">' + esc(S.nbsFirmy) + ' ↗</button>' : ''}`.replace(/\.?$/, '.')}
    <span class="calcd">Výpočty na tomto webe sú orientačné a nie sú ponukou ani odporúčaním.</span>${['poistenie', 'pu', 'vp'].includes(page) ? ' <span class="fotoc">Foto auta (upravené): <a href="https://commons.wikimedia.org/wiki/File:Skoda_Octavia_IV_Combi_IMG_2795.jpg" target="_blank" rel="noopener">Alexander Migl</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.cs" target="_blank" rel="noopener license">CC BY-SA 4.0</a></span>' : ''}</p>
<form id="nbsF" action="https://regfap.nbs.sk/search.php" method="post" target="_blank" hidden><input type="hidden" name="search_val" value="50160087"><input type="hidden" name="search_set" value="Hľadaj"></form>
</div></footer>
<div id="cb" role="dialog" aria-label="Nastavenia cookies">
  <p>Web používa nevyhnutné cookies. Kalkulačky poistenia od partnera môžu ukladať vlastné cookies, preto ich načítame len s vaším súhlasom. <a href="cookies.html">Viac o cookies</a></p>
  <div class="opts"><label><input type="checkbox" checked disabled> Nevyhnutné</label><label><input type="checkbox" id="cF"> Kalkulačky partnera</label></div>
  <div class="bt"><button class="btn t" type="button" id="cAll">Prijať všetko</button><button class="btn s" type="button" id="cSave">Uložiť výber</button><button class="btn s" type="button" id="cNec">Len nevyhnutné</button></div>
</div>
<dialog id="tsD" class="pzd" aria-labelledby="tsT"><button class="x" type="button" id="tsX" aria-label="Zavrieť">×</button><h2 id="tsT" tabindex="-1" autofocus><i class="tsdot"></i>Testovacia verzia</h2>
  <p class="tsv"><b>Tu pripravujeme novinky.</b><br>Klientom posielajte iba odkazy z originálu.<br><a id="tOr" href="../">Otvoriť túto stránku v origináli ›</a></p>
  <p class="tsq"><b>Nemáte ešte svoje ID?</b><br>Pozrite si ukážku, ako to bude vyzerať.</p>
  <div class="tsg"><button type="button" class="pzo" data-vz="V7777"><b>PFA</b><span>pozrieť ukážku</span></button><button type="button" class="pzo" data-vz="V9999"><b>Tipér</b><span>pozrieť ukážku</span></button></div>
  <p class="tsi">Máte svoje ID? <button type="button" class="lnk" id="tsLogin">Prihlásiť sa</button></p>
  <p class="tsz">Poistenie si môžete skúšobne uzavrieť na seba.<br>Zmluvu nezaplaťte, potom nevznikne.</p>
  <p class="tsk">Postrehy a nápady posielajte Rastovi:</p>
  <div class="tsc"><a class="tsw" href="https://wa.me/421905910910" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zM16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>WhatsApp</a><a class="tsm" href="mailto:rastislav.uhlir@universal.sk"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>E-mail</a></div>
  <p class="tsn">Po odladení sa web presunie na vsgonline.sk.<br>Dáme vám vedieť.</p>
</dialog>
<dialog id="svD" class="pzd" aria-labelledby="svT"><button class="x" type="button" id="svX" aria-label="Zavrieť">×</button><h2 id="svT">Servis pre klienta</h2>
  <div class="pzg svg2"><a class="pzo" href="poistna-udalost.html"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.4v.1"/></svg></i><b>Nahlásiť poistnú udalosť</b></a>
  <a class="pzo" href="vypoved.html"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></i><b>Výpoveď poistenia</b></a></div>
</dialog>
<dialog id="pzD" class="pzd" aria-labelledby="pzT"><button class="x" type="button" id="pzX" aria-label="Zavrieť">×</button><h2 id="pzT" tabindex="-1" autofocus>Partnerská zóna</h2>${isMe ? `<p class="pzst" id="pzSt"><i class="pzdot" aria-hidden="true"></i>Prihlásené: ${!isTip && RAW.meno ? esc(menoK(RAW.meno)) + ' · ' : ''}${esc(slug)}</p>` : ''}${isMe && !isTip && !AG.vzor ? `<p class="pzf">Zverejnenie fotky: <b>${ftV === 'ano' ? 'súhlasím' : ftV === 'nie' ? 'nesúhlasím' : 'zatiaľ bez odpovede'}</b> <button type="button" class="lnk" id="fsO">Zmeniť</button></p>` : ''}
  <div class="pzg pz3">${S.webmail ? `<a class="pzo" href="${esc(S.webmail)}" rel="noopener">` : '<span class="pzo pzx" aria-disabled="true">'}<i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg></i><b>Webmail</b>${S.webmail ? '</a>' : '<span>adresa sa doplní</span></span>'}<a class="pzo" href="${esc(S.partnerskaZona)}" rel="noopener"><svg class="ptl" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" style="fill:var(--ac)"/><g style="fill:var(--nv)"><rect x="16.3" y="24.6" width="37.4" height="8.3" rx="4.15"/><rect x="45.7" y="24.6" width="8.6" height="37.6" rx="4.3"/><rect x="61.7" y="24.6" width="22" height="8.3" rx="4.15"/><path d="M39.1 65.2 50 69.4l10.7-4.4L50 91.3z"/></g></svg><b class="pzt"><em>●</em>Portos<br><em>●</em>Tiport</b></a>
  <button type="button" class="pzo${isMe ? ' pzout' : ''}" id="pzW">${isMe ? PZ_OUT : PZ_IN}</button></div>
</dialog>
${jeN || AG.meno ? `<dialog id="ftD" class="pzd" aria-labelledby="ftT"><button class="x" type="button" id="ftX" aria-label="Zavrieť">×</button>${jeN ? `<span class="ftl">${LOGO}</span><h2 id="ftT">Infolinka</h2><p>Poistenie, investície, hypotéka</p>` : `<span class="ftw">${AG.foto ? `<img class="ftb" src="../${esc(AG.foto)}" alt="" width="104" height="104">` : `<b class="fi">${esc(INI)}</b>`}<i></i></span><h2 id="ftT">${esc(AG.meno)}</h2><p>${ftOwn ? 'Zavolajte alebo napíšte.' : 'Zavolajte na infolinku VSG.'}</p>`}<div class="pzg${!jeN && ftOwn ? '' : ' one'}"><a class="pzo" href="tel:${esc(String(tel).replace(/\s/g, ''))}"><i class="fl">${FT_TEL}</i><b>Zavolať</b><span>${esc(telL)}</span></a>${!jeN && ftOwn ? `<a class="pzo" href="https://wa.me/${esc(String(tel).replace(/\D/g, '').replace(/^0(?!0)/, '421').replace(/^00/, ''))}?text=${encodeURIComponent('Dobrý deň, píšem vám zo stránky VSG ONLINE. ')}" target="_blank" rel="noopener"><i class="fl"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zM16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg></i><b>Napísať</b><span>WhatsApp</span></a>` : ''}</div></dialog>` : ''}
${isMe && !isTip && !AG.vzor ? `<dialog id="fsD" class="pzd" aria-labelledby="fsT"><button class="x" type="button" id="fsX" aria-label="Zavrieť">×</button><div id="fsA"><h2 id="fsT" tabindex="-1" autofocus>Vaša fotka na stránke</h2><p>Súhlasíte, aby bola na vašej stránke VSG ONLINE zverejnená vaša fotka? Klient hneď uvidí, kto mu poradí.</p><p class="fsn">Bez súhlasu tam bude len telefón. Súhlas je dobrovoľný a kedykoľvek ho zmeníte v Partnerskej zóne. Fotka bude verejne dostupná na internete. Zverejní ju VSG – ÚVERY s.r.o.</p><div class="fsb"><button type="button" class="btn t" data-fs="ano">Súhlasím</button><button type="button" class="btn t" data-fs="nie">Nesúhlasím</button></div></div><div id="fsB" hidden><h2>Ďakujeme</h2><p>Pošlite nám fotku cez WhatsApp. Najlepšie ako dokument, hlava a ramená, tvár v strede.</p><a class="fsw" href="https://wa.me/421905910910?text=${encodeURIComponent('Dobrý deň, posielam svoju fotku na web. Moje číslo poradcu: ' + slug + '. Súhlasím so zverejnením fotky na webe VSG ONLINE.')}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zM16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg><b>Poslať fotku</b></a><button type="button" class="fsu" id="fsU">Fotka je už odoslaná</button></div><div id="fsC" hidden><h2>Ďakujeme, máme to</h2><p>Váš súhlas sme si zapísali. Fotku na vašu stránku pridáme my, nič ďalšie netreba robiť.</p><div class="fsb one"><button type="button" class="btn t" id="fsK">Dobre</button></div></div></dialog>` : ''}
<dialog id="advD" aria-labelledby="advT">
  <button class="x" type="button" id="advX" aria-label="Zavrieť">×</button>
  ${LOGO}
  ${isMe ? `
  <h2 id="advT">${AG.meno ? esc(AG.meno) : (isTip ? 'Tipér' : 'Poradca')}${AG.vzor || RAW.vzor ? ' <span class="vzm">– vzor</span>' : ''}</h2>
  <p class="kod"><span>${esc(slug)}</span></p>
  <button class="btn t" type="button" id="advOut">Odhlásiť sa</button>
  <button class="lnk" type="button" id="advSw">Prihlásiť sa iným kódom</button>` : `
  ${SRV ? '<button type="button" id="advZ" hidden></button>' : ''}
  <h2 id="advT">Zadajte svoje ID</h2>
  <form id="advf" novalidate>
    <div class="otp" id="otp" role="group" aria-label="Kód poradcu: V a 4 číslice">
      <b class="otpv" aria-hidden="true">V</b>
      <input maxlength="1" inputmode="numeric" autocomplete="off" placeholder=" " aria-label="1. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" placeholder=" " aria-label="2. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" placeholder=" " aria-label="3. číslica">
      <input maxlength="1" inputmode="numeric" autocomplete="off" placeholder=" " aria-label="4. číslica">
    </div>
    <input type="hidden" id="advc">
    <button class="btn t sr" type="submit">Otvoriť moju stránku</button>
    <p id="advm" role="status"></p>
  </form>`}
</dialog>`;

/* badge v písme loga (znak.js sa načíta len na stránke poradcu) */
if (isAdv && !isTip && !AG.meno) { const z = document.createElement('script'); z.src = 'znak.js';
  z.onload = () => { const svg = mark(AG.inicialy || '', slug); const a = $('adv'); if (svg && a) { a.innerHTML = svg + `<span class="sr">${esc(AG.inicialy || '')} ${esc(slug)}</span>`; a.classList.add('svg'); } };
  document.head.appendChild(z); }

/* podstránky (mobil): riadok troch tlačidiel Investície · Poistenie · Hypotéka, aktuálna zelená */
if (['investicie','poistenie','hypoteka','pu','vp'].includes(page)) {
  const box = document.querySelector('.ph .w');
  if (box) box.insertAdjacentHTML(page === 'pu' || page === 'vp' ? 'afterbegin' : 'beforeend', '<nav class="sn" aria-label="Sekcie">' + [NAV[1], NAV[0], NAV[2]].map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}>${l}<span class="har" aria-hidden="true">›</span></a>`).join('') + '</nav>');
}

/* Servis pre klienta: namiesto úvodnej fotky dlaždice – poistná udalosť, výpoveď PZP a ďalšie (pripravujeme) */
if (page === 'pu' || page === 'vp') { const ph = document.querySelector('.ph');
  const SV = [['pu', 'poistna-udalost.html', 'Nahlásiť poistnú udalosť', 'Kam volať a kde nahlásiť škodu', 'octavia'],
              ['vp', 'vypoved.html', 'Výpoveď poistenia', 'Auto, dom, život aj úraz', 'pzp'],
              ['x', 'poistenie.html', 'Poistenie online', 'Porovnajte ponuky poisťovní', 'pzp'],   // zatiaľ – neskôr ďalšie služby servisu
              ['x', 'investicie.html', 'Investície', 'Spočítajte si, ako rastú peniaze', 'investicie'],
              ['x', 'hypoteka.html', 'Hypotéka', 'Spočítajte si mesačnú splátku', 'hypoteka']];
  if (ph) ph.outerHTML = '<div class="w svt"><div class="tiles">' + SV.map(([k, h, l, dsc, im]) => h
      ? `<a class="tile${k === 'x' ? ' soon2' : ''}" href="${h}"${k === page ? ' aria-pressed="true"' : ''} style="--c:#0e6f66;--img:url(img/${im}.jpg)"><span>${l}<small>${dsc}</small></span></a>`
      : `<div class="tile soon" style="--c:#2a3150;--img:url(img/${im}.jpg)"><span>${l}<small>${dsc}</small></span></div>`).join('') + '</div></div>'; }
/* kalkulačky: posuvník pri každom poli, pri dobe aj okienko s rokmi; vlastná hodnota (mimo rýchlej voľby) sa zvýrazní */
{ const RG = {hA:[10000,500000,1000], hR:[0.5,10,0.05], hE:[0,20000,100], iT:[1000,1000000,1000], iS0:[0,100000,500], iS:[0,100000,500], iM:[0,2000,10], iR:[0,15,0.1], iF:[0,3,0.05], iN:[0,10,0.1]};
  document.querySelectorAll('.calc input[data-rg]').forEach(e => { RG[e.id] = e.dataset.rg.split(',').map(Number); });   // ďalšie polia priamo zo stránky
  const pn = v => parseFloat(String(v).replace(/[\s\u00a0]/g, '').replace(',', '.'));
  const MONEY = ['hA', 'iS', 'iM', 'hE', 'iT', 'iS0', ...[...document.querySelectorAll('.calc input[data-money]')].map(e => e.id)];   // sumy v eurách: zobrazenie s medzerami (54 500)
  const DEC = ['hR', 'iR', 'iF', 'iN', ...[...document.querySelectorAll('.calc input[data-dec]')].map(e => e.id)];   // percentá: desatinná čiarka (3,9)
  const SADZ = ['hR', 'rR0', 'rR1', 'fR0', 'fR1'];   // úroková sadzba hypotéky vždy na dve desatinné miesta (3,75)
  const fm = inp => { const m = MONEY.includes(inp.id); if (!m && !DEC.includes(inp.id)) return; const v = pn(inp.value);
    if (isFinite(v)) inp.value = (m ? Math.round(v) : v).toLocaleString('sk-SK', {minimumFractionDigits: SADZ.includes(inp.id) ? 2 : 0, maximumFractionDigits: 2}).replace(/[\u00a0\u202f]/g, ' '); };
  /* po obnovení stránky prehliadač niekedy vráti do číselného poľa neplatnú hodnotu (napr. „54 500“) a pole ostane prázdne – doplníme pôvodnú */
  document.querySelectorAll('.calc .inp input').forEach(i => { i.setAttribute('autocomplete', 'off'); if (i.value === '' && i.defaultValue !== '') { i.value = i.defaultValue; setTimeout(() => i.dispatchEvent(new Event('input', {bubbles: true}))); } });
  [...MONEY, ...DEC].forEach(id => { const i = $(id); if (!i) return; i.type = 'text'; i.setAttribute('inputmode', DEC.includes(id) ? 'decimal' : 'numeric'); fm(i); i.addEventListener('blur', () => fm(i)); });   // sumy s medzerami (10 000) na počítači aj mobile
  const fit = inp => { inp.style.setProperty('--w', Math.max(1, String(inp.value).length) + 0.3 + 'ch'); };
  if (matchMedia('(min-width:861px)').matches) document.querySelectorAll('.calc .inp span').forEach(x => { if (x.textContent.trim() === '% ročne') x.textContent = '%'; });   // „ročne“ je už v nadpise poľa
  document.querySelectorAll('.calc .inp input').forEach(i => { fit(i); i.closest('.inp').addEventListener('click', e => { if (e.target !== i) i.focus(); }); i.addEventListener('input', () => fit(i)); i.addEventListener('blur', () => setTimeout(() => fit(i), 0)); });
  const mark = inp => { fit(inp); const f = inp.closest('.fld'), g = f && f.querySelector('.seg.qv'); if (!g) return;
    const on = ![...g.querySelectorAll('button')].some(b => +b.dataset.v === pn(inp.value)); inp.closest('.inp').classList.toggle('own', on); };
  const po = f => { setTimeout(f, 0); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => f()); };   // hodnoty z odkazu dopĺňa až ďalší skript; pri pomalom načítaní ich treba prevziať znova
  const watch = (inp, r) => { const f = inp.closest('.fld');
    const sync = typed => { if (r) r.value = pn(inp.value); if (!typed) fm(inp); mark(inp); };
    inp.addEventListener('input', () => sync(true)); f.addEventListener('click', () => setTimeout(sync, 0)); po(sync); return sync; };
  for (const [id, [mn, mx, st]] of Object.entries(RG)) { const inp = $(id); if (!inp) continue;
    const r = document.createElement('input'); r.type = 'range'; r.min = mn; r.max = mx; r.step = st; r.className = 'rg'; r.setAttribute('aria-label', 'Posuvník');
    inp.closest('.inp').after(r); const sync = watch(inp, r);
    r.addEventListener('input', () => { inp.value = r.value; inp.dispatchEvent(new Event('input', {bubbles: true})); sync(); }); }
  /* doba (roky): okienko s vlastným počtom rokov vedľa rýchlej voľby */
  ['hY', 'iY', ...[...document.querySelectorAll('.calc input[type=range][data-yrs]')].map(e => e.id)].forEach(id => { const r = $(id); if (!r) return; const g = r.closest('.fld').querySelector('.seg.qv'); if (!g) return;
    g.insertAdjacentHTML('afterend', `<div class="inp"><input id="${id}n" type="number" inputmode="numeric" min="${r.min}" max="${r.max}" step="1" value="${r.value}" aria-label="Počet rokov"><span>rokov</span></div>`);
    const n = $(id + 'n'), upd = () => { n.value = r.value; mark(n); };
    r.addEventListener('input', upd); r.closest('.fld').addEventListener('click', () => setTimeout(upd, 0));
    n.addEventListener('input', () => { const v = Math.min(+r.max, Math.round(+n.value || 0)); if (!n.value || v < +r.min) return; r.value = v; r.dispatchEvent(new Event('input', {bubbles: true})); mark(n); });
    n.addEventListener('blur', () => { if (+n.value !== +r.value) { if (n.value && +n.value < +r.min) r.value = r.min; r.dispatchEvent(new Event('input', {bubbles: true})); upd(); } });
    po(upd); });
}
/* keep ?p= on internal links */
if (slug) document.querySelectorAll('a[href]').forEach(a => {
  const h = a.getAttribute('href');
  if (/^[a-z-]+\.html/.test(h)) { const [base, hash] = h.split('#'); a.setAttribute('href', base + '?p=' + encodeURIComponent(slug) + (hash ? '#' + hash : '')); }
});

/* fill contact data */
const F = {meno: AG.meno, firma: S.firma, adresa: S.adresa, telefon: telL, email: mail, rola: AG.rola || ''};
document.querySelectorAll('[data-f]').forEach(e => {
  const v = F[e.dataset.f] || '';
  e.textContent = v;
  if (e.tagName === 'A') e.href = e.dataset.f === 'telefon' ? telHref(v) : e.dataset.f === 'email' ? 'mailto:' + v : e.href;
});
const showAdv = isAdv && !!AG.meno;
document.querySelectorAll('[data-adv]').forEach(e => e.hidden = !showAdv);
document.querySelectorAll('[data-firm]').forEach(e => e.hidden = showAdv);

/* Som poradca */
/* druhý krok (len Cloudflare): deň a mesiac narodenia, overuje server; údaj nie je v kóde stránky */
let k2 = '';
const krok2 = k => { k2 = k; const z = $('advZ'); $('advD').classList.toggle('k2', !!k); $('otp').classList.toggle('k2', !!k);
  box.forEach((b, i) => { b.value = ''; b.placeholder = k ? 'DDMM'[i] : ' '; });
  $('advT').innerHTML = k ? 'Deň a mesiac narodenia, napr. 0703' : 'Zadajte svoje ID'; $('otp').setAttribute('aria-label', k ? 'Deň a mesiac narodenia, 4 číslice' : 'Kód poradcu: V a 4 číslice');
  z.hidden = !k; z.textContent = k; z.setAttribute('aria-label', 'Späť, zmeniť ID ' + k); sync(); box[0].focus(); };
$('advZ')?.addEventListener('click', () => krok2(''));
const over = async () => { const k = k2, pin = box.map(b => b.value).join(''); if (!/^\d{4}$/.test(pin) || $('otp').dataset.caka) return; $('otp').dataset.caka = 1; $('advm').textContent = ''; let d = {};
  try { d = await (await fetch('/overenie', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({kod: k, pin})})).json(); } catch (_) {}
  delete $('otp').dataset.caka;
  if (d.ok) { try { localStorage.setItem('vsgPoradca', k); } catch (_) {} stat('prihlasenie', '', k); k2 = '';
    $('advD').style.height = $('advD').offsetHeight + 'px'; $('advD').classList.add('hot'); $('advf').hidden = $('advZ').hidden = true; $('advT').innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M20 33l8.5 8.5L45 24"/></svg><span role="status">Vitajte${ALL[k].meno ? ', ' + esc(ALL[k].meno) : ''}</span>`;
    setTimeout(() => { location.href = 'poistenie.html?p=' + encodeURIComponent(k); }, 1100); return; }
  box.forEach(b => b.value = ''); sync(); box[0].focus(); $('advm').textContent = d.t || 'Overenie sa nepodarilo, skúste to znova.'; $('otp').classList.add('bad'); };
$('advD').addEventListener('close', () => { if (k2) krok2(''); });
$('advf')?.addEventListener('submit', e => {
  e.preventDefault(); if (k2) { over(); return; }
  const k = findKey($('advc').value);
  if (!/^[A-Z]\d{4}$/i.test($('advc').value)) { $('advm').textContent = 'Zadajte 4 číslice svojho ID, napríklad 0009.'; $('otp').classList.add('bad'); return; }
  if (!k && findAny($('advc').value)) { $('advm').textContent = 'Váš kód ešte nie je aktivovaný. Medzitým si stránku môžete vyskúšať so vzorovým kódom V7777 (PFA) alebo V9999 (tipér).'; $('otp').classList.add('bad'); return; }
  if (!k) { $('advm').textContent = 'Tento kód nepoznáme. Skontrolujte ho, prosím.'; $('otp').classList.add('bad'); return; }
  if (SRV && !ALL[k].vzor) {   // na web stačí ID; štatistika a tím si pýtajú overenie zvlášť
    fetch('/vstup', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({kod: k})}).then(r => r.json()).then(d => { if (!d.ok) throw 0; try { localStorage.setItem('vsgPoradca', k); } catch (_) {} stat('prihlasenie', '', k); location.href = 'poistenie.html?p=' + encodeURIComponent(k); })
      .catch(() => { $('advm').textContent = 'Prihlásenie sa nepodarilo, skúste to znova.'; });
    return; }
  try { localStorage.setItem('vsgPoradca', k); } catch(_) {}
  stat('prihlasenie', '', k);
  location.href = 'poistenie.html?p=' + encodeURIComponent(k);
});
const advOpen = () => { const d = $('advD'); if (!d.open) d.showModal(); setTimeout(() => (box.find(b => !b.value) || box[0])?.focus(), 50); };
$('advBtn')?.addEventListener('click', advOpen);
/* testovacia lišta: zbalená / rozbalená, voľba sa pamätá */
const tSet = o => { $('tD').hidden = !o; $('tT').setAttribute('aria-expanded', o); $('test').classList.toggle('op', o); $('tT').querySelector('em').textContent = o ? 'Menej ▴' : 'Viac ▾'; try { localStorage.setItem('vsgTest', o ? '1' : '0'); } catch(_) {} };

$('tT').addEventListener('click', () => $('tsD').showModal());   // Viac → okno s textom
const vzorIn = k => { try { localStorage.setItem('vsgPoradca', k); } catch (_) {} stat('prihlasenie', 'vzor', k); location.href = 'poistenie.html?p=' + k; };
$('tsX')?.addEventListener('click', () => $('tsD').close());
$('tsD')?.addEventListener('click', e => { if (e.target === $('tsD')) $('tsD').close(); const b = e.target.closest('[data-vz]'); if (b) vzorIn(b.dataset.vz); });
$('tsLogin')?.addEventListener('click', () => { $('tsD').close(); advOpen(); });
/* testovací režim: okno sa samo otvorí pri prvej návšteve (na tomto zariadení), kým sa nikto neprihlási */
if (S.test && !slug && !isMe && !location.hash) { let seen = false; try { seen = localStorage.getItem('vsgTestSeen') === '1'; localStorage.setItem('vsgTestSeen', '1'); } catch (_) {} if (!seen) setTimeout(() => { if (!document.querySelector('dialog[open]')) $('tsD').showModal(); }, 700); }
/* päta: prihlásený poradca – ikona na skopírovanie odkazu na stránku (vedľa paletky) */
if ($('palB')) {   // kopírovanie odkazu: poradca aj návštevník
  $('palB').insertAdjacentHTML('beforebegin', '<button type="button" id="pgCp" class="palb pgcp' + (isMe ? '' : ' pgv') + '" title="Kopírovať odkaz na túto stránku" aria-label="Kopírovať odkaz na túto stránku"><svg class="i-cp" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg><svg class="i-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>');
  $('pgCp').addEventListener('click', async () => {
    const f = (location.pathname.split('/').pop() || 'poistenie.html'), v = isMe ? zLink(new URL(f + '?p=' + encodeURIComponent(slug), location.href).href, 'kp') : zLink(new URL(f + (slug ? '?p=' + encodeURIComponent(slug) : ''), location.href).href, 'kv');
    try { await navigator.clipboard.writeText(v); } catch (_) { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    stat('zdielanie', isMe ? 'kopia stranka' : 'kopia stranka navstevnik'); $('pgCp').classList.add('done'); setTimeout(() => $('pgCp').classList.remove('done'), 2000); });
}
/* testovacia lišta: kto si ju raz otvoril, tomu sa zmenší na malý štítok „Test“; ťuknutím sa znova otvorí okno */
{ const o = $('tOr'); if (o) { const f = location.pathname.split('/').pop() || 'index.html'; o.href = (/\/test\//.test(location.pathname) ? '../' : 'https://vsgonline.pages.dev/') + (f === 'grafy.html' ? 'index.html' : f) + location.search; } }   // testovacia: odkaz na rovnakú stránku v origináli
{ const mini = () => { $('test').classList.add('mini'); try { localStorage.setItem('vsgTestMini', '1'); } catch (_) {} };
  let m = false; try { m = localStorage.getItem('vsgTestMini') === '1'; } catch (_) {}
  if (m) $('test').classList.add('mini');
  $('tsD')?.addEventListener('close', mini); }
$('advMenu')?.addEventListener('click', () => { $('menu').classList.remove('on'); $('burger').setAttribute('aria-expanded', false); advOpen(); });
/* menu: Partnerská zóna – okienko s voľbou Portos / prihlásenie na web */
const menuClose = () => { $('menu').classList.remove('on'); $('burger').setAttribute('aria-expanded', false); };
$('pzMenu')?.addEventListener('click', () => { menuClose(); $('pzD').showModal(); });
$('pzFoot')?.addEventListener('click', () => $('pzD').showModal());
document.querySelectorAll('#pzD .pzo').forEach(t => t.addEventListener('touchstart', () => { t.classList.add('tap'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('tap'), 260); }, {passive: true}));
$('pzMenu')?.addEventListener('touchstart', () => { const b = $('pzMenu'); b.classList.add('tap'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('tap'), 260); }, {passive: true});
$('pzFoot')?.addEventListener('touchstart', () => { const b = $('pzFoot'); b.classList.add('tap'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('tap'), 260); }, {passive: true});   // mobil: krátke vyplnenie pri dotyku
/* Servis pre klienta: okienko s Nahlásiť poistnú udalosť a Výpoveď PZP */
/* Servis pre klienta: počítač rovno na Výpoveď PZP (odkaz v hlavičke); mobilné menu ponúkne výber ako doteraz */
$('svMenu')?.addEventListener('click', () => { menuClose(); $('svD').showModal(); });
$('svX')?.addEventListener('click', () => $('svD').close());
$('svD')?.addEventListener('click', e => { if (e.target === $('svD')) $('svD').close(); });
$('pzX')?.addEventListener('click', () => $('pzD').close());
$('pzD')?.addEventListener('click', e => { if (e.target === $('pzD')) $('pzD').close(); });
/* Web: neprihlásený → okienko na ID; prihlásený → ťuknutie odhlási (s možnosťou Vrátiť) */
let outK = '';
const pubUrl = () => (location.pathname.split('/').pop() || 'poistenie.html') + (outK ? '?p=' + encodeURIComponent(outK) : '');   // po odhlásení ostáva stránka poradcu (jeho meno a kód) – zmluvy idú naďalej jemu
$('pzW')?.addEventListener('click', () => {
  if (outK) { location.href = pubUrl() + '#poradca'; return; }   // po odhlásení: prihlásiť sa znova / iným kódom
  if (!isMe) { const h = $('pzD').offsetHeight; $('pzD').close();  advOpen(); return; }
  srvOut(); stat('odhlasenie'); outK = slug; try { localStorage.removeItem('vsgPoradca'); sessionStorage.removeItem('vsgPalAsk'); } catch (_) {}
  const pzSet = on => { $('pzW').innerHTML = on ? PZ_OUT : PZ_IN; $('pzW').classList.toggle('pzout', on); if ($('pzSt')) $('pzSt').hidden = !on; document.querySelectorAll('[data-st]').forEach(x => x.hidden = !on);
    [$('pzFoot'), $('pzMenu')].forEach(fb => { if (fb) { fb.querySelector('span').innerHTML = on ? 'Partner<s>ská zóna</s> · ' + esc(slug) : 'Partnerská zóna'; fb.setAttribute('aria-label', 'Partnerská zóna' + (on ? ' · ' + slug : '')); const d = fb.querySelector('.pzdot'); if (d) d.hidden = !on; } }); };
  pzSet(false);
  const n = document.createElement('p'); n.className = 'pzn'; n.setAttribute('role', 'status');
  n.innerHTML = `<span><b>Odhlásené: ${!isTip && RAW.meno ? esc(menoK(RAW.meno)) + ' · ' : ''}${esc(outK)}</b>Stránka ostáva poradcovi, kalkulačky aj kontakt sa nemenia.</span><button type="button"${SRV && JA ? ' hidden' : ''}>Vrátiť</button>`;
  $('pzD').appendChild(n);
  n.querySelector('button').addEventListener('click', () => { try { localStorage.setItem('vsgPoradca', outK); } catch (_) {}
    outK = ''; n.remove(); pzSet(true); });
});
$('pzD')?.addEventListener('close', () => { if (outK) location.href = pubUrl(); });   // po zatvorení odhlásenému ukáž verejnú stránku   // okienko ID rovnako vysoké ako Partnerská zóna
if ($('ftD')) { const d = $('ftD'); $('adv').addEventListener('click', () => d.showModal()); $('ftX').addEventListener('click', () => d.close()); d.addEventListener('click', e => { if (e.target === d || e.target.closest('a')) d.close(); }); }
if ($('fsD')) { const d = $('fsD'); let hot = false;
  const open = () => { $('fsA').hidden = false; $('fsB').hidden = $('fsC').hidden = true; d.showModal(); };
  $('fsU').addEventListener('click', () => { stat('suhlas-foto', 'uz-poslana'); $('fsB').hidden = true; $('fsC').hidden = false; });   // fotku už poslal on alebo nadriadený
  $('fsK').addEventListener('click', () => d.close());
  $('fsX').addEventListener('click', () => d.close());
  d.addEventListener('close', () => { if (hot) location.reload(); });
  d.addEventListener('click', e => { const b = e.target.closest('[data-fs]'); if (!b) return; const v = b.dataset.fs;
    try { localStorage.setItem('vsgFoto' + slug, v); } catch (_) {}
    stat('suhlas-foto', v); hot = true; if (v === 'ano' && !RAW.foto) { $('fsA').hidden = true; $('fsB').hidden = false; } else d.close(); });
  $('fsO')?.addEventListener('click', () => { $('pzD').close(); open(); });
  let asked = false; try { asked = sessionStorage.getItem('vsgFotoAsk') === slug; } catch (_) {}
  if (!ftV && !asked) { const t = setInterval(() => { if (document.querySelector('dialog[open]')) return; clearInterval(t); try { sessionStorage.setItem('vsgFotoAsk', slug); } catch (_) {} open(); }, 900); } }   // pri prvom prihlásení; po zatvorení krížikom sa opýta nabudúce
$('advX').addEventListener('click', () => $('advD').close());
$('advD').addEventListener('click', e => { if (e.target === $('advD')) $('advD').close(); });
/* V je napevno, 4 okienka na číslice, posun kurzora, vloženie celého kódu */
const box = [...document.querySelectorAll('#otp input')];
const ok = (i, c) => /^\d$/.test(c);
const sync = () => { $('advc').value = 'V' + box.map(b => b.value).join(''); $('otp').classList.remove('bad'); $('advm').textContent = ''; };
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
/* prepnúť kód: odhlási a hneď ukáže prázdne políčka na nový kód */
/* farba stránky: odkaz v pätičke + pri každom novom prihlásení ponuka poradcovi / tipérovi */
(() => {
  const PV = window.VSGPaleta, d = $('palD'); if (!PV || !d) return;
  const draw = () => { $('palL').innerHTML = PV.list.map((p, i) => `<button type="button" class="sw" data-i="${i}" aria-pressed="${PV.get() === i}" style="--a:${p[2]};--b:${p[1]}"><i></i><span>${p[0]}</span></button>`).join(''); };
  const open = () => { draw(); d.showModal(); };
  $('palB')?.addEventListener('click', () => { PV.set((PV.get() + 1) % PV.list.length); });   // päta: ťuknutie rovno zmení farbu (bez okna)
  $('palL').addEventListener('click', e => { const b = e.target.closest('.sw'); if (!b) return; PV.set(+b.dataset.i); draw(); });
  $('palX').addEventListener('click', () => d.close()); $('palN').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  // okno s farbami sa po prihlásení poradcu už samo neotvára (farby ukazuje semafor a farebná paleta)
})();

$('advSw')?.addEventListener('click', () => { stat('odhlasenie'); try { sessionStorage.removeItem('vsgPalAsk'); localStorage.removeItem('vsgPoradca'); } catch(_) {} srvOut().then(() => { location.href = 'index.html#poradca'; }); });
$('advOut')?.addEventListener('click', () => { stat('odhlasenie'); try { sessionStorage.removeItem('vsgPalAsk'); localStorage.removeItem('vsgPoradca'); } catch(_) {} srvOut().then(() => { location.href = 'index.html#odhlaseny'; }); });   // po odhlásení: dole pri pätičke a hneď okno na prihlásenie iným kódom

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
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zM16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
  em: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  sh: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg>'
};
const phone = matchMedia('(pointer:coarse)').matches && !!navigator.share;
/* správa pre WhatsApp: *tučné*, _kurzíva_; pre e-mail a iné appky sa značky odstránia */
const plain = t => t.replace(/[*_]/g, '');
const tidy = t => t.replace(/(\d)[ \u00a0](\d{3})/g, '$1\u202f$2');
/* kontakt do správ: PFA s vlastným číslom → jeho číslo, inak infolinka firmy (tá neprijíma SMS) */
const loc = t => (t || '').replace(/^\+421\s?/, '0');
/* dva štýly správ podľa toho, kto posiela (WhatsApp – je jasné od koho, preto bez telefónov):
   pfa  = prihlásený PFA: zdvorilo, vyká
   host = návštevník, klient aj tipér: kamarátsky, tyká, „pozri sa na to sám" */
const SEG = isMe && !isTip ? 'pfa' : 'host';
const PK = page === 'hypoteka' || page === 'investicie' ? page : 'poistenie';
const INTRO = {
  pfa:  { hypoteka: 'Dobrý deň,\n\nposielam vám simuláciu hypotéky:\n\n', investicie: 'Dobrý deň,\n\nposielam vám simuláciu investície:\n\n' },
  host: { hypoteka: 'Ahoj,\n\nNašiel som stránku, kde si vieš spočítať hypotéku – tu je môj príklad:\n\n',
          investicie: 'Ahoj,\n\nNašiel som stránku, kde si vieš spočítať, ako by ti rástli peniaze – tu je môj príklad:\n\n' }
}[SEG][PK] || '';
const ASK = () => ({
  pfa: 'Ak budete mať otázky, kľudne mi odpíšte.',
  host: PK === 'poistenie' ? 'Pozri sa na to.' : 'Pozri sa na to sám, dá sa s tým pohrať.'
})[SEG];
const tyk = t => SEG === 'pfa' ? t : t.replace(/splatíte/g, 'splatíš').replace(/ušetríte/g, 'ušetríš');   // tipér aj návštevník tykajú
const msg = (d, md) => { const sim = !d.page;   // d.page = celá stránka (bez úvodu k simulácii)
  const t = (sim ? INTRO : '') + tyk(tidy(d.text)) + '\n\n' + (sim ? (SEG === 'pfa' ? 'Celá simulácia aj s grafom:\n' : 'Pozri si to celé aj s grafom:\n') : '') + d.url + ((a => a ? '\n\n' + a : '')(d.ask !== undefined ? d.ask : ASK())); return md ? t : plain(t); };
/* Servis (výpoveď PZP, poistná udalosť): poslať stránku ďalej – WhatsApp, e-mail, kopírovať */
function svcShare(el){ if (!el || (page !== 'pu' && page !== 'vp')) return;   // len počítač (na mobile je riadok skrytý)
  const vy = SEG !== 'pfa', T = page === 'vp'
    ? ['Výpoveď poistenia', 'vypoved', vy ? 'posielam ti pomôcku na výpoveď poistenia – vyplníš pár údajov a máš hotový vzor výpovede:' : 'posielam vám pomôcku na výpoveď poistenia – vyplníte pár údajov a máte hotový vzor výpovede:']
    : ['Nahlásenie poistnej udalosti', 'poistna-udalost', vy ? 'posielam ti prehľad, kam volať a kde nahlásiť poistnú udalosť:' : 'posielam vám prehľad, kam volať a kde nahlásiť poistnú udalosť:'];
  shareBox(el, '', () => ({ subject: T[0], page: true, ask: SEG === 'pfa' ? 'Ak budete mať otázky, kľudne mi odpíšte.' : '',
    text: (vy ? 'Ahoj,\n\n' : 'Dobrý deň,\n\n') + T[2], url: new URL(T[1] + '.html' + (slug ? '?p=' + encodeURIComponent(slug) : '') + (page === 'vp' ? location.hash : ''), location.href).href })); }
function shareBox(el, label, get){
  el.className = 'share'; el.hidden = false;
  el.innerHTML = `<span class="lbl">${label}</span>
    <a class="ic wa" target="_blank" rel="noopener" title="Poslať cez WhatsApp" aria-label="Poslať cez WhatsApp">${ICO.wa}</a>
    <a class="ic em2" title="Poslať e-mailom" aria-label="Poslať e-mailom"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg></a>
    <button type="button" class="ic cp2" title="Kopírovať" aria-label="Kopírovať"><svg class="i-cp" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg><svg class="i-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>
    ${PDF_ON && (PK === 'hypoteka' || PK === 'investicie') ? `<button type="button" class="ic pdf" title="Uložiť simuláciu ako PDF" aria-label="Uložiť simuláciu ako PDF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg><b>PDF</b></button>` : ''}
    <span class="ok" role="status"></span>`;
  el.querySelector('.pdf')?.addEventListener('click', () => { buildPrint(); setTimeout(() => window.print(), 60); });
  const q = c => el.querySelector(c), full = (md = true, ch = 'wa') => { const d = get(); d.url = zLink(d.url, ch); return msg(d, md); };
  const upd = () => { const d = get();
    q('.wa').href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(full());
    q('.em2').href = 'mailto:?subject=' + encodeURIComponent(d.subject || 'VSG online') + '&body=' + encodeURIComponent(full(false, 'em')); };
  q('.cp2').addEventListener('click', async () => { const v = full(false, 'kp'), b = q('.cp2');
    try { await navigator.clipboard.writeText(v); } catch (_) { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    stat('zdielanie', 'kopia ' + (page === 'pu' || page === 'vp' ? page : PK)); b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 2000); });
  el.addEventListener('pointerdown', upd); el.addEventListener('focusin', upd); upd();
  return upd;
}

/* Chcem viac informácií: priamo zavolať (formulár „Napíšte mi" odstránený – kontakt je v správe aj na stránke) */
function moreInfo(el){
  el.className = 'more';
  el.innerHTML = `<a class="btn t" href="${telHref(tel)}">${isAdv && !isTip && RAW.telefon ? 'Zavolajte mi:' : 'Infolinka'} ${esc(loc(tel))}</a>`;
}

/* prihlásený PFA aj tipér: poslať celú stránku, na ktorej je (tipér kamarátsky, pri poistení rozcestník Universal) */
if ($('pgB')) {
  /* posiela stránku, na ktorej PFA práve je (poistenie / investície / hypotéka) */
  const PGT = {
    investicie: ['Investície online', 'investicie', '*Investície online*\nPozrite sa, ako môžu rásť vaše úspory – jednorazovo aj pravidelne, s grafom po rokoch.'],
    hypoteka: ['Hypotéka online', 'hypoteka', '*Hypotéka online*\nSpočítajte si mesačnú splátku a o koľko skôr splatíte hypotéku s mimoriadnymi splátkami.'],
  }[page] || ['Poistenie online', 'poistenie', '*Poistenie online*\nPZP, havarijné, cestovné, domácnosť aj zodpovednosť – porovnajte ponuky poisťovní a uzavrite poistenie online za pár minút.'];
  const TPG = {
    investicie: 'Ahoj,\n\nNašiel som stránku, kde si vieš spočítať, ako by ti rástli peniaze.',
    hypoteka: 'Ahoj,\n\nNašiel som stránku, kde si vieš spočítať hypotéku.'
  }[page] || 'Ahoj,\n\nposielam ti odkaz na rýchle poistenie online – PZP, havarijné, cestovné aj domácnosť:';
  const PG = () => ({ subject: PGT[0], cta: '', page: true,
    text: isTip ? TPG : 'Dobrý deň,\n\n' + PGT[2],
    url: new URL(PGT[1] + '.html?p=' + encodeURIComponent(slug), location.href).href });
  $('pgB').addEventListener('click', () => window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(msg(PG(), true)), '_blank', 'noopener'));   // rovno WhatsApp
}
/* fakturačné údaje: kopírovať všetko */
/* tmavý / svetlý režim – ručná voľba sa pamätá */
/* tlačidlo „vzhľad": číslo 1–20 (10 farieb × tmavá/svetlá); každé ťuknutie ide na ďalšiu možnosť, po dvadsiatej znova od jednotky */
const PAL_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11.5" r="1.9" style="fill:#ff6577"/><circle cx="10.5" cy="7.2" r="1.9" style="fill:#ffd24a"/><circle cx="15" cy="7.5" r="1.9" style="fill:#2ee68a"/></svg>';   // paleta s farbami semafora
let thmT = 0, thmShow = false;
const thmL = () => {
  const b = $('thm'), PV = window.VSGPaleta; if (!b) return;
  const N = PV.list.length, n = PV.get() + 1;
  if (thmShow) b.textContent = n; else b.innerHTML = PAL_ICO;
  b.classList.toggle('num', thmShow && n > 0);
  b.setAttribute('aria-label', 'Vzhľad stránky' + (n > 0 ? ': možnosť ' + n + ' z ' + N : '') + '. Ťuknutím prepnete na ďalšiu.');
  b.title = 'Vzhľad stránky' + (n > 0 ? ' (' + n + '/' + N + ')' : '');
};
$('thm')?.addEventListener('click', () => {
  const PV = window.VSGPaleta, N = PV.list.length;
  PV.set((PV.get() + 1) % N);
  thmShow = true; clearTimeout(thmT); thmT = setTimeout(() => { thmShow = false; thmL(); }, 2000);   // po 2 s bez ťuknutia sa číslo zmení späť na paletu
  thmL();
});
thmL();
$('palL')?.addEventListener('click', () => setTimeout(thmL, 0));
/* posuvník tlmenia farieb: pri palete v hlavičke aj v pätičke (po ťuknutí na ňu) */
if (window.VSGPaleta?.tlm && $('palB')) {
  const PV = window.VSGPaleta;
  document.body.insertAdjacentHTML('beforeend', `<div id="tlP" hidden>${TLM_H}</div>`);
  const box = $('tlP'), all = document.querySelectorAll('.tlm input'); let tT = 0, drzi = false;
  const hide = () => { clearTimeout(tT); box.hidden = true; }, wait = () => { clearTimeout(tT); if (!drzi) tT = setTimeout(hide, 3000); };
  const sync = () => all.forEach(x => { x.value = PV.tlm(); x.setAttribute('aria-valuetext', x.value === '100' ? 'plné farby' : x.value === '0' ? 'najjemnejšie farby' : x.value + ' %'); });
  const show = e => { const t = e.currentTarget.getBoundingClientRect(), W = document.documentElement.clientWidth; box.hidden = false;
    const w = box.offsetWidth, h = box.offsetHeight, dole = t.bottom + h + 14 < innerHeight;   // pod paletou, keď tam nie je miesto, tak nad ňou
    if (e.currentTarget.id === 'palB' && innerWidth > 860) {   // pätička na počítači: vedľa palety
      box.style.left = t.right + 8 + scrollX + 'px'; box.style.top = t.top + t.height / 2 - h / 2 + scrollY + 'px';
    } else {
      box.style.left = Math.max(4, Math.min(W - w - 4, t.left + t.width / 2 - w / 2)) + scrollX + 'px';
      const hb = e.currentTarget.id === 'thm' ? e.currentTarget.closest('header')?.getBoundingClientRect().bottom : 0;   // hlavička: v strede medzi paletou a spodným okrajom
      box.style.top = (hb ? (t.top + t.height / 2 + 13 + hb - 2) / 2 - h / 2 : dole ? t.bottom : t.top - h) + scrollY + 'px';
    } sync(); wait(); };
  $('thm')?.addEventListener('click', show); $('palB').addEventListener('click', show);
  all.forEach(x => x.addEventListener('input', () => { PV.tlm(x.value); sync(); if (!box.hidden) wait(); }));
  document.addEventListener('pointerdown', e => { if (!box.hidden && !e.target.closest('#tlP,#thm,#palB')) hide(); });
  box.addEventListener('pointerdown', () => { drzi = true; clearTimeout(tT); });   // kým ho drží, nezmizne; 3 s po pustení áno
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { if (drzi) { drzi = false; wait(); } }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  sync();
}
/* fakturačné údaje: okno uprostred obrazovky (nezroluje stránku) */
$('fakT')?.addEventListener('click', () => $('fakD').showModal());
$('fakX')?.addEventListener('click', () => $('fakD').close());
$('fakD')?.addEventListener('click', e => { if (e.target === $('fakD')) $('fakD').close(); });
$('fakC')?.addEventListener('click', async () => {
  const v = [...(S.fakturacne || []).filter(Boolean), S.orZapis || ''].filter(Boolean).join('\n');   // bez riadku o finančnom agentovi
  try { await navigator.clipboard.writeText(v); }
  catch(_) { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  document.querySelector('.fako').textContent = 'Skopírované'; setTimeout(() => { document.querySelector('.fako').textContent = ''; }, 2000);
});
/* pásik „Zavolajte mi“ (klient cez odkaz poradcu s vlastným číslom) alebo „Neviete si rady? Zavolajte“ (infolinka); prihlásenému poradcovi sa neukazuje */
const callBar = el => { if (!el || !tel) return;   // aj prihlásený poradca vidí svoj pásik
  const own = !isTip && isAdv && RAW.meno && RAW.telefon, pp = isTip ? ALL[RAW.pod] : null, ownT = pp && !pp.firma && pp.meno && pp.telefon;
  const nm = own ? RAW.meno : ownT ? pp.meno : '';
  el.insertAdjacentHTML('beforeend', `<div class="vcall"><span><b>${nm ? 'Zavolajte mi' : (!jeN || page === 'hypoteka' || page === 'investicie') ? 'Potrebujete poradiť?' : 'Infolinka vsgonline.sk'}</b>${nm ? '<small>' + esc(nm) + '</small>' : ''}</span><a class="pill" href="${telHref(tel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>${esc(loc(tel))}</a></div>`); };
window.VSG = {ASK,
  AG, S, slug, isAdv, isMe, isTip, stat, link, tel, esc, shareBox, moreInfo, callBar, zLink, svcShare,
  consent: () => consent,
  setConsent: setC,
  onConsent: fn => subs.push(fn),
  openConsent: () => { $('cF').checked = !!consent?.f; $('cb').classList.add('on'); }
};

/* jemný pohyb (vypnutý pri „obmedziť pohyb"): zjavovanie prvkov pri posúvaní a počítadlo čísel */
/* koláč (s voľbou mimoriadnej splátky hneď pod ním) a pruhy: na mobile pri výsledku, na počítači v ľavom stĺpci, ak to vyrovná stĺpce */
(() => {
  const F = document.querySelector('.calc .fields'), R = document.querySelector('.calc .res'), ch = R && (R.querySelector('.gsw') || R.querySelector('.chart'));
  const pie = document.querySelector('.calc .pie'), opt = document.querySelector('.calc .fld.opt'), tl = document.querySelector('.calc .tl');
  const units = [[pie, opt].filter(Boolean), [tl].filter(Boolean)].filter(u => u.length && u[0]); if (!F || !ch || !units.length) return;
  const box = document.createElement('div'); box.className = 'fx';
  const mq = matchMedia('(min-width:861px)');
  const toR = () => { units.flat().forEach(p => R.insertBefore(p, ch)); box.remove(); };
  const ch2 = el => { const t = el.getBoundingClientRect().top, l = [...el.children].filter(x => x.offsetParent).pop(); return l ? l.getBoundingClientRect().bottom - t : 0; };   // výška obsahu (stĺpce gridu sú natiahnuté)
  const place = () => { toR(); if (!mq.matches) return;   // vyberie, čo presunúť doľava, aby boli stĺpce čo najrovnejšie
    const hs = units.map(u => u.reduce((s, p) => s + p.offsetHeight, 0) + 24), hF = ch2(F) + 40, hR = ch2(R);
    let best = [], bestH = Math.max(hF - 40, hR);
    for (let m = 1; m < 1 << units.length; m++) { const sel = units.filter((_, i) => m & 1 << i), h = sel.reduce((s, u) => s + hs[units.indexOf(u)], 0);
      const mx = Math.max(hF + h, hR - h); if (mx < bestH) { bestH = mx; best = sel; } }
    if (best.length) { best.flat().forEach(p => box.appendChild(p)); F.appendChild(box); } };
  place(); addEventListener('load', place); mq.addEventListener ? mq.addEventListener('change', place) : mq.addListener(place);
  window.VSGplace = place;
})();
/* tlač / PDF zo simulácie – nezávislé od animácií */
  /* tlač / PDF: záhlavie s údajmi firmy a dátumom */
function buildPrint(){
  const C = document.querySelector('.calc:not([hidden])') || document.querySelector('.calc'), HM = (C && C.dataset.hm) || 'new', R = (C && C.querySelector('.res')) || document.querySelector('.res'); if (!R || !document.querySelector('.calc') || !(PK === 'hypoteka' || PK === 'investicie')) return;   // iné stránky (napr. výpoveď) si tlač riešia samy
  document.getElementById('prh')?.remove(); document.getElementById('prr')?.remove();
  const dt = new Date().toLocaleDateString('sk-SK');
  let simU = ''; try { simU = HM !== 'new' && window.VSGsimFor ? window.VSGsimFor(HM).url || '' : window.VSGsim ? window.VSGsim().url || '' : ''; if (simU) { const u = new URL(simU); u.searchParams.set('z', 'pdf'); simU = u.href; } } catch (_) {}   // odkaz späť na simuláciu (rovnaký ako vo WhatsApp)
  const t = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '';
  const nf = v => { const n = parseFloat(String(v).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.')); return isFinite(n) ? new Intl.NumberFormat('sk-SK', {maximumFractionDigits: 2}).format(n) : v; };
  const rows = [...C.querySelectorAll('.fld')].map(f => {
    const lb = f.querySelector('label'); if (!lb || f.dataset.pdf === 'no' || f.closest('[hidden]') || lb.closest('[hidden]')) return ''; const c = lb.cloneNode(true); c.querySelectorAll('small,b,.tg').forEach(x => x.remove());
    const inp = f.querySelector('.inp input') || f.querySelector('input[type=number]'), b = lb.querySelector('b');
    const sel = f.querySelector('.seg:not(.qv) button[aria-pressed="true"]');
    const val = f.classList.contains('opt') && !f.classList.contains('on') ? 'nie' : inp ? (/^(hR|[rf]R[01])$/.test(inp.id) ? (+String(inp.value).replace(',', '.')).toFixed(2).replace('.', ',') : nf(inp.value)) + ' ' + t(inp.parentElement.querySelector('span')) : t(b) || (sel ? t(sel) + (f.dataset.zi && sel.dataset.z === 'v' && f.nextElementSibling.querySelector('[data-z=p]').getAttribute('aria-pressed') === 'true' ? ', paušál' : '') : '');
    return `<tr><td>${esc(t(c).replace(/:$/, ''))}</td><td>${esc(val)}</td></tr>`; }).join('');
  const pick = s => R.querySelector(s), hl = pick('.hl');
  const res = [...C.querySelectorAll('#inc:not([hidden]) .incm'), ...(hl ? hl.querySelectorAll(':scope > div') : []), ...[...R.querySelectorAll('.kpis > div')].filter(d => d.offsetParent), ...R.querySelectorAll('.hk > div'), ...R.querySelectorAll('.gkp:not([hidden]) > div')]
    .map(d => `<tr><td>${esc(t(d.querySelector('span')))}</td><td>${esc(t(d.querySelector('b')))}</td></tr>`).join('');
  let svg = '';   // graf nakreslený nanovo v pevnej veľkosti, potom vrátený späť
  if (window.VSGdraw && HM === 'new') { { const inc = C.querySelector('#inc:not([hidden])'); window.VSGdraw(1000, !inc ? 420 : inc.querySelector('[data-ext]:not([hidden]),[data-zi$=t]:not([hidden]),[data-zi="1s"]:not([hidden])') ? 215 : 330); } svg = pick('.chart')?.outerHTML || ''; window.VSGdraw(); }
  const leg = HM === 'new' && !document.body.classList.contains('noE') ? pick('.leg') : null, pie = C.querySelector('.pie');
  const pieH = pie ? `<div class="ppie">${pie.querySelector('svg').outerHTML}<table>
      <tr><td>${esc(t(pie.querySelector('.lbl')))}</td><td>${esc(t(pie.querySelector('.pn')))}</td></tr>
      ${[...pie.querySelectorAll('li')].map(li => `<tr><td><i class="${li.querySelector('i').className}"></i>${esc(t(li.firstChild.nextSibling))}</td><td>${esc(t(li.querySelector('b')))}</td></tr>`).join('')}</table></div>` : '';
  const r = document.createElement('div'); r.id = 'prr';
  const LG = LOGO.replace(/fill="#fff"/g, 'fill="#14242a"').replace(/var\(--ac,#fff\)/g, '#109c8c').replace('class="lgsvg"', 'class="plg"');
  /* vizitka: poradca z odkazu (alebo prihlásený), inak VSG – ÚVERY s infolinkou; tipér sa neuvádza */
  const vz = jeN || !AG.meno ? null : AG;
  const VZ = `<div class="pvz">${vz ? (vz.foto ? `<img src="../${esc(vz.foto)}" alt="">` : `<b class="pvi">${esc(INI)}</b>`) : ''}<div><b>${esc(vz ? vz.meno : 'VSG – ÚVERY s.r.o.')}</b><a class="pvt" href="${esc(telHref(tel))}">${esc(telL)}</a><small>${vz ? 'VSG – ÚVERY s.r.o. · ' : ''}vsgonline.sk</small></div></div>`;
  r.classList.toggle('dl', rows.split('<tr>').length > 12);   // veľa údajov: tesnejšie riadky, aby PDF ostalo na 1 strane
  r.innerHTML = `<div class="plogo">${LG}${VZ}</div><div class="ph1"><h1>${PK === 'hypoteka' ? ({new: C.querySelector('#inc:not([hidden])') ? 'Hypotéka podľa príjmu' : 'Hypotéka', ref: 'Refinancovanie hypotéky', fix: 'Koniec fixácie hypotéky'})[HM] || 'Hypotéka' : 'Investícia'} – orientačná simulácia</h1><span>${simU ? `<a class="plnk" href="${esc(simU)}">Simulácia ↗</a> · ` : ''}${dt}</span></div>
    <div class="pg2"><section><h3>Zadané údaje</h3><table>${rows}</table></section>
      <section><h3>${esc(t(pick('.lbl')))}</h3><div class="pnum">${esc(t(pick('.bignum')))}</div>${pick('.htx') ? `<p>${esc(t(pick('.htx')))}</p>` : ''}<table>${res}</table></section></div>
    ${svg ? `<section><h3>${PK === 'hypoteka' ? 'Zostatok hypotéky v čase' : 'Vývoj hodnoty investície'}</h3>${svg}${leg ? `<div class="pleg">${leg.innerHTML}</div>` : ''}</section>` : ''}
    ${HM === 'fix' && C.querySelector('.hbars') ? `<section><h3>Porovnanie mesačnej splátky</h3><div class="pbars">${C.querySelector('.hbars').innerHTML}</div></section>` : ''}
    ${C.querySelector('.htab table') ? `<section><h3>${HM === 'fix' ? 'Čo ak banka ponúkne inú sadzbu (modelové sadzby)' : 'Porovnanie súčasnej a novej hypotéky'}</h3>${C.querySelector('.htab table').outerHTML}</section>` : ''}
    ${pieH ? `<section><h3>${PK === 'hypoteka' ? 'Celkové náklady' : 'Vložené a zisk'}</h3>${pieH}</section>` : ''}
    ${C.querySelector('#nNote:not([hidden])') ? `<p class="pnt">${esc(t(C.querySelector('#nNote')))}</p>` : ''}
    <p class="pnt pn2">Ide o orientačný výpočet. Skutočné hodnoty sa môžu líšiť a výpočet nemusí presne zodpovedať podmienkam banky ani zmluvy. Nie je ponukou ani odporúčaním.</p>`;
  document.body.appendChild(r);
  document.documentElement.classList.add('prn'); }
addEventListener('beforeprint', buildPrint);
addEventListener('afterprint', () => { document.getElementById('prh')?.remove(); document.getElementById('prr')?.remove(); document.documentElement.classList.remove('prn'); });
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  if (!['poistenie', 'investicie', 'hypoteka', 'pu'].includes(page)) return;
  document.documentElement.classList.add('mo');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: 0, rootMargin: '0px 0px -6% 0px'});
  addEventListener('beforeprint', () => document.querySelectorAll('.rv').forEach(e => e.classList.add('in')));
  const watch = () => document.querySelectorAll('.tile,.res,.pu-list li,.seg,.pz-box,.note').forEach((el, i) => { if (el.dataset.rv) return; el.dataset.rv = 1; el.classList.add('rv'); el.style.setProperty('--d', (i % 6) * 60 + 'ms'); io.observe(el); });
  watch(); new MutationObserver(watch).observe(document.body, {childList: true, subtree: true});
  /* počítadlo: prvé zobrazenie veľkého čísla sa „dopočíta" od nuly; ak ho medzitým prepíše kalkulačka, animácia sa vzdá */
  const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); count(e.target); }), {threshold: .6});
  const count = el => {
    const t = el.textContent, m = t.match(/-?[\d\s\u00a0]+(?:,\d+)?/); if (!m) return;
    const num = parseFloat(m[0].replace(/[\s\u00a0]/g, '').replace(',', '.')); if (!isFinite(num) || num === 0) return;
    const dec = (m[0].split(',')[1] || '').length, pre = t.slice(0, m.index), post = t.slice(m.index + m[0].length);
    const fmt = v => pre + v.toFixed(dec).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + post;
    const t0 = performance.now(), D = 900; let last = t;
    const step = now => { if (el.textContent !== last) return; const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = last = k < 1 ? fmt(num * e) : t; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const cw = () => document.querySelectorAll('.bignum').forEach(el => { if (el.dataset.cn) return; el.dataset.cn = 1; cio.observe(el); });
  /* vypnuté: hlavný výsledok sa zobrazí hneď správne, bez dopočítavania od nuly */
})();

// štatistika návštev: Cloudflare Web Analytics (bez cookies, bez osobných údajov) – zapne sa vyplnením S.statistika
if (S.statistika && !(/\/test\//.test(location.pathname) || /^(vsg-)?test\./.test(location.hostname))) {
  const b = document.createElement('script');
  b.defer = true; b.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  b.dataset.cfBeacon = JSON.stringify({token: S.statistika});
  document.head.appendChild(b);
  const at = document.getElementById('anaTxt');
  if (at) at.innerHTML = '<b>Analytické:</b> anonymná štatistika návštev a používania webu (Cloudflare). Nepoužíva cookies ani neukladá osobné údaje či IP adresy, preto nevyžaduje súhlas.';
}
}
