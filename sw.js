const CACHE="system-awakening-v9";
const FILES=[
  "./","./index.html","./manifest.webmanifest","./icon.svg","./hunter-bg.png",
  "./shadow-realm-banner.png","./shadow-army.png","./sung-profile.png",
  "./shadow-monarch.png","./igris.png","./shadow-horse.png","./shadow-sword.png"
];
self.addEventListener("install",event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())
));
self.addEventListener("activate",event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;
  }).catch(()=>caches.match("./index.html"))));
});
