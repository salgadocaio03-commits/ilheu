'use strict';
/* ===== Ilhéu · Visual HD, etapa 1: pessoas =====
   Liga com index.html#hd ou localStorage 'ilheu-hd'='1'. Desligado, nada muda.
   A pessoa tem o mesmo tamanho no mundo (8x18), mas é desenhada numa grade
   de meio pixel (16x36 pontos de arte). O contorno vem de outlined(...,k=2). */
function drawHumanHD(X,Y,pal,dir,ph,o){
 const side=dir==='l'||dir==='r',F=o.flash,C=c=>F?'#ffffff':c,D=(c,k)=>F?'#ffffff':sh(c,k);
 X=Math.round(X);Y=Math.round(Y);ph=ph||0;
 ctx.save();ctx.translate(X,Y);ctx.scale(dir==='l'?-.5:.5,.5);
 const p=px,pc=pal.pants||'#35506e',bt=pal.boots||'#3b2616',sk=pal.skin,tp=pal.top,t2=pal.top2||tp,hr=pal.hair,EY=pal.eye||'#1d1410',ps=pal.pantsS,bs=pal.bootS;
 const l1=Math.round(-Math.max(0,ph)*2),l2=Math.round(-Math.max(0,-ph)*2),bw=side?6:4;
 /* pernas */
 const leg=(ox,l,c)=>{
  if(pal.skirt)p(ox,-6+l,4,4,c);else{p(ox,-9+l,4,7,c);p(ox,-5+l,4,1,D(c,-.1))}
  if(ps==='shorts')p(ox,-5+l,4,3,ox<0?C(sk):D(sk,-.15));
  else if(ps==='greaves'){const g=pal.pantsB||D(pc,.3);p(ox,-9+l,4,3,C(g));p(ox,-9+l,4,1,D(g,.25));p(ox+1,-8+l,1,1,D(g,-.3));p(ox,-5+l,4,2,D(pc,.18))}
  else if(ps==='scales'){const g=pal.pantsB||D(pc,.25);for(let j=0;j<5;j++)for(let i=0;i<4;i++)if((i+j)%2)p(ox+i,-9+j+l,1,1,C(g))}
  if(bs==='sandal'){p(ox,-3+l,bw,3,C(sk));p(ox,-2+l,bw,1,C(bt));p(ox,-1+l,bw,1,D(bt,-.25))}
  else{const top=bs==='tall'?-7:bs==='plateB'?-6:-3;p(ox,top+l,bw,-top,C(bt));p(ox,top+l,bw,1,D(bt,.18));p(ox,-1+l,bw,1,D(bt,-.35));
   if(bs==='tall'&&pal.bootB)p(ox,top+l,4,2,C(pal.bootB));
   if(bs==='plateB'){p(ox,-6+l,2,2,D(bt,.35));p(ox+3,-5+l,1,1,D(bt,.5))}}};
 leg(-6,l1,C(pc));leg(2,l2,D(pc,-.2));
 if(!pal.skirt)p(-6,-9+l1,1,6,D(pc,.12));
 const b=Math.abs(ph)>.55?-1:0,arm=pal.arms?sk:tp,front=!side&&dir!=='u';
 /* tronco */
 p(-8,b-21,16,12,C(tp));p(-8,b-21,2,12,D(tp,.14));p(6,b-21,2,12,D(tp,-.28));p(-6,b-21,12,1,D(tp,.22));p(-5,b-14,10,1,D(tp,-.07));
 if(front){
  if(pal.ts==='vest'){p(-2,b-21,4,10,C(t2));p(-2,b-21,1,10,D(t2,-.18));p(1,b-18,1,1,D(t2,-.35));p(1,b-15,1,1,D(t2,-.35))}
  else if(pal.ts==='stripe'){p(-6,b-17,12,2,C(t2));p(-6,b-13,12,2,C(t2))}
  else if(pal.ts==='torn'){p(-6,b-19,3,2,C(t2));p(2,b-15,4,1,C(t2));p(-5,b-12,2,1,D(tp,-.25));if(!pal.arms)p(2,b-13,2,2,C(sk))}
  else{p(-2,b-21,4,1,D(sk,-.1));p(-1,b-20,2,1,D(sk,-.1));p(-6,b-17,12,1,C(t2));p(-6,b-16,12,1,D(t2,-.2))}
 }else if(side&&pal.ts==='stripe'){p(-6,b-17,12,2,C(t2));p(-6,b-13,12,2,C(t2))}
 if(o.torn&&front)p(2,b-15,4,2,C(sk));
 if(pal.ts==='plate'){p(-10,b-21,6,4,D(tp,.2));p(-10,b-21,6,1,D(tp,.4));p(4,b-21,6,4,D(tp,-.1));if(front){p(-4,b-19,8,6,C(t2));p(-4,b-19,8,1,D(t2,.25));p(-3,b-18,1,1,D(t2,.45));p(2,b-18,1,1,D(t2,.45));p(3,b-19,1,6,D(t2,-.2))}}
 else if(pal.ts==='chain'){for(let j=0;j<10;j+=2)for(let i=-6;i<6;i+=2)p(i+(j%4?1:0),b-19+j,1,1,C(t2))}
 else if(pal.ts==='robe'){p(-8,b-11,16,9,C(tp));p(-8,b-3,16,1,D(tp,-.22));p(6,b-11,2,9,D(tp,-.28));p(-2,b-9,1,6,D(tp,-.12));p(-10,b-21,2,15,C(t2));p(8,b-21,2,15,D(t2,-.2))}
 if(pal.coat){const c=pal.coat;p(-8,b-11,16,6,C(c));p(6,b-21,2,16,D(c,-.15));p(-8,b-21,2,16,C(c));p(-8,b-6,16,1,D(c,-.25));if(front){p(-2,b-11,4,6,C(pc));p(-6,b-21,2,5,D(c,.15));p(4,b-21,2,5,D(c,.05))}}
 const bl=pal.belt||'#4e321a';p(-8,b-11,16,2,C(bl));p(-8,b-11,16,1,D(bl,.15));if(front){p(-2,b-11,3,2,C('#c9a35a'));p(-1,b-11,1,1,C('#8a6a30'))}
 if(pal.apron&&dir!=='u'){const a=pal.apron;if(side){p(4,b-17,4,14,C(a));p(7,b-17,1,14,D(a,-.2))}else{p(-6,b-17,12,14,C(a));p(-6,b-17,12,1,D(a,.18));p(4,b-17,2,14,D(a,-.2));p(-6,b-21,1,4,C(a));p(5,b-21,1,4,C(a));p(-3,b-9,6,3,D(a,-.1));p(-3,b-9,6,1,D(a,-.2))}}
 if(pal.skirt){const s=pal.skirt;p(-8,b-11,16,6,C(s));p(-10,b-6,20,2,C(s));p(6,b-11,2,6,D(s,-.25));p(-8,b-11,16,1,D(s,.12));p(-10,b-5,20,1,D(s,-.2));p(-3,b-9,1,4,D(s,-.12));p(2,b-9,1,4,D(s,-.12))}
 /* braços */
 if(!side){const a1=Math.round(-ph),a2=Math.round(ph);
  p(-10,b-21+a1,2,7,C(arm));p(-10,b-21+a1,1,6,D(arm,.12));p(-10,b-14+a1,2,3,C(sk));
  p(8,b-21+a2,2,7,D(arm,-.2));p(8,b-14+a2,2,3,D(sk,-.12))}
 else{const sw=Math.round(ph*3);p(-2+sw,b-19,4,7,D(arm,-.12));p(-2+sw,b-19,4,1,D(arm,.1));p(-2+sw,b-12,4,2,C(sk));p(1+sw,b-12,1,2,D(sk,-.15))}
 /* cabeça */
 p(-6,b-35,12,1,C(sk));p(-8,b-34,16,10,C(sk));p(-6,b-24,12,2,D(sk,-.1));
 if(!side)p(6,b-34,2,10,D(sk,-.16));p(-2,b-22,4,1,D(sk,-.3));
 const hl=D(hr,.22),hd=D(hr,-.3),hs=pal.hs||'short',bald=hs==='bald'||hs==='mohawk';
 if(pal.hood){const h=pal.hood;p(-10,b-37,20,16,C(h));p(-8,b-39,16,2,C(h));p(-10,b-37,2,16,D(h,.12));p(8,b-37,2,16,D(h,-.25));p(-6,b-39,10,1,D(h,.2));
  if(dir==='d'){p(-6,b-31,12,9,C(sk));p(-6,b-31,12,1,D(h,-.35));p(-6,b-31,1,9,D(h,-.3));p(-4,b-28,2,3,EY);p(2,b-28,2,3,EY);p(-4,b-28,1,1,'#e8e0d0');p(2,b-28,1,1,'#e8e0d0');p(-1,b-24,2,1,D(sk,-.3))}
  else if(side){p(0,b-31,8,9,C(sk));p(0,b-31,8,1,D(h,-.35));p(4,b-28,2,3,EY);p(5,b-28,1,1,'#e8e0d0')}
  else{p(-2,b-23,4,4,D(h,-.12))}}
 else if(dir==='d'){
  if(!bald){p(-6,b-37,12,2,C(hr));p(-8,b-35,16,4,C(hr));p(-8,b-31,3,1,C(hr));p(-3,b-31,2,1,C(hr));p(3,b-31,5,1,C(hr));p(-4,b-37,6,1,hl);p(-6,b-35,3,1,hl);p(-8,b-31,2,4,C(hr));p(6,b-31,2,4,hd)}
  else{p(-8,b-31,2,6,C(hr));p(6,b-31,2,6,C(hr));p(-4,b-34,4,2,D(sk,.25))}
  if(hs==='long'){p(-10,b-33,2,15,C(hr));p(8,b-33,2,15,hd);p(-8,b-31,2,9,C(hr));p(6,b-31,2,9,hd);p(-10,b-33,1,10,hl)}
  if(hs==='bun'){p(-4,b-41,8,4,C(hr));p(-2,b-41,4,1,hl);p(-4,b-38,8,1,hd)}
  if(hs==='curly'){p(-10,b-35,2,7,C(hr));p(8,b-35,2,7,hd);p(-6,b-39,4,2,C(hr));p(2,b-39,4,2,C(hr));p(-2,b-38,4,1,C(hr));p(-5,b-39,1,1,hl);p(3,b-39,1,1,hl)}
  if(hs==='messy'){p(-8,b-39,2,2,C(hr));p(-2,b-39,2,2,C(hr));p(4,b-39,2,2,C(hr));p(-5,b-38,1,1,hl)}
  if(hs==='mohawk'){p(-2,b-41,4,8,C(hr));p(-2,b-41,2,1,hl);p(1,b-41,1,8,hd)}
  if(hs==='tail')p(8,b-31,2,6,hd);
  p(-4,b-28,2,3,EY);p(2,b-28,2,3,EY);p(-4,b-28,1,1,'#e8e0d0');p(2,b-28,1,1,'#e8e0d0');p(-1,b-24,2,1,D(sk,-.3));p(-6,b-25,2,1,D(sk,-.06));p(4,b-25,2,1,D(sk,-.1));
  if(pal.glasses){const g='#c9a35a';p(-6,b-29,5,1,g);p(1,b-29,5,1,g);p(-1,b-28,2,1,g);p(-6,b-28,1,2,g);p(5,b-28,1,2,g)}
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;
   if(bS===1){p(-6,b-25,12,4,C(bd));p(-4,b-21,8,2,C(bd));p(-3,b-25,6,1,D(bd,-.25));p(-6,b-25,1,3,D(bd,.12))}
   else if(bS===2){p(-3,b-25,6,1,C(bd));p(-2,b-23,4,3,C(bd));p(-1,b-21,2,1,D(bd,-.2))}
   else if(bS===3){p(-5,b-25,10,1,C(bd));p(-6,b-24,1,1,C(bd));p(5,b-24,1,1,C(bd))}
   else{p(-8,b-29,2,6,C(bd));p(6,b-29,2,6,C(bd));p(-6,b-23,12,1,D(bd,-.1))}}
  if(pal.mask){const m=pal.mask;p(-8,b-26,16,5,C(m));p(-8,b-26,16,1,D(m,.15));p(6,b-26,2,5,D(m,-.2));p(-4,b-23,1,1,D(m,-.15));p(3,b-24,1,1,D(m,-.15))}
 }else if(dir==='u'){
  if(!bald){p(-6,b-37,12,2,C(hr));p(-8,b-35,16,12,C(hr));p(-8,b-35,6,1,hl);p(-6,b-37,4,1,hl);p(-6,b-23,12,2,hd);p(-1,b-33,1,8,D(hr,-.12))}
  else p(-8,b-29,16,6,C(hr));
  if(hs==='long'){p(-8,b-23,16,6,C(hr));p(-8,b-18,16,1,hd)}
  if(hs==='bun'){p(-4,b-41,8,4,C(hr));p(-4,b-33,8,4,hd)}
  if(hs==='curly')p(-10,b-35,20,8,C(hr));
  if(hs==='mohawk')p(-2,b-41,4,14,C(hr));
  if(hs==='tail'){p(-2,b-23,4,8,C(hr));p(-2,b-16,4,2,hd)}
  if(pal.mask){p(-8,b-25,16,2,C(pal.mask));p(-1,b-24,2,3,D(pal.mask,-.2))}
 }else{
  if(!bald){p(-6,b-37,12,2,C(hr));p(-8,b-35,16,4,C(hr));p(-8,b-31,6,8,C(hr));p(-4,b-37,6,1,hl);p(2,b-31,4,1,C(hr));p(-8,b-25,4,2,hd)}
  else p(-8,b-31,4,6,C(hr));
  if(hs==='long'){p(-10,b-33,6,15,C(hr));p(-10,b-33,1,12,hl)}
  if(hs==='bun')p(-10,b-35,4,6,C(hr));
  if(hs==='curly')p(-10,b-37,8,12,C(hr));
  if(hs==='mohawk')p(-6,b-41,10,6,C(hr));
  if(hs==='tail'){p(-12,b-31,4,10,C(hr));p(-12,b-23,4,2,hd)}
  p(4,b-28,2,3,EY);p(5,b-28,1,1,'#e8e0d0');p(8,b-26,1,2,C(sk));p(-2,b-28,2,3,D(sk,-.2));p(5,b-24,2,1,D(sk,-.3));
  if(pal.glasses)p(2,b-29,6,1,'#c9a35a');
  if(pal.beard){const bd=pal.beard,bS=pal.beardS||1;if(bS===1){p(0,b-25,8,4,C(bd));p(2,b-21,4,2,C(bd))}else if(bS===2)p(4,b-23,4,3,C(bd));else if(bS===3)p(2,b-25,6,1,C(bd));else p(-2,b-29,2,6,C(bd))}
  if(pal.mask)p(-2,b-26,10,5,C(pal.mask));
 }
 if(pal.scarf){const s=pal.scarf;p(-8,b-23,16,4,C(s));p(-8,b-23,16,1,D(s,.15));p(6,b-23,2,4,D(s,-.2));if(dir==='u'||side)p(side?-8:-2,b-19,4,6,D(s,-.15))}
 if(pal.band){const s=pal.band;p(-8,b-35,16,3,C(s));p(-8,b-35,16,1,D(s,.2));if(dir!=='d'){p(-12,b-33,4,6,C(s));p(-12,b-28,2,2,D(s,-.2))}}
 if(pal.hat){const h=pal.hat,st=pal.hatS||'cap';
  if(st==='straw'){const s='#c9a35a';p(-14,b-37,28,3,C(s));p(-14,b-35,28,1,D(s,-.25));p(-6,b-43,12,6,C(s));p(-6,b-43,12,1,D(s,.2));p(-6,b-39,12,2,C(h==='#c9a35a'?'#8a5a2e':h));for(let i=-12;i<12;i+=4)p(i,b-36,1,1,D(s,-.15))}
  else if(st==='beanie'){p(-8,b-41,16,6,C(h));p(-8,b-41,16,1,D(h,.2));p(-8,b-37,16,2,D(h,.3));for(let i=-7;i<8;i+=3)p(i,b-40,1,3,D(h,-.12));p(-2,b-44,4,3,C('#c8553d'));p(-2,b-44,2,1,C('#e07a5f'))}
  else if(st==='wide'){p(-14,b-37,28,2,C(h));p(-12,b-39,24,2,D(h,.1));p(-8,b-45,16,6,C(h));p(-8,b-45,16,1,D(h,.2));p(-8,b-41,16,2,C('#8a2a20'));p(6,b-45,2,6,D(h,-.2))}
  else if(st==='helm'){p(-10,b-41,20,10,C(h));p(-10,b-41,20,1,D(h,.22));p(8,b-41,2,10,D(h,-.25));p(-10,b-41,2,10,D(h,.1));p(-6,b-39,1,1,D(h,.45));p(4,b-39,1,1,D(h,.45));if(dir==='d')p(-1,b-31,2,6,C(h));if(pal.hatB)p(-10,b-33,20,2,C(pal.hatB))}
  else if(st==='shell'){const hb=pal.hatB||D(h,.25);p(-12,b-33,24,2,D(h,-.3));p(-10,b-41,20,8,C(h));p(-8,b-43,16,2,C(h));for(let i=-6;i<8;i+=5)p(i,b-41,1,8,D(h,-.14));p(-6,b-41,4,4,C(hb));p(2,b-39,4,4,C(hb));p(8,b-41,2,8,D(h,-.22))}
  else if(st==='captain'){const g=pal.hatB||'#e0b04a';p(-14,b-37,28,2,C(h));p(-12,b-39,24,2,D(h,.08));p(-10,b-45,20,6,C(h));p(-10,b-45,20,1,D(h,.18));p(-10,b-39,20,2,C(g));p(-1,b-43,2,2,C(g));p(6,b-49,2,6,C('#efe8d4'));p(7,b-50,2,2,C('#efe8d4'))}
  else if(st==='coral'){p(-2,b-43,2,8,C(h));p(4,b-41,2,6,C(h));p(-6,b-41,2,4,C(h));p(-2,b-43,2,1,D(h,.25));p(4,b-41,2,1,D(h,.25));
   if(dir==='d'){p(-8,b-33,16,10,C(h));p(-8,b-33,16,1,D(h,.2));p(6,b-33,2,10,D(h,-.2));p(-4,b-29,2,3,'#1d1410');p(2,b-29,2,3,'#1d1410');p(-2,b-25,4,2,C(pal.hatB||D(h,.3)))}
   else if(side){p(0,b-33,8,10,C(h));p(4,b-29,2,3,'#1d1410')}}
  else{p(-10,b-37,20,2,D(h,dir==='d'?-.35:-.25));p(-8,b-43,16,6,C(h));p(-8,b-43,16,1,D(h,.2));p(6,b-43,2,6,D(h,-.18));p(-1,b-44,2,1,D(h,.2));if(pal.hatB)p(-8,b-39,16,2,C(pal.hatB));if(side)p(6,b-37,6,2,D(h,-.25))}}
 if(pal.cloak){const c=pal.cloak;p(-8,b-37,16,4,C(c));p(-8,b-37,16,1,D(c,.15));p(-10,b-35,2,16,C(c));p(8,b-35,2,16,D(c,-.2))}
 ctx.restore()}
