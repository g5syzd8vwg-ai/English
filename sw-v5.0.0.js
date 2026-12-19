'use strict';
const CACHE='maritime-english-auditor-v5.0.0';
const ASSETS=['./','./index.html','./app-v5.0.0.js','./question_bank.v5.0.0.json','./LANGUAGE_ASSESSMENT_STANDARD_v4.0.0.md','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const u=new URL(e.request.url);const fresh=['/question_bank.v5.0.0.json','/app-v5.0.0.js','/index.html','/English/'].some(p=>u.pathname.endsWith(p));e.respondWith((async()=>{const c=await caches.open(CACHE);if(fresh){try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok)await c.put(e.request,r.clone());return r}catch(err){const old=await c.match(e.request);if(old)return old;throw err}}const old=await c.match(e.request);if(old)return old;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r})())});
