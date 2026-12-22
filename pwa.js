// Version installable : fichier mémorisé sur l'appareil (IndexedDB), hors ligne (service worker). Aucun envoi réseau.
(() => {
  const TXT = {
    fr: { forget: 'Effacer le fichier mémorisé sur cet appareil', forgot: 'Fichier effacé de cet appareil.', remembered: 'Dernier fichier mémorisé sur cet appareil : {n}', reopen: 'Rouvrir', note: 'Le fichier reste uniquement sur cet appareil, dans le stockage de l\'application. Rien n\'est envoyé.', fact1: 'Ton fichier ne quitte pas cet appareil : il y est lu et mémorisé, et tu peux l\'effacer à tout moment. Seule l\'option « Cours en direct », si tu l\'actives, envoie les symboles de tes titres à ton propre relais.' },
    en: { forget: 'Erase the file remembered on this device', forgot: 'File erased from this device.', remembered: 'Last file remembered on this device: {n}', reopen: 'Reopen', note: 'The file stays only on this device, in the app storage. Nothing is sent.', fact1: 'Your file never leaves this device: it is read and remembered here, and you can erase it at any time. Only the optional “Live prices” sends the symbols of your securities, to your own relay.' },
    de: { forget: 'Auf diesem Gerät gespeicherte Datei löschen', forgot: 'Datei von diesem Gerät gelöscht.', remembered: 'Zuletzt auf diesem Gerät gespeicherte Datei: {n}', reopen: 'Wieder öffnen', note: 'Die Datei bleibt nur auf diesem Gerät, im Speicher der App. Nichts wird gesendet.', fact1: 'Deine Datei verlässt dieses Gerät nicht: Sie wird hier gelesen und gespeichert und lässt sich jederzeit löschen. Nur die Option „Live-Kurse“ sendet, wenn aktiviert, die Symbole deiner Wertpapiere an dein eigenes Relais.' },
  };
  const L = () => TXT[document.documentElement.lang] || TXT.en;
  const db = () => new Promise((ok, ko) => { const r = indexedDB.open('ppdash', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  const put = async (v) => { const d = await db(); return new Promise((ok, ko) => { const t = d.transaction('f', 'readwrite'); v === null ? t.objectStore('f').delete('last') : t.objectStore('f').put(v, 'last'); t.oncomplete = ok; t.onerror = () => ko(t.error); }); };
  const get = async () => { const d = await db(); return new Promise((ok) => { const r = d.transaction('f').objectStore('f').get('last'); r.onsuccess = () => ok(r.result || null); r.onerror = () => ok(null); }); };
  // mémorise le fichier après une lecture réussie
  window.ppOnLoad = async (f) => { try { await put({ name: f.name || 'portfolio', type: f.type || '', bytes: await f.arrayBuffer(), at: Date.now() }); } catch (e) {} };
  // bloc sur l'accueil : rouvrir / effacer
  const box = document.createElement('div'); box.className = 'pwa-mem'; box.hidden = true;
  const drop = document.getElementById('drop'); drop.parentElement.appendChild(box);
  const paint = async () => {
    const v = await get().catch(() => null); const T = L();
    const f1 = document.querySelector('[data-t=fact1]'); if (f1) f1.textContent = T.fact1;
    box.replaceChildren(); box.hidden = !v; if (!v) return;
    const p = document.createElement('p'); p.textContent = T.remembered.replace('{n}', v.name);
    const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'add'; b1.textContent = T.reopen; b1.onclick = () => window.ppCharge(new File([v.bytes], v.name, { type: v.type }));
    const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'linkb'; b2.textContent = T.forget; b2.onclick = async () => { await put(null).catch(() => {}); box.replaceChildren(Object.assign(document.createElement('p'), { textContent: T.forgot })); };
    const n = document.createElement('p'); n.className = 'sm mut'; n.textContent = T.note;
    box.append(p, b1, b2, n);
  };
  new MutationObserver(() => setTimeout(paint, 0)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.getElementById('autre').addEventListener('click', () => setTimeout(paint, 0));
  // au démarrage : rouvre directement le dernier fichier
  get().then((v) => { if (v) window.ppCharge(new File([v.bytes], v.name, { type: v.type })); paint(); }).catch(paint);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
