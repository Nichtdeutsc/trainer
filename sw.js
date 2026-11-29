// Офлайн-режим: после первого открытия сайт работает без интернета.
// При изменении файлов увеличь номер версии, чтобы браузер обновил кэш.
const VERSION = "v11";
const CACHE = "syntax-" + VERSION;
const FILES = [
    "./",
    "index.html",
    "rules.html",
    "core.js",
    "lexicon.js",
    "dict.js",
    "manifest.webmanifest",
    "icon.svg",
    "icons/eraser.png",
];

self.addEventListener("install", e => {
    // Большой словарь кладём в кэш сразу, чтобы офлайн он был доступен уже после первого визита.
    // Если его ещё нет на сервере, офлайн-режим всё равно устанавливается.
    e.waitUntil(
        caches
            .open(CACHE)
            .then(c => c.addAll(FILES).then(() => c.add("dict/ru.txt").catch(() => {})))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", e => {
    e.waitUntil(
        caches
            .keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(k => k.startsWith("syntax-") && k !== CACHE)
                        .map(k => caches.delete(k))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", e => {
    const req = e.request;
    if (req.method !== "GET") return;
    const url = new URL(req.url);
    const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
    if (url.origin !== location.origin && !isFont) return;
    // Сначала сеть (чтобы получать обновления), при отсутствии сети — кэш.
    e.respondWith(
        fetch(req)
            .then(res => {
                if (res.ok || res.type === "opaque") {
                    const copy = res.clone();
                    caches.open(CACHE).then(c => c.put(req, copy));
                }
                return res;
            })
            .catch(() =>
                caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html"))
            )
    );
});
