/* Cache fonts first, prefer fresh app code, resolve assets within the worker scope. */
const CACHE_NAME = "plinta-os-v9";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/ai-hub.html",
  "/tools.html",
  "/articles.html",
  "/articles/01-qwen4-local-12gb-gpu.html",
  "/articles/02-why-ai-agents-lie-about-ui.html",
  "/history.html",
  "/godmode.html",
  "/prompts.html",
  "/roadmap.html",
  "/404.html",
  "/assets/plinta/forms/0.webp",
  "/assets/plinta/forms/1.webp",
  "/assets/plinta/forms/2.webp",
  "/assets/plinta/forms/3.webp",
  "/assets/plinta/forms/4.webp",
  "/css/ai-hub.css",
  "/css/godmode.css",
  "/css/plinta-os.css",
  "/css/styles.css",
  "/css/tokens.css",
  "/css/workspace.css",
  "/js/ai-hub.js",
  "/js/app.js",
  "/js/config.js",
  "/js/data-ai-hub.js",
  "/data/ai-hub.json",
  "/js/data-creators.js",
  "/js/data-history.js",
  "/js/data-prompts.js",
  "/js/data-roadmap.js",
  "/js/flags-and-icons.js",
  "/js/godmode.js",
  "/js/history.js",
  "/js/labs.js",
  "/js/i18n-ui.js",
  "/js/plinta-i18n.js",
  "/js/i18n-locales-a.js",
  "/js/i18n-locales-b.js",
  "/js/i18n-locales-c.js",
  "/js/plinta-shell.js",
  "/js/plinta-terms.js",
  "/js/sculpture.js",
  "/js/tools-engine.js",
  "/js/workspace.js",
  "/js/sketches.js",
  "/css/sketches.css",
  "/assets/plinta/amber-plinth.jpg",
  "/rss.xml",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/css/fonts.css",
  "/fonts/golos-text-latin.woff2",
  "/fonts/golos-text-cyrillic.woff2",
  "/fonts/jetbrains-mono-latin.woff2"
].map(path => new URL("." + path, self.registration.scope).href);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("plinta-os-") && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Immutable WOFF2 fonts & fonts.css: Cache-First so reloads NEVER wait or swap fonts
  if (url.pathname.endsWith(".woff2") || url.pathname === "/css/fonts.css") {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached ||
        fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
      )
    );
    return;
  }

  // HTML, CSS, JS, Images: Network-First (zero stale-cache flash on reload, offline fallback intact)
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
