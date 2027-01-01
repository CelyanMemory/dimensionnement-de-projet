/* Petit générateur de PDF, sans bibliothèque : texte Helvetica, tableaux, pages numérotées. Tout reste sur l'appareil. */
const PDFW=[[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,350,556,350,222,556,333,1000,556,556,333,1000,667,333,1000,350,611,350,350,222,222,333,333,350,556,1000,333,1000,500,333,944,350,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,350,556,350,278,556,500,1000,556,556,333,1000,667,333,1000,350,611,350,350,278,278,500,500,350,556,1000,333,1000,556,333,944,350,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556]];
function faitPdf(blocs,pied){
  const SP={'œ':156,'Œ':140,'’':146,'‘':145,'“':147,'”':148,'–':150,'—':151,'€':128,'…':133,'•':149,'−':45,'\u202f':32,'\u00a0':32};
  const enc=t=>[...String(t).replace(/\s+/g,' ')].map(c=>{const n=c.charCodeAt();if(SP[c])return String.fromCharCode(SP[c]);if(n>=32&&n<127||n>160&&n<256)return c;const b=c.normalize('NFD')[0];return b.charCodeAt()<127&&b.charCodeAt()>=32?b:'?'}).join('');
  const lg=(t,s,g)=>[...t].reduce((n,c)=>n+(PDFW[g?1:0][c.charCodeAt()-32]||500),0)*s/1000;
  const coupe=(t,s,g,w)=>{const L=[];let l='';for(let m of enc(t).trim().split(' ')){while(lg(m,s,g)>w){let k=m.length;while(k>1&&lg(m.slice(0,k),s,g)>w)k--;if(l){L.push(l);l=''}L.push(m.slice(0,k));m=m.slice(k)}const x=l?l+' '+m:m;if(lg(x,s,g)>w){L.push(l);l=m}else l=x}if(l||!L.length)L.push(l);return L};
  const H=842,M=48,W=595-2*M,BAS=64,pages=[],IM=[];let o,y;
  const page=()=>{pages.push(o=[]);y=H-M},place=h=>{if(y-h<BAS){page();return true}};
  const ecr=(t,x,yy,s,g,c='.05 .15 .19')=>o.push(`BT /F${g?2:1} ${s} Tf ${c} rg ${x.toFixed(1)} ${yy.toFixed(1)} Td (${t.replace(/[\\()]/g,'\\$&')}) Tj ET`);
  const rect=(x,yy,w,h,c)=>o.push(`${c} rg ${x.toFixed(1)} ${yy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`),trait=yy=>o.push(`.76 .83 .84 RG .6 w ${M} ${yy.toFixed(1)} m ${M+W} ${yy.toFixed(1)} l S`);
  const txt=(t,s,g,c,x=M,w=W)=>{for(const l of coupe(t,s,g,w)){place(s*1.35);y-=s*1.35;ecr(l,x,y+s*.3,s,g,c)}};
  const CU='.66 .29 .1',GR='.29 .38 .42';
  const table=(h,r)=>{const n=h.length,nat=h.map((x,i)=>Math.max(...r.map(l=>lg(enc(l[i]??''),10)),lg(enc(x),9,1))+12),mn=h.map((x,i)=>Math.min(nat[i],70));let w=nat.slice(),t=w.reduce((a,b)=>a+b,0);
    if(t>W){const big=nat.map((x,i)=>x-mn[i]),B=big.reduce((a,b)=>a+b,0),re=W-mn.reduce((a,b)=>a+b,0);w=mn.map((x,i)=>x+big[i]/B*re)}else w[n-1]+=W-t;
    const tete=()=>{y-=16;let x=M;h.forEach((c,i)=>{ecr(enc(c),x,y+4,9,1,GR);x+=w[i]});trait(y)};place(50);tete();
    for(const l of r){const C=l.map((c,i)=>coupe(c,10,0,w[i]-10)),hh=Math.max(...C.map(c=>c.length))*13+7;if(place(hh))tete();let x=M;C.forEach((c,i)=>{c.forEach((q,k)=>ecr(q,x,y-13-k*13,10,0));x+=w[i]});y-=hh;trait(y)}y-=6};
  page();
  for(const b of blocs){const[k,v,z]=b;
    if(k==='page'){if(y<H-M)page()}
    else if(k==='titre'){txt(v,22,1,'.04 .24 .29');y-=4}
    else if(k==='h1'){place(70);y-=12;txt(v,15,1,CU);y-=2}
    else if(k==='h2'){place(54);y-=10;txt(v,12,1,'.04 .24 .29');y-=2}
    else if(k==='p'){txt(v,10,0);y-=3}
    else if(k==='gris'){txt(v,9,0,GR);y-=3}
    else if(k==='li'){const a=pages.length;place(14);const y0=y;txt(v,10,0,undefined,M+12,W-12);if(pages.length===a||y0)ecr(String.fromCharCode(149),M+2,Math.min(y0,H-M)-10.5,10,0);y-=2}
    else if(k==='cle'){place(56);const c=W/v.length;rect(M,y-50,W,46,'.9 .94 .945');v.forEach((q,i)=>{ecr(enc(q[0]),M+10+i*c,y-25,14,1,'.04 .24 .29');ecr(coupe(q[1],8,0,c-14)[0],M+10+i*c,y-40,8,0,GR)});y-=58}
    else if(k==='plan'){if(y<H-M||o.length)page();const L=o.L=z.w>z.h,PW=L?842:595,PH=L?595:842,bw=PW-2*M,bh=PH-M-30-BAS,e=Math.min(bw/z.w,bh/z.h),w=z.w*e,hh=z.h*e,x=M+(bw-w)/2,yy=PH-M-26-hh;ecr(coupe(v,15,1,bw)[0],M,PH-M-12,15,1,CU);o.im=IM.push(z)-1;o.push(`q ${w.toFixed(1)} 0 0 ${hh.toFixed(1)} ${x.toFixed(1)} ${yy.toFixed(1)} cm /I Do Q`);y=L?0:yy}
    else if(k==='table')table(v,z)}
  pages.forEach((p,i)=>{o=p;trait(50);ecr(enc(pied),M,38,8,0,GR);const t=`Page ${i+1} / ${pages.length}`;ecr(t,(p.L?842:595)-M-lg(t,8),38,8,0,GR)});
  const obj=['<</Type/Catalog/Pages 2 0 R/Lang(fr)>>',`<</Type/Pages/Kids[${pages.map((_,i)=>5+2*i+' 0 R').join(' ')}]/Count ${pages.length}>>`,...['','-Bold'].map(f=>`<</Type/Font/Subtype/Type1/BaseFont/Helvetica${f}/Encoding/WinAnsiEncoding>>`)];
  pages.forEach((p,i)=>{const s=p.join('\n');obj.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.L?'842 595':'595 842'}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>${p.im!=null?`/XObject<</I ${5+2*pages.length+p.im} 0 R>>`:''}>>/Contents ${6+2*i} 0 R>>`,`<</Length ${s.length}>>stream\n${s}\nendstream`)});
  IM.forEach(m=>obj.push(`<</Type/XObject/Subtype/Image/Width ${m.w}/Height ${m.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${m.j.length}>>stream\n${m.j}\nendstream`));
  let d='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const pos=obj.map((x,i)=>{const p=d.length;d+=`${i+1} 0 obj\n${x}\nendobj\n`;return p}),q=d.length;
  d+=`xref\n0 ${obj.length+1}\n0000000000 65535 f \n${pos.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${obj.length+1}/Root 1 0 R>>\nstartxref\n${q}\n%%EOF`;
  return Uint8Array.from(d,c=>c.charCodeAt())}
