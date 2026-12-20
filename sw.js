// Receives push messages and shows them. No caching: the site always loads fresh.
// iOS withdraws a subscription that receives pushes without showing anything,
// so every push ends in a notification, even when its content cannot be read.
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data.json();
  } catch {
    // Keep the defaults below.
  }
  event.waitUntil(self.registration.showNotification(data.title || 'The Rimmens', {
    body: data.body || '',
    icon: 'icons/icon-192.png',
    tag: data.tag,
    data: { open: data.open },
  }));
});

// A notification may name an event ("#event-<id>") to open the site at (js/poke.js).
// The sister sites share the address, so only a window of this site counts as open.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const open = event.notification.data?.open ?? '';
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const here = all.find((c) => c.url.startsWith(self.registration.scope));
    if (!here) return self.clients.openWindow(self.registration.scope + open);
    if (open) here.postMessage({ open });
    return here.focus();
  })());
});
