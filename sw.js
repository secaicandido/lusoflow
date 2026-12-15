const cacheName='lusoflow-1'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','app.js','cours.js','art.js','sync.js','style.css','icon.svg','manifest.webmanifest','400Regular.ttf','700Bold.ttf'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lusoflow-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}
