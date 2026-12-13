/* Sharara service worker: يخلّي التطبيق يشتغل أوفلاين */
const V = 'sharara-v40';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './config.js'];
const IMGS = ["./img/12-0.webp", "./img/12-10.webp", "./img/12-14.webp", "./img/12-15.webp", "./img/12-3.webp", "./img/12-5.webp", "./img/12-9.webp", "./img/13-0.webp", "./img/13-10.webp", "./img/13-11.webp", "./img/13-12.webp", "./img/13-14.webp", "./img/13-15.webp", "./img/13-2.webp", "./img/13-3.webp", "./img/13-4.webp", "./img/13-5.webp", "./img/13-7.webp", "./img/13-8.webp", "./img/13-9.webp", "./img/14-0.webp", "./img/14-1.webp", "./img/14-12.webp", "./img/14-13.webp", "./img/14-14.webp", "./img/14-15.webp", "./img/14-2.webp", "./img/14-3.webp", "./img/14-4.webp", "./img/14-5.webp", "./img/14-6.webp", "./img/14-7.webp", "./img/14-8.webp", "./img/2-0.webp", "./img/2-1.webp", "./img/2-10.webp", "./img/2-11.webp", "./img/2-12.webp", "./img/2-13.webp", "./img/2-14.webp", "./img/2-15.webp", "./img/2-2.webp", "./img/2-3.webp", "./img/2-4.webp", "./img/2-5.webp", "./img/2-6.webp", "./img/2-7.webp", "./img/2-8.webp", "./img/2-9.webp", "./img/3-0.webp", "./img/3-1.webp", "./img/3-10.webp", "./img/3-11.webp", "./img/3-12.webp", "./img/3-13.webp", "./img/3-14.webp", "./img/3-15.webp", "./img/3-2.webp", "./img/3-3.webp", "./img/3-4.webp", "./img/3-5.webp", "./img/3-6.webp", "./img/3-7.webp", "./img/3-8.webp", "./img/3-9.webp", "./img/4-0.webp", "./img/4-1.webp", "./img/4-10.webp", "./img/4-11.webp", "./img/4-12.webp", "./img/4-13.webp", "./img/4-14.webp", "./img/4-15.webp", "./img/4-2.webp", "./img/4-3.webp", "./img/4-4.webp", "./img/4-5.webp", "./img/4-6.webp", "./img/4-7.webp", "./img/4-8.webp", "./img/4-9.webp", "./img/6-0.webp", "./img/6-1.webp", "./img/6-10.webp", "./img/6-11.webp", "./img/6-12.webp", "./img/6-13.webp", "./img/6-14.webp", "./img/6-15.webp", "./img/6-2.webp", "./img/6-3.webp", "./img/6-4.webp", "./img/6-5.webp", "./img/6-6.webp", "./img/6-7.webp", "./img/6-8.webp", "./img/6-9.webp", "./img/8-0.webp", "./img/8-1.webp", "./img/8-10.webp", "./img/8-12.webp", "./img/8-13.webp", "./img/8-14.webp", "./img/8-15.webp", "./img/8-3.webp", "./img/8-4.webp", "./img/8-5.webp", "./img/8-7.webp", "./img/8-8.webp", "./img/8-9.webp", "./img/9-0.webp", "./img/9-1.webp", "./img/9-10.webp", "./img/9-11.webp", "./img/9-12.webp", "./img/9-13.webp", "./img/9-14.webp", "./img/9-15.webp", "./img/9-2.webp", "./img/9-3.webp", "./img/9-4.webp", "./img/9-5.webp", "./img/9-6.webp", "./img/9-7.webp", "./img/9-8.webp", "./img/9-9.webp", "./img/people/p1.webp", "./img/people/p2.webp", "./img/people/p3.webp", "./img/people/p4.webp", "./img/people/p5.webp", "./img/people/p6.webp", "./img/people/p7.webp", "./img/people/p8.webp"];   /* صور المفردات والأفاتار: تُحمَّل مرة وحدة وتبقى للأوفلاين */
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE).then(() => Promise.all(IMGS.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;          /* لا نخزّن طلبات الخادم أو المواقع الخارجية */
  if (r.mode === 'navigate') {                                             /* الصفحة: الشبكة أولاً ثم النسخة المحفوظة */
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put('./index.html', cp)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {  /* الصور والأصوات: المحفوظ أولاً ثم الشبكة */
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res;
  })));
});

/* ===== التذكير اليومي ===== */
const NOTE = { icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'daily', dir: 'rtl', lang: 'ar' };
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || 'شرارة', { ...NOTE, body: d.body || 'وقت تمرين اليوم! حافظ على سلسلتك.' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'daily-reminder') return;
  e.waitUntil((async () => {
    const r = await (await caches.open('sharara-meta')).match('meta'), m = r ? await r.json() : {};
    if (m.on && m.last !== new Date().toDateString()) await self.registration.showNotification('شرارة', { ...NOTE, body: 'ما تمرّنت اليوم بعد. خمس دقايق بتحافظ على سلسلتك!' });
  })());
});
