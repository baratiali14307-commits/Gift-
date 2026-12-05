const V='gift-v3',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r;
  const save=res=>{if(res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res};
  e.respondWith(font?caches.match(r).then(h=>h||fetch(r).then(save)):fetch(r).then(save).catch(()=>caches.match(key)));
});
