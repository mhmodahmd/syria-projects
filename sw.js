// النظام انتقل إلى رابط آخر: هذا الملف يحل محل عامل الخدمة القديم، فيمسح ما حفظه ويزيل نفسه من الأجهزة
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.registration.unregister()));
});
