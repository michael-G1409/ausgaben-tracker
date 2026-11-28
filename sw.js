const SPEICHER = "ausgaben-tracker-v1";

// Beim ersten Besuch die Seite auf dem Gerät speichern
self.addEventListener("install", ereignis => {
  ereignis.waitUntil(caches.open(SPEICHER).then(cache => cache.add("./")));
});

// Erst das Internet versuchen, ohne Verbindung die gespeicherte Kopie nehmen
self.addEventListener("fetch", ereignis => {
  if (ereignis.request.method !== "GET") return;
  ereignis.respondWith(
    fetch(ereignis.request)
      .then(antwort => {
        if (antwort.ok) {
          const kopie = antwort.clone();
          caches.open(SPEICHER).then(cache => cache.put(ereignis.request, kopie));
        }
        return antwort;
      })
      .catch(() => caches.match(ereignis.request, { ignoreSearch: true }))
  );
});