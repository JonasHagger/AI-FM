/* Service Worker — automatisch generiert von build_app.py.
   Version = Build-Zeitstempel: jeder Neubau ersetzt den alten Cache. */
const VERSION = "study-20261223122024";
const ASSETS = [
  "./",
  "./L01_Foundation_Models.html",
  "./L02_Prompting_and_LLM_Agents.html",
  "./L06_RAG_and_Memory.html",
  "./L07_Context_and_Multi_Agent.html",
  "./L08_Self_Improvement.html",
  "./X3_Selected_Coding_Agents.html",
  "./X5_Selected_Evaluation.html",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((cached) => {
    const fetched = fetch(e.request).then((resp) => {
      if (resp && resp.ok) {
        const copy = resp.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
      }
      return resp;
    }).catch(() => cached);
    return cached || fetched;
  }));
});
