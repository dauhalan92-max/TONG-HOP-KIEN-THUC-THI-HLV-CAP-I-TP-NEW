const CACHE_NAME='hlv2026-v2-dungsai-safeoptions';
const ASSETS=[
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './games/atgt.html','./games/so-cap-cuu.html','./games/phuong-huong.html','./games/nghi-thuc-hoi.html','./games/doan-hoi.html','./games/kien-thuc-chung.html'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request).then(resp=>{const copy=resp.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return resp;}).catch(()=>caches.match(event.request)));
});
