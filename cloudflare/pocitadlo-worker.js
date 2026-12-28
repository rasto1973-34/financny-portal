// STARÉ počítadlo (worker vsg-stat): od 28. 12. 2026 beží priamo na vsgonline.pages.dev/api/udalost (súkromný repozitár, cloudflare-test/worker.js). Toto ostáva len pre stránky otvorené z vyrovnávacej pamäte.
// VSG online – anonymné počítadlo udalostí (bez IP adries a osobných údajov)
const OK = ['https://vsgonline.pages.dev', 'https://rasto1973-34.github.io', 'https://vsgonline.sk', 'https://www.vsgonline.sk'];
const AUTO = new Set(['Council Bluffs', 'Columbus', 'San Francisco']);
const c = (s, n) => String(s ?? '').replace(/[^\w .:/#?=&\-áäčďéíĺľňóôŕšťúýžÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ]/g, '').slice(0, n);
export default {
  async fetch(req, env, ctx) {
    const o = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': OK.includes(o) ? o : OK[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST' || !OK.includes(o)) return new Response('ok', { headers: cors });
    let d = {}; try { d = JSON.parse((await req.text()).slice(0, 2000)); } catch (_) {}
    const cf = req.cf || {};
    const ua = req.headers.get('User-Agent') || '';
    const dev = /Mobi|Android|iPhone/i.test(ua) ? 'mobil' : /iPad|Tablet/i.test(ua) ? 'tablet' : 'pc';
    // blobs: udalosť, kód (prihlásený), rola, stránka, detail, kód z odkazu, odkiaľ prišiel, štát, kraj, mesto, zariadenie, farebná paleta, ako bol odkaz poslaný (wa/em/kp + m/p)
    env.STAT.writeDataPoint({
      indexes: [c(d.e, 32) || 'x'],
      blobs: [c(d.e, 32), c(d.k, 12), c(d.r, 12), c(d.pg, 40), c(d.x, 80), c(d.p, 12), c(d.ref, 60),
              c(cf.country, 4), c(cf.region, 40), c(cf.city, 40), dev, c(d.f, 24), c(d.z, 8)],
      doubles: [1]
    });
    // to isté do databázy pre stránku Štatistika (automatické kontroly z dátových centier nie; najviac 5000 udalostí za deň, aby zápis nevyčerpal limit účtu)
    if (env.DB && !AUTO.has(cf.city)) ctx.waitUntil((async () => {
      const t = Date.now(), r = await env.DB.prepare('INSERT INTO udalosti_dni (den, n) VALUES (?1, 1) ON CONFLICT(den) DO UPDATE SET n = n + 1 WHERE n < 5000').bind(Math.floor(t / 864e5)).run();
      if (r.meta.changes) await env.DB.prepare('INSERT INTO udalosti (cas, e, k, pg, x, p, m, dev) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(Math.floor(t / 1000), c(d.e, 32), c(d.k, 12), c(d.pg, 40), c(d.x, 80), c(d.p, 12), c(cf.city, 40), dev).run();
    })().catch(() => {}));
    return new Response(null, { status: 204, headers: cors });
  }
};
