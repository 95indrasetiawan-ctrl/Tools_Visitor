const CACHE='guesthub-v9';
const CORE=['./','index.html','app.js','theme.js','manifest.webmanifest','welcome.html','namedesk.html','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','integrity.json','pdfmini.js','xlsxmini.js'];
const LIBS=[];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);
  await Promise.all(LIBS.map(u=>fetch(u).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const cdn=/(^|\.)(jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)$/.test(u.hostname);
  if(u.origin!==location.origin&&!cdn)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(u.origin===location.origin&&u.searchParams.has("chk")){try{return await fetch(r)}catch(e){return (await c.match(r,{ignoreSearch:true}))||Response.error()}}
    const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    if(hit){ if(u.origin===location.origin) fetch(r).then(n=>{if(n&&n.ok)c.put(r,n)}).catch(()=>{}); return hit; }
    try{const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}
    catch(err){if(r.mode==='navigate')return (await c.match('index.html'))||Response.error();return Response.error()}
  })());
});
