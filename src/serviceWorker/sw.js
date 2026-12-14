// Service worker: makes the app installable and usable offline.
// Built by vite/serviceWorker.js, which fills in VERSION, SHELL and SPRITES.
const VERSION = '__VERSION__';
const SHELL = __SHELL__;
const SPRITES = __SPRITES__;

// the app itself changes with every build; pictures, cries and data stay across builds
const SHELL_CACHE = 'shell-' + VERSION;
const MEDIA_CACHE = 'media-v1';
const DATA_CACHE = 'data-v1';

const scope = new URL(self.registration.scope);
const local = (path) => new URL(path, scope).href;
const INDEX = local('index.html');

// servers answer with "Vary: Origin" or "Vary: Accept-Encoding": stored files must match anyway
const lookup = (cache_name) => ({ cacheName: cache_name, ignoreVary: true });

// fetch and store, unless the file is missing; quiet, a failure only means "not offline yet"
async function store(cache, url) {
    const response = await fetch(url);
    if (response.ok) await cache.put(url, response.clone());
    return response;
}

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        // the shell must be complete, otherwise the old version stays active
        const shell = await caches.open(SHELL_CACHE);
        await shell.addAll(SHELL.map(local));

        // the list shows a sprite for every pokemon: fetch the ones not stored yet (about 4 MB once)
        const media = await caches.open(MEDIA_CACHE);
        const missing = [];
        for (const url of SPRITES.map(local)) if (!await media.match(url, { ignoreVary: true })) missing.push(url);
        await Promise.allSettled(missing.map(url => store(media, url)));

        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keep = [SHELL_CACHE, MEDIA_CACHE, DATA_CACHE];
        const names = await caches.keys();
        await Promise.all(names.filter(name => !keep.includes(name)).map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});

// <audio> asks for byte ranges: answer them from the stored file (Safari plays nothing otherwise)
async function sliceRange(request, response) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') ?? '');
    if (!range) return response;

    const body = await response.arrayBuffer();
    const start = range[1] ? Number(range[1]) : Math.max(0, body.byteLength - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), body.byteLength - 1) : body.byteLength - 1;

    return new Response(body.slice(start, end + 1), {
        status: 206,
        headers: {
            'Content-Type': response.headers.get('Content-Type') ?? 'audio/mpeg',
            'Content-Range': `bytes ${start}-${end}/${body.byteLength}`,
            'Content-Length': String(end - start + 1)
        }
    });
}

// pictures and cries never change: once stored, they come from the cache
async function cacheFirst(request) {
    const cache = await caches.open(MEDIA_CACHE);
    // by url: the range header of <audio> must not prevent a match
    const response = await cache.match(request.url, { ignoreVary: true }) ?? await store(cache, request.url);
    return sliceRange(request, response);
}

// data may change with a new scrape: answer from the cache, refresh it in the background
async function staleWhileRevalidate(event) {
    const cache = await caches.open(DATA_CACHE);
    const cached = await cache.match(event.request, { ignoreVary: true });
    const refresh = store(cache, event.request);

    if (!cached) return refresh;
    event.waitUntil(refresh.catch(() => null));
    return cached;
}

// pages: the newest version if online, the stored one otherwise
async function networkFirst(request) {
    try {
        return await fetch(request);
    } catch {
        return await caches.match(INDEX, lookup(SHELL_CACHE)) ?? Response.error();
    }
}

const MEDIA = /^\/(pokemon_sprites|pokemon_artwork|pokemon_cries|background|favicon)\//;

// files of the shell first (the logo is a favicon), then by kind
async function respond(event, path) {
    const { request } = event;
    const shell = await caches.match(request, lookup(SHELL_CACHE));

    if (shell) return shell;
    if (path.startsWith('/data/')) return staleWhileRevalidate(event);
    if (MEDIA.test(path)) return cacheFirst(request);
    return fetch(request);
}

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== scope.origin) return;

    const path = '/' + url.pathname.slice(scope.pathname.length);
    event.respondWith(request.mode === 'navigate' ? networkFirst(request) : respond(event, path));
});
