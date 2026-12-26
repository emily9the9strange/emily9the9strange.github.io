// Freezit – Service Worker
// Speichert nur die App-Dateien zwischen, damit die App offline läuft.
// Es werden KEINE Nutzerdaten gesendet: alle Eingaben bleiben im Speicher des Geräts.
// Bei jedem Update der App: VERSION erhöhen, dann holen sich die Geräte die neue Version.
const VERSION = "nuvio-v89";
const FILES = ["./", "index.html", "manifest.webmanifest", "datenschutz.html",
  "freezit-192.png", "freezit-512.png", "freezit-maskable-192.png", "freezit-maskable-512.png", "freezit-180.png", "freezit-32.png",
  "lebensmittel.js", "rezepte.js", "bg/winter.webp", "bg/winter-intro.mp4", "bg/weihnachten.webp", "bg/weihnachten-intro.mp4", "bg/neujahr.webp", "bg/neujahr-intro.mp4", "bg/schriftzug-gross.webp",
  "feature/emy.webp", "feature/avatar1.webp", "feature/avatar2.webp", "feature/avatar3.webp", "feature/avatar4.webp", "feature/avatar5.webp", "feature/avatar6.webp", "feature/avatar7.webp", "feature/emy-rund.webp", "news/v89-avatare.webp", "news/v89-boxen.webp", "news/v81-detail.webp", "news/v70-essen.webp", "news/v70-gericht.webp", "news/v70-snack.webp", "news/v70-emy.webp", "news/v70-tracker.webp", "news/v70-naehrstoffe.webp", "news/v70-menschen.webp",
  "fotos/paprikahendl-knoedel.jpg", "fotos/haehnchen-suess-sauer.jpg"];

self.addEventListener("install", e => {
  // Jede Datei einzeln laden: fehlt mal eine, scheitert nicht gleich das ganze Update.
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(FILES.map(f => c.add(new Request(f, { cache: "reload" }))))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Sofort aus dem Zwischenspeicher antworten (schnell & offline) und im Hintergrund die neueste
  // Version der App-Dateien holen – so kommen Änderungen an lebensmittel.js / rezepte.js beim nächsten Start an.
  // Videos (Startanimation): aus dem Zwischenspeicher, sonst direkt aus dem Netz – Teil-Antworten nie speichern
  if (/\.mp4$/.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req))));
    return;
  }
  // Manifest und Icons immer zuerst frisch aus dem Netz – sonst sieht Chrome beim Installieren alte Icons.
  const path = new URL(req.url).pathname;
  if (/manifest\.webmanifest$|\/freezit-[^/]*\.png$|\/icons\//.test(path)) {
    e.respondWith(caches.open(VERSION).then(c => fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => c.match(req, { ignoreSearch: true }))));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req, { cache: "no-cache" }).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || c.match("index.html"));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
