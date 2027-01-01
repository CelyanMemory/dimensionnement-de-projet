/* Connexion, comptes et synchronisation des projets (Supabase). La clé ci-dessous est publique : ce sont les règles de la base qui protègent les données. */
const BASE='https://houjdxocwuvuvuvfqgtc.supabase.co',CLE='sb_publishable_xw5KMnG_1GCK3pEWQNtVCw_0eL5on9R';
{
const $=i=>document.getElementById(i),E=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
/* l'identifiant est le numéro de téléphone : 0612345678, ou 00 + indicatif hors de France */
const idn=i=>{let t=i.trim().toLowerCase();if(!/^\+?[\d\s.()\/-]+$/.test(t))return t;t=t.replace(/\(0\)/,'').replace(/[^\d+]/g,'').replace(/^\+/,'00').replace(/^00330?/,'0');return /^33[1-9]\d{8}$/.test(t)?'0'+t.slice(2):t};
const numOk=t=>/^0[1-9]\d{8}$/.test(t)||/^00[1-9]\d{7,14}$/.test(t),joli=t=>/^0[1-9]\d{8}$/.test(t)?t.replace(/(\d\d)(?=\d)/g,'$1 '):t.replace(/^00(?=\d{8})/,'+');
const mail=i=>idn(i)+'@comptes.dimensionnement-clim.invalid';
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},ecrire=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S=lire('dim-session'),moi=lire('dim-moi'),lance=false;
const COL='identifiant,admin,doit_changer,prenom,nom,demande_le';
window.QUI=()=>[moi?.prenom,moi?.nom].filter(Boolean).join(' ');
let demandes=0;const marque=()=>{$('bc').textContent=(moi.prenom?'Bienvenue '+moi.prenom:moi.admin?'Comptes':'Mon compte')+(demandes?` (${demandes})`:'');$('bc').title='Mon compte'};
const err=(m,s)=>Object.assign(Error(m),{s});
async function jeton(corps,type){const r=await fetch(BASE+'/auth/v1/token?grant_type='+type,{method:'POST',headers:{apikey:CLE,'Content-Type':'application/json'},body:JSON.stringify(corps)}),j=await r.json().catch(()=>({}));
  if(!r.ok)throw err(j.error_code||'refus',r.status);S={a:j.access_token,r:j.refresh_token,x:Date.now()+j.expires_in*1000,id:j.user.id};ecrire('dim-session',S)}
let ren=null;
async function acces(){S=lire('dim-session')||S;if(!S)throw err('session',401);if(S.x-Date.now()>60000)return S.a;
  ren||=jeton({refresh_token:S.r},'refresh_token').catch(e=>{const n=lire('dim-session');if(n&&n.r!==S.r){S=n;return}if(e.s>=400&&e.s<500&&e.s!==429){ecrire('dim-session',null);S=null;throw err('session',401)}throw e}).finally(()=>ren=null);await ren;return S.a}
async function api(ch,o={}){const r=await fetch(BASE+ch,{cache:'no-store',...o,headers:{apikey:CLE,Authorization:'Bearer '+await acces(),'Content-Type':'application/json',...o.headers}});if(!r.ok)throw err((await r.json().catch(()=>({}))).erreur||'Erreur '+r.status,r.status);const t=await r.text();return t?JSON.parse(t):null}
const fn=c=>api('/functions/v1/comptes',{method:'POST',body:JSON.stringify(c)});
/* écrans d'entrée */
const app=$('app'),tete=document.querySelector('header');
function porte(t,intro,champs,bouton,quand,bas=''){tete.hidden=true;app.innerHTML=`<form id="pf" class="porte"><img src="icon-192.png" alt="" width="88" height="88"><h1>${t}</h1><p>${intro}</p>${champs}<p class="err" id="pe" role="alert"></p><button class="p" id="pb">${bouton}</button>${bas}</form>`;
  $('pf').onsubmit=async e=>{e.preventDefault();$('pb').disabled=true;$('pe').textContent='';try{await quand()}catch(x){if($('pe')){$('pe').textContent=x.s?x.message:'Pas de connexion internet. Réessayez.';$('pb').disabled=false}}}}
const mdp=(id,t,a)=>`<label>${t}<input id="${id}" type="password" autocomplete="${a}" required ${a==='new-password'?'minlength="10"':''}></label>`,idc=`<label>Numéro de téléphone ou identifiant<input id="fi" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></label>`;
const chn=()=>`<label>Prénom<input id="fp1" autocomplete="given-name" maxlength="40" required value="${E(moi.prenom)}"></label><label>Nom<input id="fn1" autocomplete="family-name" maxlength="40" required value="${E(moi.nom)}"></label>`;
const pareil=()=>{if($('fm').value!==$('fn').value)throw err('Les deux mots de passe sont différents.',400);if($('fm').value.length<10)throw err('Il faut 10 caractères au moins.',400)};
async function entrer(i,m){try{await jeton({email:mail(i),password:m},'password')}catch(e){throw e.s?err(e.s===429?'Trop d’essais. Attendez quelques minutes.':'Numéro ou mot de passe incorrect.',e.s):e}await suite()}
const connexion=(msg='Entrez votre numéro de téléphone et votre mot de passe.')=>porte('Dimensionnement de projet',msg,idc+mdp('fm','Mot de passe','current-password'),'Entrer',()=>entrer($('fi').value,$('fm').value),'<p><button type="button" class="t" data-oubli>Mot de passe oublié ?</button></p>');
const oubli=(v='')=>{porte('Mot de passe oublié','Entrez votre numéro de téléphone pour demander un nouveau lien.','<label>Numéro de téléphone<input id="fi" type="tel" inputmode="tel" autocomplete="tel" required></label>','Demander un nouveau lien',async()=>{const i=idn($('fi').value);if(!numOk(i))throw err('Ce numéro n’est pas complet.',400);const r=await fetch(BASE+'/functions/v1/comptes',{method:'POST',headers:{apikey:CLE,'Content-Type':'application/json'},body:JSON.stringify({action:'oubli',identifiant:i})});if(!r.ok)throw err('Demande impossible pour le moment.',r.status);connexion('Demande envoyée. Si ce numéro a un compte, vous recevrez un nouveau lien par WhatsApp dès que l’administrateur l’aura traitée.')},'<p><button type="button" class="t" data-retour>Retour</button></p>');$('fi').value=v};
app.addEventListener('click',e=>{if(e.target.closest('[data-oubli]'))oubli(numOk(idn($('fi').value))?$('fi').value:'');else if(e.target.closest('[data-retour]'))connexion()});
const premier=code=>porte('Créez votre compte','Ce compte administrateur pourra ajouter les autres personnes. Ce lien ne sert qu’une fois.',idc+mdp('fm','Mot de passe, 10 caractères au moins','new-password')+mdp('fn','Le même mot de passe','new-password'),'Créer mon compte',async()=>{pareil();const i=idn($('fi').value),m=$('fm').value,r=await fetch(BASE+'/functions/v1/comptes',{method:'POST',headers:{apikey:CLE,'Content-Type':'application/json'},body:JSON.stringify({action:'premier',code,identifiant:i,mdp:m})});if(!r.ok)throw err((await r.json()).erreur,r.status);history.replaceState(null,'',location.pathname);await entrer(i,m)});
const changer=()=>porte('Choisissez votre mot de passe',`Il vous servira à revenir dans l’application, avec votre identifiant : <b>${E(joli(moi.identifiant))}</b>.`,mdp('fm','Nouveau mot de passe, 10 caractères au moins','new-password')+mdp('fn','Le même mot de passe','new-password'),'Enregistrer',async()=>{pareil();const m=$('fm').value;await fn({action:'monmdp',mdp:m});await entrer(moi.identifiant,m)});
async function suite(){const l=await api('/rest/v1/membres?select='+COL+'&id=eq.'+S.id);if(!l.length){ecrire('dim-session',null);S=null;throw err('Ce compte n’est pas autorisé.',403)}moi=l[0];ecrire('dim-moi',moi);if(moi.doit_changer)return changer();if(!moi.prenom)return fiche();ouvrir()}
const fiche=()=>porte('Qui êtes-vous ?','Votre prénom s’affichera en haut de l’application.',chn(),'Continuer',async()=>{await fn({action:'fiche',prenom:$('fp1').value,nom:$('fn1').value});moi.prenom=$('fp1').value.trim();moi.nom=$('fn1').value.trim();ecrire('dim-moi',moi);ouvrir()});
/* images des plans : gardées dans IndexedDB, envoyées à part, jamais relues en boucle */
let base;const idb=(mode,f)=>(base||=new Promise((ok,non)=>{const q=indexedDB.open('dim-plans',1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>ok(q.result);q.onerror=()=>{base=null;non(q.error)}})).then(b=>new Promise((ok,non)=>{const t=b.transaction('img',mode),q=f(t.objectStore('img'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>non(t.error)}));
const post=l=>api('/rest/v1/elements?on_conflict=user_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(l)}),cl=i=>S.id+':'+i;
const PLANS=window.PLANS={
  async lire(i){const v=await idb('readonly',t=>t.get(cl(i))).catch(()=>null);if(v?.d)return v.d;const r=(await api('/rest/v1/elements?select=contenu&id=eq.'+i))[0];if(!r?.contenu?.d)throw Error('plan absent');idb('readwrite',t=>t.put({d:r.contenu.d},cl(i))).catch(()=>{});return r.contenu.d},
  async ecrire(i,d){await idb('readwrite',t=>t.put({d,att:Date.now()},cl(i)));window.SYNC?.demander()},
  async suppr(i){await idb('readwrite',t=>t.put({del:1,att:Date.now()},cl(i))).catch(()=>{});window.SYNC?.demander()},
  async envoyer(){const P=cl(''),K=(await idb('readonly',t=>t.getAllKeys()).catch(()=>[])).filter(k=>k.startsWith(P));for(const k of K){const v=await idb('readonly',t=>t.get(k));if(!v?.att)continue;await post([{id:k.slice(P.length),contenu:v.del?null:{d:v.d},u:v.att,supprime:!!v.del}]);await idb('readwrite',t=>v.del?t.delete(k):t.put({d:v.d},k))}},
  async vider(){const P=cl('');for(const k of await idb('readonly',t=>t.getAllKeys()).catch(()=>[]))if(k.startsWith(P))await idb('readwrite',t=>t.delete(k)).catch(()=>{})}};
/* synchronisation : pour chaque élément, la modification la plus récente gagne */
function ouvrir(){tete.hidden=false;marque();if(lance)return location.reload();lance=true;
  const P='dim:'+S.id+':';let h=null,court=false,encore=false,tm;
  const Y=window.SYNC={prefixe:P,attente:false,demarrer(x){h=x;aller()},demander(){Y.attente=true;clearTimeout(tm);tm=setTimeout(aller,900)},vider:()=>aller()};
  async function aller(){if(!h)return;if(court){encore=true;return}if(!navigator.onLine)return h.dire('Hors connexion, enregistré ici');court=true;h.dire('Enregistrement…');
    try{Y.attente=false;const R=Object.fromEntries((await api('/rest/v1/elements?select=id,u,supprime&id=not.like.pl*')).map(r=>[r.id,r])),L0=h.lire(),neuf=Object.values(R).filter(r=>!r.supprime&&(!L0.D[r.id]||(L0.D[r.id].u||0)<r.u)&&!((L0.X[r.id]||0)>r.u)).map(r=>r.id);
      for(let i=0;i<neuf.length;i+=40)for(const r of await api('/rest/v1/elements?select=id,contenu,u,supprime&id=in.('+neuf.slice(i,i+40).join(',')+')'))R[r.id]=r;
      const L=h.lire(),D={},X={},env=[];
      for(const i of new Set([...Object.keys(L.D),...Object.keys(L.X),...Object.keys(R)])){const r=R[i],d=L.D[i],lu=d?d.u||0:L.X[i]||0,ici=d||L.X[i];
        if(ici&&(!r||lu>r.u)){if(d)D[i]=d;else X[i]=lu;env.push({id:i,contenu:d||null,u:lu,supprime:!d})}else if(r.supprime)X[i]=r.u;else if(r.contenu)D[i]=r.contenu;else if(d)D[i]=d}
      if(env.length)await api('/rest/v1/elements?on_conflict=user_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(env)});
      await PLANS.envoyer();if(Y.attente)encore=true;else h.ecrire(D,X);h.dire('Enregistré')
    }catch(e){Y.attente=true;if(e.s===401)h.dire('Reconnectez-vous, tout est gardé ici');else h.dire('Enregistré ici, envoi plus tard')}
    court=false;if(encore){encore=false;setTimeout(aller,300)}}
  addEventListener('online',aller);document.addEventListener('visibilitychange',()=>{if(!document.hidden)aller()});setInterval(()=>{if(!document.hidden){aller();voir()}},45000);
  app.innerHTML='<h1>Nouveau projet</h1><p>Chargement…</p>';demarrerAppli();
  if(navigator.onLine)api('/rest/v1/membres?select='+COL+'&id=eq.'+S.id).then(l=>{if(!l.length)sortir(true);else{moi=l[0];ecrire('dim-moi',moi);marque();voir();if(moi.doit_changer||!moi.prenom)location.reload()}}).catch(e=>{if(e.s===401){ecrire('dim-session',null);connexion('Reconnectez-vous. Vos projets sont gardés sur cet appareil.')}})}
const voir=()=>moi?.admin&&navigator.onLine&&api('/rest/v1/membres?select=id&demande_le=not.is.null').then(l=>{demandes=l.length;marque()}).catch(()=>{});
async function sortir(force){const P=window.SYNC?.prefixe;if(!force&&window.SYNC?.attente){await SYNC.vider();await new Promise(r=>setTimeout(r,600));if(SYNC.attente&&!$('dc').dataset.f){$('dc').dataset.f=1;return note('Des changements ne sont pas encore envoyés. Appuyez encore une fois pour sortir quand même.')}}
  try{if(S)await fetch(BASE+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:CLE,Authorization:'Bearer '+S.a}})}catch{}
  if(S)await PLANS.vider();ecrire('dim-session',null);ecrire('dim-moi',null);if(P)for(const k of['dim-projets','dim-suppr'])ecrire(P+k,null);location.replace(location.pathname)}
/* fenêtre des comptes */
const dc=$('dc'),note=t=>{const n=$('dn');if(n)n.textContent=t};
const alea=()=>{const c='abcdefghjkmnpqrstuvwxyz23456789',v=crypto.getRandomValues(new Uint8Array(12));return[...v].map((x,i)=>(i&&i%4===0?'-':'')+c[x%c.length]).join('')};
async function comptes(msg=''){let l=[];if(moi.admin)try{l=await api('/rest/v1/membres?select=id,'+COL+'&order=demande_le.desc.nullslast,prenom,identifiant')}catch{msg='Liste indisponible sans connexion internet.'}
  dc.innerHTML=`<div class="line" style="border:0"><h2 style="margin:0">${moi.admin?'Comptes':'Mon compte'}</h2><button data-c="fermer">Fermer</button></div><p>Connecté en tant que <b>${E([moi.prenom,moi.nom].filter(Boolean).join(' ')||joli(moi.identifiant))}</b></p><p id="dn" role="status" class="err">${E(msg)}</p>
  ${moi.admin?`<h3>Personnes</h3>${l.map(m=>{const n=[m.prenom,m.nom].filter(Boolean).join(' '),t=joli(m.identifiant);return`<div class="line"><div><b>${E(n||t)}</b><br><span class="mut">${n?E(t)+', ':''}${m.admin?'administrateur':m.demande_le?'<b class="err">demande un nouveau lien</b>':m.doit_changer?'pas encore venu':'compte actif'}</span></div>${m.admin?'':`<div class="row"><button ${m.demande_le?'class="p" data-ok="1" ':''}data-c="nouveau" data-i="${m.id}" data-n="${E(m.identifiant)}">${m.demande_le?'Envoyer le lien':'Nouveau lien'}</button><button class="t" data-c="suppr" data-i="${m.id}">Supprimer</button></div>`}</div>`}).join('')}<form id="fa" style="margin-top:20px"><label>Ajouter une personne<input id="na" type="tel" inputmode="tel" autocomplete="off" placeholder="Son numéro, exemple : 06 12 34 56 78" required></label><p><button class="p">Créer et envoyer par WhatsApp</button></p></form><div id="res"></div>`:''}
  <h3 style="margin-top:24px">Mes informations</h3><form id="fq">${chn()}<label>${moi.admin?'Mon identifiant ou numéro de téléphone':'Mon numéro de téléphone'}<input id="ni" autocapitalize="none" autocorrect="off" spellcheck="false" required value="${E(joli(moi.identifiant))}"></label><p class="mut">C’est ce que vous tapez pour entrer.</p><p><button>Enregistrer</button></p></form>
  <h3 style="margin-top:24px">Mon mot de passe</h3><form id="fp"><label>Nouveau mot de passe, 10 caractères au moins<input id="np" type="password" autocomplete="new-password" minlength="10" required></label><p><button>Changer</button></p></form><p><button class="t" data-c="sortir">Se déconnecter</button></p>`;
  const f=$('fa');if(f)f.onsubmit=async e=>{e.preventDefault();const i=idn($('na').value),m=alea();if(!numOk(i))return note('Ce numéro n’est pas complet. Hors de France, commencez par + et l’indicatif.');note('Création…');try{await fn({action:'ajouter',identifiant:i,mdp:m});await comptes();donner(i,m);whatsapp()}catch(x){note(x.s?x.message:'Pas de connexion internet.')}};
  $('fq').onsubmit=async e=>{e.preventDefault();const i=idn($('ni').value),prenom=$('fp1').value.trim(),nom=$('fn1').value.trim();if(!numOk(i)&&!(moi.admin&&/^[a-z._-][a-z0-9._-]{2,29}$/.test(i)))return note(moi.admin?'Entrez un numéro complet, ou 3 à 30 lettres sans accent ni espace.':'Ce numéro n’est pas complet.');
    try{note('Enregistrement…');await fn({action:'fiche',prenom,nom});Object.assign(moi,{prenom,nom});if(i!==moi.identifiant){await fn({action:'identifiant',identifiant:i});moi.identifiant=i}ecrire('dim-moi',moi);marque();await comptes('Informations enregistrées.')}catch(x){ecrire('dim-moi',moi);marque();note(x.s?x.message:'Pas de connexion internet.')}dc.scrollTop=0};
  $('fp').onsubmit=async e=>{e.preventDefault();const m=$('np').value;try{await fn({action:'monmdp',mdp:m});await jeton({email:mail(moi.identifiant),password:m},'password');$('np').value='';note('Mot de passe changé.')}catch(x){note(x.s?x.message:'Pas de connexion internet.')}}}
function donner(i,m){const l=`${location.origin+location.pathname}#acces-${i}-${m}`,t=`Bonjour, voici votre accès à l’application Dimensionnement de projet :\n${l}\n\nOuvrez ce lien et choisissez votre mot de passe. Votre identifiant sera votre numéro de téléphone : ${joli(i)}\n\nCe lien est personnel, ne le transférez pas.`;
  $('res').innerHTML=`<div class="box"><h3>Lien prêt pour ${E(joli(i))}</h3><p>Dans WhatsApp, il reste à appuyer sur Envoyer. Si WhatsApp ne s’est pas ouvert, utilisez le bouton.</p><div class="row"><button class="p" data-c="whatsapp">Ouvrir WhatsApp</button><button data-c="copier">Copier le message</button></div><p class="mut">Ce lien ne sera plus affiché ensuite. Il ne marche plus une fois le mot de passe choisi.</p></div>`;Object.assign($('res').dataset,{t,n:i.startsWith('00')?i.slice(2):'33'+i.slice(1)});$('res').scrollIntoView({block:'nearest'})}
function whatsapp(){const d=$('res').dataset,w=window.open(`https://wa.me/${d.n}?text=${encodeURIComponent(d.t)}`,'_blank');if(w)try{w.opener=null}catch{}}
dc.onclick=async e=>{const b=e.target.closest('[data-c]');if(!b)return;const a=b.dataset.c;
  if(a==='fermer')dc.close();else if(a==='sortir')sortir();
  else if(a==='whatsapp')whatsapp();
  else if(a==='copier')navigator.clipboard.writeText($('res').dataset.t).then(()=>b.textContent='Copié').catch(()=>b.textContent='Copie refusée');
  else if(!b.dataset.ok){b.dataset.ok=1;const t=b.textContent;b.textContent=a==='suppr'?'Supprimer le compte et ses projets ?':'Confirmer';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=t}},6000)}
  else{b.disabled=true;try{if(a==='suppr'){await fn({action:'supprimer',id:b.dataset.i});await comptes('Compte supprimé.')}else{const m=alea();await fn({action:'nouveaumdp',id:b.dataset.i,mdp:m});const n=b.dataset.n;await comptes();donner(n,m);whatsapp();voir()}}catch(x){b.disabled=false;note(x.s?x.message:'Pas de connexion internet.')}}};
$('bc').onclick=()=>{delete dc.dataset.f;dc.innerHTML='<p>Chargement…</p>';dc.showModal();comptes()};
/* départ */
const code=/^#debut-([\w-]{20,})$/.exec(location.hash)?.[1];
const lien=()=>/^#acces-(\d{6,20})-([a-z0-9-]{10,40})$/.exec(location.hash),propre=()=>history.replaceState(null,'',location.pathname);
/* lien reçu par WhatsApp : il fait entrer une fois, le temps de choisir son mot de passe */
async function parLien([,i,m]){tete.hidden=true;app.innerHTML='<p class="porte">Ouverture de votre accès…</p>';
  try{await entrer(i,m);propre()}catch(x){if(x.s===400||x.s===403){propre();connexion('Ce lien a déjà servi ou a été remplacé. Entrez votre numéro et votre mot de passe.');$('fi').value=joli(i)}
    else porte('Votre accès',x.s?E(x.message):'Pas de connexion internet.','','Réessayer',()=>parLien([0,i,m]))}}
addEventListener('hashchange',()=>{if(lien())location.reload()});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__entree=()=>{if(code)return premier(code);const k=lien();if(k&&!S)return parLien(k);if(k)propre();if(!S)connexion();else if(moi&&!moi.doit_changer&&(moi.prenom||!navigator.onLine))ouvrir();else suite().catch(e=>e.s===401||e.s===403?connexion():connexion('Pas de connexion internet. Réessayez.'))};
}
