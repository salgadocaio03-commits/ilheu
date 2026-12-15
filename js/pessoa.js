'use strict';
/* ===== Ilhéu · v0.12.6 Visual 3 "Clareira", etapa 2: pessoas novas =====
   A pessoa passa de 8x18 para 16x24 pontos, nas proporções do protótipo do Caio:
   cabeça de 12 pontos, tronco de 8, braços que balançam, passo de 4 quadros,
   respiração parada e a mochila visível nas costas. Todos os estilos de roupa
   (pal.hs, ts, hat/hatS, pantsS, bootS, coat, apron, skirt, hood, scarf, band,
   mask, glasses, beard, cloak) continuam valendo, e as 31 peças da v0.9 vêm por eles.
   Coordenadas locais: o pé fica na linha -1, o topo da cabeça na -23. */
const WSC=1.25;/* armas na mão um quarto maiores, para a pessoa nova */
const PACKC={trouxa:['#8a6a44','#5e4428'],mochfibra:['#6f9446','#4a6630'],mochcouro:['#a87545','#6b4423'],mochmerc:['#5e4280','#3c2a54']};
function packOf(){const m=typeof eq!=='undefined'&&eq.moch;if(!m)return null;return PACKC[m.id]||PACKC.mochcouro}
function drawHuman24(X,Y,pal,dir,ph,o){
 const side=dir==='l'||dir==='r',back=dir==='u',front=dir==='d',F=o.flash,C=c=>F?'#ffffff':c,D=(c,k)=>F?'#ffffff':sh(c,k);
 X=Math.round(X);Y=Math.round(Y);ph=ph||0;
 ctx.save();ctx.translate(X,Y);if(dir==='l')ctx.scale(-1,1);
 const p=px,pc=pal.pants||'#35506e',bt=pal.boots||'#3b2616',sk=pal.skin,tp=pal.top,t2=pal.top2||tp,hr=pal.hair,EY=pal.eye||'#1d1410',ps=pal.pantsS,bs=pal.bootS,pk=o.pack;
 /* passo: s=1 perna esquerda à frente, -1 a direita; parado respira */
 const s=ph>.33?1:ph<-.33?-1:0,walk=ph!==0;
 const b=walk?(Math.abs(ph)>.7?-1:0):(Math.sin(T*2.3+X*.37+Y*.11)>.72?1:0);
 const arm=pal.arms?sk:tp;
 /* mochila atrás do corpo (de frente e de lado ela fica por trás) */
 if(pk&&!back){const[c1,c2]=pk;if(side){p(-8,b-13,4,8,C(c1));p(-8,b-13,4,1,D(c1,.2));p(-8,b-6,4,1,C(c2));p(-7,b-10,2,1,C(c2))}else{p(-5,b-14,10,2,C(c2));p(-4,b-15,8,1,C(c1))}}
 /* pernas */
 const leg=(ox,w,l,c)=>{
  if(pal.skirt)p(ox,-4+l,w,2,c);else{p(ox,-6+l,w,4,c);p(ox,-3+l,w,1,D(c,-.12))}
  if(ps==='shorts')p(ox,-4+l,w,2,C(sk));
  else if(ps==='greaves'){const g=pal.pantsB||D(pc,.3);p(ox,-5+l,w,3,C(g));p(ox,-5+l,w,1,D(g,.25));p(ox+1,-4+l,1,1,D(g,-.3))}
  else if(ps==='scales'){const g=pal.pantsB||D(pc,.25);for(let j=0;j<4;j++)for(let i=0;i<w;i++)if((i+j)%2)p(ox+i,-6+j+l,1,1,C(g))}
  if(bs==='sandal'){p(ox,-2+l,w,2,C(sk));p(ox,-2+l,w,1,C(bt));p(ox,-1+l,w,1,D(bt,-.25))}
  else{const top=bs==='tall'?-4:bs==='plateB'?-3:-2;p(ox,top+l,w,-top,C(bt));p(ox,top+l,w,1,D(bt,.18));p(ox,-1+l,w,1,D(bt,-.35));
   if(bs==='tall'&&pal.bootB)p(ox,top+l,w,1,C(pal.bootB));
   if(bs==='plateB')p(ox+1,-3+l,1,1,D(bt,.5))}};
 if(side){const lf=s===0?0:-1;leg(-2-s,3,s>0?0:lf,D(pc,-.22));leg(-1+s,3,s<0?0:lf,C(pc))}
 else{leg(-4,3,s>0?-1:0,C(pc));leg(1,3,s<0?-1:0,D(pc,-.18));if(!pal.skirt){p(-4,-6,8,1,C(pc));p(-4,-6,1,3,D(pc,.14))}}
 /* tronco */
 const tx=side?-3:-4,tw=side?6:8;
 p(tx,b-12,tw,6,C(tp));p(tx,b-12,tw,1,D(tp,.2));p(tx,b-12,1,6,D(tp,.12));p(tx+tw-1,b-12,1,6,D(tp,-.25));
 if(!side){p(-5,b-12,1,2,C(tp));p(4,b-12,1,2,D(tp,-.2))}
 if(front){
  if(pal.ts==='vest'){p(-1,b-12,2,6,C(t2));p(-1,b-12,1,6,D(t2,-.18));p(1,b-10,1,1,D(t2,-.35))}
  else if(pal.ts==='stripe'){p(-4,b-10,8,1,C(t2));p(-4,b-8,8,1,C(t2))}
  else if(pal.ts==='torn'){p(-3,b-11,2,1,C(t2));p(1,b-9,2,1,C(t2));p(2,b-8,1,1,C(sk))}
  else if(!pal.ts){p(-1,b-12,2,1,D(sk,-.08));p(-4,b-9,8,1,C(t2))}
 }else if(side&&pal.ts==='stripe'){p(tx,b-10,tw,1,C(t2));p(tx,b-8,tw,1,C(t2))}
 if(o.torn&&front)p(1,b-10,2,2,C(sk));
 if(pal.ts==='plate'){p(-6,b-12,3,2,D(tp,.2));p(-6,b-12,3,1,D(tp,.4));p(3,b-12,3,2,D(tp,-.1));if(front){p(-3,b-11,6,4,C(t2));p(-3,b-11,6,1,D(t2,.25));p(-2,b-10,1,1,D(t2,.45));p(2,b-11,1,4,D(t2,-.2))}}
 else if(pal.ts==='chain'){for(let j=0;j<5;j++)for(let i=0;i<tw;i+=2)p(tx+i+(j%2),b-11+j,1,1,C(t2))}
 else if(pal.ts==='robe'){p(tx-1,b-7,tw+2,5,C(tp));p(tx-1,b-3,tw+2,1,D(tp,-.22));p(tx+tw,b-7,1,5,D(tp,-.28));if(front)p(-1,b-6,1,4,D(tp,-.12));p(tx-1,b-12,1,6,C(t2));p(tx+tw,b-12,1,6,D(t2,-.2))}
 if(pal.coat){const c=pal.coat;p(tx-1,b-12,tw+2,9,C(c));p(tx-1,b-12,tw+2,1,D(c,.15));p(tx+tw,b-12,1,9,D(c,-.18));p(tx-1,b-4,tw+2,1,D(c,-.25));
  if(front){p(-1,b-11,2,7,C(tp));p(-2,b-12,1,4,D(c,.2));p(1,b-12,1,4,D(c,.08));p(-3,b-6,1,1,'#c9a35a')}}
 const bl=pal.belt||'#4e321a';p(tx,b-7,tw,1,C(bl));if(front){p(-1,b-7,2,1,C('#c9a35a'))}
 if(pal.apron&&!back){const a=pal.apron;if(side){p(2,b-10,2,8,C(a));p(3,b-10,1,8,D(a,-.2))}else{p(-3,b-10,6,8,C(a));p(-3,b-10,6,1,D(a,.18));p(2,b-10,1,8,D(a,-.2));p(-3,b-12,1,2,C(a));p(2,b-12,1,2,C(a));p(-2,b-6,4,2,D(a,-.1))}}
 if(pal.skirt){const k=pal.skirt;p(tx,b-7,tw,3,C(k));p(tx-1,b-4,tw+2,2,C(k));p(tx+tw,b-7,1,5,D(k,-.25));p(tx,b-7,tw,1,D(k,.12));p(tx-1,b-3,tw+2,1,D(k,-.2));if(!side)p(-2,b-6,1,3,D(k,-.12))}
 /* alças da mochila na frente, mochila inteira de costas */
 if(pk){const[c1,c2]=pk;if(front){p(-3,b-12,1,5,C(c2));p(2,b-12,1,5,C(c2))}
  else if(back){p(-4,b-13,8,8,C(c1));p(-4,b-13,8,1,D(c1,.22));p(3,b-13,1,8,D(c1,-.2));p(-4,b-10,8,2,C(c2));p(-1,b-9,2,1,C('#c9a35a'));p(-3,b-6,6,1,D(c1,-.3));p(-5,b-11,1,4,C(c2))}
  else p(-1,b-12,1,5,C(c2))}
 /* braços */
 if(!side){const a1=s>0?1:s<0?-1:0;
  p(-6,b-12-a1,2,4,C(arm));p(-6,b-12-a1,1,4,D(arm,.14));p(-6,b-8-a1,2,2,C(sk));p(-6,b-7-a1,2,1,D(sk,-.15));
  p(4,b-12+a1,2,4,D(arm,-.2));p(4,b-8+a1,2,2,D(sk,-.1));p(4,b-7+a1,2,1,D(sk,-.25))}
 else{const sw=s;p(-1+sw,b-12,2,4,D(arm,-.12));p(-1+sw,b-12,2,1,D(arm,.1));p(-1+sw*2,b-8,2,2,C(sk));p(-1+sw*2,b-7,2,1,D(sk,-.18))}
 /* cabeça (12 de largura, linhas -23 a -13) */
 const H=b;
 p(-5,H-23,10,1,C(sk));p(-6,H-22,12,9,C(sk));p(-5,H-13,10,1,D(sk,-.08));
 if(!side)p(5,H-22,1,9,D(sk,-.14));else p(-6,H-22,1,9,D(sk,-.14));
 p(-2,H-12,4,1,D(sk,-.3));
 const hl=D(hr,.24),hd=D(hr,-.3),hs=pal.hs||'short',bald=hs==='bald'||hs==='mohawk';
 if(pal.hood){const h=pal.hood;p(-7,H-24,14,13,C(h));p(-6,H-25,12,1,C(h));p(-7,H-24,1,13,D(h,.12));p(6,H-24,1,13,D(h,-.25));p(-4,H-25,7,1,D(h,.22));
  if(front){p(-4,H-20,8,7,C(sk));p(-4,H-20,8,1,D(h,-.35));p(-4,H-20,1,7,D(h,-.3));p(-3,H-17,1,2,EY);p(2,H-17,1,2,EY);p(-1,H-14,2,1,D(sk,-.3))}
  else if(side){p(1,H-20,5,7,C(sk));p(1,H-20,5,1,D(h,-.35));p(3,H-17,1,2,EY);p(6,H-16,1,1,C(sk))}
  else p(-2,H-13,4,2,D(h,-.12))}
 else if(front){
  if(!bald){p(-5,H-24,10,1,C(hr));p(-6,H-23,12,3,C(hr));p(-6,H-20,3,1,C(hr));p(-2,H-20,1,1,C(hr));p(2,H-20,4,1,C(hr));p(-4,H-24,5,1,hl);p(-5,H-23,3,1,hl);p(-6,H-20,1,4,C(hr));p(5,H-20,1,4,hd)}
  else{p(-6,H-19,1,4,C(hr));p(5,H-19,1,4,C(hr));p(-3,H-22,3,1,D(sk,.25))}
  if(hs==='long'){p(-7,H-21,1,11,C(hr));p(6,H-21,1,11,hd);p(-6,H-16,1,5,C(hr));p(5,H-16,1,5,hd);p(-7,H-21,1,7,hl)}
  if(hs==='bun'){p(-2,H-27,4,3,C(hr));p(-1,H-27,2,1,hl);p(-2,H-25,4,1,hd)}
  if(hs==='curly'){p(-7,H-23,1,6,C(hr));p(6,H-23,1,6,hd);p(-5,H-25,3,1,C(hr));p(1,H-25,3,1,C(hr));p(-4,H-25,1,1,hl);p(2,H-25,1,1,hl)}
  if(hs==='messy'){p(-5,H-25,1,1,C(hr));p(-1,H-25,2,1,C(hr));p(3,H-25,1,1,C(hr));p(-3,H-20,1,1,C(hr))}
  if(hs==='mohawk'){p(-1,H-27,2,6,C(hr));p(-1,H-27,1,1,hl);p(0,H-27,1,6,hd)}
  if(hs==='tail')p(6,H-19,1,5,hd);
  /* rosto: olhos, bochecha, boca, orelhas */
  p(-3,H-17,1,2,EY);p(2,H-17,1,2,EY);p(-3,H-17,1,1,D(EY,.5));p(2,H-17,1,1,D(EY,.5));
  p(-5,H-15,1,1,D(sk,-.12));p(4,H-15,1,1,D(sk,-.12));p(-1,H-14,2,1,D(sk,-.32));
  if(!pal.hood&&!(pal.hat&&pal.hatS==='helm')){p(-7,H-17,1,2,C(sk));p(6,H-17,1,2,D(sk,-.15))}
  if(pal.glasses){const g='#c9a35a';p(-4,H-18,3,1,g);p(1,H-18,3,1,g);p(-1,H-17,2,1,g);p(-4,H-17,1,1,g);p(3,H-17,1,1,g)}
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;
   if(bS===1){p(-6,H-15,12,3,C(bd));p(-4,H-12,8,1,C(bd));p(-3,H-12,6,1,D(bd,-.1));p(-1,H-14,2,1,D(bd,-.35));p(-6,H-15,1,2,D(bd,.12))}
   else if(bS===2){p(-2,H-15,4,1,C(bd));p(-1,H-13,2,2,C(bd));p(-1,H-12,2,1,D(bd,-.2))}
   else if(bS===3){p(-3,H-15,6,1,C(bd));p(-4,H-14,1,1,C(bd));p(3,H-14,1,1,C(bd))}
   else{p(-6,H-19,1,5,C(bd));p(5,H-19,1,5,C(bd));p(-5,H-14,10,1,D(bd,-.1))}}
  if(pal.mask){const m=pal.mask;p(-6,H-16,12,4,C(m));p(-6,H-16,12,1,D(m,.15));p(5,H-16,1,4,D(m,-.2));p(-3,H-14,1,1,D(m,-.15));p(2,H-14,1,1,D(m,-.15))}
 }else if(back){
  if(!bald){p(-5,H-24,10,1,C(hr));p(-6,H-23,12,9,C(hr));p(-6,H-23,4,1,hl);p(-4,H-24,3,1,hl);p(-6,H-14,12,1,hd);p(0,H-22,1,7,D(hr,-.12));p(-7,H-18,1,2,C(sk));p(6,H-18,1,2,D(sk,-.15))}
  else p(-6,H-18,12,4,C(hr));
  if(hs==='long'){p(-6,H-14,12,4,C(hr));p(-6,H-11,12,1,hd)}
  if(hs==='bun'){p(-2,H-27,4,3,C(hr));p(-2,H-22,4,3,hd)}
  if(hs==='curly'){p(-7,H-24,14,7,C(hr));p(-5,H-25,10,1,C(hr))}
  if(hs==='mohawk')p(-1,H-27,2,10,C(hr));
  if(hs==='tail'){p(-1,H-14,2,5,C(hr));p(-1,H-10,2,1,hd)}
  if(pal.mask){p(-6,H-15,12,1,C(pal.mask));p(-1,H-14,2,2,D(pal.mask,-.2))}
 }else{
  if(!bald){p(-5,H-24,10,1,C(hr));p(-6,H-23,12,3,C(hr));p(-6,H-20,5,6,C(hr));p(-4,H-24,5,1,hl);p(1,H-20,3,1,C(hr));p(-6,H-15,3,1,hd)}
  else p(-6,H-19,3,4,C(hr));
  if(hs==='long'){p(-7,H-21,4,11,C(hr));p(-7,H-21,1,9,hl)}
  if(hs==='bun')p(-8,H-23,3,4,C(hr));
  if(hs==='curly')p(-7,H-25,6,9,C(hr));
  if(hs==='mohawk')p(-4,H-27,7,4,C(hr));
  if(hs==='tail'){p(-9,H-20,3,7,C(hr));p(-9,H-14,3,1,hd)}
  p(-3,H-18,2,2,C(sk));p(-3,H-18,1,2,D(sk,-.2));
  p(3,H-17,1,2,EY);p(3,H-17,1,1,D(EY,.5));p(6,H-17,1,2,C(sk));p(4,H-14,2,1,D(sk,-.3));p(3,H-15,1,1,D(sk,-.12));
  if(pal.glasses){p(2,H-18,4,1,'#c9a35a');p(-1,H-18,3,1,'#c9a35a')}
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;if(bS===1){p(-1,H-15,7,3,C(bd));p(1,H-12,4,1,C(bd))}else if(bS===2)p(3,H-14,3,2,C(bd));else if(bS===3)p(2,H-15,4,1,C(bd));else p(-1,H-19,2,5,C(bd))}
  if(pal.mask)p(-1,H-16,8,4,C(pal.mask));
 }
 if(pal.scarf){const k=pal.scarf;p(-5,H-13,10,2,C(k));p(-5,H-13,10,1,D(k,.15));p(4,H-13,1,2,D(k,-.2));if(back||side)p(side?-6:-1,H-11,2,4,D(k,-.15))}
 if(pal.band){const k=pal.band;p(-6,H-22,12,2,C(k));p(-6,H-22,12,1,D(k,.2));if(!front){p(-8,H-21,2,4,C(k));p(-8,H-18,1,1,D(k,-.2))}}
 if(pal.hat){const h=pal.hat,st=pal.hatS||'cap';
  if(st==='straw'){const k='#c9a35a';p(-10,H-22,20,2,C(k));p(-10,H-21,20,1,D(k,-.25));p(-5,H-27,10,5,C(k));p(-5,H-27,10,1,D(k,.2));p(-5,H-24,10,2,C(h==='#c9a35a'?'#8a5a2e':h));for(let i=-9;i<9;i+=3)p(i,H-22,1,1,D(k,-.15))}
  else if(st==='beanie'){p(-6,H-26,12,5,C(h));p(-6,H-26,12,1,D(h,.2));p(-6,H-22,12,2,D(h,.3));for(let i=-5;i<6;i+=2)p(i,H-25,1,3,D(h,-.12));p(-1,H-28,2,2,C('#c8553d'));p(-1,H-28,1,1,C('#e07a5f'))}
  else if(st==='wide'){p(-10,H-22,20,2,C(h));p(-9,H-23,18,1,D(h,.1));p(-6,H-28,12,5,C(h));p(-6,H-28,12,1,D(h,.2));p(-6,H-25,12,2,C('#8a2a20'));p(5,H-28,1,5,D(h,-.2))}
  else if(st==='helm'){p(-7,H-26,14,7,C(h));p(-7,H-26,14,1,D(h,.22));p(6,H-26,1,7,D(h,-.25));p(-7,H-26,1,7,D(h,.1));p(-4,H-25,1,1,D(h,.45));p(3,H-25,1,1,D(h,.45));p(-7,H-19,1,4,D(h,-.1));p(6,H-19,1,4,D(h,-.3));if(front)p(-1,H-19,2,4,C(h));if(pal.hatB)p(-7,H-20,14,1,C(pal.hatB))}
  else if(st==='shell'){const hb=pal.hatB||D(h,.25);p(-8,H-20,16,1,D(h,-.3));p(-7,H-26,14,6,C(h));p(-5,H-27,10,1,C(h));for(let i=-4;i<6;i+=3)p(i,H-26,1,6,D(h,-.14));p(-5,H-25,3,3,C(hb));p(1,H-24,3,3,C(hb));p(6,H-26,1,6,D(h,-.22))}
  else if(st==='captain'){const g=pal.hatB||'#e0b04a';p(-9,H-22,18,2,C(h));p(-8,H-23,16,1,D(h,.08));p(-7,H-28,14,5,C(h));p(-7,H-28,14,1,D(h,.18));p(-7,H-24,14,1,C(g));p(-1,H-27,2,2,C(g));p(4,H-32,1,4,C('#efe8d4'));p(5,H-33,1,3,C('#efe8d4'))}
  else if(st==='coral'){p(-2,H-28,1,5,C(h));p(2,H-27,1,4,C(h));p(-5,H-26,1,3,C(h));p(-2,H-28,1,1,D(h,.25));p(2,H-27,1,1,D(h,.25));p(-6,H-24,12,3,C(h));
   if(front){p(-6,H-21,12,7,C(h));p(-6,H-21,12,1,D(h,.2));p(5,H-21,1,7,D(h,-.2));p(-3,H-18,2,2,'#1d1410');p(1,H-18,2,2,'#1d1410');p(-1,H-15,2,2,C(pal.hatB||D(h,.3)))}
   else if(side){p(0,H-21,6,7,C(h));p(3,H-18,2,2,'#1d1410')}}
  else{p(-7,H-22,14,1,D(h,front?-.35:-.25));p(-6,H-27,12,5,C(h));p(-6,H-27,12,1,D(h,.2));p(5,H-27,1,5,D(h,-.18));p(-1,H-28,2,1,D(h,.2));if(pal.hatB)p(-6,H-24,12,1,C(pal.hatB));if(side)p(5,H-22,4,1,D(h,-.25));else if(front)p(-6,H-21,12,1,D(h,-.4))}}
 if(pal.cloak){const c=pal.cloak;p(-6,H-13,12,2,C(c));p(-6,H-13,12,1,D(c,.15));p(-7,H-12,1,9,C(c));p(6,H-12,1,9,D(c,-.2));if(back)p(-6,H-11,12,8,C(c))}
 ctx.restore()}

/* pose caída (derrota): deitada de lado, olhando para cima */
function drawFallen(x,y,pal){
 const p=px;p(x-12,y-6,7,6,pal.skin);p(x-12,y-7,7,3,pal.hair);p(x-13,y-5,1,3,pal.hair);p(x-9,y-4,1,1,'#1d1410');
 p(x-5,y-7,9,6,pal.top);p(x-5,y-7,9,1,sh(pal.top,.2));p(x-5,y-2,9,1,sh(pal.top,-.25));p(x-3,y-1,3,1,pal.skin);
 p(x+4,y-6,7,4,pal.pants||'#35506e');p(x+4,y-3,7,1,sh(pal.pants||'#35506e',-.25));p(x+11,y-6,3,4,pal.boots||'#3b2616')}
