// Hors ligne : met en cache les fichiers de l'application uniquement (aucune donnée, aucun appel extérieur)
const V='ppdash-165037bcf6',F=["./", "index.html", "engine.js?v=72983e9c", "app.js?v=ee5e36ab", "pwa.js?v=0607bb4c", "live.js?v=c8ac87d5", "pwa.css?v=50fcd812", "d3.min.js?v=7d28c4f5", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/icon-maskable-512.png", "fonts/plex-mono-400.woff2", "fonts/plex-mono-500.woff2", "fonts/plex-mono-600.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
// cours publiés par le robot : toujours depuis le réseau, jamais mis en cache
if(u.pathname.includes('/data/'))return;
// page : réseau d'abord pour recevoir les mises à jour, cache si hors ligne ; autres fichiers : cache d'abord
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
