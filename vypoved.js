/* Výpoveď PZP – vzor listu. Nič sa neodosiela ani neukladá: údaje sú len v tomto okne prehliadača. */
{
const $ = id => document.getElementById(id), esc = VSG.esc;

/* poisťovne – adresa pre písomnú korešpondenciu (overené z oficiálnych webov, pozri zdroj pri každej) */
const P = window.VP_POIST || [];

/* dôvody výpovede podľa zákona – texty a lehoty overené (pozri VP_DOVODY v vypoved-data.js) */
const D = window.VP_DOVODY || [];

const fmtD = d => d ? d.toLocaleDateString('sk-SK', {day: 'numeric', month: 'numeric', year: 'numeric'}) : '';
const parseD = v => { if (!v) return null; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const today = new Date(); $('vpD').value = today.toISOString().slice(0, 10);

/* výber poisťovne ako na Poistnej udalosti: na mobile kolotoč so šípkami, na webe všetky naraz */
let pSel = -1;
const one = P.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(p.k || p.n)}</button>`).join('');
const loop = () => matchMedia('(max-width:860px)').matches;
$('vpW').innerHTML = loop() ? `<span class="pu2-set" aria-hidden="true">${one}</span><span class="pu2-set">${one}</span><span class="pu2-set" aria-hidden="true">${one}</span>` : `<span class="pu2-set">${one}</span>`;
const setW = () => $('vpW').querySelector('.pu2-set').offsetWidth;
const wrap = () => { if (!loop()) return; const w = $('vpW'), sw = setW(); if (!sw) return;
  if (w.scrollLeft < sw * .5) w.scrollLeft += sw; else if (w.scrollLeft > sw * 1.5) w.scrollLeft -= sw; };
const center = (i, smooth) => { const b = $('vpW').querySelectorAll('.pu2-set')[loop() ? 1 : 0]?.querySelector(`[data-i="${i}"]`);
  if (b) { const w = $('vpW'); w.scrollTo({left: b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto'}); } };
const pick = i => { pSel = i; $('vpW').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); center(i, true); draw(); };
$('vpW').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
const arr = () => { const w = $('vpW'), on = loop() && w.scrollWidth > w.clientWidth + 6;
  $('vpAl').hidden = $('vpAr').hidden = !on; w.classList.toggle('fl', on); w.classList.toggle('fr', on); };
let wt; $('vpW').addEventListener('scroll', () => { clearTimeout(wt); wt = setTimeout(wrap, 120); }, {passive: true}); addEventListener('resize', arr);
$('vpAl').addEventListener('click', () => $('vpW').scrollBy({left: -$('vpW').clientWidth * .7, behavior: 'smooth'}));
$('vpAr').addEventListener('click', () => $('vpW').scrollBy({left: $('vpW').clientWidth * .7, behavior: 'smooth'}));
setTimeout(() => { center(0, false); arr(); }, 300);
$('vpR').innerHTML = D.map((d, i) => `<label class="vp-o"><input type="radio" name="vpR" value="${i}"${i ? '' : ' checked'}><span><b>${esc(d.t)}</b><small>${esc(d.s)}</small></span></label>`).join('');

const reason = () => D[+(document.querySelector('input[name=vpR]:checked')?.value || 0)];
const extra = () => {   // doplňujúce pole podľa dôvodu (napr. výročie zmluvy, dátum predaja)
  const d = reason(); $('vpX').innerHTML = d && d.f ? `<label for="vpXv">${esc(d.f.l)}</label><input id="vpXv" class="vp-in" type="date">` : '';
  $('vpXv')?.addEventListener('input', draw);
};

function draw(){
  const p = P[pSel], d = reason(), v = id => ($(id)?.value || '').trim();
  const x = parseD(v('vpXv')), dt = parseD(v('vpD')) || today;
  const ph = (val, hint) => val ? esc(val) : `<span class="vp-ph">${esc(hint)}</span>`;
  /* lehota – len informatívne pod formulárom */
  const tip = d && d.tip && x ? d.tip(x, fmtD) : '';
  $('vpT').hidden = !tip; $('vpT').innerHTML = tip;
  const body = d ? d.text({ecv: v('vpE').toUpperCase(), x: fmtD(x)}) : '';
  $('vpL').innerHTML = `
    <div class="vl-od">${ph(v('vpN'), 'Meno a priezvisko')}<br>${ph(v('vpA'), 'Ulica a číslo')}<br>${ph(v('vpS'), 'PSČ')} ${ph(v('vpC'), 'Obec')}</div>
    <div class="vl-pre">${p ? [(p.l || [p.n])[0].replace(/,$/, '')].concat(p.a).map(esc).join('<br>') : '<span class="vp-ph">Poisťovňa a jej adresa</span>'}</div>
    <p class="vl-dt">${ph(v('vpC'), 'Obec')}, ${fmtD(dt)}</p>
    <h3 class="vl-h">Vec: ${d && d.t.startsWith("Predaj") ? "Oznámenie o zániku poistenia" : "Výpoveď poistnej zmluvy"} č. ${ph(v("vpZ"), "číslo zmluvy")} – povinné zmluvné poistenie</h3>
    <p>Dobrý deň,</p>
    <p>${body.replace(/\{ecv\}/g, ph(v('vpE').toUpperCase(), 'EČV'))}</p>
    <p>Prosím o písomné potvrdenie zániku poistenia a o vrátenie prípadného nespotrebovaného poistného.</p>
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
$('vpF').addEventListener('input', draw);
$('vpR').addEventListener('change', () => { extra(); draw(); });
extra(); draw();
}
