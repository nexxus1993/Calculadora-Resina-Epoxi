// Service Worker — Calculadora Resina Epoxi
const CACHE_NAME = 'resina-calc-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

// Instalar y cachear archivos
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ASSETS.filter(a => !a.endsWith('.png') || false));
        }).catch(() => {
            // Si los iconos no existen aún, seguimos igual
            return caches.open(CACHE_NAME).then(cache => {
                return cache.addAll(['./index.html', './manifest.json']);
            });
        })
    );
    self.skipWaiting();
});

// Activar y limpiar caches viejos
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
            )
        )
    );
    self.clients.claim();
});

// Interceptar peticiones — Cache First
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(cached => {
            return cached || fetch(event.request).then(response => {
                // Guardar en caché si es una respuesta válida
                if (response && response.status === 200 && response.type === 'basic') {
                    const toCache = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, toCache);
                    });
                }
                return response;
            }).catch(() => {
                // Si todo falla, devolver index.html
                return caches.match('./index.html');
            });
        })
    );
});
