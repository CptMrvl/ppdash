// Cours en direct. Trois sources, aucune ne reçoit de montant ni de quantité :
// 1. fichier public commun (data/public-quotes.json, sur le site de l'app) : téléchargé en entier, tri local -> rien n'est envoyé ;
// 2. fichier privé chiffré (data/quotes.enc) pour la liste du secret PP_SYMBOLS du dépôt, déchiffré sur l'appareil ;
// 3. option : crypto via CoinGecko, qui reçoit seulement les identifiants des cryptos (bitcoin, ethereum…).
(() => {
  const TXT = {
    fr: { title: 'Cours en direct', pub: 'Fichier de cours commun : {n} titre(s) à jour (cours du {d}).', pubNone: 'Fichier de cours commun indisponible pour le moment.', priv: 'Ta liste privée : {n} titre(s) à jour (cours du {d}).', privWait: 'Ta liste privée : pas encore de cours publiés pour cette liste.', cg: 'Crypto via CoinGecko : {n} à jour.', miss: 'Toujours sur les cours du fichier : {l}.', all: 'Tous tes titres sont à jour.', refresh: 'Actualiser', cgOn: 'Crypto en direct (CoinGecko)', cgNote: 'CoinGecko reçoit alors les identifiants de tes cryptos (par exemple bitcoin), rien d\'autre.', adv: 'Titres absents du fichier commun', advText: 'Pour les titres rares, un robot de ton propre dépôt GitHub peut publier leurs cours chiffrés. Colle une fois cette liste dans le secret PP_SYMBOLS de ton dépôt (Settings › Secrets and variables › Actions) :', copy: 'Copier la liste', copied: 'Copiée.', changed: 'Tes titres ont changé : mets à jour le secret PP_SYMBOLS avec cette liste.', note: 'Les fichiers sont lus sur le site de l\'app : rien ne part de ton téléphone, à part, si tu l\'actives, la demande à CoinGecko.', bad: 'écarté (écart de cours suspect) : {l}' , busy: 'Actualisation…' },
    en: { title: 'Live prices', pub: 'Shared price file: {n} securities updated (prices of {d}).', pubNone: 'Shared price file unavailable for now.', priv: 'Your private list: {n} securities updated (prices of {d}).', privWait: 'Your private list: no prices published for this list yet.', cg: 'Crypto via CoinGecko: {n} updated.', miss: 'Still on the file\'s prices: {l}.', all: 'All your securities are up to date.', refresh: 'Refresh', cgOn: 'Live crypto (CoinGecko)', cgNote: 'CoinGecko then receives the identifiers of your cryptos (for example bitcoin), nothing else.', adv: 'Securities missing from the shared file', advText: 'For rare securities, a bot in your own GitHub repository can publish their prices encrypted. Paste this list once into the PP_SYMBOLS secret of your repository (Settings › Secrets and variables › Actions):', copy: 'Copy the list', copied: 'Copied.', changed: 'Your securities changed: update the PP_SYMBOLS secret with this list.', note: 'The files are read from the app\'s own site: nothing leaves your phone, except, if you turn it on, the request to CoinGecko.', bad: 'left out (suspicious price gap): {l}', busy: 'Refreshing…' },
    de: { title: 'Live-Kurse', pub: 'Gemeinsame Kursdatei: {n} Wertpapier(e) aktualisiert (Kurse vom {d}).', pubNone: 'Gemeinsame Kursdatei derzeit nicht verfügbar.', priv: 'Deine private Liste: {n} Wertpapier(e) aktualisiert (Kurse vom {d}).', privWait: 'Deine private Liste: Für diese Liste sind noch keine Kurse veröffentlicht.', cg: 'Krypto über CoinGecko: {n} aktualisiert.', miss: 'Weiter mit den Kursen der Datei: {l}.', all: 'Alle deine Wertpapiere sind aktuell.', refresh: 'Aktualisieren', cgOn: 'Live-Krypto (CoinGecko)', cgNote: 'CoinGecko erhält dann die Kennungen deiner Kryptos (zum Beispiel bitcoin), sonst nichts.', adv: 'Wertpapiere, die in der gemeinsamen Datei fehlen', advText: 'Für seltene Wertpapiere kann ein Bot in deinem eigenen GitHub-Repository ihre Kurse verschlüsselt veröffentlichen. Füge diese Liste einmal in das Secret PP_SYMBOLS deines Repositorys ein (Settings › Secrets and variables › Actions):', copy: 'Liste kopieren', copied: 'Kopiert.', changed: 'Deine Wertpapiere haben sich geändert: Aktualisiere das Secret PP_SYMBOLS mit dieser Liste.', note: 'Die Dateien werden von der Seite der App gelesen: Nichts verlässt dein Telefon, außer, wenn aktiviert, die Anfrage an CoinGecko.', bad: 'verworfen (verdächtiger Kurssprung): {l}', busy: 'Aktualisiere…' },
  };
  const L = () => TXT[(window.ppApi && window.ppApi.lang()) || 'fr'] || TXT.en;
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
  const ls = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  const crypto_ = (s) => !!s.cg || /COINGECKO/i.test(s.feed || '');
  const sym = (s) => { if (!s.tick || s.retired) return null; if (crypto_(s) || (!s.isin && /^[A-Z0-9]{2,6}$/.test(s.tick))) return s.tick.toUpperCase() + '-' + (s.cur || 'EUR'); return /^[A-Za-z0-9.\-=^]{1,24}$/.test(s.tick) ? s.tick : null; };
  const heldSecs = (d) => { const q = new Map(); for (const t of d.tx) { if (!t.sec) continue; const v = t.type === 'BUY' || t.type === 'IN' ? t.sh : t.type === 'SELL' || t.type === 'OUT' ? -t.sh : 0; q.set(t.sec, (q.get(t.sec) || 0) + v); } return d.secs.filter((s) => (q.get(s.id) || 0) > 1e-9 && !s.retired); };
  const lastP = (s) => (s.prices.length ? s.prices[s.prices.length - 1] : null);
  // garde-fou : un cours très éloigné du dernier cours du fichier (mauvais titre, mauvaise unité) est écarté
  const sane = (s, pts) => { const lp = lastP(s); if (!lp || !pts.length) return true; const first = pts.find((p) => p[0] > lp[0]) || pts[pts.length - 1]; const r = first[1] / lp[1]; return r > 0.6 && r < 1.6; };
  const conv = (s, q) => { if (q.cur === 'GBp' && s.cur === 'GBP') return 0.01; if (q.cur && s.cur && q.cur.toUpperCase() !== s.cur.toUpperCase()) return null; return 1; };
  const merge = (s, pts) => { const lp = lastP(s), last = lp ? lp[0] : -1, add = pts.filter((p) => p[0] > last); if (!add.length) return false; const m = new Map(s.prices.map((p) => [p[0], p[1]])); for (const [day, v] of add) m.set(day, v); s.prices = [...m].sort((a, b) => a[0] - b[0]); s.latest = s.prices[s.prices.length - 1]; return true; };
  const ub = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
  async function decrypt(blob, list) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(list), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: ub(blob.s), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub(blob.i) }, key, ub(blob.c))));
  }
  const getJSON = async (u) => { const r = await fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
  // liste privée proposée : seulement les titres absents du fichier commun
  let pubSyms = null;
  const privList = (d) => [...new Set(heldSecs(d).filter((s) => !crypto_(s)).map(sym).filter((y) => y && !(pubSyms && pubSyms.has(y))))].sort().join(',');
  let lines = [], busy = false, copied = false;
  async function refresh() {
    const d = window.ppApi && window.ppApi.data(), T = L(); if (!d || busy) return;
    busy = true; lines = [T.busy]; paint();
    const held = heldSecs(d), done = new Set(), bad = [], out = [];
    const apply = (s, q) => { if (!q || q.error || !q.pts || !q.pts.length) return false; const k = conv(s, q); if (k === null) return false; const pts = q.pts.map(([day, v]) => [day, v * k]); if (!sane(s, pts)) { bad.push(s.tick || s.name); return false; } merge(s, pts); done.add(s.id); return true; };
    const dt = (ms) => new Date(ms).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' });
    // 1. fichier public
    try { const j = await getJSON('data/public-quotes.json'); pubSyms = new Set(Object.keys(j.q)); let n = 0; for (const s of held) { const y = sym(s); if (y && j.q[y] && apply(s, j.q[y])) n++; } out.push(fmt(T.pub, { n, d: dt(j.at) })); } catch (e) { out.push(T.pubNone); }
    // 2. fichier privé chiffré (liste enregistrée sur l'appareil)
    const list = ls.get('ppdash-live-list', '');
    if (list) { try { const blob = await getJSON('data/quotes.enc'); const p = await decrypt(blob, list); let n = 0; for (const s of held) { const y = sym(s); if (y && p.q[y] && apply(s, p.q[y])) n++; } out.push(fmt(T.priv, { n, d: dt(p.at) })); } catch (e) { out.push(T.privWait); } }
    // 3. CoinGecko (option)
    if (ls.get('ppdash-cg', '0') === '1') {
      const cs = held.filter((s) => crypto_(s) && s.cg); let n = 0;
      for (const s of cs) { try { const r = await fetch(`https://api.coingecko.com/api/v3/coins/${encodeURIComponent(s.cg)}/market_chart?vs_currency=${encodeURIComponent((s.cur || 'eur').toLowerCase())}&days=90&interval=daily`, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) continue; const j = await r.json(); const pts = (j.prices || []).map(([ms, v]) => [Math.floor(ms / 864e5), v]); if (apply(s, { cur: s.cur, pts })) n++; } catch (e) {} }
      if (cs.length) out.push(fmt(T.cg, { n }));
    }
    const miss = held.filter((s) => !done.has(s.id)).map((s) => s.tick || s.name);
    out.push(miss.length ? fmt(T.miss, { l: miss.join(', ') }) : T.all);
    if (bad.length) out.push(fmt(T.bad, { l: bad.join(', ') }));
    lines = out; busy = false; ls.set('ppdash-live-at', String(Date.now()));
    if (done.size) window.ppApi.recalc();
    paint();
  }
  const prev = window.ppOnLoad;
  window.ppOnLoad = async (f) => { if (prev) await prev(f); refresh(); };
  const box = document.createElement('div'); box.className = 'live';
  const mk = (tag, o) => Object.assign(document.createElement(tag), o);
  function paint() {
    const T = L(), d = window.ppApi && window.ppApi.data();
    const rb = mk('button', { type: 'button', className: 'add', textContent: T.refresh }); rb.onclick = refresh;
    const cg = mk('input', { type: 'checkbox', checked: ls.get('ppdash-cg', '0') === '1' }); cg.onchange = () => { ls.set('ppdash-cg', cg.checked ? '1' : '0'); if (cg.checked) refresh(); };
    const cgl = mk('label', { className: 'chip' }); cgl.append(cg, T.cgOn);
    const row = mk('div', { className: 'row' }); row.append(rb, cgl);
    const kids = [mk('h3', { textContent: T.title }), row, mk('p', { className: 'sm mut', textContent: T.cgNote })];
    for (const l of lines) kids.push(mk('p', { className: 'sm', textContent: l }));
    // liste privée (titres rares)
    const det = mk('details', { className: 'more' }); det.append(mk('summary', { textContent: T.adv }));
    const now = d ? privList(d) : '', saved = ls.get('ppdash-live-list', ''), show = now || saved;
    if (show) {
      const code = mk('code', { textContent: show, className: 'symlist' });
      const cp = mk('button', { type: 'button', className: 'add', textContent: T.copy });
      cp.onclick = async () => { try { await navigator.clipboard.writeText(show); } catch (e) { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } ls.set('ppdash-live-list', show); copied = true; paint(); };
      det.append(mk('p', { className: 'sm', textContent: saved && now && saved !== now ? T.changed : T.advText }), code, cp);
      if (copied) det.append(mk('p', { className: 'sm ok', textContent: T.copied }));
      if (saved && now && saved !== now) det.open = true;
    }
    kids.push(det, mk('p', { className: 'sm mut', textContent: T.note }));
    box.replaceChildren(...kids);
  }
  const host = document.getElementById('reglages'); if (host) host.appendChild(box);
  new MutationObserver(() => setTimeout(paint, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  paint();
})();
