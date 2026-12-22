// Récupère les cours de clôture (3 derniers mois) sur Yahoo Finance pour les symboles du secret PP_SYMBOLS,
// et les écrit chiffrés dans data/quotes.enc. La clé dérive de la liste de symboles elle-même :
// le fichier publié ne révèle ni la liste ni les cours à qui ne la connaît pas déjà.
import { webcrypto as crypto } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';

const list = (process.env.PP_SYMBOLS || '').split(/[\s,;]+/).map((s) => s.trim()).filter((s) => /^[A-Za-z0-9.\-=^]{1,24}$/.test(s));
const symbols = [...new Set(list)].sort();
if (!symbols.length) { console.log('PP_SYMBOLS vide : rien à faire'); process.exit(0); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(s) {
  for (let k = 0; k < 3; k++) {
    try {
      const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?range=3mo&interval=1d`, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' } });
      if (r.status === 429 || r.status >= 500) { await sleep(2000 * (k + 1)); continue; }
      if (!r.ok) return { error: r.status };
      const res = (await r.json())?.chart?.result?.[0]; if (!res) return { error: 'empty' };
      const ts = res.timestamp || [], cl = res.indicators?.quote?.[0]?.close || [], pts = [];
      for (let i = 0; i < ts.length; i++) if (typeof cl[i] === 'number' && cl[i] > 0) pts.push([Math.floor(ts[i] / 86400), +cl[i].toFixed(6)]);
      const m = res.meta || {}; if (typeof m.regularMarketPrice === 'number' && m.regularMarketTime) pts.push([Math.floor(m.regularMarketTime / 86400), m.regularMarketPrice]);
      return { cur: m.currency || '', pts };
    } catch (e) { await sleep(1500); }
  }
  return { error: 'fetch' };
}
const q = {}; for (const s of symbols) { q[s] = await get(s); await sleep(300); }
const ok = Object.values(q).filter((x) => !x.error).length;
console.log(`${ok} symbole(s) sur ${symbols.length} avec des cours`); // on n'affiche pas la liste : les journaux d'un dépôt public sont publics

const enc = new TextEncoder(), b64 = (u) => Buffer.from(u).toString('base64');
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', enc.encode(symbols.join(',')), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ at: Date.now(), q }))));
mkdirSync('data', { recursive: true });
writeFileSync('data/quotes.enc', JSON.stringify({ v: 1, s: b64(salt), i: b64(iv), c: b64(ct) }));
