// Old address clean-up: removes the stuck Street Archive helper and sends open tabs to streetarchivemap.com.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: "window" }); })
    .then(function (cs) { cs.forEach(function (c) { var u = new URL(c.url);
      c.navigate("https://streetarchivemap.com" + (u.pathname.replace(/^\/street-archive/, "") || "/") + u.search + u.hash); }); }));
});
