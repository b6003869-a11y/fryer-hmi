const CACHE='fryer-hmi-v1';
const FILES=["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "pics/pic00.png", "pics/pic01.png", "pics/pic02.png", "pics/pic03.png", "pics/pic04.png", "pics/pic05.png", "pics/pic06.png", "pics/pic07.png", "pics/pic08.png", "pics/pic09.png", "pics/pic10.png", "pics/pic11.png", "pics/pic12.png", "pics/pic13.png", "pics/pic14.png", "pics/pic15.png", "pics/pic16.png", "pics/pic17.png", "pics/pic18.png", "pics/pic19.png", "pics/pic20.png", "pics/pic21.png", "pics/pic22.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match('index.html'))));
});
