const CACHE='guesthub-v10',MEDIA='guesthub-media';
const CORE=['./','index.html','app.js','theme.js','manifest.webmanifest','welcome.html','namedesk.html','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','integrity.json','pdfmini.js','xlsxmini.js'];
const LIBS=[];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);
  await Promise.all(LIBS.map(u=>fetch(u).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE&&k!==MEDIA)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const cdn=/(^|\.)(jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)$/.test(u.hostname);
  if(u.origin!==location.origin&&!cdn)return;
  if(u.origin===location.origin&&/\.(mp4|pdf)$/i.test(u.pathname)){e.respondWith(media(r,u));return}
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(u.origin===location.origin&&u.searchParams.has("chk")){try{return await fetch(r)}catch(e){return (await c.match(r,{ignoreSearch:true}))||Response.error()}}
    const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    if(hit){ if(u.origin===location.origin) fetch(r).then(n=>{if(n&&n.ok)c.put(r,n)}).catch(()=>{}); return hit; }
    try{const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}
    catch(err){if(r.mode==='navigate')return (await c.match('index.html'))||Response.error();return Response.error()}
  })());
});

async function media(r,u){
  const c=await caches.open(MEDIA),key=u.origin+u.pathname;let hit=await c.match(key);
  if(!hit){try{const n=await fetch(key);if(!n.ok)return n;await c.put(key,n.clone());hit=n}catch(e){return Response.error()}}
  const rg=r.headers.get('range'),m=rg&&/bytes=(\d*)-(\d*)/.exec(rg);if(!m)return hit;
  const b=await hit.blob(),t=b.size;let s=m[1]===''?Math.max(0,t-(+m[2])):+m[1],en=(m[1]===''||m[2]==='')?t-1:Math.min(+m[2],t-1);
  if(s>=t)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+t}});
  const ty=hit.headers.get('Content-Type')||(/\.pdf$/i.test(u.pathname)?'application/pdf':'video/mp4');
  return new Response(b.slice(s,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':ty,'Content-Range':'bytes '+s+'-'+en+'/'+t,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}});
}
