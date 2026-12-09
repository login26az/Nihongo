const C='nihongo-v10';
const CORE=['./','./index.html','./app.js','./data-lessons.js','./data-extra.js','./data-course.js','./data-n5.js','./data-jlpt.js','./app2.js','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // network first, so updates arrive as soon as you're online; cached copy when offline
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./index.html':r,cp))}return res}).catch(()=>caches.match(r.mode==='navigate'?'./index.html':r).then(m=>m||caches.match(r,{ignoreSearch:true}))));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||(u.hostname==='cdn.jsdelivr.net'&&u.pathname.includes('/kanjivg'))){
    e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);return m||f})));
  }
});
