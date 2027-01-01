self.addEventListener('install',e=>e.waitUntil(caches.open('kj2').then(c=>c.addAll(['./','index.html','manifest.json','zxing.js']))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
