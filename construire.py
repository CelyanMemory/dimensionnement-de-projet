# Assemble src/ en une seule page index.html, à la racine du dépôt (GitHub Pages)
import hashlib, json
from PIL import Image, ImageDraw
lire = lambda f: open('src/' + f, encoding='utf8').read()
page = lire('index.html')
assert page.count('/*APP*/') == 1
page = page.replace('/*APP*/', lire('data.js') + lire('calc.js') + lire('pdf.js') + lire('compte.js') + 'function demarrerAppli(){' + lire('app.js') + '}\n__entree();')
open('index.html', 'w', encoding='utf8').write(page)
open('manifest.webmanifest', 'w', encoding='utf8').write(json.dumps({'name': 'Dimensionnement de projet', 'short_name': 'Dimensionnement', 'lang': 'fr', 'start_url': './', 'scope': './', 'display': 'standalone', 'background_color': '#0b3c49', 'theme_color': '#0b3c49', 'icons': [{'src': f'icon-{s}.png', 'sizes': f'{s}x{s}', 'type': 'image/png'} for s in (192, 512)]}, ensure_ascii=False))
open('sw.js', 'w').write('''// Réseau d'abord ; copie locale de l'appli si hors connexion. Les données ne passent pas par ici.
const C='dim-clim';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const k=e.request.mode==='navigate'?'./':e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(k,x))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
// Messages : notification, et nombre sur l'icône
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(Promise.all([self.registration.showNotification(d.titre||'Dimensionnement de projet',{body:d.texte||'Nouveau message',icon:'icon-192.png',badge:'icon-192.png',tag:'messages',renotify:true}),self.navigator.setAppBadge?.(d.n||1).catch(()=>{}),clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.postMessage('voir')))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus().then(c=>c.postMessage('messages')):clients.openWindow('./#messages')))});
''')
im = Image.new('RGB', (1024, 1024), '#0b3c49'); d = ImageDraw.Draw(im)
d.polygon([(512, 170), (900, 470), (124, 470)], fill='#e07a3f'); d.rectangle((200, 470, 824, 840), fill='#f3f7f7'); d.rounded_rectangle((280, 520, 744, 590), 16, fill='#7fc4d1')
for x in (320, 512, 704): d.polygon([(x - 26, 590), (x + 26, 590), (x + 76, 760), (x - 76, 760)], fill='#b5dde5')
for s in (180, 192, 512): im.resize((s, s), Image.LANCZOS).save(f'icon-{s}.png')
