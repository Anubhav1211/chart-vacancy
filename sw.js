const C='cv-v8';
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.svg'])).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{
   if(r.ok&&new URL(e.request.url).origin===location.origin){
     const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));}
   return r;}).catch(()=>caches.match(e.request)));});
