/* Ondario: primero la red, para tener siempre la última versión; sin internet, la última guardada */
const C='ondario-app',F=['./','manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
/* Los controladores pesan y no cambian dentro de una versión: se guardan una vez, y la copia de la versión anterior se borra */
if(u.pathname.endsWith('/motor.js'))return e.respondWith(caches.open(C).then(c=>c.match(e.request).then(g=>g||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(c.keys().then(l=>Promise.all(l.filter(x=>new URL(x.url).pathname.endsWith('/motor.js')).map(x=>c.delete(x)))).then(()=>c.put(e.request,k)))}return r}))));
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k)))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||Response.error())))});
