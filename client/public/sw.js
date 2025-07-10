const CACHE_NAME = 'labsync-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});

// Background sync for offline data
self.addEventListener('sync', event => {
  if (event.tag === 'background-sync') {
    event.waitUntil(syncOfflineData());
  }
});

async function syncOfflineData() {
  try {
    const response = await fetch('/api/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operations: await getOfflineOperations()
      })
    });
    
    if (response.ok) {
      await clearOfflineOperations();
    }
  } catch (error) {
    console.error('Background sync failed:', error);
  }
}

async function getOfflineOperations() {
  // This would integrate with IndexedDB to get pending operations
  return [];
}

async function clearOfflineOperations() {
  // This would clear the offline operations from IndexedDB
}
