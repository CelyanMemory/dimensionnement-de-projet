// Réseau d'abord ; copie locale de l'appli si hors connexion. Les données ne passent pas par ici.
const C='dim-clim';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const k=e.request.mode==='navigate'?'./':e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(k,x))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
// Messages : notification, et nombre sur l'icône
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(Promise.all([self.registration.showNotification(d.titre||'Dimensionnement de projet',{body:d.texte||'Nouveau message',icon:'icon-192.png',badge:'icon-192.png',tag:'messages',renotify:true}),self.navigator.setAppBadge?.(d.n||1).catch(()=>{}),clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.postMessage('voir')))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus().then(c=>c.postMessage('messages')):clients.openWindow('./#messages')))});
