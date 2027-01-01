const CL={med:['Littoral méditerranéen',35,-5],rho:['Arrière-pays méditerranéen, vallée du Rhône',36,-7],so:['Sud-Ouest',35,-5],ou:['Façade atlantique, Bretagne',31,-4],no:['Nord, Normandie, Île-de-France',32,-7],ce:['Centre, Bourgogne',34,-10],es:['Grand Est, zones de montagne',33,-15]};
const ISO={a:1.6,b:1.2,c:.9,d:.65,e:.5},ROOF={a:40,b:25,c:15,d:9,e:6},ALT={0:0,1:2,2:4,3:7},SOL={n:60,e:300,s:250,o:350,t:500},PROT={0:1,1:.7,2:.25};
const RT={sejour:['Séjour',35,6,4,300,'j'],cuisine:['Cuisine',12,2,1,500,'j'],sejcuis:['Séjour + cuisine',45,8,4,600,'j'],chambre:['Chambre',12,1.5,2,100,'n'],bureau:['Bureau',10,1.5,1,250,'j'],autre:['Autre pièce',12,1.5,1,100,'j']};
function load(a){const z=CL[a.clim||'med'],g=ISO[a.iso||'c'],h=+a.haut||2.5,te=z[1],tb=z[2]-ALT[a.alt||0];
 return (a.rooms||[]).map(r=>{const S=+r.s||0,V=S*h;
  let f=g*V*(te-26)+(+r.v||0)*SOL[r.o||'s']*PROT[a.prot??2]+(r.t?S*ROOF[a.iso||'c']:0)+(+r.p||0)*120+RT[r.k][4]+S*5;f*=1.1;
  const w=S?g*V*(20-tb)*1.1:0;return{...r,f:S?f:0,w}})}
const DU=[[125,130],[160,215],[200,340],[250,530]];
const duct=q=>{let n=1;while(q/n>340)n++;const d=DU.find(x=>x[1]>=q/n);return{n,d:Math.max(d[0],125),q:q/n}};
const ductN=(q,n)=>{const d=DU.find(x=>x[1]>=q/n);return{n,d:d?d[0]:250,q:q/n}};
// zones : numéro par pièce, choisi par l'utilisateur (zn) ou déduit de la réponse au questionnaire
const zoneNums=(a,R)=>{const v=R.map((r,i)=>r.zn||(a.zon==='jn'?(RT[r.k][5]==='j'?101:102):201+i)),o=[...new Set(v)];return v.map(x=>o.indexOf(x)+1)};
function regroup(R,n){ // fusionne les plus petites zones, d'abord entre pièces de même usage
 let Z=R.map((r,i)=>({i:[i],u:RT[r.k][5],f:r.f}));while(Z.length>n){let b=null;for(let x=0;x<Z.length;x++)for(let y=x+1;y<Z.length;y++){const c=Z[x].f+Z[y].f+(Z[x].u===Z[y].u?0:1e6);if(!b||c<b.c)b={c,x,y}}const y=Z.splice(b.y,1)[0],x=Z[b.x];x.i.push(...y.i);x.f+=y.f;if(x.u!==y.u)x.u='m'}
 const o=[];Z.forEach((z,k)=>z.i.forEach(i=>o[i]=k+1));return o}
const grille=(q,v)=>q/3600/v/.7;
const GR=[[200,100],[300,100],[400,100],[300,150],[400,150],[500,150],[600,150],[400,200],[500,200],[600,200],[400,300],[500,300],[600,300],[400,400],[500,400],[600,400],[500,500],[600,500],[600,600],[800,600],[1000,600]];
const gr=(q,v)=>{const s=grille(q,v),g=GR.map(x=>[...x,x[0]*x[1]/1e6]).sort((a,b)=>a[2]-b[2]).find(x=>x[2]>=s);return g?g[0]+' × '+g[1]+' mm':'2 grilles, '+Math.ceil(s*50)/100+' m² au total'};
function pick(list,n){ // plus petit modèle qui passe tous les critères connus
 const why=u=>u.kf<n.f*.95?'puissance':n.w&&(u.kc||u.kf*1.1)*.8<n.w?'chauffage':u.h&&u.h+20>n.h?'hauteur':u.pa&&u.pa<n.pa?'pression':u.q&&u.q<n.q*.7?'débit':'';
 const ok=list.filter(u=>!why(u)).sort((a,b)=>a.kf-b.kf||b.ok-a.ok||(a.pa==null)-(b.pa==null));
 if(ok.length)return{u:ok[0],all:ok};
 const big=list.filter(u=>u.kf>=n.f*.95);const w=big.length?why(big.sort((a,b)=>a.kf-b.kf).at(-1)):'puissance';return{u:null,all:[],w}}
function gainable(a,cat){const R=load(a),sum=(k,p)=>R.filter(r=>!p||RT[r.k][5]===p).reduce((t,r)=>t+r[k],0);
 const j=sum('f','j'),n=sum('f','n'),T=j+n,si=a.simu||'tout';
 let f=si==='tout'?T:si==='jn'?Math.max(j+.3*n,n+.3*j):T*.85,w=a.chauf==='oui'?sum('w'):0;f/=1e3;w/=1e3;
 R.forEach(r=>{r.q=Math.max(r.f/4.76,r.s*8,80);r.a=duct(r.q).n;r.d=r.bn?ductN(r.q,r.bn):duct(r.q)});const zs=zoneNums(a,R);R.forEach((r,i)=>r.z=zs[i]);
 const Q=R.reduce((t,r)=>t+r.q,0),qs=Q*Math.min(1,f*1e3/(T||1)),L={c:8,m:15,l:25}[a.long||'m'],zon=a.zon&&a.zon!=='non';
 const pa=Math.round(L*2.2+15+10+15+(zon?10:0));let k=1;while(f/k>14||(w&&w/k>13))k++;
 const h={a:240,b:300,c:400,d:600}[a.fp||'b'];
 const need={f:f/k,w:w/k,q:qs/k,pa,h};
 const list=cat.filter(u=>u.sys===(a.sys||'mono'));const brands=[...new Set(list.map(u=>u.b))].sort((x,y)=>x.localeCompare(y));
 const rows=brands.map(b=>({b,...pick(list.filter(u=>u.b===b),need)}));
 return{R,nz:Math.max(0,...zs),f,w,Q:qs,pa,k,need,rows,zon,h}}
const VT={1:[35,20,75,10],2:[60,30,90,10],3:[75,45,105,15],4:[90,45,120,20],5:[105,45,135,25],6:[120,45,135,30],7:[135,45,135,35]};
function vmc(a){const t=+a.t||4,v=VT[t],sdb=+(a.sdb??1),se=+(a.se??0),wc=+(a.wc??1),qs=t>=3?30:15,qw=t>=4&&wc===1?30:15;
 const B=[{n:'Cuisine',min:v[1],max:v[2],d:125,x:1}];if(sdb)B.push({n:'Salle de bains',min:qs,max:qs,d:80,x:sdb});if(se)B.push({n:"Autre salle d'eau (cellier, buanderie)",min:15,max:15,d:80,x:se});if(wc)B.push({n:'WC',min:qw,max:qw,d:80,x:wc});
 const s=k=>B.reduce((q,b)=>q+b[k]*b.x,0);return{t,B,min:Math.max(v[0],s('min')),peak:s('max'),hy:v[3],reg:v[0],san:sdb+se+wc}}
const dia=(q,v)=>{const d=Math.sqrt(q/3600/v*4/Math.PI)*1e3;return[125,150,160,200,250,315].find(x=>x>=d)||315};
const RES={2:[1920,2],4:[2688,4],5:[2880,5],8:[3840,8]},LENS={2.8:100,4:80,6:52,12:25};
/* caméras : une ligne par caméra ; les anciennes études (nombres ce/ci, IA oui ou non) sont converties */
const IAS={hum:'Personnes',veh:'Véhicules',pla:'Lecture de plaques',lig:'Franchissement de ligne',vis:'Visages',com:'Comptage de passages',obj:'Objet laissé ou retiré'};
const iaL=c=>Array.isArray(c.ia)?c.ia:+c.ia?['hum','veh']:[];
const camL=a=>a.cams||[...Array(+a.ce||0).fill('e'),...Array(+a.ci||0).fill('i')].map((p,i)=>({n:'Caméra '+(i+1),p,d:{c:5,m:10,l:20,xl:30}[a.dist]||10,ia:[],w:a.lien==='wifi'?1:0}));
const FOC=Object.keys(LENS).map(Number).sort((x,y)=>x-y);
/* angle horizontal d'une focale, interpolé entre les valeurs typiques */
const angF=f=>{if(f<=FOC[0])return LENS[FOC[0]];for(let i=1;i<FOC.length;i++)if(f<=FOC[i]){const a=FOC[i-1],b=FOC[i],t=Math.log(f/a)/Math.log(b/a);return LENS[a]*Math.pow(LENS[b]/LENS[a],t)}return LENS[FOC.at(-1)]};
const larg=(ang,d)=>2*d*Math.tan(ang*Math.PI/360);
/* objectif : assez serré pour le détail voulu à cette distance, assez large pour la scène à couvrir */
function optique(c,px){const d=+c.d||10,ia=iaL(c),L=+c.l||0,but=ia.includes('pla')||ia.includes('vis')?250:125,vari=c.o==='v',fixe=+c.o||0,F=vari?Array.from({length:93},(_,i)=>+(2.8+i/10).toFixed(1)):fixe?[fixe]:FOC;
 const voit=f=>!L||larg(angF(f),d)>=L-.05,net=f=>px/larg(angF(f),d)>=but;
 const f=F.find(x=>voit(x)&&net(x))||(L&&[...F].reverse().find(voit))||(L?F[0]:F.at(-1)),ang=angF(f),w=larg(ang,d),reach=u=>px/u/(2*Math.tan(ang*Math.PI/360));
 return{...c,d,ia,l:L,vari,f,ang,larg:w,but,net:net(f),voit:voit(f),ppm:px/w,ok:net(f)&&voit(f),id:reach(250),rec:reach(125)}}
function video(a){const ana=a.tech==='ana',L=camL(a),n=L.length,r=RES[a.res||4],m=r[1]*(a.fps==='25'?1.4:1)*(a.cod==='264'?1.8:1),act=a.rec==='mvt'?.35:1,j=+a.j||30,px=r[0];
 const C=L.map(c=>({...optique(c,px),w:ana?0:+c.w||0}));
 const tb=m*n*.0108*act*j*1.1,st=[1,2,4,6,8,10,12,16,20],hd=st.find(x=>x*.93>=tb);let nd=1;if(!hd){while(tb/nd>20*.93)nd++}
 const hdd=hd||st.find(x=>x*.93>=tb/nd),ch=[4,8,16,32,64].find(x=>x>=n*1.2)||64,fil=C.filter(c=>!c.w),w=fil.reduce((t,c)=>t+(c.p==='i'?8:10),0);
 return{ana,C,n,m,mb:m*n,tb,nd,hdd,ch,w,sw:Math.ceil(w*1.3),fil:fil.length,wifi:n-fil.length}}
function baill(R,zon,nz,k,col,cp){ // sorties de plénum : une gaine Ø 250 alimente deux bouches par un répartiteur NEOREP
 const mk=neo=>{const o=R.map(r=>{const b=r.d.n,n=neo?Math.min(b,Math.max(Math.ceil(r.q/600),Math.ceil(b/2))):b;return{n,b,g:r.q/n>340}});return{o,N:o.reduce((t,x)=>t+x.n,0),g:o.reduce((t,x)=>t+(x.g?x.n:0),0)}};
 const L=BP.filter(x=>!cp||cp.pl.includes(x[0])),fd=m=>k===1&&L.find(x=>x[1]>=m.N&&x[2]>=m.g),m1=mk(1),m0=mk(0),m=fd(m1)?m1:fd(m0)?m0:m1,{o,N,g}=m,p=fd(m);
 const fit=!!p,pl=p||L.at(-1)||BP[5],c=col==='a'?'TA':'TB',key=nz+' '+N+' '+pl[0];
 return{N,g,fit,none:!!cp&&!cp.pl.length,pl:pl[0],neo:o.reduce((t,x)=>t+x.b-x.n,0),pack:zon&&fit&&BPACK.includes(key)?`PACK ${nz}${c} ${N}M ${pl[0]}`:null,kit:`KIT ${nz}${c}`}}
const bfit=(L,q,v)=>{const s=grille(q,v);for(let n=1;n<9;n++){const x=L.map(y=>[...y,y[0]*y[1]/1e6]).sort((a,b)=>a.at(-1)-b.at(-1)).find(y=>y.at(-1)*n>=s);if(x)return{n,w:x[0],h:x[1],p:x[2]}}};
/* alarme : une entrée par détecteur ; la plus petite centrale qui suffit, puis les extensions */
function alarme(a,x){const nb=k=>+a[k]||0,det=nb('nouv')+nb('nmvt')+nb('nfum'),has=k=>(a.opt||[]).includes(k),per=x.l==='r'||x.bus?nb('ncla')+(x.bus||x.l==='r'?nb('ntel'):0)+(has('se')?1:0)+(has('si')&&!x.sir?1:0):0,tot=x.bus||x.b==='Ajax'||x.b==='Delta Dore'?det+per:det;
 const c=x.cen.find(c=>c[3]==null||c[3]>=tot)||null,ext=c&&x.mod&&tot>c[2]?Math.ceil((tot-c[2])/x.mod[2]):0;return{det,tot,c,ext,has,nb}}
if(typeof module!=='undefined')module.exports={load,gainable,vmc,video};
