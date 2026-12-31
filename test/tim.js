/* Tím a percentá. Stránka len kreslí, čo pošle server (/tim-data): človek, ľudia pod ním a jeho priamy nadriadený. Žiadne mená ani percentá tu nie sú. */
(() => {
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const IK = {PFA: '<rect x="2.500" y="7.500" width="19" height="13" rx="2"/><path d="M8.500 7.500V5A1.500 1.500 0 0 1 10 3.500h4A1.500 1.500 0 0 1 15.500 5v2.500M2.500 13h19M12 11.500v3"/>', T: '<path d="M9 17.500c0-2.500-3-3.800-3-8a6 6 0 0 1 12 0c0 4.200-3 5.500-3 8zM9.500 21h5M12 17v-5M9.800 10.200L12 12l2.200-1.800"/>', FIRMA: '<path d="M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500"/>',
  KT: '<path d="M3 20.500h18M6 16.500v-3M11 16.500v-6M16 16.500v-4"/><path d="M4 9l6-5 4.500 3.500L20.500 3M16.500 3h4v4"/>', PO: '<path d="M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z"/><path d="M8.300 12l2.700 2.700 4.800-5.200"/>'};
/* sektory ako vo firemnej grafike: vždy všetkých 6, zapísané v NBS farebne, ostatné sivé */
IK.UV = '<path d="M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500"/><path d="M9.700 21v-6.500h4.600V21"/>'; IK.VK = '<path d="M3 9L12 3.500 21 9zM3 20.500h18M5.500 12v5.500M9.800 12v5.500M14.200 12v5.500M18.500 12v5.500"/>';
const cis6 = n => `<circle cx="12" cy="12" r="9.500"/><path d="${n === 2 ? 'M9.300 9.600a2.700 2.700 0 1 1 4.900 1.700L9.300 16.300h5.400' : 'M9.500 8h5l-2.900 3.300a2.500 2.500 0 1 1-2.300 3.800'}"/>`; IK.SD = cis6(2); IK.DD = cis6(3);
const SEK = {PO: 'Poistenie', KT: 'Kapitálový trh', VK: 'Vklady', UV: 'Úvery', SD: '2. pilier', DD: '3. pilier'}, maS = (r, s) => (r.register?.sektory || []).includes(s);
const datS = d => (d || '').split('.').map(Number).join('. '), odS = (r, s) => { const d = r.register?.odS?.[s]; return d ? ' od ' + datS(d) : ''; };   // dátum z registra NBS, pri každom sektore vlastný
const sek6 = (r, t) => Object.entries(SEK).map(([s, n]) => `<span class="s6${maS(r, s) ? '' : ' nie'}" data-tip="${n}: ${maS(r, s) ? 'zapísané' + odS(r, s) : 'nezapísané'}">${ik(s)}${t ? ` ${n}` : ''}</span>`).join('');
const maSek = r => { const z = Object.keys(SEK).filter(s => maS(r, s)).map(s => SEK[s] + odS(r, s)); return `role="img" aria-label="Sektory v NBS: ${z.join(', ') || 'žiadne'}"`; };
const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[n] || IK.T}</svg>`, TYP = {PFA: 'PFA', T: 'Tipér', FIRMA: 'Firma'};
let O = null, M, tab = location.hash === '#statistika' ? 'stat' : 'tim', ako = '', cislo = 0;
try { ako = sessionStorage.getItem('vsgTimAko') || ''; } catch (_) {}
const deti = id => O.ludia.filter(r => r.nadriadeny === id), ja = () => M.get(O.ja), pn = () => O.priamy_nadriadeny, meno = id => pn() && id === pn().id ? pn().meno : M.get(id).meno;
const hlb = id => { let n = 0; for (let r = M.get(id); r && r.nadriadeny; n++) r = M.get(r.nadriadeny); return n; }, far = d => pn() && d.id === pn().id ? 'nadr' : d.id ? 'u' + Math.min(3, hlb(d.id)) : 'vyssie';
const veduci = () => { const v = [], f = id => { if (deti(id).length) v.push(id); deti(id).forEach(x => f(x.id)); }; f(O.ja); return v; };
const del = r => r.delenie || [{id: r.id, percent: 100}], kod = r => r.promokod ? `${E(r.promokod)} <span class="sv${r.zapnuty ? ' zap' : ''}">${r.zapnuty ? 'Zapnutý' : 'Vypnutý'}</span>` : r.typ === 'T' ? '<span class="sv">Promokód zatiaľ nie je</span>' : 'Bez promokódu';
/* kto má v kupónoch akú farbu */
const legenda = L => { const p = new Map(); L.forEach(r => del(r).slice(0, -1).forEach(d => { if (!d.percent) return; const f = far(d), n = pn() && d.id === pn().id ? 'Priamy nadriadený: ' + pn().meno : d.id === O.ja ? ja().typ === 'FIRMA' ? ja().meno : 'Ty' : d.id ? meno(d.id) : 'Vyššie v línii'; if (!p.has(f)) p.set(f, new Set()); p.get(f).add(n); })); return ['vyssie', 'nadr', 'u0', 'u1', 'u2', 'u3'].filter(f => p.has(f)).map(f => [f, [...p.get(f)]]); };
/* kontakt je schovaný pod tlačidlami: WhatsApp a obálka */
const kont = r => r.telefon || r.email ? `<span class="kon">${r.telefon ? `<a class="wa" href="https://wa.me/${E(r.telefon)}" target="_blank" rel="noopener" aria-label="WhatsApp: ${E(r.meno)}" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zM16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg></a>` : ''}${r.email ? `<a class="ml" href="mailto:${E(r.email)}" aria-label="E-mail: ${E(r.meno)}" title="E-mail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 6.500l8.500 6.500 8.500-6.500"/></svg></a>` : ''}</span>` : '';
const typF = r => r.typ === 'T' || !(r.register || r.nbs === 'áno') ? TYP[r.typ] : `<b class="pfa">${TYP[r.typ]}</b>`;   // PFA svieti farbou stránky až po zápise v NBS, rovnako ako ikony sektorov
/* fotka na webe (zverejnená so súhlasom); fotku má len PFA, pri tipérovi a firme je miesto prázdne */
const fotka = r => { if (r.typ !== 'PFA') return ''; const w = (window.PORADCOVIA || {})[r.id], a = !!w && !!w.foto && w.fotoSuhlas === 'ano', t = a ? 'Fotka: je na webe' : 'Fotka: zatiaľ chýba'; return `<span class="tip" data-tip="${t}"><svg class="fot${a ? '' : ' ne'}" viewBox="0 0 24 24" role="img" aria-label="${t}"><path d="M4.500 7h3l1.600-2.500h5.800L16.500 7h3A1.500 1.500 0 0 1 21 8.500v9A1.500 1.500 0 0 1 19.500 19h-15A1.500 1.500 0 0 1 3 17.500v-9A1.500 1.500 0 0 1 4.500 7z"/><circle cx="12" cy="12.800" r="3.400"/></svg></span>`; };
const faj = a => a ? '<svg class="fj" viewBox="0 0 24 24" role="img" aria-label="áno"><circle cx="12" cy="12" r="10"/><path d="M7.500 12.400l3.100 3.100L16.600 9.200"/></svg>' : '<svg class="fj ne" viewBox="0 0 24 24" role="img" aria-label="nie"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>';
const promoW = r => { const W = window.PORADCOVIA || {}, v = W.vsg?.promo, w = W[r.id]; return r.typ === 'FIRMA' ? (v && v.endsWith('-' + r.id) ? v : '') : w && w.aktivny !== false && w.promo && w.promo !== v ? w.promo : ''; };   // vlastný kód naozaj zapnutý na webe; firma má firemný kód
const kodWeb = r => !!promoW(r);
/* rozdelenie promokódu ako malý pásik: posledný, farebný diel je podiel človeka, sivé sú nad ním; len kto má percentá v podkladoch */
const pasik = r => { if (!r.delenie) return ''; const d = r.delenie.filter(x => x.percent), k = x => x.id ? (pn() && x.id === pn().id ? pn().meno : M.get(x.id)?.meno || x.id) : 'vyššie v línii';
  return `<span class="dlp" role="img" aria-label="Rozdelenie promokódu: ${d.map(x => `${E(k(x))} ${x.percent} %`).join(', ')}">${d.map((x, i) => `<i${i === d.length - 1 ? ' class="moj"' : ''} style="flex-grow:${x.percent}" data-tip="${E(k(x))}: ${x.percent} %">${x.percent}${i === d.length - 1 ? '%' : ''}</i>`).join('')}</span>`; };
/* poradie po tímoch: človek a hneď pod ním jeho ľudia, odsadení podľa úrovne; firma má tiež riadok (Uhlíř → Balko → VSG - ÚVERY → ľudia), v PDF zozname nie, tam sú jej ľudia hore */
function poTimoch(sF = true) {
  const v = [], bol = new Set(), zor = l => [...l].sort((a, b) => b.moze_pracovat - a.moze_pracovat || (b.typ === 'PFA') - (a.typ === 'PFA')), pocet = id => deti(id).reduce((n, r) => n + (r.typ !== 'FIRMA') + pocet(r.id), 0);
  const f = (r, u, c) => { if (bol.has(r.id)) return; bol.add(r.id); const hore = !sF && r.typ === 'FIRMA'; if (!hore) v.push({r, u, c, n: pocet(r.id)}); zor(deti(r.id)).forEach(x => f(x, hore ? 0 : u + 1, hore ? [] : [...c, r.id])); };
  f(ja(), 0, []); O.ludia.forEach(r => { if (!M.has(r.nadriadeny)) f(r, 0, []); }); return v;
}
/* vidno len priamych ľudí; tím pod niekým sa rozbalí kliknutím na jeho riadok (Rasťo 30. 12. 2026). Pamätá si to do zavretia stránky. */
const otv = new Set(), vidno = c => c.every(i => i === O.ja ? zav !== i : otv.has(i));
let vidKf = false;   // koeficienty sú schované, kým si ich šéf sám nezobrazí
let zav = '';   // vlastný tím je otvorený, kým si ho človek sám nezatvorí
/* „iba aktívni“: len tí, čo už môžu robiť zmluvy, šéf tiež len ak môže (Rasťo 30. 12. 2026); kliknutie na šéfa tento pohľad ukončí a nechá otvorené, čo bolo vidno */
let akt = false;
/* „Ktorý tím“: na obrazovke ostane iba vybraný šéf a jeho ľudia, odsadení od neho (Rasťo 30. 12. 2026) */
let iba = '', ibaZ = null;   // výber sa pamätá v tomto zariadení, pre každý pohľad zvlášť
function rozbal() {
  const V = poTimoch(); if (ibaZ !== O.ja) { ibaZ = O.ja; try { iba = localStorage.getItem('vsgTimIba:' + O.ja) || ''; } catch (_) { iba = ''; } if (iba) otv.add(iba); try { localStorage.removeItem('vsgTimSkr:' + O.ja); } catch (_) {} }
  if (iba && !V.some(x => x.r.id === iba && x.n)) iba = '';
  const vet = x => !iba || x.r.id === iba || x.c.includes(iba), P = V.filter(vet), u0 = iba ? P[0].u : 0, T = P.filter(x => x.n && x.r.id !== O.ja), R = new Map([...document.querySelectorAll('.mt tr[data-i]')].map(t => [t.dataset.i, t]));
  V.forEach(x => { const t = R.get(x.r.id), u = x.u - u0; if (!vet(x)) { t.hidden = true; return; } t.classList.remove('ptim', 'veduci', 'ur1', 'ur2', 'ur3', 'ur4', 'ur5'); t.classList.add(...(u ? ['ptim', 'ur' + Math.min(u, 5)] : ['veduci'])); });
  document.querySelector('.mt').classList.toggle('vela', !iba && (V.filter(x => !x.u).length > 1 || V[0]?.r.id !== O.ja));
  const si = $('tmI'); if (si) { si.value = iba; si.onchange = () => { iba = si.value; zav = ''; try { iba ? localStorage.setItem('vsgTimIba:' + O.ja, iba) : localStorage.removeItem('vsgTimIba:' + O.ja); } catch (_) {} if (iba) otv.add(iba); rozbal(); }; }
  const A = new Set(P.filter(x => x.r.moze_pracovat).map(x => x.r.id));
  if (akt) { otv.clear(); T.forEach(x => { if (P.some(y => y.c.includes(x.r.id) && A.has(y.r.id))) otv.add(x.r.id); }); }
  P.forEach(x => { R.get(x.r.id).hidden = akt ? x.r.id !== O.ja && x.r.id !== iba && !A.has(x.r.id) : !vidno(iba ? x.c.slice(x.c.indexOf(iba) < 0 ? x.c.length : x.c.indexOf(iba)) : x.c); }); document.querySelectorAll('.roz').forEach(b => b.setAttribute('aria-expanded', b.dataset.r === O.ja ? zav !== O.ja : otv.has(b.dataset.r)));
  const kf = $('tmK'); if (kf) { const u = () => { document.querySelector('.mt').classList.toggle('skf', !vidKf); kf.textContent = vidKf ? 'Skryť koeficienty' : 'Zobraziť koeficienty'; kf.setAttribute('aria-pressed', vidKf); }; u(); kf.onclick = () => { vidKf = !vidKf; u(); }; }
  const a = $('tmN'); if (a) { a.textContent = akt ? 'Ukázať všetkých' : 'Rozbaliť iba aktívnych'; a.setAttribute('aria-pressed', akt); a.onclick = () => { zav = ''; akt = !akt; if (!akt) { otv.clear(); if (iba) otv.add(iba); } rozbal(); }; }
  const v = $('tmV'); if (v) { const vs = !akt && zav !== O.ja && T.every(x => otv.has(x.r.id)); v.textContent = vs ? 'Zbaliť tímy' : 'Rozbaliť všetky tímy'; v.onclick = () => { akt = false; zav = ''; T.forEach(x => vs && x.r.id !== iba ? otv.delete(x.r.id) : otv.add(x.r.id)); rozbal(); }; }
}
function mojTim() {
  return `${(() => { const tm = poTimoch().some(x => x.n && x.r.id !== O.ja), kf = O.ludia.some(r => r.typ !== 'FIRMA' && r.id !== O.ja); return tm || kf ? `<p class="vb">${tm ? `<label class="kto"><span>Ktorý tím</span><select id="tmI"><option value="">Celý tím</option>${poTimoch().filter(x => x.n && x.r.id !== O.ja).map(x => `<option value="${E(x.r.id)}">${E(x.r.meno)} (${x.n})</option>`).join('')}</select></label>` : '<span></span>'} <span class="vbt">${kf ? '<button type="button" class="lnk" id="tmK"></button>' : ''}${tm ? '<button type="button" class="lnk" id="tmN"></button><button type="button" class="lnk" id="tmV"></button>' : ''}</span></p>` : ''; })()}<table class="pr mt${poTimoch()[0]?.r.id === O.ja && poTimoch().filter(x => !x.u).length === 1 ? '' : ' vela'}"><thead><tr><th>Meno</th><th>Portos</th><th>NBS</th><th class="ftc">Fotka</th><th class="dlc">Rozdelenie promokódu</th><th>Promo&shy;kód</th><th><span class="skr">Kontakt</span></th></tr></thead><tbody>${poTimoch().map(({r, u, n, c}) => `<tr data-i="${E(r.id)}"${vidno(c) ? '' : ' hidden'} class="${r.moze_pracovat ? 'moze' : 'nem'}${n ? ' sef' : ''}${u ? ` ptim ur${Math.min(u, 5)}` : ' veduci'}"><td><b>${E(r.meno)}</b><span class="rid"><small><span class="pid">${typF(r)} · ID: <span class="cid">${E(r.id)}</span></span>${r.id !== O.ja ? `<span class="kf" title="${r.koef ? 'Koeficient' : 'Koeficient zatiaľ nie je zadaný'}"> · koef. <b>${r.koef ? String(r.koef).replace('.', ',') : '–'}</b></span>` : ''}${n && r.id !== O.ja ? ` · <b style="white-space:nowrap">tím ${n}</b>` : ''}</small>${r.typ === 'T' && r.id !== O.ja && !deti(r.id).some(x => x.typ === 'FIRMA') || r.typ === 'FIRMA' && !r.register ? '' : `<span class="r6" ${maSek(r)}>${sek6(r)}<span class="ftm">${fotka(r)}</span></span>`}</span><span class="dlm">${pasik(r)}</span></td><td><span class="tip" data-tip="Portos: ${r.aktivny_portos ? 'aktívny' + (r.portosOd ? ' od ' + datS(r.portosOd) : '') : 'zatiaľ nie'}">${faj(r.aktivny_portos)}</span></td><td>${r.nbs === 'tipér' ? `<span class="tip" data-tip="Tipér, zápis v NBS nepotrebuje"><svg class="fj${r.moze_pracovat ? '' : ' ne'}" viewBox="0 0 24 24" role="img" aria-label="Tipér, netreba"><circle cx="12" cy="12" r="10"/><path stroke-width="3" d="M8 8.200h8M12 8.200v8"/></svg></span>` : `<span class="tip" data-tip="NBS: ${r.nbs !== 'áno' ? 'zatiaľ nezapísané' : r.register ? `č. ${E(r.register.cislo)}, zapísané od ${datS(r.register.od)}` : 'zapísané'}">${faj(r.nbs === 'áno')}</span>`}</td><td class="ftc">${fotka(r)}</td><td class="dlc">${pasik(r)}</td><td><span class="pk">${kodWeb(r) ? `<button type="button" class="tip kdt" aria-label="Promokód ${E(promoW(r))}" data-tip="${E(promoW(r))}${r.promoOd?.[0] === promoW(r) ? ', na webe od ' + datS(r.promoOd[1]) : ''}">${faj(true)}</button>` : `<span class="tip" data-tip="Vlastný promokód zatiaľ nie je">${faj(false)}</span>`}</span></td><td><div class="kx">${kont(r) || '<span class="kon"></span>'}${n ? `<button type="button" class="roz tip" data-r="${E(r.id)}" aria-expanded="${r.id === O.ja || otv.has(r.id)}" aria-label="Ľudia v tíme: ${E(r.meno)}" data-tip="Tím: ${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M2.500 19.500c.4-3.700 3-5.800 6.500-5.800s6.100 2.100 6.500 5.800M15.800 4.900a3.400 3.400 0 0 1 0 6.200M18 14.300c2 .8 3.200 2.600 3.500 5.200"/></svg><svg class="sip" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>` : '<span class="roz0"></span>'}</div></td></tr>`).join('')}</tbody></table>`;
}
const sDel = id => deti(id).filter(r => r.delenie);   // len ľudia, ktorí majú v podkladoch percentá
/* registrácia: číslo a sektory z registra NBS; tipér sa v NBS nezapisuje */
const nbsH = r => `<p>${r.typ === 'T' ? 'Tipér, v NBS sa nezapisuje' : r.register ? `NBS: <b>${E(r.register.cislo)}</b> <span style="white-space:nowrap">od ${E(r.register.od)}</span>` : r.nbs === 'áno' ? 'NBS: <b>áno</b>' : 'NBS: <b>zatiaľ nezapísaný</b>'}</p><div class="r6" ${maSek(r)}>${sek6(r)}</div>`;
/* koľko ľudí má v tíme (bez neho a bez firiem) */
const vTime = () => { const l = O.ludia.filter(r => r.typ !== 'FIRMA' && r.id !== O.ja), p = l.filter(r => r.typ === 'PFA').length, n = l.length; return n ? `<p>V tíme: <b>${n} ${n === 1 ? 'človek' : n < 5 ? 'ľudia' : 'ľudí'}</b> <span style="white-space:nowrap">(PFA ${p}, tipéri ${n - p})</span></p>` : ''; };
let bubT = 0;
addEventListener('pointerdown', e => document.body.classList.toggle('dotyk', e.pointerType !== 'mouse'), true);   // niektoré telefóny tvrdia, že vedia nabehnúť myšou, preto rozhoduje skutočné ťuknutie
function bublina(b) {
  const st = $('bub'), ten = st?._b === b; clearTimeout(bubT); st?.remove(); if (ten) return;
  const d = document.createElement('div'), k = b.getBoundingClientRect(); d.id = 'bub'; d._b = b; d.setAttribute('role', 'status'); d.textContent = b.dataset.tip; document.body.appendChild(d);
  const w = d.offsetWidth, h = d.offsetHeight; d.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, k.left + k.width / 2 - w / 2)) + scrollX + 'px'; d.style.top = k.top + scrollY - h - 8 + 'px';
  bubT = setTimeout(() => d.remove(), 2000);
}
function kresli() {
  $('bub')?.remove();
  const j = ja(), n = pn();
  $('tmH').innerHTML = `<h1>Tím <b>${E(j.meno)}</b></h1><div class="hr"><p>${typF(j)} · ID: <b class="pfa">${E(j.id)}</b></p>${nbsH(j)}</div><div class="hr">${vTime()}${n ? `<p>Priamy nadriadený: <b>${E(n.meno)}</b>, <span style="white-space:nowrap">ID: <span class="id">${E(n.id)}</span></span></p>` : ''}</div>`;
  $('tmA').innerHTML = `<div class="ako"${O.vyber ? '' : ' style="border:0;padding:0;justify-content:start;grid-template-columns:auto"'}>${O.vyber ? `<label for="tmS">Zobraziť ako</label><select id="tmS">${O.vyber.map(v => `<option value="${E(v.id)}"${v.id === O.ja ? ' selected' : ''}>${E(v.meno)}</option>`).join('')}</select>` : ''}<button type="button" class="pdfb" id="tmPdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10.500l5 5 5-5M4 20h16"/></svg>PDF</button>${O.vyber ? '<p>Presne toto uvidí vybraný človek po prihlásení. Tento výber vidíš len ty.</p>' : ''}</div><div class="zal" role="tablist">${[['tim', 'Môj tím'], ['stat', 'Návštevnosť webu']].map(([k, t]) => `<button type="button" role="tab" aria-selected="${tab === k}" data-t="${k}">${t}</button>`).join('')}</div>`;
  $('tmP')?.remove();
  $('tmO').innerHTML = tab === 'tim' ? mojTim() : ''; $('tmO').hidden = tab !== 'tim'; $('tmSt').hidden = tab !== 'stat';
  if (tab === 'stat') window.VSG_STT.ukaz(O.ja, j.meno); else window.VSG_STT.zmaz();
  $('tmD').innerHTML = tab === 'stat' && window.VSG_ST && O.ja === window.VSG_JA ? '<p class="nebol"><a class="viac" href="statistika.html">Návštevnosť celého webu</a><br><a class="viac" href="statistika.html#tim">Prehľad zmlúv, fotiek a odkazov na webe</a></p>' : '';
  $('tmO').insertAdjacentHTML('beforeend', `<div class="pdfd"><button type="button" class="pdfb" id="tmPdf2">${$('tmPdf').innerHTML.replace('PDF', 'Stiahnuť PDF')}</button><p>V PDF sú aj telefóny a e-maily ľudí v tíme.</p></div>`);
  /* Portos, NBS, Promokód a Fotka: na počítači sa popis ukáže po nabehnutí myšou, na mobile po ťuknutí a po 2 sekundách zmizne (Rasťo 31. 12. 2026) */
  $('tmO').querySelectorAll('.mt td .tip:not(.roz)').forEach(b => b.addEventListener('click', e => { if (!document.body.classList.contains('dotyk') || !b.dataset.tip) return; e.stopPropagation(); bublina(b); }));
  if (tab === 'tim') { rozbal(); document.querySelectorAll('.mt tr.sef').forEach(t => { const i = t.dataset.i; t.classList.add('klik'); t.addEventListener('click', e => { if (e.target.closest('a')) return; if (i === O.ja) { akt = false; zav = zav === i ? '' : i; } else if (akt) akt = false; else otv.has(i) ? otv.delete(i) : otv.add(i); rozbal(); }); }); }
  $('tmPdf').addEventListener('click', pdf); $('tmPdf2').addEventListener('click', pdf); $('tmS')?.addEventListener('change', e => { ako = e.target.value; try { sessionStorage.setItem('vsgTimAko', ako); } catch (_) {} nacitaj(); });
  document.querySelectorAll('.zal button').forEach(b => b.addEventListener('click', () => { tab = b.dataset.t; history.replaceState(null, '', location.pathname + location.search + (tab === 'stat' ? '#statistika' : '')); kresli(); document.querySelector(`.zal [data-t=${tab}]`).focus({preventScroll: true}); }));
}
const cas = s => s < 60 ? '< 1 min' : s < 5400 ? Math.round(s / 60) + ' min' : (s / 3600).toFixed(1).replace('.', ',') + ' h', den = t => new Date(t * 1000).toLocaleDateString('sk', {timeZone: 'Europe/Bratislava', day: 'numeric', month: 'numeric'});
/* ---------- PDF podľa firemnej grafiky: A4 na šírku, najprv promokódy každého tímu, potom štruktúry ---------- */
const POD = ['var(--z1)', 'var(--z3)', 'var(--z2)', 'var(--z1)'], CIA = ['var(--c0)', 'var(--c1)', 'var(--c2)', 'var(--c3)'];
const krat = m => /s\.\s*r\.\s*o|a\.\s*s\./i.test(m) ? m.replace(/,?\s*(s\.\s*r\.\s*o\.?|a\.\s*s\.?)\s*$/i, '').replace(/^Agentúra\s+/i, '') : m.split(' ').slice(1).join(' ') || m;
function schema(id) {   // ak má v každom rade tím najviac jeden človek, kreslí sa celý strom, inak len priami ľudia
  const rady = [], jeden = i => { const d = deti(i), v = d.filter(x => deti(x.id).length); return d.length <= 7 && v.length <= 1 && v.every(x => jeden(x.id)); }, cely = jeden(id);
  let i = id, h = hlb(id); do { const v = deti(i).sort((a, b) => !!deti(b.id).length - !!deti(a.id).length); if (cely) rady.push([v, h]); else for (let k = 0; k < v.length; k += 7) rady.push([v.slice(k, k + 7), h]); i = cely && v[0] && deti(v[0].id).length ? v[0].id : ''; h++; } while (i && cely);
  const mx = Math.max(...rady.map(r => r[0].length)), W = Math.min(46, (272 - (mx - 1) * 3.2) / mx), K = W + 3.2, V = Math.min(39, 130 / rady.length), H = Math.min(21, V - 7), o = []; let x0 = (297 - (mx * K - 3.2)) / 2, zx = 148.5, zy = 0;
  rady.forEach(([l, u], r) => { const y = 5 + r * V + (rady.length < 3 ? 12 : 6), c = CIA[Math.min(3, u)], x1 = cely || rady.length > 1 ? x0 : (297 - (l.length * K - 3.2)) / 2, bus = y - Math.min(7, (V - H) / 2 + 1), st = l.map((_, n) => x1 + n * K + W / 2), km = !cely && r ? x0 - 3 : zx;
    o.push(`<path d="M${km} ${zy}V${bus}M${Math.min(km, st[0])} ${bus}H${Math.max(km, st[st.length - 1])}${st.map(s => `M${s} ${bus}V${y}`).join('')}" fill="none" stroke="${c}" stroke-width=".6"/>`);
    l.forEach((p, n) => { const x = x1 + n * K, v = deti(p.id).length, m = krat(p.meno), f = Math.min(H * .2, (W - 9) / (m.length * .62)), tm = v && u === 0; o.push(`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="1.800" fill="${v ? CIA[Math.min(3, u + 1)] : 'var(--z1)'}" stroke="${c}" stroke-width=".35"/><svg x="${x + W / 2 - m.length * f * .32 - f * 1.05}" y="${y + H * .27}" width="${f * 1.15}" height="${f * 1.15}" viewBox="0 0 24 24" fill="none" stroke="${tm ? '#fff' : v ? '#0a1417' : 'var(--c1)'}" stroke-width="2.200" stroke-linecap="round">${IK[p.typ] || IK.T}</svg><text x="${x + W / 2 + f * .5}" y="${y + H * .27 + f * .93}" font-size="${f}" font-weight="800" fill="${tm ? '#fff' : '#14242a'}">${E(m)}</text><text x="${x + W / 2}" y="${y + H * .74}" font-size="${H * .15}" font-weight="800" fill="${tm ? '#fff' : v ? '#0a1417' : 'var(--c1)'}">${E(p.id)}</text>`); });
    if (cely) { zx = st[0]; zy = y + H; } else if (!r && rady.length > 1) { o.push(`<path d="M${x0 - 3} ${bus}H${st[0]}" stroke="${c}" stroke-width=".6"/>`); zx = x0 - 3; zy = bus; } else zy = bus; });
  return `<svg class="sg" viewBox="0 0 297 139">${o.join('')}</svg>`;
}
/* PDF: zoznam ľudí s telefónom a e-mailom; skupina (vedúci a jeho tím) sa nedelí medzi strany, ak sa na jednu zmestí */
const telS = t => /^421\d{9}$/.test(t || '') ? '0' + t.slice(3).replace(/(\d{2})(\d{3})(\d{3})$/, '$1 $2 $3').replace(/^(\d{2})\s(\d{3})/, '$1 $2') : t ? '+' + t : '';
function zoznam() {
  const MAX = 17, sk = [], str = [[]]; poTimoch(false).forEach(x => { if (!x.u || !sk.length) sk.push([]); sk[sk.length - 1].push(x); });
  sk.forEach(g => { if (str[str.length - 1].length && str[str.length - 1].length + g.length > MAX && g.length <= MAX) str.push([]); g.forEach(x => { if (str[str.length - 1].length === MAX) str.push([]); str[str.length - 1].push(x); }); });
  const an = a => a ? '<b class="zp">áno</b>' : '<span class="nz">nie</span>';
  return str.filter(s => s.length).map(s => `<table class="zz"><thead><tr><th>Meno</th><th>ID</th><th>Portos</th><th>NBS</th><th>Promokód</th><th>Telefón</th><th>E-mail</th></tr></thead><tbody>${s.map(({r, u, n}) => `<tr class="${n ? 'sf' : ''}"><td style="padding-left:${2 + Math.min(u, 3) * 5}mm">${ik(r.typ)} <b>${E(r.meno)}</b>${n ? ` <small>tím ${n}</small>` : ''}</td><td class="id">${E(r.id)}</td><td>${an(r.aktivny_portos)}</td><td>${r.typ === 'T' ? '–' : r.register ? E(r.register.cislo) : an(r.nbs === 'áno')}</td><td>${kodWeb(r) ? E(promoW(r)) : '–'}</td><td>${E(telS(r.telefon)) || '–'}</td><td>${E(r.email || '–')}</td></tr>`).join('')}</tbody></table>`);
}
function pdf() {
  $('tmP')?.remove(); const V = veduci(), S = [], logo = (document.querySelector('.lgsvg')?.outerHTML || '').replace(/fill="#fff"/g, 'fill="#14242a"').replace(/fill="var\(--ac[^"]*"/g, 'fill="var(--c1)"');
  const VD = V.filter(id => sDel(id).length), L = VD.length ? VD : ja().delenie ? [O.ja] : [], po = id => VD.length ? sDel(id) : [ja()];
  const hl = (id, u) => { const r = M.get(id), n = r.id === O.ja ? pn() : M.get(r.nadriadeny), d = r.meno.length; return `<header>${logo}<div><h1 style="font-size:${Math.min(29, 760 / (d + 12)).toFixed(1)}pt">Tím <b>${E(r.meno)}</b> <small>ID: <span class="id">${E(r.id)}</span></small></h1>${n ? `<p>priamy nadriadený: <b>${E(n.meno)}</b>, ID: ${E(n.id)}${r.register ? ` &nbsp;·&nbsp; NBS: <b>${E(r.register.cislo)}</b>` : ''}</p>` : ''}${r.typ === 'T' ? '' : `<p class="srk">${sek6(r, 1)}</p>`}</div><div class="sl">${ik('KT')} Investície<br>${ik('PO')} Poistenie<br>${ik('UV')} Hypotéka</div></header>`; };
  const riad = ja().typ !== 'T', rok = '1. 1. 2027';
  zoznam().forEach(t => S.push([O.ja, 'Môj tím a kontakty', t, `<div><b>Zoznam ľudí v tíme</b><br>Pomôcka, dôverné<br><em>VSG - ÚVERY s.r.o., stav k ${new Date().toLocaleDateString('sk', {timeZone: 'Europe/Bratislava'})}</em></div><div>PFA ${ik('PFA')} alebo Tipér ${ik('T')}<br>Zvýraznený riadok je šéf tímu, pod ním je jeho tím.</div><div>Obsahuje telefóny a e-maily.<br><b>Neposielajte ďalej.</b></div><div>`]));
  L.forEach(id => { const l = po(id), po1 = l.length > 8 ? 10 : 8; for (let k = 0; k < l.length; k += po1) { const c = l.slice(k, k + po1), leg = legenda(c);
    S.push([id, 'Percentuálne rozdelenie promokódov VSG 2027', `<div class="mk">${c.map(r => { const d = del(r), s = d[d.length - 1], q = d.slice(0, -1).filter(x => x.percent); return `<div class="kk${deti(r.id).length && r.id !== O.ja ? ' vt' : ''}">${q.map((x, n) => `<div class="d p${far(x).replace('u', '')}${q.length > 2 ? ' uz2' : ''}" style="width:${n || q.length > 1 ? Math.max(14.500, Math.min(24, 13 + x.percent * .5)) : 24}mm">${x.percent}%</div>`).join('')}<div class="c"><span class="pc">${s.percent}%</span><div class="ud"><b class="m">${ik(r.typ)} ${E(r.meno)}</b><br><span class="r6">${sek6(r)}</span><br>${r.promokod ? `${E(r.promokod)} <span class="${r.zapnuty ? 'zp' : 'nz'}">${r.zapnuty ? 'zapnutý' : 'vypnutý'}</span>` : `<span class="nz">${r.typ === 'T' ? 'kód zatiaľ nie je' : 'bez promokódu'}</span>`} &nbsp;ID: <span class="id">${E(r.id)}</span></div></div></div>`; }).join('')}</div>`,
      `<div><b>Rozdelenie promokódov</b><br>Pomôcka, dôverné<br><em>VSG - ÚVERY s.r.o., platné od ${rok}</em></div><div>PFA ${ik('PFA')} alebo Tipér ${ik('T')}<br>${leg.map(([f, n]) => `<span><i class="p${f.replace('u', '')}"></i>${n.map(x => E(x === 'Ty' ? krat(ja().meno) : x)).join(', ')}</span>`).join(' ')}</div><div>${riad ? 'Pri tipérovi si pomer promokódu určuje riaditeľ sám.<br>Patrí mu <b>najmenej 20 %</b> z provízie tipéra.' : ''}</div><div>% = rozdelenie promokódu<br>`]); } });
  V.forEach(id => S.push([id, 'Štruktúra tímu', schema(id), `<div>Čiary ukazujú, kto pod koho patrí.<br>Farebné pole = človek má vlastný tím.</div><div>PFA ${ik('PFA')} alebo Tipér ${ik('T')}<br>Ľudí a firiem priamo v tíme: ${deti(id).length}</div><div><b>Pomôcka, dôverné</b><br><em>VSG - ÚVERY s.r.o., platné od ${rok}</em></div><div>`]));
  const r = document.createElement('div'); r.id = 'tmP'; r.innerHTML = S.map(([id, n, t, f], i) => `<section style="--h:${POD[Math.min(3, hlb(id))]}">${hl(id)}<h2>${n}</h2>${t}<footer>${f}<b>Strana ${i + 1} z ${S.length}</b></div></footer></section>`).join('');
  document.body.appendChild(r); const t = document.title; document.title = 'VSG-tim-' + O.ja; addEventListener('afterprint', () => { document.title = t; }, {once: true}); setTimeout(() => window.print(), 80);
}
/* prihlásenie raz za deň a okamžité zmiznutie po odhlásení, rovnako ako pri štatistike */
function sprava(h) { window.VSG_STT.zmaz(); $('tmSt').hidden = true; $('tmD').textContent = ''; $('tmO').hidden = false; $('tmO').innerHTML = h; }
function overDnes() {
  O = null; $('tmP')?.remove(); $('tmA').textContent = '';
  sprava(''); window.VSG_KOD($('tmO'), 'tim', nacitaj);
}
async function nacitaj() {
  const c = ++cislo; $('tmP')?.remove(); if (!O) sprava('<p class="cakaj" role="status">Načítavam…</p>');
  try {
    let r = await fetch('/tim-data' + (ako ? '?ako=' + encodeURIComponent(ako) : ''), {cache: 'no-store'}); if (c !== cislo) return;
    if (r.status === 401) return overDnes();
    if (r.status === 403 && ako) { ako = ''; try { sessionStorage.removeItem('vsgTimAko'); } catch (_) {} return nacitaj(); }
    if (r.status === 403) { O = null; $('tmA').textContent = ''; sprava('<p class="cakaj">Prihlásenie vypršalo. Prihláste sa, prosím, znova v Partnerskej zóne.</p>'); return; }
    if (!r.ok) throw 0; const d = await r.json(); if (c !== cislo || von) return; O = d; M = new Map(O.ludia.map(x => [x.id, x])); kresli();
  } catch (_) { if (c === cislo) { O = null; $('tmA').textContent = ''; sprava('<p class="cakaj">Nepodarilo sa načítať údaje. <button type="button" class="lnk" id="tmZ">Skúsiť znova</button></p>'); $('tmZ').addEventListener('click', nacitaj); } }
}
let von = false;
const prihl = () => { try { return !!window.VSG_JA && localStorage.getItem('vsgPoradca') === window.VSG_JA; } catch (_) { return false; } };
const straz = () => { if (von) return; if (prihl()) return; von = true; cislo++; O = null; $('tmP')?.remove(); document.querySelector('.stw').hidden = true; $('tmH').textContent = '';
  Promise.race([fetch('/odhlasenie', {method: 'POST', keepalive: true}).catch(() => {}), new Promise(r => setTimeout(r, 3000))]).then(() => location.replace('poistenie.html')); };
['pageshow', 'focus', 'storage'].forEach(e => addEventListener(e, straz)); document.addEventListener('visibilitychange', straz); document.addEventListener('click', () => setTimeout(straz, 0));
addEventListener('hashchange', () => location.reload());   // piktogramy v päte na tejto istej stránke
if (prihl()) nacitaj(); else straz();
})();
