// VSG online – anonymné počítadlo udalostí (bez IP adries a osobných údajov)
const OK = ['https://vsgonline.pages.dev', 'https://rasto1973-34.github.io', 'https://vsgonline.sk', 'https://www.vsgonline.sk'];
const c = (s, n) => String(s ?? '').replace(/[^\w .:/#?=&\-áäčďéíĺľňóôŕšťúýžÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ]/g, '').slice(0, n);
export default {
  async fetch(req, env) {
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
    return new Response(null, { status: 204, headers: cors });
  }
};
