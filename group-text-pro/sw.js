// Group Text Pro: keeps the page for offline use. Network first, so updates arrive at once.
const CACHE="group-text-pro-v1";
self.addEventListener("install",event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE).then(cache=>cache.add("./")));
});
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 if(event.request.mode!=="navigate")return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put("./",copy));}
  return response;
 }).catch(()=>caches.match("./")));
});
