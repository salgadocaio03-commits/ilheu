'use strict';
/* ===== Ilhéu v0.5 · inimigos novos, Arraia-Mãe e Ferreiro Sem Nome ===== */
['salam','saqf','reicrab'].forEach(t=>MELEE.add(t));Object.assign(DASH,{salam:170,bat:200,gull:210});
Object.assign(CBY,{5:['reicrab','gull','eel'],6:['salam','bat','saqf']});Object.assign(PL,{eel:'Enguias',reicrab:'Caranguejos-rei',gull:'Gaivotas ladras',salam:'Salamandras',bat:'Morcegos',saqf:'Saqueadores do fogo'});
let lobs=[];
function baseAI(e,dt,c){const{d,walk,fl,dx,dy,dd,alive,no,fromHome}=c;
 switch(e.state){
 case'idle':if(e.t<=0){e.t=rnd(1,3);const a=Math.random()*6.283;e.wd=Math.random()<.4?{x:0,y:0}:{x:Math.cos(a),y:Math.sin(a)};if(fromHome>40){const k=Math.atan2(e.hy-e.y,e.hx-e.x);e.wd={x:Math.cos(k),y:Math.sin(k)}}}
  {const sp=(d.spd||20)*.35;if(e.wd)moveEnt(e,e.wd.x*sp*dt,e.wd.y*sp*dt,walk,fl);if(e.wd&&e.wd.x)e.fx=Math.sign(e.wd.x)}if(alive&&dd<no){e.state='alert';e.t=.5;e.fx=Math.sign(dx)||1}return true;
 case'alert':e.fx=Math.sign(dx)||1;if(e.t<=0){if(alive&&dd<no*1.5){e.state='chase';e.t=rnd(.2,.5);e.bang=.6;groupAlert(e)}else{e.state='idle';e.t=1}}return true;
 case'return':{const hx=e.hx-e.x,hy=e.hy-e.y,hd=hyp(hx,hy)||1,sp=Math.max(30,d.spd);moveEnt(e,hx/hd*sp*dt,hy/hd*sp*dt,walk,fl);e.hp=Math.min(e.max,e.hp+e.max*.15*dt);if(hd<10){e.state='idle';e.t=1}else if(alive&&dd<no*.7&&fromHome<180)e.state='chase';return true}
 case'hurt':case'stun':case'rec':if(e.t<=0){e.state='chase';e.t=rnd(.4,.9)}return true}
 if(e.state==='chase'&&(!alive||dd>no*2.4||(e.grp&&fromHome>280))){e.state=e.grp?'return':'idle';e.t=1;return true}return false}
function tryTele(e,st,t){if(!mayAttack(e)){e.t=rnd(.3,.6);return false}e.state=st;e.t=t;lastTele=T;return true}
const AI={
 eel(e,dt,c){const{dx,dy,dd,alive,dm}=c,water=t=>t<=1;e.sub=e.state==='lurk';
  if(['idle','alert','chase','return'].includes(e.state)){e.state='lurk';e.t=rnd(.5,1.5)}
  switch(e.state){
  case'lurk':{e.alpha=Math.max(.2,e.alpha-dt*2);const hx=e.hx-e.x,hy=e.hy-e.y,hd=hyp(hx,hy);if(hd>4)moveEnt(e,hx/hd*30*dt,hy/hd*30*dt,water,true);else{e.oa+=dt;moveEnt(e,Math.cos(e.oa)*10*dt,Math.sin(e.oa)*6*dt,water,true)}
   if(alive&&dd<66&&e.t<=0&&tryTele(e,'tele',.6)){e.alpha=1;e.sub=false;e.dir={x:dx/dd,y:dy/dd};sfx('splash');burst(e.x,e.y,'#cdeef6',8,40)}break}
  case'tele':e.alpha=1;if(e.t>.22)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='atk';e.t=.32;e.did=false}break;
  case'atk':moveEnt(e,e.dir.x*210*dt,e.dir.y*210*dt,t=>t<=2||t===9||t===10,true);e.z=Math.sin((1-Math.max(0,e.t)/.32)*Math.PI)*8;if(!e.did&&hyp(P.x-e.x,P.y-e.y)<e.r+P.r+4){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='atk')break}if(e.t<=0){e.z=0;e.state='rec';e.t=.9}break;
  case'rec':case'hurt':case'stun':e.z=0;if(e.t<=0){e.state='back';e.t=3}break;
  case'back':{const hx=e.hx-e.x,hy=e.hy-e.y,hd=hyp(hx,hy)||1;moveEnt(e,hx/hd*70*dt,hy/hd*70*dt,t=>t<=2||t===9||t===10,true);if(hd<8||e.t<=0){e.state='lurk';e.t=rnd(1.4,2.6);burst(e.x,e.y,'#cdeef6',6,30)}break}}},
 reicrab(e,dt,c){const{d,walk,dx,dy,dd,dm}=c;if(e.state!=='stun')e.fa+=clamp(angDiff(e.fa,Math.atan2(dy,dx)),-2.6*dt,2.6*dt);if(baseAI(e,dt,c))return;
  switch(e.state){
  case'chase':{e.fx=Math.sign(dx)||1;const ux=dx/dd,uy=dy/dd,want=dd>34?1:dd<22?-.6:0,s=Math.sin(T*1.4+e.x)*.5;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);if(dd<44&&e.t<=0&&tryTele(e,'tele',.65)){e.dir={x:ux,y:uy};e.sn=e.grp&&e.grp.zone===2?2:1;e.si=0;sfx('clank')}break}
  case'tele':if(e.t>.25)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='atk';e.t=.24;e.did=false}break;
  case'atk':moveEnt(e,e.dir.x*130*dt,e.dir.y*130*dt,walk);if(!e.did&&dd<e.r+P.r+8&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.2){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='atk')break}
   if(e.t<=0){e.si++;if(e.si<e.sn){e.state='tele';e.t=.35}else{e.state='rec';e.t=.9}}break}},
 gull(e,dt,c){const{d,dx,dy,dd,alive,dm}=c,fl=()=>true;e.fz=12+Math.sin(T*3+e.oa)*3;
  if(e.state==='flee'){const a=Math.atan2(e.y-P.y,e.x-P.x);moveEnt(e,Math.cos(a)*100*dt,Math.sin(a)*100*dt-10*dt,fl,true);if(e.t<=0||dd>260){e.dead=true;if(e.grp)e.grp.members=e.grp.members.filter(m=>m!==e)}return}
  if(baseAI(e,dt,c))return;
  switch(e.state){
  case'chase':{e.oa+=dt*1.5*(e.os>0?1:-1);const tx=P.x+Math.cos(e.oa)*54-e.x,ty=P.y-6+Math.sin(e.oa)*34-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(d.spd,td*3)*dt,ty/td*Math.min(d.spd,td*3)*dt,fl,true);e.fx=Math.sign(tx)||1;if(e.t<=0&&dd<95&&tryTele(e,'tele',.45))e.dir={x:dx/dd,y:dy/dd};break}
  case'tele':e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='atk';e.t=.38;e.did=false;sfx('swing',0)}break;
  case'atk':moveEnt(e,e.dir.x*220*dt,e.dir.y*220*dt,fl,true);e.fz=Math.max(2,e.fz*(e.t/.38));if(!e.did&&hyp(P.x-e.x,P.y-e.y)<e.r+P.r+4){e.did=true;const pool=Object.keys(inv).filter(k=>inv[k]>0&&(IT[k].eat||IT[k].fish));const r=hurtPlayer(dm,e.x,e.y,e);
    if(r===true&&pool.length){const k=pick(pool);inv[k]--;(e.loot||(e.loot=[])).push(k);ftext(P.x,P.y-32,'A gaivota roubou: '+IT[k].n,'#ffb3a0',8);hudDirty=true;e.state='flee';e.t=9;if(!flags.tipGull){flags.tipGull=1;toast('Gaivota ladra! Derrube ela antes que fuja e você recupera o que ela levou.')}break}if(e.state!=='atk')break}
   if(e.t<=0){e.state='rec';e.t=rnd(.8,1.4)}break}},
 bat(e,dt,c){const{d,dx,dy,dd,dm}=c,fl=()=>true;e.fz=9+Math.sin(T*9+e.oa)*3;if(baseAI(e,dt,c))return;
  switch(e.state){
  case'chase':{e.oa+=dt*e.os*1.3;const j=Math.sin(T*7+e.x)*14,tx=P.x+Math.cos(e.oa)*(30+j)-e.x,ty=P.y-6+Math.sin(e.oa)*(22+j*.5)-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(d.spd,td*4)*dt,ty/td*Math.min(d.spd,td*4)*dt,fl,true);e.fx=Math.sign(tx)||1;if(e.t<=0&&dd<70&&tryTele(e,'tele',.32))e.dir={x:dx/dd,y:dy/dd};break}
  case'tele':e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='atk';e.t=.22;e.did=false}break;
  case'atk':moveEnt(e,e.dir.x*200*dt,e.dir.y*200*dt,fl,true);if(!e.did&&hyp(P.x-e.x,P.y-e.y)<e.r+P.r+3){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='atk')break}if(e.t<=0){e.state='rec';e.t=rnd(.9,1.6)}break}},
 salam(e,dt,c){const{d,walk,dx,dy,dd,dm}=c;if(baseAI(e,dt,c))return;
  if(e.state==='chase'||e.state==='atk'){e.ft=(e.ft||0)-dt;if(e.ft<=0){e.ft=.55;fires.push({x:e.x,y:e.y,r:8,life:2.4,dmg:5})}}
  switch(e.state){
  case'chase':{e.fx=Math.sign(dx)||1;const ux=dx/dd,uy=dy/dd,want=dd>70?1:dd<40?-1:0,s=Math.sin(T*2+e.x)*.7;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);
   if(e.t<=0){if(dd<34){if(tryTele(e,'tele',.38)){e.dir={x:ux,y:uy};e.kick=1}}else if(dd<150&&tryTele(e,'tele',.55))e.kick=0}break}
  case'tele':if(e.kick&&e.t>.15)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){if(e.kick){e.state='atk';e.t=.22;e.did=false}else{const a=Math.atan2(P.y-6-(e.y-5),P.x-e.x);for(const o of[-.18,0,.18])projs.push({kind:'ember',x:e.x,y:e.y-5,vx:Math.cos(a+o)*150,vy:Math.sin(a+o)*150,r:3,dmg:dm-3,friendly:false,life:1.4,owner:e});sfx('shoot');e.state='rec';e.t=.6}}break;
  case'atk':moveEnt(e,e.dir.x*170*dt,e.dir.y*170*dt,walk);if(!e.did&&hyp(P.x-e.x,P.y-e.y)<e.r+P.r+3){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='atk')break}if(e.t<=0){e.state='rec';e.t=.7}break}},
 saqf(e,dt,c){const{d,walk,dx,dy,dd,dm}=c;if(baseAI(e,dt,c))return;
  switch(e.state){
  case'chase':{e.fx=Math.sign(dx)||1;const ux=dx/dd,uy=dy/dd,want=dd>120?1:dd<34?0:dd<70?-1:0,s=e.sd*.7;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);if(Math.random()<dt*.6)e.sd=-e.sd;
   if(e.t<=0){if(dd<34){if(tryTele(e,'swingTele',.42)){e.si=0;e.sn=2;e.dir={x:ux,y:uy}}}else if(dd<170&&tryTele(e,'bombTele',.6)){e.tx=P.x;e.ty=P.y}}break}
  case'bombTele':if(e.t<=0){lobs.push({sx:e.x,sy:e.y-12,tx:e.tx+rnd(-8,8),ty:e.ty+rnd(-6,6),t:0,T:.75,dmg:dm-2});sfx('swing',0);e.state='rec';e.t=rnd(1.4,2.2)}break;
  case'swingTele':if(e.t>.15)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='swing';e.t=.14;e.did=false;e.kbx=e.dir.x*100;e.kby=e.dir.y*100;sfx('swing',0)}break;
  case'swing':if(!e.did&&dd<32&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.15){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='swing')break}if(e.t<=0){e.si++;if(e.si<e.sn){e.state='swingTele';e.t=.3}else{e.state='rec';e.t=.9}}break}}};
function updLobs(dt){for(const b of lobs){b.t+=dt;if(b.t>=b.T){b.gone=true;ring(b.tx,b.ty,'#ff8a40');sfx('boom');shake=Math.max(shake,3);fires.push({x:b.tx,y:b.ty,r:16,life:3.2,dmg:6});if(P&&hyp(P.x-b.tx,P.y-b.ty)<22)hurtPlayer(b.dmg,b.tx,b.ty,null,{unb:1,cause:'bomba'})}}lobs=lobs.filter(b=>!b.gone)}
function drawLobs(){for(const b of lobs){const q=b.t/b.T,x=lerp(b.sx,b.tx,q),y=lerp(b.sy,b.ty,q)-Math.sin(q*Math.PI)*40;shadow(lerp(b.sx,b.tx,q),lerp(b.sy+12,b.ty,q),3,1.2);pel(x,y,3,3,'#3a3a40');px(x-1,y-4,2,2,Math.floor(T*20)%2?'#ffd23f':'#ff6a2a');LIGHTS.push([x,y,18]);
 ctx.strokeStyle=`rgba(255,120,60,${.3+.3*q})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(b.tx,b.ty,22,10,0,0,6.283);ctx.stroke()}}
/* parar no aparo: desafio, caranguejo-rei, ferreiro */
function onParry(src){if(!src)return;gainFury(18);if(bless('ondaAparo')&&src.type!=='dummy')parryWave();if(src.type==='golem'&&src.shield>0){src.shield=0;src.shieldCD=13;stunEnemy(src,2.2);ftext(src.x,src.y-60,'Escudo partido!','#ffd23f',11);burst(src.x,src.y-20,'#c9c0a8',18,100)}if(src.type==='dummy')dummyChal(1,src);if(src.type==='reicrab'){src.t=2;ftext(src.x,src.y-30,'Guarda aberta!','#ffd23f',10);if(!flags.tipRei){flags.tipRei=1;toast('O caranguejo-rei abriu a guarda! Ataque agora, ou pelas costas.')}}}

/* ----- chefes ----- */
Object.assign(BOSS,{
arraia(e,dt,dx,dy,dd,sp){const walk=t=>t>=1&&t!==14;e.sub=e.state==='dive'||e.state==='burstTele';e.alpha=e.sub?Math.max(.25,e.alpha-dt*2):Math.min(1,e.alpha+dt*3);
 if(e.phase>=2&&!e.called){e.called=1;for(let i=0;i<2;i++){const a=Math.random()*6.28,x=e.hx+Math.cos(a)*60,y=e.hy+Math.sin(a)*40;if(tileAt(x,y)<=1){const m=spawnEnemy('eel',x,y,{noElite:1});m.hx=x;m.hy=y}}0}
 if(e.wave){const w=e.wave;w.r+=160*dt;const pd=hyp(P.x-e.wx,(P.y-e.wy)*1.4);if(!w.hit&&Math.abs(pd-w.r)<9&&P.rollIF<=0){w.hit=1;hurtPlayer(16,e.wx,e.wy,e,{unb:1})}if(w.r>170)e.wave=w.next?{r:0,next:0}:null}
 switch(e.state){
 case'idle':{e.oa=(e.oa||0)+dt*.9*sp;const tx=P.x+Math.cos(e.oa)*72-e.x,ty=P.y+Math.sin(e.oa)*46-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(60*sp,td*3)*dt,ty/td*Math.min(60*sp,td*3)*dt,walk);e.fx=Math.sign(tx)||1;
  if(e.t<=0){const r=Math.random();if(dd<58&&r<.45){e.state='tailTele';e.t=.55/sp;e.dir={x:dx/dd,y:dy/dd};sfx('swing',0)}else if(r<.4){e.state='dive';e.t=1.4;sfx('splash');burst(e.x,e.y,'#cdeef6',14,60)}else if(r<.7&&!e.wave){e.state='pulseTele';e.t=.85/sp;sfx('bell')}else{e.state='dashTele';e.t=.6/sp;e.dir={x:dx/dd,y:dy/dd}}}break}
 case'dive':{const tx=P.x-e.x,ty=P.y-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(95*sp,td*4)*dt,ty/td*Math.min(95*sp,td*4)*dt,walk);if(Math.random()<.3)parts.push({x:e.x+rnd(-12,12),y:e.y+rnd(-4,4),vx:0,vy:-6,g:0,life:.4,max:.4,col:'#cdeef6',s:1});if(e.t<=0){e.state='burstTele';e.t=.65/sp}break}
 case'burstTele':moveEnt(e,dx/dd*18*dt,dy/dd*18*dt,walk);if(e.t<=0){e.state='burst';e.t=.2;ring(e.x,e.y,'#cdeef6');shake=7;rumble(.3,1,.6);sfx('boom');burst(e.x,e.y-6,'#cdeef6',26,110);if(hyp(P.x-e.x,P.y-e.y)<38)hurtPlayer(22,e.x,e.y,e,{unb:1})}break;
 case'burst':if(e.t<=0){e.state='stuck';e.t=1.3;if(!flags.tipArraia){flags.tipArraia=1;toast('A Arraia ficou exposta depois do bote: ataque!')}}break;
 case'stuck':if(e.t<=0){e.state='idle';e.t=.8/sp}break;
 case'pulseTele':if(Math.random()<.5)parts.push({x:e.x+rnd(-14,14),y:e.y-4+rnd(-6,6),vx:0,vy:0,g:0,life:.2,max:.2,col:'#9fffe0',s:1});if(e.t<=0){e.wave={r:0,next:e.phase>=2?1:0};e.wx=e.x;e.wy=e.y;sfx('boom');e.state='idle';e.t=1.4/sp;if(!flags.tipPulse){flags.tipPulse=1;toast(`Onda elétrica! Role (${g('roll')}) no instante em que ela passar.`)}}break;
 case'tailTele':if(e.t>.2)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='tail';e.t=.18;e.did=false}break;
 case'tail':if(!e.did&&dd<44&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.3){if(hurtPlayer(18,e.x,e.y,e))e.did=true;if(e.state!=='tail')break}if(e.t<=0){e.state='idle';e.t=.9/sp}break;
 case'dashTele':if(e.t>.25)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='dash';e.t=.6;e.did=false;sfx('roll')}break;
 case'dash':{moveEnt(e,e.dir.x*250*sp*dt,e.dir.y*250*sp*dt,walk);if(Math.random()<.5)parts.push({x:e.x,y:e.y,vx:rnd(-20,20),vy:rnd(-20,-5),g:0,life:.4,max:.4,col:'#cdeef6',s:2});if(!e.did&&dd<e.r+P.r+4){if(hurtPlayer(20,e.x,e.y,e))e.did=true;if(e.state!=='dash')break}if(e.t<=0){e.state='idle';e.t=.7/sp}break}}},
ferreiro(e,dt,dx,dy,dd,sp,walk){if(e.phase>=2&&!e.hot)e.hot=1;
 switch(e.state){
 case'idle':if(dd>30)moveEnt(e,dx/dd*30*sp*dt,dy/dd*30*sp*dt,walk);e.fx=Math.sign(dx)||1;if(e.t<=0){const r=Math.random();
  if(dd<56){if(e.phase>=2&&r<.3){e.state='sweepTele';e.t=.75/sp;sfx('bell')}else{e.state='swingTele';e.si=0;e.sn=e.phase>=2?4:3;e.t=.55/sp;e.dir={x:dx/dd,y:dy/dd}}}
  else if(r<.5){e.state='leapTele';e.t=e.tt=.8/sp;e.tx=P.x;e.ty=P.y}else{e.state='throwTele';e.t=.6/sp}}break;
 case'swingTele':if(e.t>.15)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='swing';e.t=.16;e.did=false;e.kbx=e.dir.x*120;e.kby=e.dir.y*120;sfx('swing',0)}break;
 case'swing':if(!e.did&&dd<42&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.2){if(hurtPlayer(20,e.x,e.y,e))e.did=true;if(e.state!=='swing')break}
  if(e.t<=0){if(e.hot)fires.push({x:e.x+e.dir.x*24,y:e.y+e.dir.y*14,r:10,life:2,dmg:6});e.si++;if(e.si<e.sn){e.state='swingTele';e.t=.36/sp}else{e.state='rec';e.t=.9}}break;
 case'leapTele':if(e.t<=0){e.state='leapJump';e.t=.4;e.sx=e.x;e.sy=e.y}break;
 case'leapJump':{const q=1-Math.max(0,e.t)/.4;e.x=lerp(e.sx,e.tx,q);e.y=lerp(e.sy,e.ty,q);e.z=Math.sin(q*Math.PI)*30;if(!walk(tileAt(e.x,e.y))){e.x=e.sx;e.y=e.sy}
  if(e.t<=0){e.z=0;shake=8;rumble(.35,1,.7);sfx('boom');ring(e.x,e.y,'#ff8a40');if(hyp(P.x-e.x,P.y-e.y)<46)hurtPlayer(24,e.x,e.y,e,{unb:1});const n=e.phase>=2?6:4;for(let i=0;i<n;i++){const a=i/n*6.283;fires.push({x:e.x+Math.cos(a)*30,y:e.y+Math.sin(a)*18,r:11,life:3,dmg:6})}e.state='stuck';e.t=1.3}break}
 case'stuck':if(e.t<=0){e.state='idle';e.t=.7/sp}break;
 case'throwTele':if(e.t<=0){const n=e.phase>=2?5:3,base=Math.atan2(P.y-6-(e.y-20),P.x-e.x);for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.26;projs.push({kind:'rock',molten:1,x:e.x,y:e.y-20,vx:Math.cos(a)*135,vy:Math.sin(a)*135,r:4,dmg:13,friendly:false,life:2.6,owner:e})}sfx('chop');e.state='idle';e.t=1.1/sp}break;
 case'sweepTele':if(e.t<=0){e.state='sweep';e.t=.3;e.did=false;sfx('swing',0);ring(e.x,e.y,'#ffd23f')}break;
 case'sweep':if(!e.did&&dd<48){if(hurtPlayer(22,e.x,e.y,e,{unb:1}))e.did=true}if(e.t<=0){e.state='rec';e.t=1}break}}});

/* ----- desenho ----- */
const FERP={skin:'#5a3a2a',hair:'#1d1410',top:'#2a2224',top2:'#c8553d',pants:'#1a1416',hat:'#3a3a40'};
const DRAW={
 eel(e,x,y,tele){if(e.state==='lurk'){ctx.strokeStyle=`rgba(220,245,255,${.35+.15*Math.sin(T*4+e.x)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,7,3,0,0,6.283);ctx.stroke();ctx.globalAlpha=.25;px(x-5,y-1,10,2,'#2a4a3a');ctx.globalAlpha=1;return}
  const yy=y-e.z,f=Math.atan2(e.dir.y,e.dir.x),c=C(e,'#5a7a4a'),c2=C(e,'#8aaa6a');for(let i=3;i>=0;i--){const bx=x-Math.cos(f)*i*4,by=yy-2-Math.sin(f)*i*2+Math.sin(T*10+i)*1.5;pel(bx,by-i*2.2+6,3.2-i*.4,2.6,i?c:c2)}px(x+Math.cos(f)*2-1,yy-9,1,1,tele?'#ff2b2b':'#ffd23f');px(x+Math.cos(f)*2+1,yy-9,1,1,tele?'#ff2b2b':'#ffd23f');if(tele)bang(x,yy-18)},
 reicrab(e,x,y,tele){ctx.save();ctx.translate(x,y);ctx.scale(1.5,1.5);ctx.translate(-x,-y);shadow(x,y,7,2.5);const up=tele||e.state==='atk',blink=Math.floor(T*14)%2===0;for(const s of[-1,1])for(let k=0;k<3;k++)px(x+s*(5+k)-(s<0?1:0),y-3+(k%2),1,2,C(e,'#7a2a1a'));pel(x,y-5,6,4,C(e,'#a83a28'));pel(x,y-6,5,2,C(e,'#d9533b'));px(x-3,y-8,6,1,C(e,'#f08a6a'));
  const cy=up?y-12:y-8,fa=e.fa,cc=up&&blink?'#ff2b2b':'#c24a34';for(const s of[-1,1]){const cx=x+Math.cos(fa+s*.55)*8,cy2=cy+Math.sin(fa+s*.55)*3;pel(cx,cy2,3,2.5,C(e,cc));px(cx-1,cy2-2,2,1,C(e,'#f08a6a'))}px(x-2,y-10,1,2,'#3b1a12');px(x+1,y-10,1,2,'#3b1a12');ctx.restore();
  if(e.state!=='stun'){ctx.strokeStyle='rgba(255,230,190,.65)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-7,15,9,0,e.fa-1,e.fa+1);ctx.stroke()}if(tele)bang(x,y-26)},
 gull(e,x,y,tele){const yy=y-(e.fz||12),wf=Math.floor(T*14+e.oa)%2,col=C(e,'#f4efe2');shadow(x,y,3,1.2);px(x-3,yy-2,6,3,col);px(x+(e.fx>0?3:-4),yy-3,2,2,col);px(x+(e.fx>0?5:-5),yy-2,1,1,'#ffb340');px(x-6,yy-3-wf*2,4,1,col);px(x+2,yy-3-wf*2,4,1,col);px(x-2,yy-1,4,1,'#9aa0a6');if(e.loot)px(x-1,yy+1,2,2,'#c8553d');if(tele)bang(x,yy-10)},
 bat(e,x,y,tele){const yy=y-(e.fz||9),wf=Math.floor(T*22+e.oa)%2;shadow(x,y,3,1);px(x-2,yy-2,4,3,C(e,'#3a2a3a'));px(x-1,yy-3,1,1,C(e,'#3a2a3a'));px(x+1,yy-3,1,1,C(e,'#3a2a3a'));px(x-6,yy-2-wf*2,4,2,C(e,'#2a1a2a'));px(x+2,yy-2-wf*2,4,2,C(e,'#2a1a2a'));px(x-1,yy-1,1,1,tele?'#ff2b2b':'#ff8a8a');px(x+1,yy-1,1,1,tele?'#ff2b2b':'#ff8a8a');if(tele)bang(x,yy-10)},
 salam(e,x,y,tele){shadow(x,y,7,2.5);const f=e.fx>=0?1:-1,run=e.state==='chase'?Math.sin(T*18+e.x):0;ctx.save();ctx.translate(x,0);ctx.scale(f,1);px(-9,y-4,5,2,C(e,'#a02a10'));px(-11,y-3,3,1,C(e,'#a02a10'));pel(0,y-5,6,3,C(e,'#c8553d'));pel(0,y-6,5,2,C(e,'#e0703a'));pel(7,y-6,3,2.5,C(e,'#c8553d'));
  for(const[a,b]of[[-3,-7],[1,-8],[4,-6]])px(a,y+b,1,1,Math.floor(T*6+a)%2?'#ffd23f':'#ff8a40');px(-4,y-3+run,2,3,C(e,'#7a2a1a'));px(3,y-3-run,2,3,C(e,'#7a2a1a'));px(8,y-8,1,1,tele?'#ff2b2b':'#ffd23f');ctx.restore();LIGHTS.push([x,y-6,22]);if(tele)bang(x,y-18)},
 saqf(e,x,y,tele){SAQP.saqf=SAQP.saqf||{skin:'#a8724a',hair:'#1d1410',top:'#5a1a14',top2:'#ff6a2a',pants:'#2a2224',band:'#ff8a40'};drawSaq(e,x,y,tele);if(Math.random()<.3)parts.push({x:x+rnd(-2,2),y:y-22,vx:rnd(-5,5),vy:-16,g:0,life:.4,max:.4,col:'#ff8a40',s:1});LIGHTS.push([x,y-14,26])},
 arraia(e,x,y,tele){const st=e.state,sub=e.sub;ctx.globalAlpha=e.alpha;if(!sub)shadow(x,y+2,22,6);const f=Math.atan2(P.y-e.y,P.x-e.x),wv=Math.sin(T*4)*3,c=C(e,sub?'#1f4a5a':'#3a8a8a'),c2=C(e,'#5ab0a8');
  ctx.save();ctx.translate(x,y-6);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-14);ctx.quadraticCurveTo(26,-8+wv,30,4);ctx.quadraticCurveTo(10,6,0,14);ctx.quadraticCurveTo(-10,6,-30,4);ctx.quadraticCurveTo(-26,-8-wv,0,-14);ctx.fill();
  ctx.fillStyle=c2;ctx.beginPath();ctx.ellipse(0,-2,9,7,0,0,6.283);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,12);ctx.quadraticCurveTo(Math.cos(f+3.14)*10,18,Math.cos(f+3.14)*16+Math.sin(T*6)*3,26);ctx.stroke();
  const ec=st==='pulseTele'&&Math.floor(T*16)%2?'#ffffff':'#9fffe0';ctx.fillStyle=ec;ctx.fillRect(-5,-8,2,2);ctx.fillRect(3,-8,2,2);for(const[a,b]of[[-14,-1],[14,-1],[-8,4],[8,4]]){ctx.fillStyle='rgba(159,255,224,.6)';ctx.fillRect(a,b,2,1)}ctx.restore();ctx.globalAlpha=1;
  if(sub||st==='burstTele'){const q=st==='burstTele'?1-e.t/.65:.4;ctx.strokeStyle=`rgba(220,245,255,${.3+.5*q})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,20+q*18,(20+q*18)*.45,0,0,6.283);ctx.stroke()}
  if(e.wave){ctx.strokeStyle='rgba(159,255,224,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.wx,e.wy,e.wave.r,e.wave.r/1.4,0,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.stroke()}
  if(st==='tailTele'||st==='dashTele')bang(x,y-30);if(st==='stuck')stars(x,y-26,10);LIGHTS.push([x,y-6,40])},
 ferreiro(e,x,y,tele){const st=e.state;shadow(x,y,14,5);ctx.save();ctx.translate(x,y);ctx.scale(1.9,1.9);ctx.translate(-x,-y);const yy=y-(e.z||0)/1.9;drawHuman(x,yy,FERP,dirOf(P.x-e.x,P.y-e.y),st==='idle'?Math.sin(T*8):0,{flash:e.flash>0,lo:1});
  const base=Math.atan2(e.dir.y,e.dir.x),side=e.si%2?-1:1;let a;if(st==='swingTele')a=base-side*1.6;else if(st==='swing')a=base-side*1.6+side*3.2*(1-Math.max(0,e.t)/.16);else if(st==='sweep')a=T*30;else if(st==='leapTele'||st==='leapJump')a=-1.57;else a=-.9;
  const hx=x,hy=yy-9,L=13,hot=e.hot,hc=hot?(Math.floor(T*10)%2?'#ffd23f':'#ff6a2a'):'#3a3a40';ctx.strokeStyle='#4a2f1b';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*L,hy+Math.sin(a)*L);ctx.stroke();
  const tx=hx+Math.cos(a)*L,ty=hy+Math.sin(a)*L;ctx.fillStyle=hc;ctx.fillRect(Math.round(tx-3),Math.round(ty-3),6,6);ctx.fillStyle='#7d848c';ctx.fillRect(Math.round(tx-3),Math.round(ty-3),6,1);ctx.restore();
  if(hot)LIGHTS.push([x,y-24,40]);if(st==='swingTele'||st==='sweepTele'||st==='throwTele')bang(x,y-56);
  if(st==='leapTele'){const q=clamp(1-e.t/e.tt,0,1);ctx.fillStyle=`rgba(255,90,40,${.15+.3*q})`;ctx.beginPath();ctx.ellipse(e.tx,e.ty,46*q,20*q,0,0,6.283);ctx.fill()}
  if(st==='sweepTele'){ctx.strokeStyle='rgba(255,210,80,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,48,22,0,0,6.283);ctx.stroke()}if(st==='stuck')stars(x,y-60,10)}};
