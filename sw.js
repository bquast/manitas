/* sw.js - keeps Manitas working offline.
   Network first: when online, a new version on GitHub Pages shows at once; offline, the cache is used.
   Change V when the list of files changes. */
const V = 'manitas-v11';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
	e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
	e.waitUntil(caches.keys()
		.then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
		.then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
	const r = e.request;
	if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
	e.respondWith(fetch(r).then(res => {
		if (res.ok) {
			const copy = res.clone();
			caches.open(V).then(c => c.put(r, copy));
		}
		return res;
	}).catch(() => caches.match(r, { ignoreSearch: true })
		.then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
