const CACHE = 'con-market-v2';
const CORE = ['/', '/en/', '/zh/', '/ko/', '/favicon.svg', '/site.webmanifest', '/con-market-hero.svg'];
self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('con-market-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  const mapRoute = /^\/(?:(en|zh|ko)\/)?da-nang-travel-map(?:\/|\.html|\/index\.html)?$/.exec(url.pathname);
  if (mapRoute) {
    const language = mapRoute[1] || 'vi';
    const offlineMessage = {
      vi: 'Bản đồ Đà Nẵng hiện không tải được. Hãy kết nối mạng và thử lại.',
      en: 'The Da Nang map is unavailable offline. Reconnect and try again.',
      zh: '离线时无法加载岘港地图。请连接网络后重试。',
      ko: '오프라인에서는 다낭 지도를 열 수 없습니다. 인터넷에 연결한 뒤 다시 시도하세요.'
    }[language];
    event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => new Response(offlineMessage, {
      status: 503,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Language': language,
        'Cache-Control': 'no-store'
      }
    })));
    return;
  }
  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached => {
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const lang = url.pathname.match(/^\/(en|zh|ko)(?:\/|$)/)?.[1];
      return caches.match(lang ? '/' + lang + '/' : '/');
    }
    return Response.error();
  })));
});
