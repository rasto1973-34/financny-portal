/* Štatistika webu pre prihlásených s povolením (V0001, V0002). Údaje posiela server (/statistika-data) len im, tu sa z nich skladá prehľad aj PDF. Mená ani čísla v tomto súbore nie sú. */
(() => {
const $ = i => document.getElementById(i), D = 864e5, ZAC = Date.UTC(2026, 11, 19) / D, NASE = 'V0002', MESTA = ['Prievidza', 'Bojnice'], NITRA = 'V0001';
const E = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* ---------- čas podľa Bratislavy, deň = poradové číslo dňa ---------- */
const FT = new Intl.DateTimeFormat('en-US', {timeZone: 'Europe/Bratislava', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric'}), OF = {};
const ofs = t => OF[Math.floor(t / 36e5)] ??= (() => { const h = Math.floor(t / 36e5) * 36e5, p = Object.fromEntries(FT.formatToParts(h).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour) - h; })();
const polnoc = d => { const t = d * D; return (t - ofs(t - 72e5)) / 1000; };
const dnes = () => Math.floor((Date.now() + ofs(Date.now())) / D), dt = d => new Date(d * D);
const dl = d => `${dt(d).getUTCDate()}. ${dt(d).getUTCMonth() + 1}.`, iso = d => dt(d).toISOString().slice(0, 10), zIso = s => Date.parse(s + 'T00:00:00Z') / D;
const rozsah = (a, b) => a === b ? dl(a) : dt(a).getUTCMonth() === dt(b).getUTCMonth() ? `${dt(a).getUTCDate()}. – ${dl(b)}` : `${dl(a)} – ${dl(b)}`;
const DNI = ['nedeľa', 'pondelok', 'utorok', 'streda', 'štvrtok', 'piatok', 'sobota'], MES = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
const mm = s => s < 10 ? '< 10 s' : s < 60 ? s + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : (s / 3600).toFixed(1).replace('.', ',') + ' h';
const nav3 = (n, a, b, c) => `${n} ${n === 1 ? a : n >= 2 && n <= 4 ? b : c}`, pl = n => nav3(n, 'návšteva', 'návštevy', 'návštev');
const IC = {mobil: '<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="mobil"><rect x="6.5" y="2" width="11" height="20" rx="2.6"/><path d="M10.8 18.8h2.4"/></svg>', 'počítač': '<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="počítač"><rect x="2" y="3.5" width="20" height="13.5" rx="2"/><path d="M8.5 21h7M12 17v4"/></svg>'};
const fot = (ma, t = '') => `<svg class="fo${ma ? '' : ' nf'}" viewBox="0 0 24 24" ${t ? `role="img" aria-label="${t}"` : 'aria-hidden="true"'}><path d="M4 7.5h3.6l1.7-2.7h5.4l1.7 2.7H20a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z"/><circle cx="12" cy="13.2" r="3.6"/>${ma ? '' : '<path d="M3 2.5l18 19"/>'}</svg>`;
const ico = d => IC[d] || IC.mobil;
/* ---------- stav ---------- */
let TS = null, TM = '';   // TS = štatistika len jedného tímu (záložka v Môj tím): údaje aj ľudí vyberá server
let rezim = 'den', kon = dnes(), vod = dnes() - 13, vdo = dnes(), tim = '', DATA = null, pocitam = 0, otv = new Set();
const obdobie = () => {
  const t = dnes(); let a, b;
  if (rezim === 'den') a = b = kon; else if (rezim === 'tyzden') { b = kon; a = b - 6; }
  else if (rezim === 'mesiac') { const x = dt(kon); a = Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), 1) / D; b = Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0) / D; } else { a = vod; b = vdo; }
  return [Math.max(ZAC, a), Math.min(b, t)];
};
const useky = (a, b) => { const u = []; if (b - a < 10) for (let d = a; d <= b; d++) u.push({a: d, b: d, l: dl(d)}); else for (let d = a; d <= b;) { const e = Math.min(b, d + (7 - (dt(d).getUTCDay() || 7))); u.push({a: d, b: e, l: rozsah(d, e)}); d = e + 1; } return u; };   // dlhšie obdobie po týždňoch
/* ---------- z udalostí návštevy: to isté mesto a zariadenie, prestávka do 30 minút ---------- */
const PR = {pzp: 'PZP', cp: 'cestovné', kasko: 'havarijné', dbd: 'domácnosť', pzz: 'zodpovednosť'};
const PG = {index: 'Úvod', poistenie: 'Poistenie', pzp: 'PZP', cestovne: 'cestovné', havarijne: 'havarijné', dom: 'domácnosť', zodpovednost: 'zodpovednosť', investicie: 'Investície', hypoteka: 'Hypotéka', vypoved: 'Výpoveď poistenia', 'poistna-udalost': 'Poistná udalosť', spolupraca: 'Spolupráca', cookies: 'Cookies', 'ochrana-udajov': 'Ochrana údajov', statistika: 'Štatistika'};
const UD = {simulacia: 'simulácia', pdf: 'PDF', zdielanie: 'zdieľanie', volanie: 'klik na telefón', odhlasenie: 'odhlásenie', 'udaje-klient': 'vypýtať údaje', 'vypoved-vytvorena': 'výpoveď vytvorená'};
const CIN = new Set(['produkt', 'prihlasenie', 'simulacia', 'zdielanie', 'volanie', 'odkaz-von', 'farba', 'pdf', 'udaje-klient', 'pu-poistovna', 'vypoved-poistovna', 'vypoved-vytvorena', 'suhlas-foto']);
function navstevy(u, L) {
  const S = [], posl = {}, nase = [];
  for (const [cas, e, k, pg, x, p, m, dev] of u) {
    const lt = cas * 1000 + ofs(cas * 1000), v = {cas, e, k, pg, x, p, m, dev, lt, day: Math.floor(lt / D)}, kl = m + '|' + dev; let s = posl[kl];
    if (!s || s.at(-1).day !== v.day || cas - s.at(-1).cas >= 1800) S.push(s = posl[kl] = []);
    s.push(v); if (k === NASE && m !== 'Nitra') nase.push(v);
  }
  return S.map(s => {
    const ks = [...new Set(s.map(e => e.k).filter(Boolean))], real = ks.filter(k => L[k] && L[k].s !== 2), {m, dev, cas, day, lt} = s[0]; let kind = 'nav', c = '';
    if (m === 'Nitra' && (day <= Date.UTC(2026, 11, 22) / D || ks.includes(NITRA) || real.length > 1)) [kind, c] = ['tip', NITRA];
    else if (MESTA.includes(m) || ks.includes(NASE) || real.length > 1 || nase.some(n => n.m === m && n.dev === dev && Math.abs(n.cas - cas) < 14400)) [kind, c] = ['own', NASE];
    else if (real.length) [kind, c] = [L[real[0]].r, real[0]]; else if (ks.length) [kind, c] = ['vz', ks[0]];
    const o = new Set(), od = s.filter(e => e.e === 'odchod' && /^\d/.test(e.x)).reduce((a, e) => a + parseInt(e.x), 0);
    for (const e of s) { const a = e.e, x = e.x;
      if (a === 'navsteva') { const g = e.pg.split('/').pop().replace('-test', ''); o.add(PG[g] || g); } else if (a === 'prihlasenie') o.add('prihlásenie ' + (L[e.k]?.s === 2 ? 'vzorom ' + e.k : e.k === c ? 'vlastným ID' : 'cez ' + e.k));
      else if (a === 'produkt') o.add(PR[x] || x); else if (a === 'odkaz-von') o.add('→ ' + (x.startsWith('umd') ? 'Portos' : x.startsWith('webmail') ? 'webmail' : x.replace('www.', '')));
      else if (a === 'farba') o.add('farby'); else if (a === 'suhlas-foto') o.add('súhlas s fotkou'); else if (UD[a]) o.add(UD[a]); else if (a === 'pu-poistovna' || a === 'vypoved-poistovna') o.add('poisťovňa ' + x.toUpperCase()); }
    const je = f => s.some(f), poc = a => s.filter(e => e.e === a).length;
    return {kind, c, day, hm: dt(lt / D).toISOString().slice(11, 16), m: m.replace('Prague', 'Praha').replace('Nahoany', 'Nahořany') || 'neznáme', dev: dev === 'pc' ? 'počítač' : dev, sec: od || s.at(-1).cas - cas, o: [...o],
      act: je(e => CIN.has(e.e)) || new Set(s.filter(e => e.e === 'navsteva').map(e => e.pg)).size > 1, p: s.find(e => e.p && e.p !== c)?.p || '', login: poc('prihlasenie'), cp: je(e => e.e === 'produkt' && e.x === 'cp'), sh: poc('zdielanie'), portos: je(e => e.e === 'odkaz-von' && e.x.startsWith('umd')), tel: je(e => e.e === 'volanie')};
  });
}
/* ---------- prehľad: tie isté tabuľky na obrazovke aj v PDF ---------- */
const vlastne = k => { const p = (window.PORADCOVIA || {})[k]?.promo; return !!p && p !== window.PORADCOVIA.vsg.promo; };   // vlastný promo kód; spoločný firemný sa neráta
const sum = (l, f) => l.reduce((a, x) => a + f(x), 0), promo = (L, k) => { const p = L[k]?.promo; return !p ? k : p.endsWith(k) ? p : k + ' · ' + p; };
function prehlad() {
  const [a, b] = obdobie(), U = useky(a, b), L = {}; DATA.l.forEach(x => { if (x.k) L[x.k] = x; });
  const pod = k => [k, ...DATA.l.filter(x => x.k && x.pod === k && x.k !== k).flatMap(x => pod(x.k))], T = !tim ? (TS ? [...DATA.l.map(x => x.k), 'P3659'] : null) : tim === NASE || tim === NITRA ? [tim] : pod(tim), vT = k => !T || T.includes(k);
  const V = navstevy(DATA.u, L), poCase = l => l.sort((x, y) => sum(V.filter(v => v.c === y), v => v.sec) - sum(V.filter(v => v.c === x), v => v.sec));
  const lud = r => poCase(DATA.l.filter(x => x.k && x.r === r && x.s === 1 && (x.k !== NASE || tim === NASE || TS === NASE) && vT(x.k)).map(x => x.k)), pf = lud('pfa'), ti = lud('tip');
  const nav = V.filter(v => v.kind === 'nav' && (!T || vT(v.p))), na = nav.filter(v => v.act), nn = nav.filter(v => !v.act), vz = T ? [] : V.filter(v => v.kind === 'vz'), ow = V.filter(v => v.kind === 'own'), own = ow.length;
  const jeho = c => V.filter(v => v.c === c && (v.kind === 'pfa' || v.kind === 'tip' || ((tim === NASE || TS === NASE) && v.kind === 'own'))), viac = U.length > 1, n0 = (n, h, x = '') => `<td class="r${n ? '' : ' z'}${x}" data-h="${h}">${n || '–'}</td>`, ano = (x, h) => `<td class="r x4 ${x ? 'y' : 'z'}" data-h="${h}">${x ? 'áno' : '–'}</td>`;
  const hl = U.map(u => `<th class="r">${u.l.replace(' – ', ' –<br>')}</th>`).join('');
  const riadok = c => { const vs = jeho(c), kl = V.filter(v => v.kind === 'nav' && v.p === c).length;
    return `<tr class="os${vs.length || kl ? '' : ' nic'}"><td class="jm"><b>${E(L[c].m)}</b><small>${E(promo(L, c))}</small></td>${U.map(u => { const x = vs.filter(v => v.day >= u.a && v.day <= u.b); return x.length ? `<td class="r c" data-h="${u.l}"><span class="nw">${Object.keys(IC).reverse().filter(z => x.some(v => (v.dev === 'počítač' ? 'počítač' : 'mobil') === z)).map(ico).join('')}<i>${x.length}×</i></span><small>${mm(sum(x, v => v.sec))}</small></td>` : `<td class="r c z" data-h="${u.l}">–</td>`; }).join('')}${viac ? `<td class="r sp${vs.length ? '' : ' z'}" data-h="Spolu"><b>${vs.length ? mm(sum(vs, v => v.sec)) : '–'}</b></td>` : ''}${ano(vs.some(v => v.cp), 'Cestovné')}${ano(vs.some(v => v.portos), 'Portos')}${n0(sum(vs, v => v.sh), 'Zdieľanie', ' x4')}${n0(kl, 'Klienti', ' x4')}<td class="ex">Cestovné <b>${vs.some(v => v.cp) ? 'áno' : 'nie'}</b> · Portos <b>${vs.some(v => v.portos) ? 'áno' : 'nie'}</b> · Zdieľanie <b>${sum(vs, v => v.sh)}</b> · Klienti <b>${kl}</b></td></tr>`; };
  const tabL = l => l.length ? `<table class="lu" style="--n:${U.length}"><thead><tr><th>Meno</th>${hl}${viac ? '<th class="r sp">Spolu</th>' : ''}<th class="r">Cestovné</th><th class="r">Portos</th><th class="r">Zdieľanie</th><th class="r">Klienti</th></tr></thead><tbody>${l.map(riadok).join('')}</tbody></table>` : '';
  const nr = (n, l) => `<tr><td class="jm">${n}</td>${U.map(u => n0(l.filter(v => v.day >= u.a && v.day <= u.b).length, u.l)).join('')}${viac ? `<td class="r sp" data-h="Spolu"><b>${l.length}</b></td>` : ''}</tr>`;
  const top = {}; na.forEach(v => v.o.forEach(x => { if (Object.values(PR).includes(x) || ['Hypotéka', 'Investície', 'Výpoveď poistenia', 'Poistná udalosť', 'simulácia', 'klik na telefón'].includes(x)) top[x] = (top[x] || 0) + 1; }));
  const mx = Math.max(1, ...Object.values(top)), pasy = Object.entries(top).sort((x, y) => y[1] - x[1]).slice(0, 7).map(([k, n]) => `<div class="br"><span>${E(k[0].toUpperCase() + k.slice(1))}</span><i><b style="width:${Math.round(n / mx * 100)}%"></b></i><em>${n}</em></div>`).join('') || '<p class="z">zatiaľ nič</p>';
  // ešte neaktívni: zošednuté okienka v samostatnej časti na spodku
  // čo už má PFA na webe: berie sa z poradcovia.js, takže je vždy aktuálne
  const WEB = window.PORADCOVIA || {}, an = (v, h, t = 'áno') => `<td class="${v ? 'y' : 'z'}" data-h="${h}">${v ? t : 'chýba'}</td>`, pw = DATA.l.filter(x => x.k && x.s !== 2 && (!T || T.includes(x.k))).sort((x, y) => x.k.localeCompare(y.k)), hv = x => /\*$/.test(x.m);
  const web1 = x => `<td class="${x.s ? 'y' : 'z'}" data-h="Web">${x.s ? 'zapnutý' : 'vypnutý'}</td>`, pr1 = x => an(vlastne(x.k), 'Promo linky', E((WEB[x.k] || {}).promo || '')), men = (x, d = '') => `<td class="jm"><b>${E(x.m)}</b><small>${E(x.k)}${d}</small></td>`;
  const pwP = pw.filter(x => x.r === 'pfa'), pwT = pw.filter(x => x.r === 'tip'), pocz = pwT.filter(x => zmlu(x.z)[0] === 'y').length;
  const naWebe = (pwP.length ? `<section class="bx nw2"><h2>Čo už má PFA na webe</h2><table class="wb"><thead><tr><th>Meno</th><th>NBS</th><th>Foto</th><th>Promo linky</th><th>Web</th></tr></thead><tbody>${pwP.map(x => `<tr>${men(x)}${an(x.z === 'v NBS', 'NBS')}${an((WEB[x.k] || {}).foto, 'Foto')}${pr1(x)}${web1(x)}</tr>`).join('')}</tbody></table>${pwP.some(hv) ? '<p class="f">* PFA, v poistení ako tipér</p>' : ''}</section>` : '')
    + (pwT.length ? `<section class="bx nw3"><h2>Čo už majú tipéri na webe</h2><p class="f">Web zapnutý ${pwT.filter(x => x.s).length} z ${pwT.length} · zmluva hotová ${pocz} z ${pwT.length}</p><table class="wb"><thead><tr><th>Meno</th><th>Zmluva</th><th>Promo linky</th><th>Web</th></tr></thead><tbody>${pwT.map(x => { const [c, t] = zmlu(x.z); return `<tr>${men(x)}<td class="${c}" data-h="Zmluva">${E(t)}</td>${pr1(x)}${web1(x)}</tr>`; }).join('')}</tbody></table></section>` : '');
  const strana = `<div class="k"><div><b>${pf.filter(c => jeho(c).length).length} z ${pf.length}</b><span>PFA prihlásených</span></div><div><b>${ti.filter(c => jeho(c).length).length} z ${ti.length}</b><span>tipérov prihlásených</span></div><div><b>${na.length}</b><span>návštev s činnosťou</span></div><div><b>${sum(nav, v => +v.tel)}</b><span>klikov na telefón</span></div></div>
${pf.length ? `<section class="bx"><h2>PFA</h2>${tabL(pf)}</section>` : ''}${ti.length ? `<section class="bx"><h2>Tipéri</h2>${tabL(ti)}</section>` : ''}
<section class="bx"><h2>Návštevníci</h2><div class="two"><table class="lu nv" style="--n:${U.length}"><thead><tr><th>Bez prihlásenia</th>${hl}${viac ? '<th class="r sp">Spolu</th>' : ''}</tr></thead><tbody>${nr('Niečo na webe robili', na)}${nr('Len otvorili stránku', nn)}${T ? '' : nr('Skúšali vzorové ID', vz)}${T ? '' : nr('Prišli cez odkaz poradcu', nav.filter(v => v.p))}</tbody></table><div><h3>Čo ich zaujímalo (počet návštev)</h3>${pasy}</div></div></section>
<p class="note">${IC['počítač']} počítač &nbsp; ${IC.mobil} mobil. Pri dni je počet návštev a čas na webe. Cestovné a Portos: či ich v tomto období otvorili. Klienti: návštevy cez odkaz poradcu.${own && tim !== NASE && TS !== NASE ? ` Naše skúšanie webu (${pl(own)}) nie je započítané.` : ''}</p>`;
  // vlastník webu: práca na projekte (z času jeho správ) a skúšanie webu, malým písmom na spodku
  const WV = DATA.w || [], W = WV.filter(x => x[0]), pri = sum(WV, x => x[0] ? 0 : x[1]), hod = m => (m / 60).toFixed(1).replace('.', ',').replace(',0', '') + ' h', wo = W.filter(x => x[0] >= a && x[0] <= b), wz = Math.min(...W.map(x => x[0]));
  const praca = W.length && L[NASE] ? `<section class="prc"><strong>${E(L[NASE].m)}</strong> – práca na projekte VSG online spolu <b>${Math.round(sum(WV, x => x[1]) / 60)} hodín</b>, v priemere <b>${hod(sum(WV, x => x[1]) / (dnes() - wz + 1))} denne</b>. <span>Od začiatku: ${hod(Math.round(sum(W, x => x[1]) / 60) * 60)} práca na webe od ${dl(wz)} ${dt(wz).getUTCFullYear()}${pri ? ` + ${hod(pri)} kreslenie, príprava a riešenie` : ''}. V zobrazenom období ${hod(sum(wo, x => x[1]))} na webe, z toho skúšanie webu ${mm(sum(ow, v => v.sec))}. Čas je odhad.</span></section>` : '';
  const vr = (v, kto) => `<tr><td class="t">${dl(v.day)} ${v.hm}</td>${kto ? `<td class="kt">${v.c ? E(v.c) : v.p ? 'cez ' + E(promo(L, v.p)) : '–'}</td>` : ''}<td class="pl">${ico(v.dev)}<span>${E(v.m)}<small>${E(v.dev)}</small></span></td><td class="co">${E(v.o.join(', ')) || '–'}</td><td class="r n">${mm(v.sec)}</td></tr>`;
  const tab = (l, kto) => `<table class="po${kto ? ' s4' : ''}"><thead><tr><th>Kedy</th>${kto ? `<th>${kto}</th>` : ''}<th>Odkiaľ</th><th>Čo robil</th><th class="r">Čas</th></tr></thead><tbody>${l.map(v => vr(v, kto)).join('')}</tbody></table>`;
  const ag = {}; nn.forEach(v => (ag[v.m + '|' + v.dev] ??= []).push(v));
  const osoby = [...pf, ...ti].filter(c => jeho(c).length).map(c => { const l = jeho(c); return {id: c, h: E(L[c].m), s: E(promo(L, c)), d: `${pl(l.length)} · ${mm(sum(l, v => v.sec))}`, t: `<p class="f">${sum(l, v => v.login)}× prihlásenie · cestovné ${l.some(v => v.cp) ? 'otvorené ' + [...new Set(l.filter(v => v.cp).map(v => dl(v.day)))].join(', ') : 'neotvorené'} · Portos cez web ${l.some(v => v.portos) ? 'áno' : 'nie'}</p>` + tab(l)}; });
  const nebol = [...pf, ...ti].filter(c => !jeho(c).length).map(c => E(L[c].m)), ost = [];
  if (vz.length) ost.push({id: 'vz', h: 'Skúšali vzorové ID', s: 'V7777 = PFA, V9999 = tipér', d: pl(vz.length), t: tab(vz, 'Vzor')});
  if (na.length) ost.push({id: 'na', h: 'Návštevníci, ktorí niečo robili', s: '', d: pl(na.length), t: tab(na, 'Odkaz')});
  if (nn.length) ost.push({id: 'nn', h: 'Len otvorili stránku a odišli', s: '', d: pl(nn.length), t: `<table class="ag"><thead><tr><th>Odkiaľ</th><th>Kedy</th><th class="r">Počet</th></tr></thead><tbody>${Object.values(ag).sort((x, y) => y.length - x.length).map(l => `<tr><td class="pl">${ico(l[0].dev)}<span>${E(l[0].m)}<small>${E(l[0].dev)}</small></span></td><td class="co">${l.map(v => `${dl(v.day)} ${v.hm}${v.p ? ` (odkaz ${E(promo(L, v.p))})` : ''}`).join(', ')}</td><td class="r n">${l.length}</td></tr>`).join('')}</tbody></table>`});
  return {a, b, naWebe, praca, strana, osoby, ost, nebol, tim: tim ? L[tim].m : TM};
}
const popis = (a, b) => rezim === 'den' ? `${DNI[dt(a).getUTCDay()]} ${dl(a)} ${dt(a).getUTCFullYear()}` : rezim === 'mesiac' ? `${MES[dt(a).getUTCMonth()]} ${dt(a).getUTCFullYear()}` : `${rozsah(a, b)} ${dt(b).getUTCFullYear()}`;
const MIESTO = '<p class="note">Mesto je odhad podľa internetového pripojenia, pri mobile často nepresný. Či vznikla zmluva, štatistika nevidí.</p>';
let pohl = location.hash === '#tim' ? 'tim' : 'stat';   // stat = štatistika webu, tim = tím
function kresli() {
  document.querySelector('.stw').classList.toggle('tim', pohl === 'tim'); document.querySelectorAll('#stH button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === pohl));
  const [a, b] = obdobie(), t = dnes(); document.querySelectorAll('#stR button').forEach(x => x.setAttribute('aria-pressed', x.dataset.r === rezim));
  $('stP').textContent = popis(a, b); $('stS').disabled = b >= t; $('stPr').disabled = a <= ZAC; $('stOd').value = iso(Math.max(a, ZAC)); $('stDo').value = iso(Math.min(b, t)); ['stOd', 'stDo'].forEach(i => { $(i).min = iso(ZAC); $(i).max = iso(t); });
  if (!DATA) return;
  // výber = kmeň v poradí podľa čísla: tučné PFA, tenké tipéri, pod každým jeho ľudia, neaktívni zošednutí, na konci tí bez nadriadeného
  const rad = f => DATA.l.filter(x => x.s !== 2 && f(x)).sort((x, y) => (x.k || 'Z').localeCompare(y.k || 'Z') || x.m.split(' ').pop().localeCompare(y.m.split(' ').pop(), 'sk'));
  const pol = (x, h = 0) => `<button type="button" role="option" tabindex="-1" data-k="${E(x.k)}" style="--h:${h}" class="${h ? 'po2 ' : ''}${x.r === 'tip' ? 'tp' : ''}" aria-selected="${!!x.s && x.k === tim}"${x.s ? '' : ' disabled'}><span>${E(x.m)}</span><small>${x.r === 'pfa' ? ((ma) => fot(ma, ma ? 'fotku dal' : 'fotku ešte nedal'))(!!(window.PORADCOVIA || {})[x.k]?.foto) : ''}${!x.k ? '' : x.s === 1 && (vlastne(x.k) || ((x.r === 'tip' || /\*$/.test(x.m)) && (window.PORADCOVIA || {})[x.k])) ? '<i class="zel" role="img" aria-label="linky nasadené"></i>' : '<i class="zel cer" role="img" aria-label="linky ešte nemá"></i>'}${E(x.k)}</small></button>`;
  const vet = (x, h = 0) => pol(x, h) + (x.k && x.k !== NASE ? rad(y => y.pod === x.k && y !== x).map(y => vet(y, h + 1)).join('') : ''), kor = x => x.k === NASE || x.pod === 'VSG' || x.pod === NASE, bez = TS ? [] : rad(x => !x.pod && x.k !== NASE);
  $('stTv').textContent = DATA.l.find(x => x.k && x.k === tim)?.m || (TS ? 'Celý tím' : 'Všetci');
  $('stTl').innerHTML = pol({k: '', m: TS ? 'Celý tím' : 'Všetci', s: 1}).replace('aria-selected="false"', `aria-selected="${!tim}"`) + '<div class="vyl" role="presentation"><b>PFA</b><b>= tučné písmo</b><b>PFA*</b><b>= v poistení ako tipér</b><span>tipér</span><span>= tenké biele písmo</span><em>čakateľ</em><em>= šedé písmo</em></div><div class="vyl l2" role="presentation"><span><i class="zel"></i>linky nasadené</span><span><i class="zel cer"></i>linky ešte nemá</span><span>' + fot(1) + 'fotku dal</span><span>' + fot(0) + 'fotku ešte nedal</span></div>' + rad(TS ? x => !DATA.l.some(y => y.k === x.pod) : kor).map(x => vet(x)).join('') + (bez.length ? '<p role="presentation">Tipéri, zatiaľ bez nadriadeného</p>' + bez.map(x => vet(x)).join('') : '');
  if (pohl === 'tim') { $('stO').innerHTML = prehlad().naWebe + strom(); return; }
  const P = prehlad(), kr = x => `<details class="dt" data-id="${x.id}"${otv.has(x.id) ? ' open' : ''}><summary><span><b>${x.h}</b><small>${x.s}</small></span><em>${x.d}</em></summary><div>${x.t}</div></details>`;
  $('stO').innerHTML = P.strana + `<section class="bx"><h2>Podrobne</h2>${[...P.osoby, ...P.ost].map(kr).join('') || '<p class="z">V tomto období nikto.</p>'}${P.nebol.length ? `<p class="note">Bez prihlásenia v tomto období: ${P.nebol.join(', ')}</p>` : ''}${MIESTO}</section>${P.praca}`;
  document.querySelectorAll('#stO details').forEach(d => d.addEventListener('toggle', () => otv[d.open ? 'add' : 'delete'](d.dataset.id)));
}
/* raz za deň: štatistika si znova vypýta kód z e-mailu (overuje server, tu sa nič neukladá) */
let denD = 0;
/* okno s kódom z e-mailu: kód odíde sám, človek opíše 6 číslic. Spoločné aj pre Môj tím (window.VSG_KOD). */
async function kodOkno(el, kam, dnu) {
  const okno = h => { el.innerHTML = `<div class="ovr okm"><h2>Potvrďte, že ste to vy</h2>${h}</div>`; }, P = async (a, b) => { try { return await (await fetch(a, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(b)})).json(); } catch (_) { return {t: 'Nepodarilo sa spojiť. Skúste to znova.'}; } };
  const posli = async znova => {
    okno('<p role="status">Posielame vám kód na e-mail…</p>'); const d = await P('/kod-posli', {znova}); if (!el.querySelector('.okm')) return;
    /* celý e-mail len vtedy, keď je u nás na webe verejný; inak skrátený od servera */
    const ve = (window.PORADCOVIA || {})[window.VSG_JA]?.email || '', cely = ve && d.na && ve.replace(/^(.{2}).*@/, '$1•••••@') === d.na ? ve : '', na = cely || d.na || '';
    if (d.cf) {
      okno(`<ol class="okk"><li>${cely ? 'Kliknite na tlačidlo, váš e-mail sa skopíruje:' : 'Kliknite na tlačidlo a napíšte svoj pracovný e-mail:'} <b class="okn"></b></li><li>${cely ? 'V ďalšom okne ho vložte do políčka „Email“ (Ctrl+V, na mobile podržte prst)' : 'V ďalšom okne ho zadajte do políčka „Email“'} a stlačte modré tlačidlo.</li><li>Opíšte kód, ktorý vám príde. Platí to 24 hodín.</li></ol><a class="ovm" href="/prihlasenie?kam=${kam}">${cely ? 'Skopírovať e-mail a pokračovať' : 'Pokračovať'}</a>`);
      el.querySelector('.okn').textContent = na;
      if (cely) el.querySelector('.ovm').onclick = async e => { e.preventDefault(); const h = e.currentTarget.href; try { await Promise.race([navigator.clipboard.writeText(cely), new Promise(r => setTimeout(r, 800))]); } catch (_) {} location.href = h; };
      return;
    }
    if (!d.ok) { okno('<p class="chy" role="alert"></p><button type="button" class="ovm">Skúsiť znova</button>'); el.querySelector('.chy').textContent = d.t || 'Skúste to znova.'; el.querySelector('.ovm').onclick = () => posli(true); return; }
    okno('<p>Zadajte kód z e-mailu, ktorý sme vám poslali na <b class="okn"></b></p><form><input inputmode="numeric" autocomplete="one-time-code" maxlength="7" aria-label="Kód z e-mailu, 6 číslic" placeholder="000000" required><button type="submit" class="ovm">Potvrdiť</button></form><p class="chy" role="alert"></p><p class="okz">Kód platí 10 minút, overenie 24 hodín. Neprišiel? Pozrite aj spam. <button type="button" class="lnk">Poslať nový kód</button></p>');
    el.querySelector('.okn').textContent = na; const i = el.querySelector('input'), c = el.querySelector('.chy'); let caka = false; i.focus({preventScroll: true}); el.querySelector('.lnk').onclick = () => posli(true);
    const over = async () => { const k = i.value.replace(/\D/g, ''); if (caka) return; if (k.length !== 6) { c.textContent = 'Zadajte 6 číslic z e-mailu.'; return; } caka = true; c.textContent = ''; const r = await P('/kod-over', {kod: k}); caka = false; if (r.ok) return dnu(); i.value = ''; c.textContent = r.t || 'Skúste to znova.'; i.focus(); };
    el.querySelector('form').onsubmit = e => { e.preventDefault(); over(); }; i.oninput = () => { if (i.value.replace(/\D/g, '').length === 6) over(); };
  };
  posli(false);
}
window.VSG_KOD = kodOkno;
function overDnes() {
  DATA = null; $('stPrn')?.remove(); $('stPdf').disabled = true;
  document.body.classList.add('neover'); kodOkno($('stO'), 'stat', nacitaj);
}
async function nacitaj(tichy) {
  const [a, b] = obdobie(), c = ++pocitam; if (!tichy) { DATA = null; $('stO').innerHTML = '<p class="cakaj" role="status">Načítavam…</p>'; $('stPdf').disabled = true; } kresli();
  try {
    const r = await fetch(`${TS ? `/tim-stat?ako=${encodeURIComponent(TS)}&` : '/statistika-data?'}od=${polnoc(a)}&do=${polnoc(b + 1)}`, {cache: 'no-store'}); if (c !== pocitam) return;
    if (r.status === 401) { overDnes(); return; }
    if (r.status === 403) { $('stO').innerHTML = '<p class="cakaj">Prihlásenie vypršalo. Prihláste sa, prosím, znova v Partnerskej zóne.</p>'; return; }
    if (!r.ok) throw 0; const d = await r.json(); if (c !== pocitam) return; document.body.classList.remove('neover'); DATA = d; denD = dnes(); if (tim && !DATA.l.some(x => x.k === tim)) tim = ''; $('stPdf').disabled = false; kresli();
  } catch (_) { if (c === pocitam && !tichy) { $('stO').innerHTML = '<p class="cakaj">Nepodarilo sa načítať údaje. <button type="button" class="lnk" id="stZ">Skúsiť znova</button></p>'; $('stZ').addEventListener('click', () => nacitaj()); } }
}
/* štruktúra na stránke: strom, kto je pod kým, s ID, promo kódom, stavom zmluvy a svetielkom webu */
const zmlu = z => /^v NBS|podpísan/.test(z) ? ['y', 'podpísaná'] : /Universal/i.test(z) ? ['y', 'v Universale'] : /podpis/.test(z) ? ['ora', 'čaká na podpis'] : z ? ['ora', z] : ['z', 'neuvedené'];
function strom() {
  const F = window.PORADCOVIA.vsg, L = Object.fromEntries(DATA.l.map(x => [x.k, x])), je = x => x.k && x.s !== 2, zor = l => l.sort((x, y) => (y.r === 'pfa') - (x.r === 'pfa') || x.k.localeCompare(y.k));
  const deti = k => zor(DATA.l.filter(x => je(x) && x.k !== k && x.k !== NASE && (k === 'VSG' ? x.pod === 'VSG' : x.pod === k)));
  const uzol = x => { const [c, t] = zmlu(x.z), pk = (window.PORADCOVIA[x.k] || {}).promo, v = vlastne(x.k) ? (pk.endsWith(x.k) ? pk : x.k + ' · ' + pk) : x.k, d = deti(x.k);
    return `<li><div class="uz ${x.r}${x.s ? '' : ' ck'}"><span><b>${E(x.m)}</b><small>${E(v)}${c === 'ora' ? ` · <em>${E(t)}</em>` : ''}</small></span><i class="zel${x.s ? '' : ' cer'}" role="img" aria-label="${x.s ? 'web zapnutý' : 'web vypnutý'}"></i></div>${d.length ? `<ul>${d.map(uzol).join('')}</ul>` : ''}</li>`; };
  const cely = !tim || tim === NASE || tim === NITRA, telo = cely ? `<li><div class="uz fi"><span><b>VSG – ÚVERY s.r.o.</b><small>${E(F.promo)}</small></span></div><ul>${(L[NASE] ? [L[NASE]] : []).concat(deti('VSG')).map(uzol).join('')}</ul></li>` : uzol(L[tim]);
  return `<section class="bx str"><h2>Štruktúra${cely ? ' firmy' : ': ' + E(L[tim].m)}</h2><p class="lgs"><span><i class="zel"></i>web zapnutý</span><span><i class="zel cer"></i>web vypnutý</span><span><b>PFA</b> tučné</span><span>tipér tenké</span></p><ul class="strm">${telo}</ul></section>`;
}
/* pavúk do PDF: celá štruktúra (alebo tím vybraného človeka) zľava doprava na jednu stranu; rozmery v mm */
function pavuk() {
  const deti = k => DATA.l.filter(x => x.k && x.s !== 2 && x.k !== NASE && x.k !== NITRA && x.k !== k && (k === 'VSG' ? x.pod === 'VSG' || x.pod === NASE || x.pod === NITRA : x.pod === k)).sort((x, y) => (y.r === 'pfa') - (x.r === 'pfa') || x.k.localeCompare(y.k));
  const uz = (x, h) => ({x, h, d: deti(x.k).map(y => uz(y, h + 1))}), Z = Object.fromEntries(DATA.l.map(x => [x.k, x])), cely = !tim || tim === NASE || tim === NITRA;
  const kor = cely ? deti('VSG').map(x => uz(x, 0)) : [uz(Z[tim], 0)]; let n = 0, hl = 0; const poz = u => { hl = Math.max(hl, u.h); u.d.forEach(poz); u.y = u.d.length ? (u.d[0].y + u.d[u.d.length - 1].y) / 2 : n++; }; kor.forEach(poz);
  const vr = cely ? 11 : 1, R = Math.min(7, (236 - vr) / n), V = Math.min(4.6, R * .84), X = h => 5 + h * 44.4, S = 39.5, Y = u => vr + u.y * R + R / 2, o = [], cr = [];
  const box = (x, y, m, k, t) => `<g class="${t}"><rect x="${x}" y="${y - V / 2}" width="${S}" height="${V}" rx="1"/><text x="${x + 1.6}" y="${y + .95}">${E(m)}</text><text class="kd" x="${x + S - 1.4}" y="${y + .95}" text-anchor="end">${E(k)}</text></g>`, tr = x => x.r === 'pfa' ? (x.s ? 'pf' : 'pf ck') : x.s ? 'ti' : 'ti ck';
  const kr = u => { o.push(box(X(u.h), Y(u), u.x.m, u.x.k, tr(u.x))); if (u.d.length) { const a = X(u.h) + S, m = a + 2.45; cr.push(`M${a} ${Y(u)}H${m}M${m} ${Y(u.d[0])}V${Y(u.d[u.d.length - 1])}`); u.d.forEach(d => { cr.push(`M${m} ${Y(d)}H${X(d.h)}`); kr(d); }); } }; kor.forEach(kr);
  if (cely) { const y = 3; [[NASE, Z[NASE]], [NITRA, Z[NITRA]], ['P3659', {m: 'VSG – ÚVERY s.r.o.', r: 'pfa', s: 1}]].forEach(([k, x], i) => { if (x) o.push(box(X(i), y, x.m, k, k === 'P3659' ? 'fi' : tr(x))); if (i) cr.push(`M${X(i - 1) + S} ${y}H${X(i)}`); });
    cr.push(`M${X(2) + S / 2} ${y}V8.2H1.5V${Y(kor[kor.length - 1])}`); kor.forEach(u => cr.push(`M1.5 ${Y(u)}H5`)); }
  return `<div class="pb pav"><h2 class="big">Štruktúra${cely ? ' firmy' : ': ' + E(Z[tim].m)}</h2><p class="lg"><i class="pf"></i>PFA<i class="pf ck"></i>PFA, čaká<i class="ti"></i>tipér<i class="ti ck"></i>tipér, čaká${DATA.l.some(x => /\*$/.test(x.m)) ? '<span style="white-space:nowrap;margin-left:4mm">* PFA, v poistení tipér</span>' : ''}</p><svg viewBox="0 0 180 ${vr + n * R + 1}" style="width:180mm;height:${vr + n * R + 1}mm"><path d="${cr.join('')}"/>${o.join('')}</svg></div>`;
}
function pdf() {
  const P = prehlad(), t = dnes(), n = new Date(Date.now() + ofs(Date.now())).toISOString().slice(11, 16), logo = (document.querySelector('.lgsvg')?.outerHTML || '');
  $('stPrn')?.remove(); const r = document.createElement('div'); r.id = 'stPrn'; const cast = (x, i, a) => `<section class="b${a === P.osoby ? ' os-b' : ''}"><div class="h"><h3>${x.h}</h3><span>${x.s}</span></div>${x.t}</section>`;
  r.innerHTML = `<header>${logo}<div><h1>Návštevnosť webu</h1><p>${rozsah(P.a, P.b)} ${dt(P.b).getUTCFullYear()}${P.b === t ? ', do ' + n : ''}${P.tim ? ' · ' + E(P.tim) : ''}</p></div></header><main>${P.strana}${P.praca}${P.osoby.length || P.nebol.length ? `<div class="pb"><h2 class="big">Podrobne: poradcovia</h2>${P.osoby.map(cast).join('')}${P.nebol.length ? `<section class="b"><h3>Bez prihlásenia v tomto období</h3><p>${P.nebol.join(' · ')}</p></section>` : ''}</div>` : ''}${P.ost.length ? `<div class="pb"><h2 class="big">Podrobne: návštevníci</h2>${P.ost.map(cast).join('')}${MIESTO}</div>` : ''}</main>`;
  if (pohl === 'tim') r.innerHTML = `<header>${logo}<div><h1>Tím</h1><p>${dl(t)} ${dt(t).getUTCFullYear()}${P.tim ? ' · ' + E(P.tim) : ''}</p></div></header><main>${P.naWebe}${pavuk()}</main>`;
  document.body.appendChild(r); const st = document.title; document.title = pohl === 'tim' ? `VSG-tim-${iso(t)}` : `VSG-statistika-${iso(P.a)}${P.a === P.b ? '' : '_' + iso(P.b)}`; window.VSG?.stat?.('pdf', 'statistika');
  if (TS) r.insertAdjacentHTML('beforeend', '<style>@media print{@page{size:A4 portrait;margin:11mm 0 10mm}@page:first{margin-top:0}}</style>');   // Môj tím má inak PDF na šírku
  addEventListener('afterprint', () => { document.title = st; }, {once: true}); setTimeout(() => window.print(), 80);
}
/* štatistika len pre práve prihláseného: po odhlásení (aj v inom okne alebo cez tlačidlo Späť) hneď zmizne a prihlásenie sa zruší aj na serveri */
let von = false;
const prihl = () => { try { return !!window.VSG_JA && localStorage.getItem('vsgPoradca') === window.VSG_JA; } catch (_) { return false; } };
const straz = () => { if (von) return false; if (prihl()) return true; von = true; pocitam++; DATA = null; $('stO').textContent = ''; $('stPrn')?.remove(); const w = document.querySelector('.stw'); if (w) w.hidden = true;
  Promise.race([fetch('/odhlasenie', {method: 'POST', keepalive: true}).catch(() => {}), new Promise(r => setTimeout(r, 3000))]).then(() => location.replace('poistenie.html')); return false; };
['pageshow', 'focus', 'storage'].forEach(e => addEventListener(e, straz)); document.addEventListener('visibilitychange', straz);
document.addEventListener('click', () => setTimeout(straz, 0));
const posun = s => { const [a, b] = obdobie(); if (rezim === 'vlastne') { const n = b - a + 1; vod = Math.max(ZAC, Math.min(a + s * n, dnes() - n + 1)); vdo = Math.min(vod + n - 1, dnes()); return nacitaj(); } kon = rezim === 'den' ? kon + s : rezim === 'tyzden' ? kon + 7 * s : s < 0 ? a - 1 : b + 28; if (rezim === 'mesiac' && s > 0) { const x = dt(a); kon = Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 1) / D; } kon = Math.max(ZAC, Math.min(kon, dnes())); nacitaj(); };
document.querySelectorAll('#stR button').forEach(x => x.addEventListener('click', () => { if (rezim === x.dataset.r) return; rezim = x.dataset.r; kon = dnes(); nacitaj(); }));
document.querySelectorAll('#stH button').forEach(x => x.addEventListener('click', () => { if (x.dataset.v === 'tim' && window.VSG_TIM) { location.href = 'tim.html'; return; } if (pohl === x.dataset.v) return; pohl = x.dataset.v; history.replaceState(null, '', location.pathname + location.search + (pohl === 'tim' ? '#tim' : '')); vyb(false); kresli(); }));
$('stPr').addEventListener('click', () => posun(-1)); $('stS').addEventListener('click', () => posun(1)); $('stPdf').addEventListener('click', pdf);
// výber človeka: vlastný zoznam vo farbe stránky
const vyb = (o, f) => { const l = $('stTl'); l.hidden = !o; $('stT').setAttribute('aria-expanded', o); if (o) (l.querySelector('[aria-selected=true]') || l.querySelector('button'))?.focus(); else if (f) $('stT').focus(); };
$('stT').addEventListener('click', () => vyb($('stTl').hidden));
$('stTl').addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; tim = x.dataset.k; vyb(false, true); kresli(); });
$('stTl').addEventListener('keydown', e => { const l = [...$('stTl').querySelectorAll('button:not(:disabled)')], i = l.indexOf(document.activeElement), n = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1}; if (e.key in n) { e.preventDefault(); l[n[e.key]]?.focus(); } else if (e.key === 'Escape' || e.key === 'Tab') vyb(false, true); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.vyb')) vyb(false); });
const vlast = kt => { let a = zIso($('stOd').value), b = zIso($('stDo').value); if (!(a >= ZAC - 4e4) || !(b >= ZAC - 4e4)) return; const t = dnes(); a = Math.max(ZAC, Math.min(a, t)); b = Math.max(ZAC, Math.min(b, t)); if (a > b) kt === 'a' ? b = a : a = b; if (b - a > 61) kt === 'a' ? b = a + 61 : a = b - 61; vod = a; vdo = b; rezim = 'vlastne'; nacitaj(); };
$('stOd').addEventListener('change', () => vlast('a')); $('stDo').addEventListener('change', () => vlast('b'));
vod = Math.max(ZAC, vod);
if ($('tmSt')) window.VSG_STT = {ukaz(id, meno) { if (TS === id && DATA) return nacitaj(true); TS = id; TM = meno; tim = ''; otv.clear(); nacitaj(); }, zmaz() { pocitam++; TS = null; DATA = null; $('stO').textContent = ''; $('stPrn')?.remove(); }}; else nacitaj();
const obnov = () => { if ($('tmSt') && ($('tmSt').hidden || !TS)) return; if (DATA && denD !== dnes()) { nacitaj(); return; } if (document.visibilityState === 'visible' && DATA && obdobie()[1] === dnes()) nacitaj(true); }; setInterval(obnov, 120000); document.addEventListener('visibilitychange', obnov);
})();
