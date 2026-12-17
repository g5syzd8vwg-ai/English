'use strict';
const CACHE='maritime-english-interview-v1.4.2';
const ASSETS=['./','./index.html','./app.js','./questions.json','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const url=new URL(event.request.url);
 const refreshFirst=url.pathname.endsWith('/questions.json')||url.pathname.endsWith('/app.js')||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/English/');
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(refreshFirst){
   try{
    const response=await fetch(event.request,{cache:'no-store'});
    if(response&&response.ok)await cache.put(event.request,response.clone());
    return response;
   }catch(error){
    const cached=await cache.match(event.request);
    if(cached)return cached;
    throw error;
   }
  }
  const cached=await cache.match(event.request);
  if(cached)return cached;
  const response=await fetch(event.request);
  if(response&&response.ok)await cache.put(event.request,response.clone());
  return response;
 })());
});
