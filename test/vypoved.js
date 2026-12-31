/* Výpoveď poistenia (PZP, havarijné, majetok, zodpovednosť, životné, iné) – vzor listu. Nič sa neodosiela ani neukladá: údaje sú len v tomto okne prehliadača. */
{
const $ = id => document.getElementById(id), esc = VSG.esc;

/* poisťovne – adresa pre písomnú korešpondenciu (overené z oficiálnych webov, pozri zdroj pri každej) */
const P = window.VP_POIST || [];

/* druh poistenia určuje dôvody, polia aj text listu (vypoved-data.js); odkaz vypoved.html#zivotne otvorí rovno daný druh, bez neho klient najprv ťukne na piktogram */
const DR = window.VP_DRUHY || {}, VR = window.VP_R || {};
let kSel = DR[location.hash.slice(1)] ? location.hash.slice(1) : '', D = (DR[kSel] || DR.pzp).r.map(k => VR[k]);
$('vpK').innerHTML = Object.keys(DR).map(k => `<button type="button" data-k="${k}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${DR[k].i}</svg><b>${esc(DR[k].k)}</b></button>`).join('');

const fmtD = d => d ? d.toLocaleDateString('sk-SK', {day: 'numeric', month: 'numeric', year: 'numeric'}) : '';
const parseD = v => { if (!v) return null; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const today = new Date(); $('vpD').value = today.toISOString().slice(0, 10);

/* výber poisťovne ako na Poistnej udalosti: na mobile kolotoč so šípkami, na webe všetky naraz */
let pSel = -1;
const ina = `<button type="button" data-i="${P.length}" aria-pressed="false">Iná poisťovňa</button>`;
const one = P.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(p.k || p.n)}</button>`).join('') + ina;
const loop = () => matchMedia('(max-width:860px)').matches;
$('vpW').innerHTML = loop() ? `<span class="pu2-set" aria-hidden="true">${one}</span><span class="pu2-set">${one}</span><span class="pu2-set" aria-hidden="true">${one}</span>` : `<span class="pu2-set">${one}</span>`;
const setW = () => $('vpW').querySelector('.pu2-set').offsetWidth;
const wrap = () => { if (!loop()) return; const w = $('vpW'), sw = setW(); if (!sw) return;
  if (w.scrollLeft < sw * .5) w.scrollLeft += sw; else if (w.scrollLeft > sw * 1.5) w.scrollLeft -= sw; };
const center = (i, smooth) => { const b = $('vpW').querySelectorAll('.pu2-set')[loop() ? 1 : 0]?.querySelector(`[data-i="${i}"]`);
  if (b) { const w = $('vpW'); w.scrollTo({left: b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto'}); } };
const pick = i => { pSel = i; $('vpW').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); $('vpIp').hidden = i !== P.length; center(i, true); draw(); };
$('vpW').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
const arr = () => { const w = $('vpW'), on = loop() && w.scrollWidth > w.clientWidth + 6;
  $('vpAl').hidden = $('vpAr').hidden = !on; w.classList.toggle('fl', on); w.classList.toggle('fr', on); };
let wt; $('vpW').addEventListener('scroll', () => { clearTimeout(wt); wt = setTimeout(wrap, 120); }, {passive: true}); addEventListener('resize', arr);
$('vpAl').addEventListener('click', () => $('vpW').scrollBy({left: -$('vpW').clientWidth * .7, behavior: 'smooth'}));
$('vpAr').addEventListener('click', () => $('vpW').scrollBy({left: $('vpW').clientWidth * .7, behavior: 'smooth'}));
setTimeout(() => { center(0, false); arr(); }, 300);
const dovody = () => $('vpR').innerHTML = D.map((d, i) => `<label class="vp-o"><input type="radio" name="vpR" value="${i}"${i ? '' : ' checked'}><span><b>${esc(d.t)}</b><small>${esc(d.s)}</small></span></label>`).join('');

const druh = k => { kSel = k; $('vpA0').classList.remove('nic'); const d = DR[k]; D = d.r.map(x => VR[x]);
  $('vpK').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  $('vpEw').hidden = !d.ecv; $('vpMw').hidden = !d.adr; $('vpNz').hidden = !d.naz; $('vpU').hidden = !d.u; $('vpU').innerHTML = d.u || '';
  const oso = /^(zivotne|ine)$/.test(k); $('vpW').querySelectorAll('button').forEach(b => { b.hidden = !oso && !!P[+b.dataset.i]?.zo; });
  if (!oso && P[pSel]?.zo) { pSel = -1; $('vpW').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); }
  dovody(); extra(); draw(); };
$('vpK').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.k === kSel) return; const prvy = !kSel; druh(b.dataset.k); history.replaceState(null, '', location.pathname + location.search + '#' + kSel); arr();
  if (prvy) center(0, false);
  if (loop()) $('vpZv').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
addEventListener('hashchange', () => { const k = location.hash.slice(1); if (DR[k] && k !== kSel) druh(k); });

const reason = () => D[+(document.querySelector('input[name=vpR]:checked')?.value || 0)];
const extra = () => {   // doplňujúce pole podľa dôvodu (napr. výročie zmluvy, dátum predaja)
  const d = reason(); $('vpX').innerHTML = d && d.f ? `<label for="vpXv">${esc(d.f.l)}</label><input id="vpXv" class="vp-in" type="date">` : '';
  $('vpXv')?.addEventListener('input', draw);
};

const v0 = id => ($(id)?.value || '').trim();
function draw(){
  const p = pSel === P.length ? {n: v0('vpIn'), a: v0('vpIa').split(/,\s*/).filter(Boolean), i: 1} : P[pSel], q = DR[kSel], d = reason(), v = id => ($(id)?.value || '').trim();
  const x = parseD(v('vpXv')), dt = parseD(v('vpD')) || today;
  const ph = (val, hint) => val ? esc(val) : `<span class="vp-ph">${esc(hint)}</span>`;
  /* lehota – len informatívne pod formulárom */
  const tip = d && d.tip && x ? d.tip(x, fmtD) : '';
  $('vpT').hidden = !tip; $('vpT').innerHTML = tip;
  const naz = ph(v('vpNa'), 'názov poistenia'), adr = v('vpM') ? ' na adrese ' + esc(v('vpM')) : '';
  const body = d.text({x: fmtD(x)}).replace('{co}', q.co).replace('{naz}', () => naz).replace('{adr}', () => adr).replace('{ecv}', () => ph(v('vpE').toUpperCase(), 'EČV'));
  $('vpL').innerHTML = `
    <div class="vl-od">${ph(v('vpN'), 'Meno a priezvisko')}<br>${ph(v('vpA'), 'Ulica a číslo')}<br>${ph(v('vpS'), 'PSČ')} ${ph(v('vpC'), 'Obec')}</div>
    <div class="vl-pre">${p?.i ? ph(p.n, 'Názov poisťovne') + '<br>' + (p.a.length ? p.a.map(esc).join('<br>') : ph('', 'Adresa poisťovne')) : p ? [(p.l || [p.n])[0].replace(/,$/, '')].concat(p.a).map(esc).join('<br>') : '<span class="vp-ph">Poisťovňa a jej adresa</span>'}</div>
    <p class="vl-dt">${ph(v('vpC'), 'Obec')}, ${fmtD(dt)}</p>
    <h3 class="vl-h">Vec: ${d.vec || 'Výpoveď poistnej zmluvy'} č. ${ph(v("vpZ"), "číslo zmluvy")} – ${q.h === '{naz}' ? naz : q.h}</h3>
    <p>Dobrý deň,</p>
    <p>${body}</p>
    <p>${d.z || (d.vec ? '' : q.z) || 'Prosím o písomné potvrdenie zániku poistenia a o vrátenie prípadného nespotrebovaného poistného.'}</p>
    <p class="vl-pod">S pozdravom</p>
    <p class="vl-sig">.......................................<br>${ph(v('vpN'), 'Meno a priezvisko')}</p>`;
}

/* PDF: rovnaký mechanizmus ako pri kalkulačkách – samostatná tlačová zostava, potom tlač */
$('vpG').addEventListener('click', () => {
  document.getElementById('prr')?.remove();
  const r = document.createElement('div'); r.id = 'prr'; r.className = 'prr-l'; r.innerHTML = $('vpL').innerHTML;
  r.querySelectorAll('.vp-ph').forEach(s => s.replaceWith('……………………'));
  document.body.appendChild(r); document.documentElement.classList.add('prn');
  setTimeout(() => window.print(), 60);
});
addEventListener('afterprint', () => { document.getElementById('prr')?.remove(); document.documentElement.classList.remove('prn'); });

/* PSČ v tvare 971 01; miesto podpisu = obec z adresy (nepýtame sa dvakrát) */
let cMan = false;   // obec napísaná alebo vybraná ručne – PSČ ju už nemení
const obce = () => { const d = $('vpS').value.replace(/\D/g, ''); return d.length === 5 ? (window.VP_PSC || {})[d] || [] : []; };
const ponuka = () => { const L = obce(), o = $('vpO');
  o.hidden = L.length < 2; o.innerHTML = L.length > 1 ? '<span>Pod týmto PSČ:</span>' + L.map(n => `<button type="button"${n === $('vpC').value ? ' aria-pressed="true"' : ''}>${esc(n)}</button>`).join('') : ''; };
$('vpS').addEventListener('input', () => { const d = $('vpS').value.replace(/\D/g, '').slice(0, 5); $('vpS').value = d.length > 3 ? d.slice(0, 3) + ' ' + d.slice(3) : d;
  const L = obce(); if (L.length && !cMan) $('vpC').value = L[0]; ponuka(); draw(); });
$('vpC').addEventListener('input', () => { cMan = !!$('vpC').value.trim(); ponuka(); });
$('vpO').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('vpC').value = b.textContent; cMan = true; ponuka(); draw(); });
$('vpA0').addEventListener('input', draw);
$('vpR').addEventListener('change', () => { extra(); draw(); });
/* Poslať klientovi: poradca výpoveď vyplní a pošle odkaz cez WhatsApp. Údaje sú iba v odkaze za znakom #, nikde na serveri; stránka ich pri otvorení z adresy vymaže (vypoved.html) */
const POLIA = {n: 'vpN', a: 'vpA', s: 'vpS', c: 'vpC', z: 'vpZ', e: 'vpE', m: 'vpM', t: 'vpNa', i: 'vpIn', j: 'vpIa', x: 'vpXv'};
const zabal = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const rozbal = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const odkaz = () => { const o = {}; for (const k in POLIA) { const e = $(POLIA[k]); if (e && e.value.trim() && !e.closest('[hidden]')) o[k] = e.value.trim(); }
  if (pSel >= 0) o.p = pSel === P.length ? '-' : P[pSel].k; o.r = DR[kSel].r[+(document.querySelector('input[name=vpR]:checked')?.value || 0)];
  return new URL('vypoved.html' + (VSG.slug ? '?p=' + encodeURIComponent(VSG.slug) : '') + '#' + kSel + '&d=' + zabal(o), location.href).href; };
const wa = $('vpWa'); wa.hidden = !VSG.isMe;
const waSet = () => { const ty = VSG.isTip, co = reason().vec ? 'pripravený list pre poisťovňu' : 'pripravenú výpoveď poistenia';
  wa.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent((ty ? 'Ahoj,\n\nposielam ti ' : 'Dobrý deň,\n\nposielam vám ') + co + '. ' + (ty ? 'Skontroluj údaje, stiahni si PDF, podpíš ho a pošli poisťovni:' : 'Skontrolujte údaje, stiahnite si PDF, podpíšte ho a pošlite poisťovni:') + '\n' + odkaz() + (ty ? '' : '\n\nAk budete mať otázky, kľudne mi odpíšte.')); };
['pointerdown', 'focus', 'click'].forEach(e => wa.addEventListener(e, waSet));
if (kSel) druh(kSel);
if (window.VP_D && kSel) try { const o = rozbal(window.VP_D), set = (k, v) => { const e = $(POLIA[k]); if (e && typeof v === 'string') e.value = v.slice(0, 120); };
  delete window.VP_D; for (const k in POLIA) if (k !== 'x') set(k, o[k]); cMan = !!o.c;
  const ri = DR[kSel].r.indexOf(o.r); if (ri > 0) { document.querySelectorAll('input[name=vpR]')[ri].checked = true; extra(); } set('x', o.x);
  const pi = o.p === '-' ? P.length : P.findIndex(p => p.k === o.p); if (pi >= 0) pick(pi); draw();
  $('vpPr').hidden = false; setTimeout(() => $('vpPr').closest('section').scrollIntoView({block: 'start'}), 450);
} catch (_) {}
}
