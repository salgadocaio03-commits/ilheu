'use strict';
/* ===== Ilhéu · v0.6.6: contorno das criaturas, pessoas novas e retratos ===== */

/* --- contorno escuro em volta de qualquer coisa desenhada com px/pel ---
   desenha num quadro à parte, faz a silhueta deslocada 1px nas 4 direções e cola no mundo */
const MCTX=ctx,OLB={};
function olBuf(w,h){const k=w+'x'+h;if(!OLB[k]){const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;OLB[k]=[a,a.getContext('2d'),b,b.getContext('2d')]}return OLB[k]}
function outlined(x,y,fn,w,h,col,oy,k){w=w||64;h=h||64;k=k||1;x=Math.round(x);y=Math.round(y);
 if(ctx!==MCTX){fn();return}
 const W2=w*k,H2=h*k,[a,ax,b,bx]=olBuf(W2,H2),ox=w>>1;oy=oy||h-Math.round(h*.22);
 ax.setTransform(1,0,0,1,0,0);ax.globalAlpha=1;ax.clearRect(0,0,W2,H2);ax.imageSmoothingEnabled=false;ax.setTransform(k,0,0,k,(ox-x)*k,(oy-y)*k);
 ctx=ax;try{fn()}finally{ctx=MCTX;ax.globalAlpha=1}
 bx.globalCompositeOperation='source-over';bx.clearRect(0,0,W2,H2);bx.drawImage(a,-1,0);bx.drawImage(a,1,0);bx.drawImage(a,0,-1);bx.drawImage(a,0,1);
 bx.globalCompositeOperation='source-in';bx.fillStyle=col||'#1a120a';bx.fillRect(0,0,W2,H2);bx.globalCompositeOperation='source-over';bx.drawImage(a,0,0);
 if(k===1)MCTX.drawImage(b,x-ox,y-oy);else MCTX.drawImage(b,x-ox,y-oy,w,h)}

/* --- tons: clarear (k>0) ou escurecer (k<0) uma cor --- */
const SHC={};
function sh(c,k){const key=c+k;let v=SHC[key];if(v)return v;if(c[0]!=='#'||c.length!==7)return SHC[key]=c;
 const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
 if(k<0){r*=1+k;g*=1+k;b*=1+k}else{r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k}
 return SHC[key]='#'+[r,g,b].map(q=>Math.round(q).toString(16).padStart(2,'0')).join('')}

/* --- estilos de cada pessoa (cabelo, barba, chapéu, avental...) --- */
Object.assign(NPCS.iara.pal,{hs:'long',hatS:'cap',hatB:'#ffd23f',coat:'#1d3a5a'});
Object.assign(NPCS.bento.pal,{hs:'bald',beard:'#8a8a86',ts:'vest'});
Object.assign(NPCS.rute.pal,{hs:'bun',apron:'#4a3020',arms:1});
Object.assign(NPCS.nena.pal,{hs:'bun',apron:'#e8e0cc',skirt:'#6b4423'});
Object.assign(NPCS.tiao.pal,{hs:'short',beard:'#d8d2bc',hatS:'straw'});
Object.assign(NPCS.cida.pal,{hs:'long',apron:'#3a6a6a',band:null,scarf:'#e0b04a'});
Object.assign(NPCS.joca.pal,{hs:'short',beard:'#c8c2b0',hatS:'cap',apron:'#6b4423'});
Object.assign(NPCS.clara.pal,{hs:'bun',glasses:1,skirt:'#4a3a6a'});
Object.assign(NPCS.abel.pal,{hs:'short',beard:'#efe8d4',hatS:'beanie',coat:'#1d2a3a'});
Object.assign(NPCS.nico.pal,{hs:'curly',scarf:'#2d5d8a',ts:'stripe'});
const VSTY=[{hs:'long',skirt:'#4a6a8a'},{hs:'short',ts:'vest'},{hs:'curly',apron:'#d8cfb8'},{hs:'bald',beard:'#1d1410',ts:'stripe'},{hs:'bun',scarf:'#e0603a'}];
VILLAGERS.forEach((v,i)=>{for(const[k,val]of Object.entries(VSTY[i%VSTY.length]))if(v.pal[k]===undefined)v.pal[k]=val});
/* saqueadores: lenço no rosto, capuz e o chefe de casaco e barba */
Object.assign(SAQP.saq,{hs:'short',mask:'#6a1a14',ts:'torn',arms:1});
Object.assign(SAQP.saqa,{hs:'short',hood:'#4a4030',mask:'#3a3428',ts:'torn'});
Object.assign(SAQP.saql,{hs:'short',beard:'#1d1410',coat:'#3a1410',hatS:'wide',ts:'vest'});

/* --- pessoa no mundo: mesmo tamanho de antes (8 de largura, ~18 de altura), com sombreado --- */
function drawHuman(x,y,pal,dir,ph,o){o=o||{};if(HD&&!o.lo)return drawHumanHD(x,y,pal,dir,ph,o);const side=dir==='l'||dir==='r',F=o.flash,C=c=>F?'#ffffff':c,D=(c,k)=>F?'#ffffff':sh(c,k);x=Math.round(x);y=Math.round(y);
 ctx.save();if(dir==='l'){ctx.translate(x*2,0);ctx.scale(-1,1)}
 const l1=ph>.3?-1:0,l2=ph<-.3?-1:0,pc=pal.pants||'#35506e',bt=pal.boots||'#3b2616',sk=pal.skin,tp=pal.top,t2=pal.top2||tp,hr=pal.hair,EY=pal.eye||'#1d1410',ps=pal.pantsS,bs=pal.bootS;
 /* pernas e botas */
 if(pal.skirt){px(x-3,y-3+l1,2,3,C(pc));px(x+1,y-3+l2,2,3,D(pc,-.2))}else{px(x-3,y-4+l1,2,4,C(pc));px(x+1,y-4+l2,2,4,D(pc,-.2));px(x-3,y-4+l1,1,3,D(pc,.12))}
 if(ps==='shorts'){px(x-3,y-2+l1,2,1,C(sk));px(x+1,y-2+l2,2,1,D(sk,-.15))}
 else if(ps==='greaves'){const g2=pal.pantsB||D(pc,.3);px(x-3,y-4+l1,2,1,C(g2));px(x+1,y-4+l2,2,1,C(g2));px(x-3,y-2+l1,2,1,D(pc,.18));px(x+1,y-2+l2,2,1,D(pc,.18))}
 else if(ps==='scales'){const g2=pal.pantsB||D(pc,.25);px(x-3,y-4+l1,1,1,C(g2));px(x-2,y-3+l1,1,1,C(g2));px(x+1,y-4+l2,1,1,C(g2));px(x+2,y-3+l2,1,1,C(g2))}
 if(bs==='sandal'){px(x-3,y-1+l1,side?3:2,1,C(sk));px(x+1,y-1+l2,side?3:2,1,D(sk,-.15));px(x-3,y-1+l1,1,1,C(bt));px(x+1,y-1+l2,1,1,C(bt))}
 else{px(x-3,y-1+l1,side?3:2,1,C(bt));px(x+1,y-1+l2,side?3:2,1,C(bt));
  if(bs==='tall'||bs==='plateB'){px(x-3,y-2+l1,2,1,C(bt));px(x+1,y-2+l2,2,1,D(bt,-.12))}
  if(bs==='tall'&&pal.bootB){px(x-3,y-3+l1,2,1,C(pal.bootB));px(x+1,y-3+l2,2,1,C(pal.bootB))}
  if(bs==='plateB'){px(x-3,y-2+l1,1,1,D(bt,.35));px(x+1,y-2+l2,1,1,D(bt,.35))}}
 const by=y-(Math.abs(ph)>.6?1:0);
 /* tronco */
 px(x-4,by-10,8,6,C(tp));px(x-4,by-10,1,6,D(tp,.14));px(x+3,by-10,1,6,D(tp,-.28));px(x-3,by-10,6,1,D(tp,.22));
 if(!side&&dir!=='u'){
  if(pal.ts==='vest'){px(x-1,by-10,2,5,C(t2));px(x-1,by-10,1,5,D(t2,-.15))}
  else if(pal.ts==='stripe'){px(x-3,by-8,6,1,C(t2));px(x-3,by-6,6,1,C(t2))}
  else if(pal.ts==='torn'){px(x-3,by-9,2,1,C(t2));px(x+1,by-7,2,1,C(t2));if(!pal.arms)px(x+1,by-6,1,1,C(sk))}
  else{px(x-1,by-10,2,1,D(sk,-.1));px(x-3,by-8,6,1,C(t2))}
 }else if(side&&pal.ts==='stripe'){px(x-3,by-8,6,1,C(t2));px(x-3,by-6,6,1,C(t2))}
 if(o.torn&&!side&&dir!=='u')px(x+1,by-7,2,1,C(sk));
 if(pal.ts==='plate'){px(x-5,by-10,3,2,D(tp,.2));px(x+2,by-10,3,2,D(tp,-.1));if(!side&&dir!=='u'){px(x-2,by-9,4,3,C(t2));px(x-2,by-9,4,1,D(t2,.25))}}
 else if(pal.ts==='chain'){for(let j=0;j<5;j+=2)for(let i=-3;i<3;i+=2)px(x+i+(j%4?1:0),by-9+j,1,1,C(t2))}
 else if(pal.ts==='robe'){px(x-4,by-5,8,4,C(tp));px(x-4,by-2,8,1,D(tp,-.2));px(x+3,by-5,1,4,D(tp,-.28));px(x-5,by-10,1,7,C(t2));px(x+4,by-10,1,7,D(t2,-.2))}
 if(pal.coat){px(x-4,by-5,8,3,C(pal.coat));px(x+3,by-10,1,8,D(pal.coat,-.15));px(x-4,by-10,1,8,C(pal.coat));if(dir!=='u'&&!side)px(x-1,by-5,2,3,C(pc))}
 px(x-4,by-5,8,1,C(pal.belt||'#4e321a'));if(!side&&dir!=='u')px(x-1,by-5,2,1,C('#c9a35a'));
 if(pal.apron&&dir!=='u'){if(side){px(x+2,by-8,2,7,C(pal.apron))}else{px(x-3,by-8,6,7,C(pal.apron));px(x-3,by-8,6,1,D(pal.apron,.18));px(x+2,by-8,1,7,D(pal.apron,-.2))}}
 if(pal.skirt){px(x-4,by-5,8,3,C(pal.skirt));px(x-5,by-3,10,1,C(pal.skirt));px(x+3,by-5,1,3,D(pal.skirt,-.25));px(x-4,by-5,8,1,D(pal.skirt,.12))}
 /* braços */
 const sw=side?Math.round(ph*1.5):0,arm=pal.arms?sk:tp;
 if(!side){px(x-5,by-10,1,3,C(arm));px(x+4,by-10,1,3,D(arm,-.2));px(x-5,by-7,1,2,C(sk));px(x+4,by-7,1,2,D(sk,-.12))}
 else{px(x-1+sw,by-9,2,3,D(arm,-.12));px(x-1+sw,by-6,2,1,C(sk))}
 /* cabeça */
 px(x-4,by-16,8,5,C(sk));px(x-3,by-17,6,1,C(sk));px(x-3,by-11,6,1,D(sk,-.12));
 if(!side)px(x+3,by-16,1,5,D(sk,-.16));px(x-1,by-10,2,1,D(sk,-.3));
 const hl=D(hr,.2),hd=D(hr,-.3),hs=pal.hs||'short';
 if(pal.hood){const hc=pal.hood;px(x-5,by-18,10,8,C(hc));px(x-5,by-18,1,8,D(hc,.12));px(x+4,by-18,1,8,D(hc,-.25));px(x-4,by-19,8,1,C(hc));
  if(dir==='d'){px(x-3,by-15,6,4,C(sk));px(x-2,by-14,1,2,EY);px(x+1,by-14,1,2,EY)}else if(side){px(x,by-15,4,4,C(sk));px(x+2,by-14,1,2,EY)}}
 else if(dir==='d'){
  if(hs!=='bald'&&hs!=='mohawk'){px(x-3,by-18,6,1,C(hr));px(x-4,by-17,8,2,C(hr));px(x-2,by-18,3,1,hl);px(x-4,by-15,1,2,C(hr));px(x+3,by-15,1,2,C(hr))}else{px(x-4,by-15,1,3,C(hr));px(x+3,by-15,1,3,C(hr));px(x-2,by-17,2,1,D(sk,.25))}
  if(hs==='long'){px(x-5,by-16,1,7,C(hr));px(x+4,by-16,1,7,hd);px(x-4,by-15,1,4,C(hr));px(x+3,by-15,1,4,C(hr))}
  if(hs==='bun'){px(x-2,by-20,4,2,C(hr));px(x-1,by-20,2,1,hl)}
  if(hs==='curly'){px(x-5,by-17,1,3,C(hr));px(x+4,by-17,1,3,hd);px(x-3,by-19,2,1,C(hr));px(x+1,by-19,2,1,C(hr))}
  if(hs==='messy'){px(x-4,by-19,1,1,C(hr));px(x-1,by-19,1,1,C(hr));px(x+2,by-19,1,1,C(hr))}
  if(hs==='mohawk'){px(x-1,by-20,2,4,C(hr));px(x-1,by-20,1,1,hl)}
  if(hs==='tail'){px(x+4,by-15,1,3,hd)}
  px(x-2,by-14,1,2,EY);px(x+1,by-14,1,2,EY);
  if(pal.glasses){px(x-3,by-14,3,1,'#c9a35a');px(x+1,by-14,2,1,'#c9a35a')}
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;if(bS===1){px(x-3,by-12,6,2,C(bd));px(x-2,by-10,4,1,C(bd));px(x-1,by-12,2,1,D(bd,-.25))}
   else if(bS===2){px(x-1,by-11,2,2,C(bd));px(x-2,by-12,4,1,C(bd))}else if(bS===3){px(x-3,by-12,6,1,C(bd))}else{px(x-4,by-14,1,3,C(bd));px(x+3,by-14,1,3,C(bd));px(x-3,by-11,6,1,D(bd,-.1))}}
  if(pal.mask){px(x-4,by-13,8,3,C(pal.mask));px(x-4,by-13,8,1,D(pal.mask,.15));px(x+3,by-13,1,3,D(pal.mask,-.2))}
 }else if(dir==='u'){
  if(hs!=='bald'&&hs!=='mohawk'){px(x-3,by-18,6,1,C(hr));px(x-4,by-17,8,6,C(hr));px(x-4,by-17,3,1,hl);px(x-3,by-11,6,1,hd)}else{px(x-4,by-14,8,3,C(hr))}
  if(hs==='long')px(x-4,by-11,8,3,C(hr));if(hs==='bun'){px(x-2,by-20,4,2,C(hr));px(x-2,by-16,4,2,hd)}if(hs==='curly'){px(x-5,by-17,10,4,C(hr))}if(hs==='mohawk')px(x-1,by-20,2,7,C(hr));if(hs==='tail'){px(x-1,by-11,2,4,C(hr));px(x-1,by-8,2,1,hd)}
  if(pal.mask)px(x-4,by-12,8,1,C(pal.mask));
 }else{
  if(hs!=='bald'&&hs!=='mohawk'){px(x-3,by-18,6,1,C(hr));px(x-4,by-17,8,2,C(hr));px(x-4,by-15,3,4,C(hr));px(x-2,by-18,3,1,hl)}else{px(x-4,by-15,2,3,C(hr))}
  if(hs==='long')px(x-5,by-16,3,7,C(hr));if(hs==='bun'){px(x-5,by-17,2,3,C(hr))}if(hs==='curly'){px(x-5,by-18,4,6,C(hr))}if(hs==='mohawk')px(x-3,by-20,5,3,C(hr));if(hs==='tail'){px(x-6,by-15,2,5,C(hr));px(x-6,by-11,2,1,hd)}
  px(x+2,by-14,1,2,EY);px(x+4,by-13,1,1,C(sk));px(x-1,by-14,1,2,D(sk,-.2));
  if(pal.glasses)px(x+1,by-14,3,1,'#c9a35a');
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;if(bS===1){px(x,by-12,4,2,C(bd));px(x+1,by-10,2,1,C(bd))}else if(bS===2)px(x+2,by-11,2,2,C(bd));else if(bS===3)px(x+1,by-12,3,1,C(bd));else px(x-1,by-14,1,3,C(bd))}
  if(pal.mask){px(x-1,by-13,6,3,C(pal.mask))}
 }
 if(pal.scarf){px(x-4,by-11,8,2,C(pal.scarf));px(x-4,by-11,8,1,D(pal.scarf,.15));if(dir==='u'||side)px(x-3+(side?-1:2),by-9,2,3,D(pal.scarf,-.15))}
 if(pal.band){px(x-4,by-17,8,2,C(pal.band));px(x-4,by-17,8,1,D(pal.band,.2));if(dir!=='d')px(x-6,by-16,2,3,C(pal.band))}
 if(pal.hat){const h=pal.hat,st=pal.hatS||'cap';
  if(st==='straw'){const s='#c9a35a';px(x-7,by-18,14,2,C(s));px(x-7,by-17,14,1,D(s,-.25));px(x-3,by-21,6,3,C(s));px(x-3,by-21,6,1,D(s,.2));px(x-3,by-19,6,1,C(h==='#c9a35a'?'#8a5a2e':h))}
  else if(st==='beanie'){px(x-4,by-20,8,3,C(h));px(x-4,by-20,8,1,D(h,.2));px(x-4,by-18,8,1,D(h,.3));px(x-1,by-21,2,1,C('#c8553d'))}
  else if(st==='wide'){px(x-7,by-18,14,1,C(h));px(x-6,by-19,12,1,D(h,.1));px(x-4,by-22,8,3,C(h));px(x-4,by-22,8,1,D(h,.2));px(x-4,by-20,8,1,C('#8a2a20'))}
  else if(st==='helm'){px(x-5,by-20,10,5,C(h));px(x-5,by-20,10,1,D(h,.22));px(x+4,by-20,1,5,D(h,-.25));px(x-5,by-20,1,5,D(h,.1));if(dir==='d'){px(x-1,by-15,2,3,C(h))}if(pal.hatB)px(x-5,by-16,10,1,C(pal.hatB))}
  else if(st==='shell'){px(x-6,by-16,12,1,D(h,-.3));px(x-5,by-20,10,4,C(h));px(x-4,by-21,8,1,C(h));px(x-3,by-20,2,2,C(pal.hatB||D(h,.25)));px(x+1,by-19,2,2,C(pal.hatB||D(h,.25)));px(x+4,by-20,1,4,D(h,-.22))}
  else if(st==='captain'){px(x-7,by-18,14,1,C(h));px(x-6,by-19,12,1,D(h,.08));px(x-5,by-22,10,3,C(h));px(x-5,by-22,10,1,D(h,.18));px(x-5,by-19,10,1,C(pal.hatB||'#e0b04a'));px(x+3,by-24,1,3,C('#efe8d4'))}
  else if(st==='coral'){px(x-1,by-21,1,4,C(h));px(x+2,by-20,1,3,C(h));px(x-3,by-20,1,2,C(h));if(dir==='d'){px(x-4,by-16,8,5,C(h));px(x-4,by-16,8,1,D(h,.2));px(x-2,by-14,1,2,'#1d1410');px(x+1,by-14,1,2,'#1d1410');px(x-1,by-12,2,1,C(pal.hatB||D(h,.3)))}else if(side){px(x,by-16,4,5,C(h));px(x+2,by-14,1,2,'#1d1410')}}
  else{px(x-5,by-18,10,1,D(h,-.25));if(dir==='d')px(x-5,by-18,10,1,D(h,-.35));px(x-4,by-21,8,3,C(h));px(x-4,by-21,8,1,D(h,.2));if(pal.hatB)px(x-4,by-19,8,1,C(pal.hatB));if(side)px(x+3,by-18,3,1,D(h,-.25))}}
 if(pal.cloak){px(x-4,by-18,8,2,C(pal.cloak));px(x-5,by-17,1,8,C(pal.cloak));px(x+4,by-17,1,8,D(pal.cloak,-.2))}
 ctx.restore()}

/* --- retrato grande para as conversas (40x40, desenhado na hora e guardado) --- */
const PORT={};
function portraitFor(name){
 if(PORT[name]!==undefined)return PORT[name];
 let pal=null,best=0;const all=[...Object.values(NPCS),...VILLAGERS];for(const v of all){const n=v.n;if((name===n||name.startsWith(n+',')||name.startsWith(n+' ')||name.startsWith(n+' -')||name.startsWith(n+' ·'))&&n.length>best){best=n.length;pal=v.pal}}
 if(!pal)return PORT[name]=null;
 const w=40,h=40,s=pxs(w,h,0,0,(set)=>{const R=(x,y,ww,hh,c)=>{for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)set(x+i,y+j,c)};
  const sk=pal.skin,hr=pal.hair,tp=pal.top,t2=pal.top2||tp,hs=pal.hs||'short';
  /* ombros e roupa */
  R(6,32,28,8,tp);R(6,32,3,8,sh(tp,.15));R(31,32,3,8,sh(tp,-.25));R(8,31,24,1,sh(tp,.2));
  if(pal.ts==='vest'){R(17,32,6,8,t2);R(17,32,2,8,sh(t2,-.15))}else if(pal.ts==='stripe'){R(7,34,26,1,t2);R(7,37,26,1,t2)}else{R(16,31,8,2,t2)}
  if(pal.coat){R(6,32,8,8,pal.coat);R(26,32,8,8,sh(pal.coat,-.15));R(12,32,2,8,sh(pal.coat,.2))}
  if(pal.apron){R(13,35,14,5,pal.apron);R(13,35,14,1,sh(pal.apron,.2));R(14,31,1,4,sh(pal.apron,-.2));R(25,31,1,4,sh(pal.apron,-.2))}
  /* pescoço e cabeça */
  R(17,27,6,5,sh(sk,-.22));
  R(12,10,16,17,sk);R(13,9,14,1,sk);R(13,27,14,1,sk);R(14,28,12,1,sh(sk,-.12));R(11,13,1,10,sk);R(28,13,1,10,sh(sk,-.12));
  R(25,11,3,16,sh(sk,-.14));R(13,10,3,6,sh(sk,.12));
  R(10,17,2,4,sh(sk,-.08));R(28,17,2,4,sh(sk,-.2)); /* orelhas */
  /* olhos, sobrancelhas, nariz, boca */
  R(14,18,4,3,'#f0ead8');R(22,18,4,3,'#f0ead8');R(16,18,2,3,'#1d1410');R(24,18,2,3,'#1d1410');R(16,18,1,1,'#ffffff');R(24,18,1,1,'#ffffff');
  R(14,16,4,1,sh(hr==='#efe8d4'||hr==='#d8d2bc'?'#8a8a86':hr,-.1));R(22,16,4,1,sh(hr==='#efe8d4'||hr==='#d8d2bc'?'#8a8a86':hr,-.1));
  R(20,20,1,4,sh(sk,-.18));R(19,23,3,1,sh(sk,-.25));
  R(17,25,6,1,sh(sk,-.45));R(18,26,4,1,sh(sk,-.15));
  if(pal.glasses){R(13,17,6,1,'#c9a35a');R(21,17,6,1,'#c9a35a');R(13,21,6,1,'#c9a35a');R(21,21,6,1,'#c9a35a');R(13,17,1,5,'#c9a35a');R(18,17,1,5,'#c9a35a');R(21,17,1,5,'#c9a35a');R(26,17,1,5,'#c9a35a');R(19,18,2,1,'#c9a35a')}
  /* cabelo */
  const hl=sh(hr,.22),hd=sh(hr,-.3);
  if(hs!=='bald'&&hs!=='mohawk'){R(12,7,16,5,hr);R(11,9,18,4,hr);R(14,6,12,1,hr);R(11,12,2,5,hr);R(27,12,2,5,hd);R(15,7,6,1,hl);R(13,8,4,1,hl);R(24,9,4,2,hd)}
  else{R(10,14,2,6,hr);R(28,14,2,6,hd);R(15,10,5,2,sh(sk,.25))}
  if(hs==='long'){R(9,11,3,20,hr);R(28,11,3,20,hd);R(10,12,1,10,hl)}
  if(hs==='bun'){R(16,2,8,5,hr);R(17,2,4,1,hl);R(23,3,1,4,hd)}
  if(hs==='curly'){for(const[a,b]of[[10,8],[13,5],[17,4],[22,5],[26,7],[29,10],[9,12]])R(a,b,4,4,hr);for(const[a,b]of[[14,5],[18,4],[11,9]])R(a,b,2,1,hl)}
  if(hs==='messy'){R(13,5,2,2,hr);R(18,4,2,3,hr);R(23,5,2,2,hr)}
  if(pal.beard){const bd=pal.beard;R(12,22,16,4,bd);R(13,26,14,3,bd);R(15,29,10,2,bd);R(17,24,6,1,sh(sk,-.4));R(12,22,2,4,sh(bd,.15));R(25,22,3,6,sh(bd,-.2))}
  if(pal.mask){R(11,22,18,7,pal.mask);R(11,22,18,1,sh(pal.mask,.2));R(25,22,4,7,sh(pal.mask,-.2))}
  if(pal.scarf){R(11,28,18,4,pal.scarf);R(11,28,18,1,sh(pal.scarf,.2));R(25,30,4,6,sh(pal.scarf,-.15))}
  if(pal.band){R(11,10,18,3,pal.band);R(11,10,18,1,sh(pal.band,.2));R(28,11,4,2,pal.band);R(30,13,2,3,sh(pal.band,-.2))}
  if(pal.hat){const hc=pal.hat,st=pal.hatS||'cap';
   if(st==='straw'){const s='#c9a35a';R(3,10,34,3,s);R(3,12,34,1,sh(s,-.3));R(11,3,18,8,s);R(11,3,18,1,sh(s,.25));R(11,8,18,2,hc==='#c9a35a'?'#8a5a2e':hc);for(let i=12;i<28;i+=3)R(i,5,1,2,sh(s,-.15))}
   else if(st==='beanie'){R(11,4,18,8,hc);R(11,4,18,1,sh(hc,.2));R(11,10,18,3,sh(hc,.3));R(18,2,4,2,'#c8553d');for(let i=12;i<28;i+=2)R(i,5,1,5,sh(hc,-.12))}
   else if(st==='wide'){R(4,11,32,2,hc);R(8,10,24,1,sh(hc,.1));R(12,3,16,8,hc);R(12,3,16,1,sh(hc,.2));R(12,8,16,2,'#8a2a20')}
   else{R(9,11,22,2,sh(hc,-.3));R(11,4,18,8,hc);R(11,4,18,1,sh(hc,.2));R(26,4,3,8,sh(hc,-.2));if(pal.hatB){R(11,9,18,2,pal.hatB);R(18,5,4,3,pal.hatB)}}}
 },OUTC);
 return PORT[name]=s}

/* mostra o retrato ao lado do texto da conversa */
function showPortrait(t){const box=$('dport');if(!box)return;const s=portraitFor(t);box.hidden=!s;if(!s)return;
 const c=$('dportC'),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(s.c,0,0,s.c.width,s.c.height,0,0,c.width,c.height)}

/* --- objetos de enfeite no Porto Remendo (não bloqueiam a passagem e não vão para o save) --- */
const PROPS=[];
SP.pbarril=[pxs(12,14,6,13,(set)=>{const c=['#5a3a1e','#7a5030','#9a6a3e','#b8844e'];for(let y=2;y<13;y++)for(let x=1;x<11;x++){const e=(x===1||x===10)&&(y<4||y>10);if(e)continue;const k=x<3?1:x>8?0:x<5?3:2;set(x,y,c[k])}
 for(let x=2;x<10;x++){set(x,1,'#8a6038');set(x,2,'#c89a5e')}for(const y of[4,10])for(let x=1;x<11;x++)set(x,y,x<4?'#6e6a60':'#4a463f');for(let y=3;y<12;y+=3)set(6,y,'#4e321a')})];
SP.pcaixa=[pxs(16,15,8,14,(set)=>{const box=(x0,y0,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ed=x===0||y===0||x===w-1||y===h-1;set(x0+x,y0+y,ed?'#6e4a26':y===1?'#c89a5e':(y%3===0?'#7a5030':'#a0703c'))}for(let k=1;k<w-1;k++){set(x0+k,y0+Math.round(k*(h-1)/(w-1)),'#6e4a26')}};box(1,5,9,9);box(7,8,8,6);box(3,0,8,6)})];
SP.psaco=[pxs(14,10,7,9,(set)=>{const b=(cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if(x*x/(rx*rx)+y*y/(ry*ry)<=1)set(cx+x,cy+y,x<-rx/3&&y<0?'#e0d0a8':x>rx/3||y>ry/2?'#a8946a':'#cdb88a')};b(4,6,3,3);b(9,6,3,3);b(7,3,3,3);set(7,0,'#8a6038');set(6,1,'#8a6038')})];
SP.pvaso=[0,1,2].map(v=>pxs(12,13,6,12,(set)=>{const fl=['#c8553d','#e0b04a','#9a7ab8'][v];for(let y=7;y<12;y++)for(let x=2+(y>9?1:0);x<10-(y>9?1:0);x++)set(x,y,x<4?'#c8744a':x>7?'#8a4a2a':'#a85a36');for(let x=1;x<11;x++)set(x,7,'#d88a5a');
 for(const[a,b]of[[3,4],[6,2],[8,4],[5,5],[7,5]]){set(a,b+1,'#3f7a2c');set(a,b+2,'#2c5e21');set(a,b,fl);set(a-1,b,fl);set(a+1,b,fl);set(a,b-1,sh(fl,.3))}}));
SP.pbanco=[pxs(20,9,10,8,(set)=>{for(let x=1;x<19;x++){set(x,2,'#c89a5e');set(x,3,'#a0703c');set(x,4,'#6e4a26');set(x,0,'#8a6038')}for(const x of[2,16]){for(let y=5;y<8;y++){set(x,y,'#5a3a1e');set(x+1,y,'#4e321a')}}for(const x of[2,16])set(x,1,'#6e4a26')})];
SP.pvaral=[pxs(36,24,18,23,(set)=>{for(let y=2;y<23;y++){set(2,y,'#6e4a26');set(33,y,'#6e4a26')}for(let x=3;x<33;x++)set(x,4+Math.round(Math.sin((x-3)/30*Math.PI)*2),'#d8d2bc');
 const cl=[[6,'#c8553d'],[13,'#2d8a8a'],[20,'#e0b04a'],[27,'#efe8d4']];for(const[x0,c]of cl){const y0=5+Math.round(Math.sin((x0-3)/30*Math.PI)*2);for(let y=0;y<7;y++)for(let x=0;x<5;x++)set(x0+x,y0+y,x===4?sh(c,-.25):y===0?sh(c,.2):c)}})];
SP.psecador=[pxs(22,20,11,19,(set)=>{for(let y=3;y<19;y++){set(2,y,'#6e4a26');set(19,y,'#6e4a26')}for(let x=1;x<21;x++){set(x,3,'#8a6038');set(x,4,'#5a3a1e')}
 for(const x0 of[4,8,12,16]){for(let y=5;y<12;y++){const w=y<7?1:y<10?2:1;for(let x=0;x<w;x++)set(x0+x,y,y===11?'#7a8a90':x?'#6a7a80':'#a8b8c0')}set(x0,5,'#d8d2bc')}})];
SP.pbarraca=[0,1,2].map(v=>pxs(34,30,17,29,(set)=>{const aw=[['#c8553d','#efe8d4'],['#2d8a8a','#efe8d4'],['#6f8f3a','#e0b04a']][v];
 for(let y=8;y<28;y++){set(3,y,'#5a3a1e');set(30,y,'#5a3a1e')}for(let y=0;y<8;y++)for(let x=1+(7-y)>>1;x<33-((7-y)>>1);x++){const st=((x>>2)&1)?aw[1]:aw[0];set(x,y,y===0?sh(st,.15):y>5?sh(st,-.2):st)}for(let x=1;x<33;x+=4){set(x,8,aw[0]);set(x+1,8,aw[0]);set(x+1,9,sh(aw[0],-.2))}
 for(let y=18;y<28;y++)for(let x=2;x<32;x++)set(x,y,y===18?'#c89a5e':y===19?'#a0703c':x<4||x>29?'#4e321a':'#7a5030');for(let x=4;x<30;x+=7)set(x,23,'#5a3a1e');
 const goods=v===0?['#a8b8c0','#7a8a90','#c8553d']:v===1?['#e0b04a','#c8553d','#6db554']:['#c8744a','#e0d0a8','#9a6a3e'];for(let k=0;k<6;k++){const gx=5+k*4,c=goods[k%3];set(gx,17,c);set(gx+1,17,c);set(gx,16,sh(c,.25));set(gx+1,16,c);set(gx+2,17,sh(c,-.25))}}));
function addProp(type,tx,ty,v){if(tx<0||ty<0||tx>=W||ty>=H)return;const k=ty*W+tx,t=tiles[k];if(nodeGrid[k]||!(t===2||t===3||t===9||t===10))return;
 for(const p of PROPS)if(Math.abs(p.tx-tx)<2&&Math.abs(p.ty-ty)<1)return;PROPS.push({type,tx,ty,x:tx*TS+8,y:ty*TS+13,v:v||0})}
function genProps(){PROPS.length=0;if(!VIL)return;const vx=VIL.tx,vy=VIL.ty,r=mulberry(seed*7+11);
 const BL=[['iara',0,-12],['bento',11,-8],['rute',12,6],['nena',-11,7],['tiao',-21,-6],['cida',-21,7],['joca',22,-10],['clara',22,10],['casa1',-20,16],['casa2',20,17]];
 const kinds=['pbarril','pcaixa','psaco','pvaso','pbarril','pvaso'];
 BL.forEach(([nm,dx,dy],i)=>{const bx=vx+dx,by=vy+dy;addProp(kinds[i%kinds.length],bx-3,by+1,i);addProp(kinds[(i+3)%kinds.length],bx+3,by+1,i+1);if(nm==='rute')addProp('pbarril',bx+4,by,0);if(nm==='bento'){addProp('pcaixa',bx-4,by,0);addProp('psaco',bx+4,by,0)}if(nm==='nena'){addProp('pbanco',bx+3,by+3,0)}if(nm==='casa1'||nm==='casa2')addProp('pvaral',bx+(nm==='casa1'?-4:4),by-1,0)});
 /* bancos em volta da praça e barracas de feira */
 for(const[a,b]of[[-3,8],[3,8],[-8,3],[8,3]])addProp('pbanco',vx+a,vy+b,0);
 [[-5,-9,0],[5,-9,1]].forEach(([a,b,v])=>addProp('pbarraca',vx+a,vy+b,v));
 /* cais: secador de peixe e caixotes */
 const lx=VIL.lx;addProp('psecador',lx+2,vy-2,0);addProp('pcaixa',lx+5,vy-2,0);addProp('pbarril',lx-1,vy+3,0);
 for(let k=0;k<6;k++){const a=r()*6.283,d=9+r()*5;addProp(['pvaso','psaco','pbarril'][k%3],Math.round(vx+Math.cos(a)*d),Math.round(vy+Math.sin(a)*d*.8),k)}}
if(typeof genCity==='function'){const _genCity=genCity;genCity=function(){const r=_genCity.apply(this,arguments);try{genProps()}catch(e){console.warn(e)}return r}}
function drawProp(p){const s=SP[p.type][p.v%SP[p.type].length];shadow(p.x,p.y-1,s.c.width*.32,2);spr(s,p.x,p.y)}

/* --- contorno escuro também nos objetos do mundo e da cidade --- */
for(const k of['casa','farol','barco','espantalho','quadro','poste','placa','rede','lampiao','barril','caixas','panela','tenda','acamp','mirante','totem','wreck','bau','arca','descanso','fogueira','defumador','bilhete','cama','mesa','cadeira','vaso','pillar','jangada','obra','bigorna','fogao','estante','baugrande','aquario','covo','armadilha','lote','ninho','trofeu','pintura'])
 if(SP[k])SP[k]=SP[k].map(s=>olSp(s));
SP.fogacamp=SP.fogueira;
