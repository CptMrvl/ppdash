// Relais de cotations pour le tableau de bord Portfolio Performance (Cloudflare Worker).
// Il reçoit une liste de symboles Yahoo Finance et renvoie les cours de clôture des 3 derniers mois.
// Il ne reçoit aucun montant, aucune quantité, aucun nom de compte, et ne conserve rien (aucun journal, aucun stockage).
//
// À RÉGLER : l'adresse de ton app, pour que seul ton tableau de bord puisse utiliser ce relais.
const ALLOWED_ORIGINS = ['https://VOTRE-IDENTIFIANT.github.io'];

const MAX_SYMBOLS = 60;
const SYMBOL = /^[A-Za-z0-9.\-=^]{1,24}$/;

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = { 'Access-Control-Allow-Origin': allowed ? origin : 'null', 'Access-Control-Allow-Methods': 'GET', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    if (request.method === 'OPTIONS') return new Response(null, { status: allowed ? 204 : 403, headers: cors });
    if (!allowed) return new Response('Origin not allowed', { status: 403, headers: cors });
    const url = new URL(request.url);
    const symbols = [...new Set((url.searchParams.get('s') || '').split(',').map((x) => x.trim()).filter((x) => SYMBOL.test(x)))].slice(0, MAX_SYMBOLS);
    if (!symbols.length) return new Response('{}', { headers: { ...cors, 'Content-Type': 'application/json' } });
    const out = {};
    await Promise.all(symbols.map(async (s) => {
      try {
        const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?range=3mo&interval=1d`, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' } });
        if (!r.ok) { out[s] = { error: r.status }; return; }
        const j = await r.json(), res = j && j.chart && j.chart.result && j.chart.result[0];
        if (!res) { out[s] = { error: 'empty' }; return; }
        const ts = res.timestamp || [], cl = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
        const pts = []; for (let i = 0; i < ts.length; i++) if (typeof cl[i] === 'number' && cl[i] > 0) pts.push([Math.floor(ts[i] / 86400), cl[i]]);
        const m = res.meta || {};
        if (typeof m.regularMarketPrice === 'number' && m.regularMarketTime) pts.push([Math.floor(m.regularMarketTime / 86400), m.regularMarketPrice]);
        out[s] = { cur: m.currency || '', pts };
      } catch (e) { out[s] = { error: 'fetch' }; }
    }));
    return new Response(JSON.stringify(out), { headers: { ...cors, 'Content-Type': 'application/json' } });
  },
};
