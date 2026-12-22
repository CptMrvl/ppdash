// Cours en direct (option) : interroge TON relais (Cloudflare Worker) avec les seuls symboles des titres détenus.
// Aucun montant ni quantité n'est envoyé. Les cours reçus restent sur l'appareil.
(() => {
  const TXT = {
    fr: { title: 'Cours en direct', relay: 'Adresse de ton relais (…workers.dev)', btn: 'Actualiser les cours', auto: 'Actualiser à l\'ouverture', sent: 'Seuls les symboles des titres détenus (par exemple IWDA.AS) sont envoyés à ton relais, qui interroge Yahoo Finance. Aucun montant, aucune quantité, aucun nom de compte.', none: 'Option désactivée : les cours sont ceux du fichier.', busy: 'Actualisation…', ok: 'Cours actualisés le {d} : {n} titre(s) sur {m}.', miss: 'Sans cours : {l}.', err: 'Échec : {e}. Vérifie l\'adresse du relais et son réglage ALLOWED_ORIGINS.', bad: 'L\'adresse doit être en https et finir par .workers.dev.', clear: 'Oublier les cours téléchargés' },
    en: { title: 'Live prices', relay: 'Your relay address (…workers.dev)', btn: 'Refresh prices', auto: 'Refresh when the app opens', sent: 'Only the symbols of the securities held (for example IWDA.AS) are sent to your relay, which queries Yahoo Finance. No amount, no quantity, no account name.', none: 'Option off: prices are those in the file.', busy: 'Refreshing…', ok: 'Prices refreshed on {d}: {n} of {m} securities.', miss: 'No price: {l}.', err: 'Failed: {e}. Check the relay address and its ALLOWED_ORIGINS setting.', bad: 'The address must use https and end with .workers.dev.', clear: 'Forget downloaded prices' },
    de: { title: 'Live-Kurse', relay: 'Adresse deines Relais (…workers.dev)', btn: 'Kurse aktualisieren', auto: 'Beim Öffnen aktualisieren', sent: 'Nur die Symbole der gehaltenen Wertpapiere (zum Beispiel IWDA.AS) gehen an dein Relais, das Yahoo Finance abfragt. Keine Beträge, keine Stückzahlen, keine Kontonamen.', none: 'Option aus: Es gelten die Kurse der Datei.', busy: 'Aktualisiere…', ok: 'Kurse aktualisiert am {d}: {n} von {m} Wertpapieren.', miss: 'Ohne Kurs: {l}.', err: 'Fehlgeschlagen: {e}. Prüfe die Relais-Adresse und ihre Einstellung ALLOWED_ORIGINS.', bad: 'Die Adresse muss https verwenden und auf .workers.dev enden.', clear: 'Geladene Kurse vergessen' },
  };
  const L = () => TXT[(window.ppApi && window.ppApi.lang()) || 'fr'] || TXT.en;
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
  const ls = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  const okUrl = (u) => /^https:\/\/[a-z0-9.-]+\.workers\.dev\/?$/i.test(u);
  // symbole Yahoo d'un titre
  const sym = (s) => { if (!s.tick || s.retired) return null; if (/COINGECKO/i.test(s.feed || '') || (!s.isin && /^[A-Z0-9]{2,6}$/.test(s.tick))) return s.tick.toUpperCase() + '-' + (s.cur || 'EUR'); return s.tick; };
  // titres concernés : détenus aujourd'hui (+ benchmark)
  const heldSecs = (d) => { const q = new Map(); for (const t of d.tx) { if (!t.sec) continue; const v = t.type === 'BUY' || t.type === 'IN' ? t.sh : t.type === 'SELL' || t.type === 'OUT' ? -t.sh : 0; q.set(t.sec, (q.get(t.sec) || 0) + v); } return d.secs.filter((s) => (q.get(s.id) || 0) > 1e-9 || s.id === window.ppApi.bench()); };
  // fusion : les cours reçus complètent ceux du fichier après sa dernière date
  const merge = (d, quotes) => { let n = 0; for (const s of d.secs) { const q = quotes[s.id]; if (!q || !q.length) continue; const last = s.prices.length ? s.prices[s.prices.length - 1][0] : -1; const add = q.filter((p) => p[0] > last); if (!add.length) continue; const m = new Map(s.prices.map((p) => [p[0], p[1]])); for (const [day, v] of add) m.set(day, v); s.prices = [...m].sort((a, b) => a[0] - b[0]); s.latest = s.prices[s.prices.length - 1]; n++; } return n; };
  const store = { get: () => { try { return JSON.parse(ls.get('ppdash-quotes', '{}')); } catch (e) { return {}; } }, set: (o) => ls.set('ppdash-quotes', JSON.stringify(o)) };
  let status = '';
  async function refresh(silent) {
    const d = window.ppApi && window.ppApi.data(), url = (ls.get('ppdash-relay', '') || '').trim(); const T = L();
    if (!d || !url) return; if (!okUrl(url)) { status = T.bad; paint(); return; }
    const secs = heldSecs(d).map((s) => ({ s, y: sym(s) })).filter((x) => x.y);
    if (!secs.length) return;
    status = T.busy; paint();
    try {
      const r = await fetch(url.replace(/\/$/, '') + '/?s=' + encodeURIComponent([...new Set(secs.map((x) => x.y))].join(',')), { mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(), saved = store.get(), miss = [];
      for (const { s, y } of secs) {
        const q = j[y]; if (!q || q.error || !q.pts || !q.pts.length) { miss.push(s.tick); continue; }
        let k = 1; if (q.cur === 'GBp' && s.cur === 'GBP') k = 0.01; else if (q.cur && s.cur && q.cur.toUpperCase() !== s.cur.toUpperCase()) { miss.push(s.tick); continue; }
        saved[s.id] = q.pts.map(([day, v]) => [day, v * k]);
      }
      store.set(saved); merge(d, saved); ls.set('ppdash-quotes-at', String(Date.now()));
      status = fmt(T.ok, { d: new Date().toLocaleString(), n: secs.length - miss.length, m: secs.length }) + (miss.length ? ' ' + fmt(T.miss, { l: miss.join(', ') }) : '');
      window.ppApi.recalc();
    } catch (e) { status = fmt(T.err, { e: e.message || e }); if (silent) status = ''; }
    paint();
  }
  // après chargement d'un fichier : réappliquer les cours déjà téléchargés, puis actualiser si demandé
  const prev = window.ppOnLoad;
  window.ppOnLoad = async (f) => { if (prev) await prev(f); const d = window.ppApi.data(); if (d && merge(d, store.get())) window.ppApi.recalc(); if (ls.get('ppdash-relay', '') && ls.get('ppdash-relay-auto', '1') === '1') refresh(true); };
  // section dans les réglages
  const box = document.createElement('div'); box.className = 'live';
  function paint() {
    const T = L(), url = ls.get('ppdash-relay', '');
    const inp = Object.assign(document.createElement('input'), { type: 'url', value: url, placeholder: 'https://pp-quotes.xxx.workers.dev', inputMode: 'url', autocomplete: 'off', spellcheck: false });
    inp.addEventListener('change', () => { const v = inp.value.trim(); ls.set('ppdash-relay', v || null); status = v && !okUrl(v) ? T.bad : ''; paint(); });
    const lab = document.createElement('label'); lab.append(Object.assign(document.createElement('span'), { textContent: T.relay }), inp);
    const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'add', textContent: T.btn, disabled: !url }); btn.onclick = () => refresh(false);
    const auto = Object.assign(document.createElement('input'), { type: 'checkbox', checked: ls.get('ppdash-relay-auto', '1') === '1' }); auto.onchange = () => ls.set('ppdash-relay-auto', auto.checked ? '1' : '0');
    const al = document.createElement('label'); al.className = 'chip'; al.append(auto, T.auto);
    const clr = Object.assign(document.createElement('button'), { type: 'button', className: 'linkb', textContent: T.clear }); clr.onclick = () => { ls.set('ppdash-quotes', null); ls.set('ppdash-quotes-at', null); status = ''; paint(); };
    box.replaceChildren(Object.assign(document.createElement('h3'), { textContent: T.title }), lab, Object.assign(document.createElement('div'), { className: 'row' }), Object.assign(document.createElement('p'), { className: 'sm mut', textContent: url ? T.sent : T.none }), Object.assign(document.createElement('p'), { className: 'sm', textContent: status }));
    box.querySelector('.row').append(btn, al, clr);
  }
  const host = document.getElementById('reglages'); if (host) host.appendChild(box);
  new MutationObserver(() => setTimeout(paint, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  paint();
})();
