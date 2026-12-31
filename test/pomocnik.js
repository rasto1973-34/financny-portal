/* Pomocník: postavička príde po hornej lište, opýta sa v bublinke a po odchode ostane otáznik s video návodom.
   Zadanie: súkromné úložisko, navody/ZADANIE.md. Zatiaľ len na zálohe webu (test/). Videá sa doplnia do VIDEO. */
(() => {
const VIDEO = {poistenie: 'video/poistenie.mp4?v=2', hypoteka: 'video/hypoteka.mp4?v=2', prijem: 'video/prijem.mp4?v=4', investicie: 'video/investicie.mp4?v=2', servis: 'video/servis.mp4?v=2'};   // návody s hovoreným slovom, 1. kolo; prázdne = „video pripravujeme“
const MENO = {poistenie: 'Poistenie online', hypoteka: 'Hypotéka', prijem: 'Hypotéka podľa príjmu', investicie: 'Investície', servis: 'Servis pre klienta'}, PORADIE = Object.keys(MENO);
const f = (location.pathname.split('/').pop() || '').replace('.html', '');
const AN = ['Áno, pustiť', 'video'], NIE = ['Nie, ďakujem', 'nie'], TEL = ['Zavolať', 'tel'];
const P = {
  poistenie: {n: 'poistenie', k: 'p', z: 'l', t: 'Dobrý deň! Viete, ako na to? Pustím vám krátky video návod?', b: [AN, NIE]},
  hypoteka: {n: 'hypoteka', k: 'h', z: 'r', t: 'Dobrý deň! Rátate splátku? Ukážem vám, ako na to.', b: [AN, NIE]},
  investicie: {n: 'investicie', k: 'i', z: 'l', t: 'Dobrý deň! Pozrieme sa, ako môžu rásť peniaze?', b: [AN, NIE]},
  'poistna-udalost': {n: 'servis', k: 's', z: 'r', t: 'Dobrý deň, hádam sa nič vážne nestalo. Ako vám môžem pomôcť?', b: [['Nahlásiť udalosť', 'udalost'], ['Vypovedať poistenie', 'vypoved'], TEL, NIE], ticho: 1},
  vypoved: {n: 'servis', k: 's', z: 'r', t: 'Chcete zmeniť poisťovňu? Pomôžem vám s výpoveďou.', b: [AN, TEL, NIE], ticho: 1}
}[f];
const head = document.querySelector('header.top'), VSG = window.VSG;
if (!P || !head || !VSG) return;
const ls = (s, k, v) => { try { if (v === undefined) return JSON.parse(s.getItem(k) || 'null'); s.setItem(k, JSON.stringify(v)); } catch (_) { return null; } };
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, el = (t, id, h) => { const e = document.createElement(t); e.id = id; e.innerHTML = h || ''; return e; };
const stat = x => VSG.stat && VSG.stat('pomocnik', f + ' ' + x);

/* tretia rôzna sekcia za sebou (v jednej návšteve): iný pozdrav, v Servise nikdy */
const cesta = ls(sessionStorage, 'vsgPomC') || [];
if (cesta[cesta.length - 1] !== P.n) { cesta.push(P.n); ls(sessionStorage, 'vsgPomC', cesta.slice(-6)); }
const posl = cesta.slice(-3), tretia = !P.ticho && posl.length === 3 && new Set(posl).size === 3;
const TXT = tretia ? 'Vy ste stále tu? Ha-ha, aj ja! 😄 Pomôžem?' : P.t;

const css = document.createElement('style');
css.textContent = `
#pnw{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5}
#pn{position:absolute;left:0;bottom:1px;height:84px;width:57px;will-change:transform;filter:drop-shadow(0 0 .8px #fff) drop-shadow(0 0 .8px #fff) drop-shadow(0 3px 5px rgba(0,0,0,.45))}
#pn svg{width:100%;height:100%;overflow:visible;display:block;max-width:none}
#pb{position:absolute;top:calc(100% + 14px);z-index:70;box-sizing:border-box;background:#fff;color:#10202a;border-radius:16px;padding:13px 15px 14px;font:500 15.5px/1.38 Archivo,sans-serif;box-shadow:0 14px 34px rgba(0,0,0,.5);transform-origin:var(--tx) -8px;text-align:left;transition:opacity .2s,transform .25s cubic-bezier(.2,1.2,.4,1)}
#pb.off{opacity:0;transform:scale(.6)}
#pb::before{content:"";position:absolute;top:-9px;left:calc(var(--tx) - 9px);border:9px solid transparent;border-top:0;border-bottom-color:#fff}
#pb p{margin:0 0 11px!important;color:#10202a!important;max-width:none;font:inherit}
#pb div{display:flex;gap:8px;flex-wrap:wrap}
#pb button,#pv .pvb button,#pv .pvb a{font:700 14.5px/1.2 Archivo,sans-serif;border-radius:10px;padding:12px 16px;min-height:44px;border:1.5px solid #c3ced4;background:#fff;color:#24343d;margin:0;cursor:pointer;width:auto;box-sizing:border-box;text-decoration:none;display:inline-flex;align-items:center}
#pb button:first-child,#pv .pvb button{background:var(--ac);border-color:var(--ac);color:#06120f}
#pb button:focus-visible,#pq:focus-visible{outline:3px solid #10202a;outline-offset:2px}
#pq{position:absolute;z-index:4;width:44px;height:44px;padding:0;margin:0;border:0;background:none;display:grid;place-items:center;cursor:pointer;--q:var(--ac)}
#pq b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:800 18px/1 Archivo,sans-serif;background:var(--q);color:#06120f;transition:background-color .15s,box-shadow .2s}
#pq:focus-visible{outline-color:#fff;border-radius:50%}
#pq.duha b{animation:pqd 1.9s linear 1}
@keyframes pqd{0%{transform:scale(0)}12%{transform:scale(1.25);background:#ff6ad5}20%{transform:scale(1)}30%{background:#4cc3ff;box-shadow:0 0 0 7px rgba(76,195,255,.3)}48%{background:#ffd24a;box-shadow:0 0 0 2px rgba(255,210,74,.3)}64%{background:#2ee68a;box-shadow:0 0 0 7px rgba(46,230,138,.3)}82%{background:#ff6577;box-shadow:0 0 0 2px rgba(255,101,119,.3)}100%{background:var(--q)}}
#pq span{position:absolute;left:46px;top:-4px;display:none;align-items:center;gap:10px;background:#fff;color:#10202a;border-radius:12px;padding:8px 12px 8px 8px;font:600 14px/1.25 Archivo,sans-serif;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,.45);text-align:left}
#pq span i{width:58px;height:36px;border-radius:7px;background:var(--nv);color:var(--ac);display:grid;place-items:center;font-style:normal;font-size:16px}#pq span small{display:block;font-weight:500;color:#5b6b75;font-size:12px}
@media(hover:hover){#pq:hover b{box-shadow:0 0 0 6px color-mix(in srgb,var(--ac) 35%,transparent)}#pq:hover span{display:flex}}
#pv{width:min(720px,calc(100vw - 24px));max-width:none;box-sizing:border-box;border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:18px;background:var(--crd,#0e1a1e);color:#fff}
#pv::backdrop{background:rgba(0,0,0,.72)}
#pv h2{margin:0 44px 14px 0;font:700 20px/1.25 Archivo,sans-serif;color:#fff}
#pv .x{position:absolute;right:10px;top:8px;width:44px;height:44px;border:0;background:none;color:#fff;font-size:28px;cursor:pointer}
#pv .vv{aspect-ratio:16/9;width:100%;border-radius:12px;background:var(--nv);display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;color:#dfe8ec;font:500 15px/1.4 Archivo,sans-serif;overflow:hidden}
#pv .vv i{font-style:normal;font-size:34px;color:var(--ac)}#pv video{width:100%;height:100%;display:block}
#pv .vv{position:relative}#pvk{position:absolute;inset:0;background:rgba(6,16,20,.86);display:grid;place-content:center;gap:14px;padding:12px}#pvk p{margin:0;color:#fff;font:700 18px/1.3 Archivo,sans-serif}#pvk div{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#pvk button{font:700 14px/1.2 Archivo,sans-serif;border-radius:10px;padding:11px 14px;min-height:44px;border:1.5px solid var(--ac);background:var(--ac);color:#06120f;cursor:pointer;margin:0;width:auto}#pvk button+button{background:none;color:#fff;border-color:rgba(255,255,255,.5)}
#pv .pvb{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
#pr{display:block;margin:14px auto 0;padding:10px 16px;min-height:44px;border-radius:10px;border:1px dashed rgba(255,255,255,.4);background:none;color:#dfe8ec;font:600 13px Archivo,sans-serif;cursor:pointer}
.pnx::after,.pnx>svg,.pnx>i{visibility:hidden!important}
@media print{#pnw,#pb,#pq,#pr{display:none!important}}`;
document.head.append(css);

/* ---- kresba ---- */
const SK = '#f3c9a5';
const leg = (x, a, c) => `<g transform="rotate(${a} ${x} 104)"><rect x="${x - 6.5}" y="100" width="13" height="38" rx="6" fill="${c}"/><path d="M${x - 7} 143v-5a5 5 0 0 1 5-5h7q8 2 9 10z" fill="#1c262d"/></g>`;
const arm = (x, a) => `<g transform="rotate(${a} ${x} 72)"><rect x="${x - 5.5}" y="68" width="11" height="31" rx="5.5" fill="var(--ac)"/><circle cx="${x}" cy="101" r="6" fill="${SK}"/></g>`;
const face = (m, b) => `<ellipse cx="41" cy="35" rx="2.7" ry="${b ? .4 : 3.5}" fill="#1d2a30"/><ellipse cx="59" cy="35" rx="2.7" ry="${b ? .4 : 3.5}" fill="#1d2a30"/><circle cx="35" cy="42.5" r="3.6" fill="#f0a58c" opacity=".6"/><circle cx="65" cy="42.5" r="3.6" fill="#f0a58c" opacity=".6"/><path d="${m}" fill="none" stroke="#a8453c" stroke-width="2.4" stroke-linecap="round"/>`;
const SM='M42.5 45.5q7.5 7 15 0',CA='M44 47q6 3 12 0';
const V={
 p:{leg:'#64748b',back:'',hair:'<path d="M25 33C22 10 38 4 52 5c17 0 26 11 23 28-3-7-6-11-11-13-9 4-22 4-31 1-4 3-6 6-8 12z" fill="#5a3825"/>',top:'<path d="M43 63l7 9 7-9z" fill="#fff"/><path d="M50 70l-3.4 5L50 91l3.4-16z" fill="#17323a"/>',m:SM},
 h:{leg:'#4b5a72',back:'<path d="M23 36C20 8 38 2 51 3c18 0 29 12 26 33l3 30c-8 7-52 7-60 0z" fill="#8a3f23"/>',hair:'<path d="M25 36C24 14 38 7 51 7c16 0 25 10 24 29-6-3-14-9-18-17-6 9-19 15-32 17z" fill="#9c4a29"/>',top:'<path d="M41 63l9 12 9-12z" fill="#fff"/><circle cx="63" cy="83" r="2.4" fill="#fff"/>',m:SM,prop:'<g transform="translate(-6 82)"><path d="M0 12 13 0l13 12v15H0z" fill="#fff"/><path d="M-3 13 13-3l16 16-3 2L13 3 0 15z" fill="#e5533d"/><rect x="9" y="15" width="8" height="12" fill="#64748b"/></g>'},
 i:{leg:'#3f4d63',back:'',hair:'<path d="M24 34C21 12 34 6 50 6s29 6 26 28c-2-6-4-10-8-12-10-3-26-3-36 0-4 2-6 6-8 12z" fill="#2b2f36"/><path d="M27 42c1 19 12 24 23 24s22-5 23-24c-4 7-9 7-14 5.5-6-2.5-12-2.5-18 0C36 49 31 49 27 42z" fill="#2b2f36"/>',top:'<path d="M43 64l7 8 7-8z" fill="#fff"/>',gl:'<g fill="none" stroke="#10202a" stroke-width="2.2"><circle cx="41" cy="35" r="7.5"/><circle cx="59" cy="35" r="7.5"/><path d="M48.5 34h3"/></g>',m:'M44 53q6 4.5 12 0',mc:1,prop:'<g transform="translate(-9 78)"><rect width="29" height="24" rx="3" fill="#fff"/><path d="M5 18l6-6 5 4 8-10" fill="none" stroke="#12a37f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'},
 s:{leg:'#64748b',back:'',hair:'<path d="M24 34C21 10 36 5 51 5c17 0 28 10 25 29-3-8-10-13-17-14-10 7-24 7-35 14z" fill="#c08a3e"/>',top:'<path d="M43 63l7 9 7-9z" fill="#fff"/>',gl:'<g fill="none" stroke="#10202a" stroke-width="3"><path d="M23 36C22 0 78 0 77 36"/><path d="M76 42q-2 12-14 11" stroke-width="2.2"/></g><rect x="19.5" y="30" width="8" height="15" rx="4" fill="#10202a"/><rect x="72.5" y="30" width="8" height="15" rx="4" fill="#10202a"/><circle cx="61" cy="53" r="2.7" fill="#10202a"/>',m:CA}};
const kresli = ({chod = null, mava = 0, zmurk = false} = {}) => { const v = V[P.k], a = chod === null ? 0 : Math.sin(chod) * 24, bob = chod === null ? 0 : -Math.abs(Math.sin(chod)) * 3, T = 'M28 76q0-14 14-14h16q14 0 14 14v24q0 8-8 8H36q-8 0-8-8z';
  pn.innerHTML = `<svg viewBox="0 0 100 146" aria-hidden="true">${leg(42, a, v.leg)}${leg(58, -a, v.leg)}<g transform="translate(0 ${bob})">${v.back}${arm(29, chod === null ? (v.prop ? 14 : 9) : -a + 6)}<path d="${T}" fill="var(--ac)"/><path d="${T}" fill="#000" opacity=".1"/>${v.top}${v.prop || ''}${arm(71, mava ? -150 + Math.sin(mava) * 17 : chod === null ? -9 : a - 6)}<ellipse cx="50" cy="35" rx="25.5" ry="27" fill="${SK}"/>${v.hair}${face(v.m, zmurk)}${v.gl || ''}</g></svg>`; };

/* ---- video návod ---- */
const tel = () => 'tel:' + String(VSG.tel || '').replace(/\s/g, '');
const pv = el('dialog', 'pv'); document.body.append(pv);
const video = n => { const d = PORADIE[(PORADIE.indexOf(n) + 1) % PORADIE.length];
  pv.setAttribute('aria-label', 'Video návod: ' + MENO[n]);
  pv.innerHTML = `<button type="button" class="x" aria-label="Zavrieť">×</button><h2>Video návod: ${MENO[n]}</h2><div class="vv">${VIDEO[n] ? `<video src="${VIDEO[n]}" controls playsinline autoplay></video>` : '<i>▶</i>Tu bude video návod.<br>Pripravujeme ho.'}</div><div class="pvb"><button type="button" data-d="${d}">Ďalší návod: ${MENO[d]}</button><a href="${tel()}">Zavolať</a></div>`;
  if (!pv.open) pv.showModal(); stat('video ' + n);
  const v = pv.querySelector('video'); if (!v) return;
  v.play?.().catch(() => {});   // keď prehliadač automatické spustenie nedovolí, ostane tlačidlo prehrať
  v.addEventListener('ended', () => { stat('dopozerane ' + n); const k = el('div', 'pvk', `<p>Chcete si pozrieť ďalší návod?</p><div><button type="button" data-d="${d}">Áno, ${MENO[d]}</button><button type="button" data-d="${n}">Prehrať znova</button></div>`); pv.querySelector('.vv')?.append(k); }); };
pv.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) video(b.dataset.d); else if (e.target === pv || e.target.closest('.x')) { pv.querySelector('video')?.pause(); pv.close(); pv.innerHTML = ''; } });
pv.addEventListener('close', () => { pv.innerHTML = ''; });

/* ---- otáznik pri názve sekcie ---- */
const pq = el('button', 'pq', `<b>?</b><span><i>▶</i><em style="font-style:normal">Video návod: ${MENO[P.n]}<small>kliknite a pustí sa</small></em></span>`); pq.type = 'button'; pq.setAttribute('aria-label', 'Video návod: ' + MENO[P.n]);
/* v časti Podľa príjmu má Hypotéka vlastný návod */
const navod = () => document.querySelector('#hMode [data-hm="inc"][aria-pressed="true"]') ? 'prijem' : P.n;
const popis = () => { const t = 'Video návod: ' + MENO[navod()]; pq.querySelector('em').firstChild.data = t; pq.setAttribute('aria-label', t); };
if (P.n === 'hypoteka') { document.querySelector('#hMode')?.addEventListener('click', () => setTimeout(popis)); popis(); }
pq.addEventListener('click', () => video(navod()));
const NAD = {poistenie: 'Poistenie online', hypoteka: 'Hypotéka', investicie: 'Investície', 'poistna-udalost': 'Nahlásiť poistnú udalosť', vypoved: 'Výpoveď poistenia'}[f];
const najdi = () => { const w = document.createTreeWalker(document.querySelector('main') || document.body, 4), r = document.createRange(); let m = null;
  while (w.nextNode()) { const n = w.currentNode; if (n.textContent.trim() !== NAD || n.parentElement.closest('header,footer,dialog,#pq,script')) continue; r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width > 20 && b.height > 14 && (!m || b.height > m.b.height)) m = {b, n}; } return m; };
const umiestni = () => { const m = najdi(); document.querySelectorAll('.pnx').forEach(e => e.classList.remove('pnx')); if (!m) { pq.hidden = true; return; } pq.hidden = false;
  pq.style.left = Math.min(m.b.right + scrollX + 3, document.documentElement.clientWidth - 44) + 'px'; pq.style.top = m.b.top + scrollY + m.b.height / 2 - 21 + 'px';
  const a = m.n.parentElement.closest('.ph a,.ph span,.ph button'); if (a && innerWidth < 701) a.classList.add('pnx'); };
const otaznik = duha => { if (!pq.isConnected) document.body.append(pq); umiestni(); if (duha && !RM) { pq.classList.add('duha'); setTimeout(() => pq.classList.remove('duha'), 2000); } };
new ResizeObserver(() => pq.isConnected && umiestni()).observe(document.body); addEventListener('resize', () => pq.isConnected && umiestni()); [300, 900, 2000].forEach(t => setTimeout(() => pq.isConnected && umiestni(), t));   // stránka sa pri načítaní ešte posúva document.fonts?.ready.then(() => pq.isConnected && umiestni());

/* ---- príchod ---- */
const pnw = el('div', 'pnw'), pn = el('div', 'pn'), pb = el('div', 'pb'); pnw.append(pn); pb.setAttribute('role', 'status');
let stav = 'caka', raf = 0, cas = 0;
const ciel = () => { const H = head.getBoundingClientRect(), vid = e => e && e.getClientRects().length, L = document.querySelector('#adv'), hd = [...head.querySelectorAll('nav a,button,.tel')].filter(e => vid(e) && e !== L && !pb.contains(e)).map(e => e.getBoundingClientRect().left);
  const l = vid(L) ? L.getBoundingClientRect().right : H.left + 120, r = Math.min(...hd.filter(x => x > l), H.right - 16); return {l: l - H.left, r: r - H.left, w: H.width}; };
const ease = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const bez = (ms, fn, po) => { const s = performance.now(); cancelAnimationFrame(raf); const k = n => { const t = Math.min(1, (n - s) / ms); fn(t, (n - s) / 1000); if (t < 1) raf = requestAnimationFrame(k); else po && po(); }; raf = requestAnimationFrame(k); };
let X = 0, OD = 0; const poloha = x => { pn.style.transform = `translateX(${x - 28.5}px)`; };
const prichod = () => { if (stav !== 'caka') return; stav = 'ide'; const c = ciel(); X = Math.round(innerWidth < 701 ? (c.l + c.r) / 2 : Math.min((c.l + c.r) / 2, c.l + 230)); OD = P.z === 'l' ? -40 : c.w + 40;
  if (c.r - c.l < 62) pn.style.zoom = Math.max(.7, (c.r - c.l) / 62); 
  head.style.zIndex = 60; head.append(pnw); 
  if (RM) { kresli(); poloha(X); return bublina(); }
  bez(1700, (t, s) => { kresli({chod: s * 11}); poloha(OD + (X - OD) * ease(t)); }, bublina); };
const bublina = () => { stav = 'pyta'; const oz = pn.style.zoom ? +pn.style.zoom : 1; if (oz !== 1) poloha(X / oz);
  const W = head.clientWidth, w = innerWidth < 701 ? W - 32 : 390, l = Math.max(16, Math.min(W - w - 16, innerWidth < 701 ? 16 : X - 60));
  pb.innerHTML = `<p>${TXT}</p><div>${P.b.map(([t, a]) => `<button type="button" data-a="${a}">${t}</button>`).join('')}</div>`;
  pb.style.width = w + 'px'; pb.style.left = l + 'px'; pb.style.setProperty('--tx', X - l + 'px'); pb.className = 'off'; head.append(pb); requestAnimationFrame(() => requestAnimationFrame(() => { pb.className = ''; }));
  const videne = ls(localStorage, 'vsgPom') || {}; videne[f] = 1; ls(localStorage, 'vsgPom', videne); stat('prisiel');
  if (!RM) bez(9900, (t, s) => { const z = s % 3.2 > 3.05; if (s < 1.7 && !P.ticho) kresli({mava: s * 11 + .01, zmurk: z}); else if (z !== kresli.z) { kresli({zmurk: z}); kresli.z = z; } else if (s < 1.8) kresli(); }); else kresli();
  cakaj(); };
const cakaj = () => { clearTimeout(cas); cas = setTimeout(() => odchod('sam'), 10000); };
pb.addEventListener('pointerenter', () => clearTimeout(cas)); pb.addEventListener('focusin', () => clearTimeout(cas)); pb.addEventListener('pointerleave', () => stav === 'pyta' && cakaj());
const odchod = (preco, potom) => { if (stav !== 'pyta') return; stav = 'preč'; clearTimeout(cas); stat(preco); pb.className = 'off'; setTimeout(() => pb.remove(), 220);
  const koniec = () => { pnw.remove(); head.style.zIndex = ''; otaznik(true); };
  if (potom) potom(); if (RM) return koniec();
  bez(P.ticho ? 300 : 800, (t, s) => kresli(P.ticho ? {} : {mava: s * 13 + .01}), () => bez(1500, (t, s) => { kresli({chod: s * 11}); poloha(X + (OD - X) * ease(t)); }, koniec)); };
pb.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
  odchod(a, a === 'video' ? () => video(navod()) : a === 'tel' ? () => { location.href = tel(); } : a === 'vypoved' ? () => { location.href = 'vypoved.html' + location.search; }
    : a === 'udalost' ? () => { const m = najdi(); if (m) scrollTo({top: m.b.top + scrollY - 20, behavior: RM ? 'auto' : 'smooth'}); } : null); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) odchod('esc'); });

/* postavička príde len raz na sekciu; nepríde, keď už človek vypĺňa alebo odscrolloval */
let robi = false; ['input', 'change'].forEach(t => document.addEventListener(t, e => { if (e.isTrusted) robi = true; }, true));
const videne = ls(localStorage, 'vsgPom') || {};
if (videne[f]) otaznik(false);
else { let ok = 0, n = 0; const t = setInterval(() => { n++;
    if (robi || document.activeElement?.tagName === 'IFRAME' || n > 120) { clearInterval(t); otaznik(false); return; }
    const volno = !document.hidden && scrollY < 60 && !document.querySelector('dialog[open]') && !document.documentElement.classList.contains('palShow') && !head.querySelector('.open');
    ok = volno ? ok + 1 : 0; if (ok >= 4) { clearInterval(t); prichod(); } }, 500); }

/* len na zálohe: skúšanie znova od začiatku */
if ((/\/test\//.test(location.pathname) || /^(vsg-)?test\./.test(location.hostname))) { const r = el('button', 'pomR', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500L4 9.200"/><path d="M4 4.200v5h5"/></svg>'); r.className = 'pzs pomR'; r.title = 'Postavičky odznova'; r.setAttribute('aria-label', 'Postavičky odznova'); r.type = 'button'; r.addEventListener('click', () => { try { localStorage.removeItem('vsgPom'); sessionStorage.removeItem('vsgPomC'); } catch (_) {} scrollTo(0, 0); location.reload(); }); document.querySelector('footer .fbt')?.prepend(r); }
})();
