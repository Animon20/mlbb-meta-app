const cacheName = 'mlbb-meta-v2';

self.addEventListener('install', event => {
    console.log('App Engine Installed');
});

self.addEventListener('activate', event => {
    console.log('App Engine Activated');
});

// This listener is required by Android to trigger the "Install App" popup
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});
