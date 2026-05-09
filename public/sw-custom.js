// UAF Campus Map — Custom Service Worker
// Tile caching + offline support

const TILE_CACHE = "uaf-map-tiles";
const APP_CACHE  = "uaf-app-v1";

// UAF Campus tile coordinates (zoom 14-18)
// ArcGIS tile URL: /MapServer/tile/{z}/{y}/{x}
const UAF_CENTER = { lat: 31.430, lng: 73.075 };
const ZOOM_LEVELS = [14, 15, 16, 17, 18];

// Lat/Lng ko tile coordinates mein convert karo
function latLngToTile(lat, lng, zoom) {
  const x = Math.floor(((lng + 180) / 360) * Math.pow(2, zoom));
  const y = Math.floor(
    ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) *
      Math.pow(2, zoom)
  );
  return { x, y };
}

// UAF campus ke around tiles generate karo
function generateUAFTileUrls() {
  const urls = [];
  const base = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile";

  ZOOM_LEVELS.forEach((zoom) => {
    // Har zoom level par campus ke around 5x5 grid of tiles
    const radius = zoom >= 17 ? 3 : zoom >= 16 ? 2 : 1;
    const center = latLngToTile(UAF_CENTER.lat, UAF_CENTER.lng, zoom);

    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const x = center.x + dx;
        const y = center.y + dy;
        urls.push(`${base}/${zoom}/${y}/${x}`);
      }
    }
  });

  return urls;
}

// ── Install: UAF tiles pre-cache karo ──────────────────────────
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(TILE_CACHE);
      const tileUrls = generateUAFTileUrls();

      console.log(`[SW] Pre-caching ${tileUrls.length} UAF tiles...`);

      // Tiles batch mein fetch karo (server par load na daalo)
      const BATCH_SIZE = 10;
      for (let i = 0; i < tileUrls.length; i += BATCH_SIZE) {
        const batch = tileUrls.slice(i, i + BATCH_SIZE);
        await Promise.allSettled(
          batch.map((url) =>
            fetch(url, { mode: "no-cors" })
              .then((res) => cache.put(url, res))
              .catch(() => {}) // Individual tile fail hone par ignore karo
          )
        );
      }

      console.log(`[SW] UAF tile pre-caching complete.`);
      self.skipWaiting();
    })()
  );
});

// ── Activate: Purana cache saaf karo ──────────────────────────
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== TILE_CACHE && k !== APP_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// ── Fetch: Har request intercept karo ─────────────────────────
self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // ArcGIS tiles — Cache First strategy
  if (url.includes("arcgisonline.com") && url.includes("MapServer/tile")) {
    event.respondWith(
      caches.open(TILE_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached; // Cache hit — instant serve

        // Cache miss — network se fetch karo aur save karo
        try {
          const response = await fetch(event.request, { mode: "no-cors" });
          if (response.status === 0 || response.ok) {
            cache.put(event.request, response.clone());
          }
          return response;
        } catch {
          // Network bhi fail — kuch nahi kar sakte (blank tile)
          return new Response("", { status: 503 });
        }
      })
    );
    return;
  }

  // Baaki sab — Network First (offline mein cache fallback)
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
