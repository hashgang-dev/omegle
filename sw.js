const CACHE_NAME = 'hashgang-v496';

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/i18n.js',
  '/bad_words_config.js',
  '/ludo_game.js',
  '/gangs_ui.js',
  '/assets/dice-roll.mp3',
  '/rubberband-processor.js',
  '/rubberband.wasm',
  '/soundtouch-processor.js',
  '/socket.io.min.js',
  '/ads.js',
  '/ad_mediation_config.js',
  '/website.html',
  '/press.html',
  '/terms-of-service.html',
  '/privacy-policy.html',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/favicon-48x48.png',
  '/favicon-192x192.png',
  '/apple-touch-icon.png',
  '/apple-touch-icon.webp',
  '/assets/icons/icon-192x192.png',
  '/assets/icons/icon-512x512.png',
  '/assets/icons/icon-maskable-192x192.png',
  '/assets/icons/icon-maskable-512x512.png',
  '/logo.webp',
  '/logo-sm.webp',
  '/og-image.webp',
  '/logo.png',
  '/qr-code.png',
  '/manifest.json',
  '/sitemap.xml',
  '/robots.txt',
  '/blog/index.html',
  '/blog/top-omegle-alternatives.html',
  '/blog/free-video-chat-no-login.html',
  '/blog/ometv-vs-hashgang-chat.html',
  '/blog/how-to-favorite-strangers-and-get-online-alerts.html',
  '/blog/mobile-pwa-stranger-video-chat.html',
  '/blog/p2p-webrtc-video-chat-explained.html',
  '/blog/safe-anonymous-video-chat-guide.html',
  '/blog/end-to-end-encryption-anonymous-chat.html',
  '/blog/global-stranger-chat-tips.html',
  '/blog/faq-frequently-asked-questions.html',
  '/blog/best-stranger-chat-apps-for-college-students.html',
  '/blog/how-to-fix-camera-permission-issues.html',
  '/blog/language-exchange-video-chat.html',
  '/blog/is-stranger-video-chat-safe-for-women.html',
  '/blog/how-p2p-reduces-server-lag-and-buffering.html',
  '/blog/camsurf-vs-hashgang-chat.html',
  '/blog/emerald-chat-vs-hashgang-chat.html',
  '/blog/chatroulette-vs-hashgang-chat.html',
  '/blog/how-anti-screen-recording-trace-watermark-works.html',
  '/blog/why-free-unlimited-video-chat-beats-coin-paywalls.html',
  '/blog/zero-wait-instant-video-chat-matchmaking.html',
  '/blog/free-online-voice-changer-stranger-chat-no-download.html',
  '/blog/how-to-install-stranger-chat-pwa-android-ios.html',
  '/blog/anonymous-random-voice-chat-no-login.html',
  '/blog/anonymous-text-chat-strangers-no-registration.html',
  '/blog/3-way-text-voice-video-stranger-chat-guide.html',
  '/blog/direct-personal-invite-stranger-chat.html',
  '/blog/how-session-trace-codes-and-it-rules-compliance-protect-users.html',
  '/blog/why-hashgang-chat-is-legally-compliant-and-safe-omegle-alternative.html',
  '/blog/how-to-share-photos-and-videos-in-anonymous-stranger-chat.html',
  '/blog/monkey-app-vs-hashgang-chat.html',
  '/blog/coomeet-vs-hashgang-chat-review.html',
  '/blog/how-to-practice-spoken-english-with-strangers-free.html',
  '/blog/do-you-need-vpn-for-stranger-video-chat.html',
  '/blog/bored-at-night-fun-ways-to-talk-to-strangers-online.html',
  '/blog/stranger-chat-mini-games-play-with-strangers.html',
  '/blog/multiplayer-ludo-board-game-stranger-chat-guide.html',
  '/blog/public-group-lounge-consensual-stranger-chat.html'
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
    // Network-First for HTML, JS, CSS, and API requests to ensure fresh deployments
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match(event.request);
        })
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
      if (targetLang && targetLang !== 'en' && ((data.i18nTitleKey && !pushDict[data.i18nTitleKey]) || (data.i18nBodyKey && !pushDict[data.i18nBodyKey]))) {
        try {
          const lRes = await fetch(`/locales/${encodeURIComponent(targetLang)}.json`);
          if (lRes && lRes.ok) {
            const lJson = await lRes.json();
            pushDict = Object.assign({}, lJson, pushDict);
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
        body = interp(pushDict[data.i18nBodyKey], data.i18nParams);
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

