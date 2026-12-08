const C='forever-us-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','images.json','manifest.json','icon.svg'])).catch(()=>{}));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||/\.(mp4|webm|mov|mp3|m4a)$/i.test(u.pathname))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.status===200&&u.origin===location.origin){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});}
    return r;
  }).catch(()=>caches.match(e.request)));
});
