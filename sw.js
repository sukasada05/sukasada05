// Service worker for DUKOPS
const CACHE_NAME = 'dukops-v57';
const CDN_URLS = [
    'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];
const CDN_HOSTS = new Set(['cdnjs.cloudflare.com', 'cdn.jsdelivr.net']);
const PRECACHE_URLS = [
    'index.html',
    'aktivasi.html',
    'thankyou.html',
    'app.js',
    'html2canvas.min.js',
    'site.webmanifest',
    'js/indonesian-voice.js',
    'js/license-config.js',
    'js/license.js',
    'js/report-sync.js',
    'js/thankyou-speech.js',
    'js/header-background.js',
    'css/main.css',
    'css/action-buttons.css',
    'css/attendance.css',
    'css/base.css',
    'css/buttons.css',
    'css/cursor.css',
    'css/form.css',
    'css/hanpangan.css',
    'css/header.css',
    'css/navigation.css',
    'css/notification.css',
    'css/popup.css',
    'css/preview-fixes.css',
    'css/remove-tabs.css',
    'css/responsive.css',
    'css/slider-volume.css',
    'css/splash.css',
    'css/tab-absen.css',
    'css/thankyou-popup.css',
    'data/desa-list.json',
    'data/local-data.js',
    'data/coordinates/Ambengan.json',
    'data/coordinates/Gitgit.json',
    'data/coordinates/Kayu%20Putih.json',
    'data/coordinates/Padang%20Bulia.json',
    'data/coordinates/Pancasari.json',
    'data/coordinates/Panji%20Anom.json',
    'data/coordinates/Panji.json',
    'data/coordinates/Pegadungan.json',
    'data/coordinates/Pegayaman.json',
    'data/coordinates/Sambangan.json',
    'data/coordinates/Selat.json',
    'data/coordinates/Silangjana.json',
    'data/coordinates/Sukasada.json',
    'data/coordinates/Tegallinggah.json',
    'data/coordinates/Wanagiri.json',
    'running-txt/running.txt',
    'header/header-background.png',
    'header/kamuflase.png',
    'logo/logo-1.png',
    'icons/favicon.ico',
    'icons/favicon.svg',
    'icons/favicon-16x16.png',
    'icons/favicon-32x32.png',
    'icons/favicon-96x96.png',
    'icons/apple-touch-icon.png',
    'icons/web-app-manifest-192x192.png',
    'icons/web-app-manifest-512x512.png',
    'fonts/SpecialElite-Regular.ttf'
];

async function cacheOfflineDependency(cache, url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (response.ok || response.type === 'opaque') {
            await cache.put(url, response);
        } else {
            console.warn(`Could not cache offline dependency (${response.status}): ${url}`);
        }
    } catch (error) {
        console.warn(`Could not cache offline dependency: ${url}`, error);
    } finally {
        clearTimeout(timeout);
    }
}

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        const appShell = PRECACHE_URLS.map(path => new URL(path, self.registration.scope).href);
        await cache.addAll(appShell);

        await Promise.all(CDN_URLS.map(url => cacheOfflineDependency(cache, url)));
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => Promise.all(
            cacheNames.map(cacheName => cacheName.startsWith('dukops-') && cacheName !== CACHE_NAME ? caches.delete(cacheName) : Promise.resolve())
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== 'GET' || (url.origin !== self.location.origin && !CDN_HOSTS.has(url.hostname))) return;

    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const response = await fetch(request);
                if (response && response.ok) {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(request, response.clone());
                }
                return response;
            } catch (error) {
                const cachedPage = await caches.match(request, { ignoreSearch: true })
                    || await caches.match(new URL('index.html', self.registration.scope).href);
                if (cachedPage) return cachedPage;
                return new Response('Anda sedang offline. Hubungkan perangkat ke internet lalu coba lagi.', {
                    status: 503,
                    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                });
            }
        })());
        return;
    }

    event.respondWith((async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        try {
            const response = await fetch(request);
            if (response && (response.ok || response.type === 'opaque')) {
                const cache = await caches.open(CACHE_NAME);
                await cache.put(request, response.clone());
            }
            return response;
        } catch (error) {
            return new Response('Offline: resource is not cached.', {
                status: 503,
                headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
        }
    })());
});
