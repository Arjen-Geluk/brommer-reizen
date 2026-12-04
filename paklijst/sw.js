// Offline-ondersteuning voor de paklijst.
// Netwerk eerst (zodat updates direct binnenkomen); bij geen verbinding de opgeslagen versie.
const CACHE = "paklijst-offline-v1";
const BESTANDEN = ["./", "./index.html"];

self.addEventListener("install", (e)=>{
  e.waitUntil(
    caches.open(CACHE)
      .then((c)=>c.addAll(BESTANDEN))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate", (e)=>{
  e.waitUntil(
    caches.keys()
      .then((keys)=>Promise.all(keys.filter((k)=>k !== CACHE).map((k)=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch", (e)=>{
  const req = e.request;
  if(req.method !== "GET") return;
  if(new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then((res)=>{
        if(res && res.ok){
          const kopie = res.clone();
          caches.open(CACHE).then((c)=>c.put(req, kopie));
        }
        return res;
      })
      .catch(()=>caches.match(req).then((r)=>r || caches.match("./index.html")))
  );
});
