const C="law2523-preview-v24";const A=["./","index.html","manifest.json","../icons/icon-192.png","../icons/icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||/\.(mp4|webm)$/i.test(u.pathname)||e.request.headers.has("range"))return;
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))}
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&/fonts\.(googleapis|gstatic)/.test(u.host)){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})))});
