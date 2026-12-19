const CACHE = 'hoja-modular-v013-pwa-1';
const APP = new URL('Hoja_Modular_DnD_v0.13_DM_Prueba_23_Mesa%20(2).html', self.registration.scope).href;
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',APP].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install', event => {event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);await self.skipWaiting();})());});
self.addEventListener('activate', event => {event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('hoja-modular-v013-pwa-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch', event => {const request=event.request;if(request.method!=='GET'||!ASSETS.includes(request.url))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request);if(response.ok){await cache.put(request,response.clone());return response;}const old=await cache.match(request);return old||response;}catch(e){return (await cache.match(request))||Response.error();}})());});
