// Hors ligne : met en cache les fichiers de l'application uniquement (aucune donnée, aucun appel extérieur)
const V='ppdash-92b1119b94',F=["./", "index.html", "engine.js", "app.js", "pwa.js", "pwa.css", "d3.min.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/icon-maskable-512.png", "fonts/plex-mono-400.woff2", "fonts/plex-mono-500.woff2", "fonts/plex-mono-600.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
