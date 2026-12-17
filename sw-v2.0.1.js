'use strict';
const CACHE='maritime-english-interview-v2.0.1';
const ASSETS=['./','./index.html','./app-v2.0.1.js','./language_questions.v2.0.1.json','./LANGUAGE_ASSESSMENT_STANDARD.md','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const url=new URL(event.request.url);
 const refreshFirst=['/language_questions.v2.0.1.json','/LANGUAGE_ASSESSMENT_STANDARD.md','/app-v2.0.1.js','/index.html','/English/'].some(path=>url.pathname.endsWith(path));
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(refreshFirst){
   try{const response=await fetch(event.request,{cache:'no-store'});if(response&&response.ok)await cache.put(event.request,response.clone());return response}
   catch(error){const cached=await cache.match(event.request);if(cached)return cached;throw error}
  }
  const cached=await cache.match(event.request);if(cached)return cached;
  const response=await fetch(event.request);if(response&&response.ok)await cache.put(event.request,response.clone());return response;
 })());
});
