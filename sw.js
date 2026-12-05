/* МАРСИ-lite · service worker · офлайн-режим для PWA-установки.
   Кэширует единственную страницу приложения и её ассеты; стратегия stale-while-revalidate:
   мгновенный ответ из кэша + тихое обновление в фоне. Запросы к другим origin (например,
   опциональный LLM-endpoint из настроек) и не-GET запросы не перехватываются вовсе —
   приложение по-прежнему ничего не отправляет наружу без ведома пользователя.
   При изменении index.html подними номер версии CACHE — старый кэш удалится сам. */
'use strict';
const CACHE = 'marsi-lite-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreVary: true });
  const refresh = fetch(request).then((response) => {
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  }).catch(() => null);
  if (cached) return cached;
  const fresh = await refresh;
  if (fresh) return fresh;
  const shell = await cache.match('./index.html');
  if (shell) return shell;
  return new Response('МАРСИ-lite: офлайн и кэш пуст', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(staleWhileRevalidate(request));
});
