/* Tím a percentá. Stránka len kreslí, čo pošle server (/tim-data): človek, ľudia pod ním a jeho priamy nadriadený. Žiadne mená ani percentá tu nie sú. */
(() => {
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const IK = {PFA: '<rect x="2.500" y="7.500" width="19" height="13" rx="2"/><path d="M8.500 7.500V5A1.500 1.500 0 0 1 10 3.500h4A1.500 1.500 0 0 1 15.500 5v2.500M2.500 13h19M12 11.500v3"/>', T: '<path d="M9 17.500c0-2.500-3-3.800-3-8a6 6 0 0 1 12 0c0 4.200-3 5.500-3 8zM9.500 21h5M12 17v-5M9.800 10.200L12 12l2.200-1.800"/>', FIRMA: '<path d="M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500"/>',
  KT: '<path d="M3 20.500h18M6 16.500v-3M11 16.500v-6M16 16.500v-4"/><path d="M4 9l6-5 4.500 3.500L20.500 3M16.500 3h4v4"/>', PO: '<path d="M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z"/><path d="M8.300 12l2.700 2.700 4.800-5.200"/>'};
/* sektory ako vo firemnej grafike: vždy všetkých 6, zapísané v NBS farebne, ostatné sivé */
IK.UV = '<path d="M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500"/><path d="M9.700 21v-6.500h4.600V21"/>'; IK.VK = '<path d="M3 9L12 3.500 21 9zM3 20.500h18M5.500 12v5.500M9.800 12v5.500M14.200 12v5.500M18.500 12v5.500"/>';
const cis6 = n => `<circle cx="12" cy="12" r="9.500"/><path d="${n === 2 ? 'M9.300 9.600a2.700 2.700 0 1 1 4.900 1.700L9.300 16.300h5.400' : 'M9.500 8h5l-2.900 3.300a2.500 2.500 0 1 1-2.300 3.800'}"/>`; IK.SD = cis6(2); IK.DD = cis6(3);
const SEK = {PO: 'Poistenie', KT: 'Kapitálový trh', VK: 'Vklady', UV: 'Úvery', SD: '2. pilier', DD: '3. pilier'}, maS = (r, s) => (r.register?.sektory || []).includes(s);
const sek6 = (r, t) => Object.entries(SEK).map(([s, n]) => `<span class="s6${maS(r, s) ? '' : ' nie'}" title="${n}: ${maS(r, s) ? 'zapísaný' : 'nemá'}">${ik(s)}${t ? ` ${n}` : ''}</span>`).join('');
const maSek = r => { const z = Object.keys(SEK).filter(s => maS(r, s)).map(s => SEK[s]); return `role="img" aria-label="Sektory v NBS: ${z.join(', ') || 'žiadne'}"`; };
const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[n] || IK.T}</svg>`, TYP = {PFA: 'PFA', T: 'Tipér', FIRMA: 'Firma'};
let O = null, M, tab = ({'#promokody': 'kod', '#struktura': 'strom', '#statistika': 'stat'})[location.hash] || 'tim', ako = '', cislo = 0;
try { ako = sessionStorage.getItem('vsgTimAko') || ''; } catch (_) {}
const deti = id => O.ludia.filter(r => r.nadriadeny === id), ja = () => M.get(O.ja), pn = () => O.priamy_nadriadeny, meno = id => pn() && id === pn().id ? pn().meno : M.get(id).meno;
const hlb = id => { let n = 0; for (let r = M.get(id); r && r.nadriadeny; n++) r = M.get(r.nadriadeny); return n; }, far = d => pn() && d.id === pn().id ? 'nadr' : d.id ? 'u' + Math.min(3, hlb(d.id)) : 'vyssie';
const veduci = () => { const v = [], f = id => { if (deti(id).length) v.push(id); deti(id).forEach(x => f(x.id)); }; f(O.ja); return v; };
const del = r => r.delenie || [{id: r.id, percent: 100}], kod = r => r.promokod ? `${E(r.promokod)} <span class="sv${r.zapnuty ? ' zap' : ''}">${r.zapnuty ? 'Zapnutý' : 'Vypnutý'}</span>` : r.typ === 'T' ? '<span class="sv">Kód zatiaľ nie je</span>' : 'Bez promokódu';
const kup = r => { const d = del(r), s = d[d.length - 1], k = d.slice(0, -1).filter(x => x.percent); return `<article class="kup${k.length > 2 ? ' uzk' : ''}">${k.map(x => `<div class="d ${far(x)}" style="width:clamp(46px,${(x.percent * .62 + 6.5).toFixed(1)}%,24%)" title="${x.id ? E(meno(x.id)) : 'Vyššie v línii'}: ${x.percent} %">${x.percent}%</div>`).join('')}<div class="c"><span class="pc">${s.percent}%</span><div class="ud"><b>${ik(r.typ)} ${E(r.meno)}</b><span class="r6" ${maSek(r)}>${sek6(r)}</span><small>ID: <span class="id">${E(r.id)}</span></small><small>${kod(r)}</small></div></div></article>`; };
/* kto má v kupónoch akú farbu */
const legenda = L => { const p = new Map(); L.forEach(r => del(r).slice(0, -1).forEach(d => { if (!d.percent) return; const f = far(d), n = pn() && d.id === pn().id ? 'Priamy nadriadený: ' + pn().meno : d.id === O.ja ? ja().typ === 'FIRMA' ? ja().meno : 'Ty' : d.id ? meno(d.id) : 'Vyššie v línii'; if (!p.has(f)) p.set(f, new Set()); p.get(f).add(n); })); return ['vyssie', 'nadr', 'u0', 'u1', 'u2', 'u3'].filter(f => p.has(f)).map(f => [f, [...p.get(f)]]); };
const faj = a => a ? '<svg class="fj" viewBox="0 0 24 24" role="img" aria-label="áno"><circle cx="12" cy="12" r="11"/><path d="M7 12.500l3.400 3.400L17.200 8.800"/></svg>' : '<svg class="fj ne" viewBox="0 0 24 24" role="img" aria-label="nie"><circle cx="12" cy="12" r="10"/></svg>';
const kodWeb = r => { const W = window.PORADCOVIA || {}, w = W[r.id]; return !!w && w.aktivny !== false && !!w.promo && w.promo !== W.vsg?.promo; };   // vlastný kód naozaj zapnutý na webe
function mojTim() {
  const vs = O.ludia.filter(r => r.typ !== 'FIRMA'), mo = vs.filter(r => r.moze_pracovat).length;
  return `<h2>Kto už môže robiť zmluvy</h2><p class="pod">${mo} z ${vs.length}, tí majú zelený riadok. PFA potrebuje Portos aj NBS, tipérovi stačí Portos. Kód = má na webe zapnutý vlastný promokód.</p><table class="pr"><thead><tr><th>Meno</th><th>Portos</th><th>Kód</th><th>NBS</th></tr></thead><tbody>${[...vs].sort((a, b) => b.moze_pracovat - a.moze_pracovat).map(r => `<tr${r.moze_pracovat ? ' class="ok"' : ''}><td><b>${E(r.meno)}</b><small>${E(r.id)} · ${TYP[r.typ]}</small>${r.typ === 'T' ? '' : `<span class="r6" ${maSek(r)}>${sek6(r)}</span>`}${r.email ? `<small><a href="mailto:${E(r.email)}">${E(r.email)}</a></small>` : '<small class="chm">e-mail doplníme</small>'}</td><td>${faj(r.aktivny_portos)}</td><td>${faj(kodWeb(r))}</td><td>${r.nbs === 'tipér' ? '<span class="ntr">netreba</span>' : faj(r.nbs === 'áno')}</td></tr>`).join('')}</tbody></table>`;
}
const sDel = id => deti(id).filter(r => r.delenie);   // len ľudia, ktorí majú v podkladoch percentá
function kody() {
  const sk = []; if (ja().typ === 'T' && ja().delenie) sk.push(['Tvoj promokód', '', [ja()]]);
  veduci().filter(id => sDel(id).length).forEach(id => sk.push(id === O.ja ? [ja().typ === 'FIRMA' ? 'Priamo pod firmou' : 'Priamo pod tebou', '', sDel(id)] : ['Pod: ' + meno(id), id, sDel(id)]));
  return `<h2>Percentuálne rozdelenie promokódov</h2><p class="pod">Kto koľko dostane z provízie za zmluvu cez promokód. Veľké číslo je podiel človeka, farebné diely sú podiely nad ním.</p>${sk.map(([n, i, l]) => `<h3>${E(n)} ${i ? `<span>ID: ${E(i)}</span>` : ''}</h3><div class="mr">${l.map(kup).join('')}</div>`).join('')}<div class="leg">${legenda(O.ludia).map(([f, n]) => `<span><i class="${f}"></i>${n.map(E).join(', ')}</span>`).join('')}<span>${ik('PFA')} PFA</span><span>${ik('T')} Tipér</span></div>`;
}
/* registrácia: číslo a sektory z registra NBS; tipér sa v NBS nezapisuje */
const nbsH = r => `<p>${r.typ === 'T' ? 'Tipér, v NBS sa nezapisuje' : r.register ? `NBS: <b>${E(r.register.cislo)}</b> <span style="white-space:nowrap">od ${E(r.register.od)}</span>` : r.nbs === 'áno' ? 'NBS: <b>áno</b>' : 'NBS: <b>zatiaľ nezapísaný</b>'}</p>${r.typ === 'T' ? '' : `<div class="sek" ${maSek(r)}>${sek6(r, 1)}</div>`}`;
const uz = r => `<li><div class="uz${r.id === O.ja ? ' ja' : ''}"><span>${ik(r.typ)} <b>${E(r.meno)}</b></span><span class="id">${E(r.id)}</span></div>${deti(r.id).length ? `<ul>${deti(r.id).map(uz).join('')}</ul>` : ''}</li>`;
function kresli() {
  const j = ja(), n = pn();
  $('tmH').innerHTML = `<h1>Tím <b>${E(j.meno)}</b></h1><p>ID: <span class="id">${E(j.id)}</span> · ${TYP[j.typ]}</p>${nbsH(j)}${n ? `<p>Priamy nadriadený: <b>${E(n.meno)}</b>, <span style="white-space:nowrap">ID: <span class="id">${E(n.id)}</span></span></p>` : ''}`;
  $('tmA').innerHTML = `<div class="ako"${O.vyber ? '' : ' style="border:0;padding:0"'}>${O.vyber ? `<label for="tmS">Zobraziť ako</label><select id="tmS">${O.vyber.map(v => `<option value="${E(v.id)}"${v.id === O.ja ? ' selected' : ''}>${E(v.meno)}</option>`).join('')}</select>` : ''}<button type="button" class="pdfb" id="tmPdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10.500l5 5 5-5M4 20h16"/></svg>PDF</button>${O.vyber ? '<p>Presne toto uvidí vybraný človek po prihlásení. Tento výber vidíš len ty.</p>' : ''}</div><div class="zal" role="tablist">${[['tim', 'Môj tím'], ['kod', 'Promokódy'], ['strom', 'Štruktúra'], ['stat', 'Štatistika']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${tab === k}" data-t="${k}">${t}</button>`).join('')}</div>`;
  $('tmO').innerHTML = tab === 'tim' ? mojTim() : tab === 'kod' ? kody() : tab === 'strom' ? `<h2>Štruktúra tímu</h2><p class="pod">Čiary ukazujú, kto pod koho patrí. Ľudí v tíme: ${O.ludia.length - 1}.</p><ul class="st">${uz(j)}</ul>` : '<h2>Štatistika tímu</h2><p class="pod">Kto bol koľkokrát na webe a koľko klientov prišlo cez jeho odkaz.</p><div class="dnv" role="group" aria-label="Obdobie">' + [7, 30].map(d => `<button type="button" data-d="${d}" aria-pressed="${d === dni}">${d} dní</button>`).join('') + '</div><div id="tmS2" aria-live="polite"><p class="cakaj">Načítavam…</p></div>';
  if (tab === 'stat') { stat(); document.querySelectorAll('.dnv button').forEach(b => b.addEventListener('click', () => { dni = +b.dataset.d; kresli(); document.querySelector(`.dnv [data-d="${dni}"]`).focus({preventScroll: true}); })); }
  $('tmPdf').addEventListener('click', pdf); $('tmS')?.addEventListener('change', e => { ako = e.target.value; try { sessionStorage.setItem('vsgTimAko', ako); } catch (_) {} nacitaj(); });
  document.querySelectorAll('.zal button').forEach(b => b.addEventListener('click', () => { tab = b.dataset.t; history.replaceState(null, '', location.pathname + location.search + ({kod: '#promokody', strom: '#struktura', stat: '#statistika'}[tab] || '')); kresli(); document.querySelector(`.zal [data-t=${tab}]`).focus({preventScroll: true}); }));
}
/* ---------- štatistika tímu: súčty počíta server (/tim-stat) a pošle len vlastnú vetvu ---------- */
let dni = 7;
const cas = s => s < 60 ? '< 1 min' : s < 5400 ? Math.round(s / 60) + ' min' : (s / 3600).toFixed(1).replace('.', ',') + ' h', den = t => new Date(t * 1000).toLocaleDateString('sk', {timeZone: 'Europe/Bratislava', day: 'numeric', month: 'numeric'});
async function stat() {
  const c = cislo, d = dni, m = O.ja; let S;
  try { const r = await fetch(`/tim-stat?dni=${d}&ako=${encodeURIComponent(m)}`, {cache: 'no-store'}); if (c !== cislo || von) return; if (r.status === 401) return overDnes(); if (!r.ok) throw 0; S = await r.json(); } catch (_) { S = null; }
  const el = $('tmS2'); if (c !== cislo || d !== dni || tab !== 'stat' || !O || O.ja !== m || !el) return;
  if (!S) { el.innerHTML = '<p class="cakaj">Štatistiku sa nepodarilo načítať. Obnovte, prosím, stránku.</p>'; return; }
  const l = O.ludia.filter(r => r.typ !== 'FIRMA').map(r => ({r, s: S.ludia[r.id]})), b = l.filter(x => x.s.bol || x.s.klienti).sort((x, y) => y.s.bol - x.s.bol || y.s.klienti - x.s.klienti), n = l.filter(x => !x.s.bol && !x.s.klienti), su = k => l.reduce((a, x) => a + x.s[k], 0), mx = Math.max(1, ...b.map(x => x.s.bol));
  el.innerHTML = `<div class="cis"><div><b>${l.filter(x => x.s.bol).length} z ${l.length}</b><span>ľudí bolo na webe</span></div><div><b>${su('bol')}</b><span>ich návštev</span></div><div><b>${su('klienti')}</b><span>návštev klientov</span></div></div>${b.length ? `<table class="pr"><thead><tr><th>Meno</th><th>Na webe</th><th>Klienti</th></tr></thead><tbody>${b.map(({r, s}) => `<tr><td><b>${E(r.meno)}</b><small>${E(r.id)} · ${TYP[r.typ]}${s.portos ? ' · otvoril Portos' : ''}</small></td><td><span class="ps"><i style="width:${Math.round(s.bol / mx * 100)}%"></i></span><b>${s.bol}×</b><small>${s.bol ? `${cas(s.cas)}, naposledy ${den(s.naposledy)}` : ''}</small></td><td><b>${s.klienti || '–'}</b></td></tr>`).join('')}</tbody></table>` : ''}${n.length ? `<p class="nebol"><b>V tomto období neboli prihlásení (${n.length}):</b> ${n.map(x => E(x.r.meno)).join(', ')}</p>` : ''}<p class="nebol">Klienti sú návštevy cez odkaz človeka. Vaše skúšanie webu sa neráta. Počet zmlúv web nevidí.</p>`;
}
/* ---------- PDF podľa firemnej grafiky: A4 na šírku, najprv promokódy každého tímu, potom štruktúry ---------- */
const POD = ['#f1f8f7', '#cfe9e5', '#def6f2', '#eefbf9'], CIA = ['#0c3f3c', '#0c8379', '#4fb9a9', '#8fe3d6'];
const krat = m => /s\.\s*r\.\s*o|a\.\s*s\./i.test(m) ? m.replace(/,?\s*(s\.\s*r\.\s*o\.?|a\.\s*s\.?)\s*$/i, '').replace(/^Agentúra\s+/i, '') : m.split(' ').slice(1).join(' ') || m;
function schema(id) {   // ak má v každom rade tím najviac jeden človek, kreslí sa celý strom, inak len priami ľudia
  const rady = [], jeden = i => { const d = deti(i), v = d.filter(x => deti(x.id).length); return d.length <= 7 && v.length <= 1 && v.every(x => jeden(x.id)); }, cely = jeden(id);
  let i = id, h = hlb(id); do { const v = deti(i).sort((a, b) => !!deti(b.id).length - !!deti(a.id).length); if (cely) rady.push([v, h]); else for (let k = 0; k < v.length; k += 7) rady.push([v.slice(k, k + 7), h]); i = cely && v[0] && deti(v[0].id).length ? v[0].id : ''; h++; } while (i && cely);
  const mx = Math.max(...rady.map(r => r[0].length)), W = Math.min(46, (272 - (mx - 1) * 3.2) / mx), K = W + 3.2, V = Math.min(39, 130 / rady.length), H = Math.min(21, V - 7), o = []; let x0 = (297 - (mx * K - 3.2)) / 2, zx = 148.5, zy = 0;
  rady.forEach(([l, u], r) => { const y = 5 + r * V + (rady.length < 3 ? 12 : 6), c = CIA[Math.min(3, u)], x1 = cely || rady.length > 1 ? x0 : (297 - (l.length * K - 3.2)) / 2, bus = y - Math.min(7, (V - H) / 2 + 1), st = l.map((_, n) => x1 + n * K + W / 2), km = !cely && r ? x0 - 3 : zx;
    o.push(`<path d="M${km} ${zy}V${bus}M${Math.min(km, st[0])} ${bus}H${Math.max(km, st[st.length - 1])}${st.map(s => `M${s} ${bus}V${y}`).join('')}" fill="none" stroke="${c}" stroke-width=".6"/>`);
    l.forEach((p, n) => { const x = x1 + n * K, v = deti(p.id).length, m = krat(p.meno), f = Math.min(H * .2, (W - 9) / (m.length * .62)), tm = v && u === 0; o.push(`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="1.800" fill="${v ? CIA[Math.min(3, u + 1)] : '#f6fbfa'}" stroke="${c}" stroke-width=".35"/><svg x="${x + W / 2 - m.length * f * .32 - f * 1.05}" y="${y + H * .27}" width="${f * 1.15}" height="${f * 1.15}" viewBox="0 0 24 24" fill="none" stroke="${tm ? '#fff' : v ? '#0a1417' : '#0b8f84'}" stroke-width="2.200" stroke-linecap="round">${IK[p.typ] || IK.T}</svg><text x="${x + W / 2 + f * .5}" y="${y + H * .27 + f * .93}" font-size="${f}" font-weight="800" fill="${tm ? '#fff' : '#14242a'}">${E(m)}</text><text x="${x + W / 2}" y="${y + H * .74}" font-size="${H * .15}" font-weight="800" fill="${tm ? '#fff' : v ? '#0a1417' : '#0b8f84'}">${E(p.id)}</text>`); });
    if (cely) { zx = st[0]; zy = y + H; } else if (!r && rady.length > 1) { o.push(`<path d="M${x0 - 3} ${bus}H${st[0]}" stroke="${c}" stroke-width=".6"/>`); zx = x0 - 3; zy = bus; } else zy = bus; });
  return `<svg class="sg" viewBox="0 0 297 139">${o.join('')}</svg>`;
}
function pdf() {
  $('tmP')?.remove(); const V = veduci(), S = [], logo = (document.querySelector('.lgsvg')?.outerHTML || '').replace(/fill="#fff"/g, 'fill="#14242a"').replace(/fill="var\(--ac[^"]*"/g, 'fill="#0b8f84"');
  const VD = V.filter(id => sDel(id).length), L = VD.length ? VD : ja().delenie ? [O.ja] : [], po = id => VD.length ? sDel(id) : [ja()];
  const hl = (id, u) => { const r = M.get(id), n = r.id === O.ja ? pn() : M.get(r.nadriadeny), d = r.meno.length; return `<header>${logo}<div><h1 style="font-size:${Math.min(29, 760 / (d + 12)).toFixed(1)}pt">Tím <b>${E(r.meno)}</b> <small>ID: <span class="id">${E(r.id)}</span></small></h1>${n ? `<p>priamy nadriadený: <b>${E(n.meno)}</b>, ID: ${E(n.id)}${r.register ? ` &nbsp;·&nbsp; NBS: <b>${E(r.register.cislo)}</b>` : ''}</p>` : ''}${r.typ === 'T' ? '' : `<p class="srk">${sek6(r, 1)}</p>`}</div><div class="sl">${ik('KT')} Investície<br>${ik('PO')} Poistenie<br>${ik('UV')} Hypotéka</div></header>`; };
  const riad = ja().typ !== 'T', rok = '1. 1. 2027';
  L.forEach(id => { const l = po(id), po1 = l.length > 8 ? 10 : 8; for (let k = 0; k < l.length; k += po1) { const c = l.slice(k, k + po1), leg = legenda(c);
    S.push([id, 'Percentuálne rozdelenie promokódov VSG 2027', `<div class="mk">${c.map(r => { const d = del(r), s = d[d.length - 1], q = d.slice(0, -1).filter(x => x.percent); return `<div class="kk${deti(r.id).length && r.id !== O.ja ? ' vt' : ''}">${q.map((x, n) => `<div class="d p${far(x).replace('u', '')}${q.length > 2 ? ' uz2' : ''}" style="width:${n || q.length > 1 ? Math.max(14.500, Math.min(24, 13 + x.percent * .5)) : 24}mm">${x.percent}%</div>`).join('')}<div class="c"><span class="pc">${s.percent}%</span><div class="ud"><b class="m">${ik(r.typ)} ${E(r.meno)}</b><br><span class="r6">${sek6(r)}</span><br>${r.promokod ? `${E(r.promokod)} <span class="${r.zapnuty ? 'zp' : 'nz'}">${r.zapnuty ? 'zapnutý' : 'vypnutý'}</span>` : `<span class="nz">${r.typ === 'T' ? 'kód zatiaľ nie je' : 'bez promokódu'}</span>`} &nbsp;ID: <span class="id">${E(r.id)}</span></div></div></div>`; }).join('')}</div>`,
      `<div><b>Rozdelenie promokódov</b><br>Pomôcka, dôverné<br><em>VSG - ÚVERY s.r.o., platné od ${rok}</em></div><div>PFA ${ik('PFA')} alebo Tipér ${ik('T')}<br>${leg.map(([f, n]) => `<span><i class="p${f.replace('u', '')}"></i>${n.map(x => E(x === 'Ty' ? krat(ja().meno) : x)).join(', ')}</span>`).join(' ')}</div><div>${riad ? 'Pri tipérovi si pomer promokódu určuje riaditeľ sám.<br>Patrí mu <b>najmenej 20 %</b> z provízie tipéra.' : ''}</div><div>% = rozdelenie promokódu<br>`]); } });
  V.forEach(id => S.push([id, 'Štruktúra tímu', schema(id), `<div>Čiary ukazujú, kto pod koho patrí.<br>Farebné pole = človek má vlastný tím.</div><div>PFA ${ik('PFA')} alebo Tipér ${ik('T')}<br>Ľudí a firiem priamo v tíme: ${deti(id).length}</div><div><b>Pomôcka, dôverné</b><br><em>VSG - ÚVERY s.r.o., platné od ${rok}</em></div><div>`]));
  const r = document.createElement('div'); r.id = 'tmP'; r.innerHTML = S.map(([id, n, t, f], i) => `<section style="--h:${POD[Math.min(3, hlb(id))]}">${hl(id)}<h2>${n}</h2>${t}<footer>${f}<b>Strana ${i + 1} z ${S.length}</b></div></footer></section>`).join('');
  document.body.appendChild(r); const t = document.title; document.title = 'VSG-tim-' + O.ja; addEventListener('afterprint', () => { document.title = t; }, {once: true}); setTimeout(() => window.print(), 80);
}
/* prihlásenie raz za deň a okamžité zmiznutie po odhlásení, rovnako ako pri štatistike */
function overDnes() {
  O = null; $('tmP')?.remove(); $('tmA').textContent = '';
  $('tmO').innerHTML = '<form class="ovr" id="tmF"><h2>Potvrďte, že ste to vy</h2><p>Kvôli bezpečnosti raz za deň.</p><label for="tmK">Deň a mesiac narodenia, napr. 0703</label><div><input id="tmK" type="password" inputmode="numeric" maxlength="4" autocomplete="off" required><button type="submit" class="pdfb">Otvoriť</button></div><p class="chy" id="tmE" role="alert"></p></form>';
  const i = $('tmK'); i.focus({preventScroll: true}); let caka = false;
  const posli = async () => { if (caka) return; if (!/^\d{4}$/.test(i.value)) { $('tmE').textContent = 'Zadajte 4 číslice.'; return; } caka = true; $('tmE').textContent = ''; let d = {};
    try { d = await (await fetch('/overenie', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({kod: window.VSG_JA, pin: i.value})})).json(); } catch (_) {}
    caka = false; if (d.ok) return nacitaj(); i.value = ''; $('tmE').textContent = d.t || 'Overenie sa nepodarilo, skúste to znova.'; i.focus(); };
  $('tmF').addEventListener('submit', e => { e.preventDefault(); posli(); }); i.addEventListener('input', () => { if (i.value.length === 4) posli(); });
}
async function nacitaj() {
  const c = ++cislo; $('tmP')?.remove(); if (!O) $('tmO').innerHTML = '<p class="cakaj" role="status">Načítavam…</p>';
  try {
    let r = await fetch('/tim-data' + (ako ? '?ako=' + encodeURIComponent(ako) : ''), {cache: 'no-store'}); if (c !== cislo) return;
    if (r.status === 401) return overDnes();
    if (r.status === 403 && ako) { ako = ''; try { sessionStorage.removeItem('vsgTimAko'); } catch (_) {} return nacitaj(); }
    if (r.status === 403) { O = null; $('tmA').textContent = ''; $('tmO').innerHTML = '<p class="cakaj">Prihlásenie vypršalo. Prihláste sa, prosím, znova v Partnerskej zóne.</p>'; return; }
    if (!r.ok) throw 0; const d = await r.json(); if (c !== cislo || von) return; O = d; M = new Map(O.ludia.map(x => [x.id, x])); kresli();
  } catch (_) { if (c === cislo) { O = null; $('tmA').textContent = ''; $('tmO').innerHTML = '<p class="cakaj">Nepodarilo sa načítať údaje. <button type="button" class="lnk" id="tmZ">Skúsiť znova</button></p>'; $('tmZ').addEventListener('click', nacitaj); } }
}
let von = false;
const prihl = () => { try { return !!window.VSG_JA && localStorage.getItem('vsgPoradca') === window.VSG_JA; } catch (_) { return false; } };
const straz = () => { if (von) return; if (prihl()) return; von = true; cislo++; O = null; $('tmP')?.remove(); document.querySelector('.stw').hidden = true; $('tmH').textContent = '';
  Promise.race([fetch('/odhlasenie', {method: 'POST', keepalive: true}).catch(() => {}), new Promise(r => setTimeout(r, 3000))]).then(() => location.replace('poistenie.html')); };
['pageshow', 'focus', 'storage'].forEach(e => addEventListener(e, straz)); document.addEventListener('visibilitychange', straz); document.addEventListener('click', () => setTimeout(straz, 0));
if (prihl()) nacitaj(); else straz();
})();
