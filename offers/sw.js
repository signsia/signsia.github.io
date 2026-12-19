const V='offers-9187813e';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('offers-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;const nav=e.request.mode=='navigate';e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(nav?'./':e.request,c))}return r}).catch(()=>caches.match(nav?'./':e.request)))});
