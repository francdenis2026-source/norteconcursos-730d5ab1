// Service worker do Norte Concurso: deixa o app instalável e abrir sem conexão.
//
// Cache apenas de arquivos estáticos. Sessões, páginas HTML e dados de alunos
// nunca são persistidos pelo service worker; sem rede, mostramos a tela offline.
const VERSION = "v18";
const SHELL_CACHE = `norte-app-shell-${VERSION}`;
const ASSET_CACHE = `norte-assets-${VERSION}`;
const SHELL_ASSETS = [
  "/manifest.webmanifest",
  "/media/brand/norte-mark.svg",
  "/icons/norte-horizonte-192.png",
  "/icons/norte-horizonte-512.png",
  "/icons/norte-horizonte-maskable-512.png",
  "/icons/norte-horizonte-apple-180.png",
  "/icons/icon-256.png",
  "/favicon.svg",
  "/favicon.ico",
  "/icons/favicon-32.png",
  "/icons/norte-192.png",
  "/icons/norte-512.png",
  "/icons/norte-maskable-512.png",
  "/icons/apple-touch-norte-180.png",
  "/media/brand/norte-identity/emblema.svg",
  "/offline.html",
  "/media/hero/hero-norte-impacto.webp",
  "/media/hero/home-bg-texture.webp",
  "/media/hero/norte-atmosphere.webp",
  "/media/brand/norte-identity/emblema-premium.webp",
];
const MAX_ASSETS = 220;
const KEEP = [SHELL_CACHE, ASSET_CACHE];
const OWN_CACHE = /^norte-(?:app-shell|assets|pages)-/;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then(async (cache) => {
        // A tela offline é essencial; imagens decorativas não podem bloquear a instalação.
        await cache.addAll(["/offline.html", "/manifest.webmanifest", "/icons/norte-192.png", "/icons/norte-512.png"]);
        await Promise.allSettled(
          SHELL_ASSETS.filter((path) => !["/offline.html", "/manifest.webmanifest", "/icons/norte-192.png", "/icons/norte-512.png"].includes(path)).map((path) => cache.add(path)),
        );
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => OWN_CACHE.test(key) && !KEEP.includes(key)).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  // As chaves vêm na ordem de inserção: apaga as mais antigas.
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((key) => cache.delete(key)));
}

async function remember(cacheName, request, response, max) {
  if (!response || !response.ok || response.redirected || response.type === "opaque" || /(?:private|no-store)/i.test(response.headers.get("cache-control") || "")) return;
  const cache = await caches.open(cacheName);
  await cache.put(request, response);
  if (max) await trim(cacheName, max);
}


self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch {
      data = { title: "Norte Concursos", body: event.data?.text() ?? "Há uma novidade na plataforma." };
    }
    await self.registration.showNotification(String(data.title || "Norte Concursos").slice(0, 55), {
      body: String(data.body || "Há uma novidade para você.").slice(0, 180),
      icon: data.icon || "/icons/norte-192.png",
      badge: data.badge || "/icons/favicon-32.png",
      tag: data.tag || "norte-notification",
      renotify: false,
      data: { url: data.url || "/dashboard" },
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const raw = event.notification.data?.url || "/dashboard";
  const target = new URL(raw, self.location.origin);
  if (target.origin !== self.location.origin) target.href = new URL("/dashboard", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const existing = windows.find((client) => client.url.startsWith(self.location.origin));
    if (existing) {
      await existing.navigate(target.href);
      return existing.focus();
    }
    return self.clients.openWindow(target.href);
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação dinâmica nunca vai ao cache: protege a sessão e impede HTML antigo
  // (inclusive URLs de autenticação) de reaparecer depois de logout/deploy.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-store" }).catch(async () => {
        const cache = await caches.open(SHELL_CACHE);
        const fallback = await cache.match("/offline.html");
        if (!fallback) return new Response("Sem conexão. Verifique a rede e tente novamente.", {
          status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
        // Recria a resposta para preservar o endereço solicitado durante a reconexão.
        const headers = new Headers(fallback.headers);
        headers.delete("content-encoding");
        headers.delete("content-length");
        headers.set("cache-control", "no-store");
        return new Response(fallback.body, { status: fallback.status, headers });
      }),
    );
    return;
  }

  // Arquivos com hash no nome: guardados na primeira vez e servidos do cache depois.
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.open(ASSET_CACHE).then((cache) => cache.match(request)).then(
        (hit) =>
          hit ||
          fetch(request).then((response) => {
            event.waitUntil(remember(ASSET_CACHE, request, response.clone(), MAX_ASSETS).catch(() => {}));
            return response;
          }),
      ),
    );
    return;
  }

  if (!SHELL_ASSETS.includes(url.pathname)) return;
  // Rede primeiro: um ícone/manifesto velho não fica preso para sempre.
  event.respondWith(
    fetch(request)
      .then((response) => {
        event.waitUntil(remember(SHELL_CACHE, url.pathname, response.clone(), 0).catch(() => {}));
        return response;
      })
      .catch(async () => {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(url.pathname)) || Response.error();
      }),
  );
});
