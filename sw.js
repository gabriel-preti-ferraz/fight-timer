const CACHE = 'fighttimer-v1'
const FILES = [
    './',
    'index.html',
    'style.css',
    'script.js',
    'manifest.json',
    'assets/icons/192.png',
    'assets/icons/512.png',
]

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)))
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    )
})

self.addEventListener('fetch', (event) => {
    event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)))
})