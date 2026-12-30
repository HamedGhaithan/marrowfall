// The game used to keep itself on the device from this address. This takes its place: it lets go of the old copy, so that the page here can send the player on to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('marrowfall-')) await caches.delete(k); await self.clients.claim(); })()));
