const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
oninstall=e=>e.waitUntil(caches.open('delta-3').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
