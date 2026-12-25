/* 每次發布新版本時更新 CACHE 字串。 */
const CACHE="little-planet-v2.3.1-"+encodeURIComponent(self.registration.scope);
const PREFIX="little-planet-";
const ASSETS=["./","./index.html","./wish-studio.js","./holidays.js","./style.css","./art.js","./luck-data.js","./luck.js","./script.js","./social-config.js","./social.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./audio/bgm.mp3"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k.endsWith(encodeURIComponent(self.registration.scope))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const req=event.request;if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return;
  if(req.headers.has("range")){event.respondWith((async()=>{const cached=await caches.match(req.url,{ignoreSearch:true});if(!cached)return fetch(req);const buf=await cached.arrayBuffer(),match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range"));if(!match)return fetch(req);const start=Number(match[1]),end=match[2]?Math.min(Number(match[2]),buf.byteLength-1):buf.byteLength-1;if(start>=buf.byteLength||end<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+buf.byteLength}});return new Response(buf.slice(start,end+1),{status:206,headers:{"Content-Range":"bytes "+start+"-"+end+"/"+buf.byteLength,"Content-Length":String(end-start+1),"Content-Type":cached.headers.get("Content-Type")||"audio/mpeg","Accept-Ranges":"bytes"}});})());return;}
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok&&response.type==="basic")await cache.put(req,response.clone());return response;}catch(e){return await cache.match(req)|| (req.mode==="navigate"?await cache.match("./index.html"):null)||Response.error();}})());
});
