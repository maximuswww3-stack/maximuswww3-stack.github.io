const name='kinesis-pages-88f806043d8c6d97';
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["index.html","assets/index-BqEBRBh_.js","assets/style-tqooIAvI.css","fonts/OFL-Onest.txt","fonts/OFL-OpenDyslexic.txt","fonts/onest-cyrillic-ext.woff2","fonts/onest-cyrillic.woff2","fonts/onest-latin.woff2","fonts/OpenDyslexic-Bold.woff","fonts/OpenDyslexic-Regular.woff"])));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kinesis-pages-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request)).then(r=>r||fetch(e.request)))};
