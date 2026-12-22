// Cours en direct (option) : un robot GitHub de ton dépôt récupère chaque heure les cours de tes titres
// et les publie chiffrés dans data/quotes.enc. L'app les lit sur son propre site et les déchiffre sur l'appareil.
// Rien n'est envoyé à un tiers depuis l'appareil. La clé de déchiffrement dérive de ta liste de symboles.
(() => {
  const TXT = {
    fr: { title: 'Cours en direct', intro: 'Un robot de ton dépôt GitHub récupère les cours de tes titres toutes les heures en séance. Pour l\'activer, colle une fois cette liste dans le secret PP_SYMBOLS de ton dépôt (Settings › Secrets and variables › Actions › New repository secret) :', copy: 'Copier la liste', copied: 'Copiée. Colle-la dans le secret PP_SYMBOLS.', changed: 'Tes titres ont changé : mets à jour le secret PP_SYMBOLS avec cette liste.', btn: 'Actualiser', off: 'Désactiver', on: 'Activer les cours en direct', none: 'Les cours viennent du fichier.', busy: 'Lecture des cours…', ok: 'Cours du {d} : {n} titre(s) sur {m}.', miss: 'Sans cours : {l}.', wait: 'Pas encore de cours publiés pour cette liste. Après avoir collé le secret, le robot passe dans l\'heure (ou lance-le : Actions › Cours › Run workflow).', err: 'Lecture impossible : {e}.', note: 'Le fichier publié est chiffré : sans ta liste exacte, il ne révèle ni tes titres ni leurs cours.' },
    en: { title: 'Live prices', intro: 'A bot in your GitHub repository fetches the prices of your securities every hour during market hours. To turn it on, paste this list once into the PP_SYMBOLS secret of your repository (Settings › Secrets and variables › Actions › New repository secret):', copy: 'Copy the list', copied: 'Copied. Paste it into the PP_SYMBOLS secret.', changed: 'Your securities changed: update the PP_SYMBOLS secret with this list.', btn: 'Refresh', off: 'Turn off', on: 'Turn on live prices', none: 'Prices come from the file.', busy: 'Reading prices…', ok: 'Prices of {d}: {n} of {m} securities.', miss: 'No price: {l}.', wait: 'No prices published for this list yet. After pasting the secret, the bot runs within the hour (or start it: Actions › Cours › Run workflow).', err: 'Could not read prices: {e}.', note: 'The published file is encrypted: without your exact list, it reveals neither your securities nor their prices.' },
    de: { title: 'Live-Kurse', intro: 'Ein Bot in deinem GitHub-Repository holt während der Handelszeiten stündlich die Kurse deiner Wertpapiere. Zum Aktivieren füge diese Liste einmal in das Secret PP_SYMBOLS deines Repositorys ein (Settings › Secrets and variables › Actions › New repository secret):', copy: 'Liste kopieren', copied: 'Kopiert. Füge sie in das Secret PP_SYMBOLS ein.', changed: 'Deine Wertpapiere haben sich geändert: Aktualisiere das Secret PP_SYMBOLS mit dieser Liste.', btn: 'Aktualisieren', off: 'Ausschalten', on: 'Live-Kurse einschalten', none: 'Die Kurse stammen aus der Datei.', busy: 'Lese Kurse…', ok: 'Kurse vom {d}: {n} von {m} Wertpapieren.', miss: 'Ohne Kurs: {l}.', wait: 'Für diese Liste sind noch keine Kurse veröffentlicht. Nach dem Einfügen des Secrets läuft der Bot innerhalb einer Stunde (oder starte ihn: Actions › Cours › Run workflow).', err: 'Kurse nicht lesbar: {e}.', note: 'Die veröffentlichte Datei ist verschlüsselt: Ohne deine genaue Liste verrät sie weder deine Wertpapiere noch ihre Kurse.' },
  };
  const L = () => TXT[(window.ppApi && window.ppApi.lang()) || 'fr'] || TXT.en;
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
  const ls = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  // symbole Yahoo d'un titre (champ Symbole de PP ; crypto CoinGecko -> BTC-EUR)
  const sym = (s) => { if (!s.tick || s.retired) return null; if (/COINGECKO/i.test(s.feed || '') || (!s.isin && /^[A-Z0-9]{2,6}$/.test(s.tick))) return s.tick.toUpperCase() + '-' + (s.cur || 'EUR'); return /^[A-Za-z0-9.\-=^]{1,24}$/.test(s.tick) ? s.tick : null; };
  const held = (d) => { const q = new Map(); for (const t of d.tx) { if (!t.sec) continue; const v = t.type === 'BUY' || t.type === 'IN' ? t.sh : t.type === 'SELL' || t.type === 'OUT' ? -t.sh : 0; q.set(t.sec, (q.get(t.sec) || 0) + v); } return d.secs.filter((s) => (q.get(s.id) || 0) > 1e-9).map((s) => ({ s, y: sym(s) })).filter((x) => x.y); };
  const listOf = (d) => [...new Set(held(d).map((x) => x.y))].sort().join(',');
  // déchiffrement : PBKDF2(liste) -> AES-GCM
  const ub = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
  async function decrypt(blob, list) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(list), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: ub(blob.s), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub(blob.i) }, key, ub(blob.c))));
  }
  // les cours reçus complètent ceux du fichier après sa dernière date
  const merge = (d, bySec) => { let n = 0; for (const s of d.secs) { const q = bySec[s.id]; if (!q || !q.length) continue; const last = s.prices.length ? s.prices[s.prices.length - 1][0] : -1; const add = q.filter((p) => p[0] > last); if (!add.length) continue; const m = new Map(s.prices.map((p) => [p[0], p[1]])); for (const [day, v] of add) m.set(day, v); s.prices = [...m].sort((a, b) => a[0] - b[0]); s.latest = s.prices[s.prices.length - 1]; n++; } return n; };
  let status = '', copied = false;
  async function refresh() {
    const d = window.ppApi && window.ppApi.data(), T = L(); if (!d || ls.get('ppdash-live', '0') !== '1') return;
    const pairs = held(d), list = ls.get('ppdash-live-list', '') || listOf(d); if (!pairs.length) return;
    status = T.busy; paint();
    try {
      const r = await fetch('data/quotes.enc?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' });
      if (r.status === 404) { status = T.wait; paint(); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      let plain; try { plain = await decrypt(await r.json(), list); } catch (e) { status = T.wait; paint(); return; }
      const bySec = {}, miss = [];
      for (const { s, y } of pairs) {
        const q = plain.q[y]; if (!q || q.error || !q.pts || !q.pts.length) { miss.push(s.tick); continue; }
        let k = 1; if (q.cur === 'GBp' && s.cur === 'GBP') k = 0.01; else if (q.cur && s.cur && q.cur.toUpperCase() !== s.cur.toUpperCase()) { miss.push(s.tick); continue; }
        bySec[s.id] = q.pts.map(([day, v]) => [day, v * k]);
      }
      if (merge(d, bySec)) window.ppApi.recalc();
      status = fmt(T.ok, { d: new Date(plain.at).toLocaleString(), n: pairs.length - miss.length, m: pairs.length }) + (miss.length ? ' ' + fmt(T.miss, { l: miss.join(', ') }) : '');
    } catch (e) { status = fmt(T.err, { e: e.message || e }); }
    paint();
  }
  const prev = window.ppOnLoad;
  window.ppOnLoad = async (f) => { if (prev) await prev(f); refresh(); };
  const box = document.createElement('div'); box.className = 'live';
  const mk = (tag, o) => Object.assign(document.createElement(tag), o);
  function paint() {
    const T = L(), d = window.ppApi && window.ppApi.data(), on = ls.get('ppdash-live', '0') === '1';
    const kids = [mk('h3', { textContent: T.title })];
    if (!on) { const b = mk('button', { type: 'button', className: 'add', textContent: T.on }); b.onclick = () => { ls.set('ppdash-live', '1'); paint(); refresh(); }; kids.push(mk('p', { className: 'sm mut', textContent: T.none }), b); box.replaceChildren(...kids); return; }
    const now = d ? listOf(d) : '', saved = ls.get('ppdash-live-list', '');
    const show = now || saved, changed = saved && now && saved !== now;
    const code = mk('code', { textContent: show, className: 'symlist' });
    const cp = mk('button', { type: 'button', className: 'add', textContent: T.copy });
    cp.onclick = async () => { try { await navigator.clipboard.writeText(show); } catch (e) { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } ls.set('ppdash-live-list', show); copied = true; paint(); };
    const rb = mk('button', { type: 'button', className: 'add', textContent: T.btn }); rb.onclick = refresh;
    const off = mk('button', { type: 'button', className: 'linkb', textContent: T.off }); off.onclick = () => { ls.set('ppdash-live', '0'); status = ''; paint(); };
    if (!saved || changed) kids.push(mk('p', { className: 'sm', textContent: changed ? T.changed : T.intro }), code, cp);
    if (copied) kids.push(mk('p', { className: 'sm ok', textContent: T.copied }));
    const row = mk('div', { className: 'row' }); row.append(rb, off);
    kids.push(row, mk('p', { className: 'sm', textContent: status }), mk('p', { className: 'sm mut', textContent: T.note }));
    box.replaceChildren(...kids);
  }
  const host = document.getElementById('reglages'); if (host) host.appendChild(box);
  new MutationObserver(() => setTimeout(paint, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  paint();
})();
