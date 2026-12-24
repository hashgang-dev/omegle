const CACHE_NAME = 'hashgang-v523';

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/i18n.js',
  '/bad_words_config.js',
  '/ludo_game.js',
  '/gangs_ui.js',
  '/rubberband-processor.js',
  '/soundtouch-processor.js',
  '/socket.io.min.js',
  '/ads.js',
  '/ad_mediation_config.js',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/favicon-48x48.png',
  '/favicon-192x192.png',
  '/apple-touch-icon.webp',
  '/assets/icons/icon-192x192.png',
  '/assets/icons/icon-512x512.png',
  '/assets/icons/icon-maskable-192x192.png',
  '/assets/icons/icon-maskable-512x512.png',
  '/logo.webp',
  '/logo-sm.webp',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  const url = new URL(event.request.url);

  // Always bypass ServiceWorker cache for version.json (direct fetch from static server root/CDN)
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  const isImageOrFont = url.pathname.match(/\.(webp|png|jpg|jpeg|ico|svg|woff2?|ttf|eot)$/i);

  if (isImageOrFont) {
    // Cache-First with Network Fallback for static media assets
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          fetch(event.request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
            }
          }).catch(() => { });
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        });
      })
    );
  } else {
    // Network-First with 4s timeout fallback to cache so PWA reloads never hang
    event.respondWith(
      Promise.race([
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('sw_net_timeout')), 4000))
      ]).catch(() => caches.match(event.request).then((cached) => cached || (typeof Response !== 'undefined' && Response.error ? Response.error() : new Response('', { status: 504 }))))
    );
  }
});

// Web Push Notification & Click Handlers
function resolveNotificationUrl(relativeOrAbsolute) {
  if (!relativeOrAbsolute) return undefined;
  try {
    return new URL(relativeOrAbsolute, self.location.origin).href;
  } catch (e) {
    return relativeOrAbsolute;
  }
}

self.addEventListener('push', (event) => {
  let data = {
    title: '#GANG',
    body: 'Active chat rooms are buzzing! Tap to connect with a stranger now.',
    url: '/?source=push_notification',
    icon: '/assets/icons/icon-192x192.png',
    badge: '/favicon-48x48.png'
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      data = Object.assign(data, parsed);
    } catch (e) {
      data.body = event.data.text() || data.body;
    }
  }

  const options = {
    body: data.body,
    icon: resolveNotificationUrl(data.icon || '/assets/icons/icon-192x192.png'),
    badge: resolveNotificationUrl(data.badge || '/favicon-48x48.png'),
    vibrate: [200, 100, 200],
    tag: 'hg-broadcast',
    renotify: true,
    data: { url: data.url || '/' }
  };

  // Rich Media Banner support (displays large picture on Android & Desktop)
  if (data.image) {
    options.image = resolveNotificationUrl(data.image);
  }

  event.waitUntil(
    caches.match('/__hg_push_prefs.json').then((resp) => resp ? resp.json() : null).catch(() => null).then(async (prefs) => {
      let pushDict = (prefs && prefs.push) ? prefs.push : {};
      const targetLang = data.appLang || (prefs && prefs.lang) || 'en';
      const needsBodyInterp = !!(data.i18nParams && data.i18nBodyKey && !String(pushDict[data.i18nBodyKey] || '').includes('{{'));
      if (targetLang && targetLang !== 'en' && (needsBodyInterp || (data.i18nTitleKey && !pushDict[data.i18nTitleKey]) || (data.i18nBodyKey && !pushDict[data.i18nBodyKey]))) {
        try {
          const lRes = await fetch(`/locales/${encodeURIComponent(targetLang)}.json`);
          if (lRes && lRes.ok) {
            const lJson = await lRes.json();
            pushDict = Object.assign({}, pushDict, lJson);
          }
        } catch (_) {}
      }
      const interp = (str, params) => {
        if (!str || !params) return str;
        return String(str).replace(/\{\{(\w+)\}\}/g, (_, k) => (params[k] !== undefined && params[k] !== null) ? String(params[k]) : `{{${k}}}`);
      };
      let title = data.title || '#GANG';
      let body = data.body;
      if (data.i18nTitleKey && pushDict[data.i18nTitleKey]) {
        title = interp(pushDict[data.i18nTitleKey], data.i18nParams);
      }
      if (data.i18nBodyKey && pushDict[data.i18nBodyKey]) {
        const tpl = String(pushDict[data.i18nBodyKey]);
        const missingNameParam = !!(data.i18nParams && data.i18nParams.name && !tpl.includes('{{name}}'));
        if (!missingNameParam) {
          body = interp(tpl, data.i18nParams);
        }
      } else if (!event.data && pushDict['push.default_body']) {
        body = pushDict['push.default_body'];
      }
      options.body = body;
      return self.registration.showNotification(title, options);
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const rawTargetUrl = (event.notification.data && event.notification.data.url) || '/';
  const targetUrl = resolveNotificationUrl(rawTargetUrl) || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      const hasDeepLink = /[?&](invite|ludo|room|source=favorite_alert)=?/i.test(targetUrl);
      for (const client of windowClients) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          if (hasDeepLink && 'navigate' in client) {
            client.navigate(targetUrl).catch(() => {});
          }
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});

