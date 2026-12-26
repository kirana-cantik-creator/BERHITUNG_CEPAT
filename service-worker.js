const C='kirana-v5',F=['./','index.html','manifest.json','assets/icon-192.png','assets/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// internet dulu agar versi baru langsung terpakai; cache saat offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(e.request,s))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
