const CACHE_NAME = 'readoro-v5.2';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon.png',
    './img_rect_v3.jpg',
    './img_caps.png',
    './img_mediopunto.jpg',
    './gallery_circular_indirecta.jpg',
    './gallery_rect_esmeril.jpg',
    './gallery_herreria_redondas.jpg',
    './gallery_mediopunto_esmeril.jpg',
    './gallery_rect_dobleesmeril.jpg',
    './gallery_personalizado.jpg',
    './gallery_logotipos.jpg',
    './gallery_mediocirculo.jpg',
    './gallery_capsula_esmeril.jpg',
    './gallery_herreria.jpg',
    './gallery_circular_esmeril1.jpg',
    './gallery_circular_esmeril2.jpg',
    './gallery_kitty1.jpg',
    './gallery_kitty2.jpg',
    './gallery_stitch1.jpg',
    './gallery_stitch2.jpg',
    './gallery_organico_repisa.jpg',
    './gallery_capsula_herreria.jpg',
    './price_list_circ.png',
    './price_list_rect.png',
    './price_list_capsula.png',
    // Note: External Tailwind CDN will not be cached by this simple SW strategy 
    // effectively for offline use unless we download it, but this covers app shell.
    'https://cdn.tailwindcss.com'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => response || fetch(event.request))
    );
});
