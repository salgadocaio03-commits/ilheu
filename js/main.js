'use strict';
/* ===== Ilhéu · laço principal ===== */
let last=performance.now(),titleA=0;
const nav={v:0,h:0,cv:0,ch:0};
function navAxes(dt){
 const v=((B.up?-1:0)+(B.down?1:0))||(Math.abs(I.my)>.55?Math.sign(I.my):0),h=((B.left?-1:0)+(B.right?1:0))||(Math.abs(I.mx)>.55?Math.sign(I.mx):0);
 let dv=0,dh=0;
 if(v!==nav.v){nav.v=v;nav.cv=.32;dv=v}else if(v&&(nav.cv-=dt)<=0){nav.cv=.09;dv=v}
 if(h!==nav.h){nav.h=h;nav.ch=.32;dh=h}else if(h&&(nav.ch-=dt)<=0){nav.ch=.12;dh=h}
 return[dv,dh]}
function updFx(dt){
 for(const p of parts){p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const k=1-Math.min(1,dt*3);p.vx*=k;if(!p.g)p.vy*=k}parts=parts.filter(p=>p.life>0);if(parts.length>700)parts.splice(0,parts.length-700);
 for(const t of texts){t.t+=dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.vy+=t.g*dt}texts=texts.filter(t=>t.t<.9);
 for(const s of slashes)s.t+=dt;slashes=slashes.filter(s=>s.t<.6);
 shake=Math.max(0,shake-dt*22)}
function shadeSpot(){for(let i=0;i<10;i++){const a=Math.random()*6.283,r=rnd(190,260),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=tileAt(x,y);if(t<2||t===7||t===10)continue;if(zoneAt(x,y)<1||islAt(x,y)===4)continue;return{x,y}}return null}
const AMB={verde:[['chirp','chirp','wind'],['cricket','cricket','wind']],porto:[['gull','wave','bell','chirp','hammer','creak'],['cricket','wave']],brejo:[['frogA','frogA','wind'],['frogA','cricket','cricket']],ossos:[['wind','wind','gull'],['wind','cricket']],mar:[['wave','wave','gull'],['wave','wave']],
 recife:[['gull','wave','drip','gull'],['wave','drip','cricket']],cinzas:[['crackle','crackle','rumble','hiss'],['crackle','hiss','rumble']]};
/* o que corre mesmo durante a contemplação: tempo, clima, fauna, música */
function ambient(dt){
 T+=dt;playTime+=dt;dayT+=dt/DAY;if(dayT>=1){dayT-=1;newDay();toast(`Amanhece o dia ${day}`)}
 const hf=Math.floor(hour());if(hf!==lastHour){if(lastHour>=0)hourTick(hf);lastHour=hf}
 const h=hour(),want=weather.from>=0&&h>=weather.from&&h<weather.to?1:0;weather.rain=clamp(weather.rain+(want-weather.rain)*Math.min(1,dt*.35),0,1);if(rainG)rainG.gain.value=weather.rain*.32;
 for(const k in buffs){buffs[k]-=dt;if(buffs[k]<=0){delete buffs[k];hudDirty=true;if(k==='descansado')applyStats()}}
 if(stats){const il=islAt(P.x,P.y);if(il&&!P.boat)stats.isl[il]=(stats.isl[il]||0)+dt}
 if((tick.sch=(tick.sch||0)-dt)<=0){tick.sch=rnd(20,40);schools=schools.filter(c=>T-c.t<150);if(schools.length<3){for(let i=0;i<14;i++){const a=Math.random()*6.283,r=rnd(60,300),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=tileAt(x,y);if(t!==1&&t!==7&&!(t===0&&Math.random()<.4))continue;let land=false;for(const[ox,oy]of[[24,0],[-24,0],[0,24],[0,-24],[40,0],[-40,0],[0,40],[0,-40]]){const q=tileAt(x+ox,y+oy);if(q>=2&&q!==7){land=true;break}}if(land){schools.push({x,y,t:T});break}}}}
 if(buffs.regen>0&&P.state!=='dead')P.hp=Math.min(P.maxHp,P.hp+dt);
 updCritters(dt);updAnimals(dt);if(VIL&&hyp(P.x-VIL.x,P.y-VIL.y)<900)updNPCs(dt);v5Tick(dt);updLobs(dt);v6Tick(dt);v7Tick(dt);corpoTick(dt);v8Tick(dt);feelTick(dt);defTick(dt);raidTick(dt);secretTick(dt);
 for(const n of shaking){n.shake-=dt;if(n.shake<=0){n.shake=0;shaking.delete(n)}}
 if((tick.amb-=dt)<=0){tick.amb=rnd(3.5,7.5);const il=islAt(P.x,P.y),bio=P.boat||!il?'mar':ISLB[il].bio,pool=AMB[bio]||AMB.mar;if(weather.rain<.6||Math.random()<.3)ambSfx(pick(pool[isNight()?1:0]))}
 if((tick.mood-=dt)<=0){tick.mood=.5;const il=islAt(P.x,P.y);
  MU.want=state==='contemplate'?'mirante':activeBoss&&!activeBoss.dead?bossMood(activeBoss):combatT>0?'combate':P.boat||!il?'mar':il===4?'porto':isNight()?'noite':ISLB[il].bio}}
function update(dt){
 ambient(dt);
 updPlayer(dt);
 for(const e of enemies){if(e.dead)continue;const far=hyp(e.x-P.x,e.y-P.y)>680;if(EN[e.type].boss){if(far&&e.state==='sleep')continue;updBoss(e,dt*slowMul(e))}else{if(far)continue;updEnemy(e,dt*slowMul(e))}}
 for(const e of enemies){if(e.dead||P.state==='dead'||P.boat||e.state==='bones')continue;const dx=e.x-P.x,dy=e.y-P.y,d=hyp(dx,dy),m=e.r+P.r;if(d<m&&d>.01){const p=m-d;if(EN[e.type].boss)moveEnt(P,-dx/d*p,-dy/d*p,pWalk);else{moveEnt(e,dx/d*p*.6,dy/d*p*.6,walkFor(e),flyer(e));moveEnt(P,-dx/d*p*.4,-dy/d*p*.4,pWalk)}}}
 for(let i=0;i<enemies.length;i++){const a=enemies[i];if(a.dead||EN[a.type].boss||a.state==='bones'||hyp(a.x-P.x,a.y-P.y)>400)continue;for(let j=i+1;j<enemies.length;j++){const b=enemies[j];if(b.dead||EN[b.type].boss||b.state==='bones')continue;const dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy),m=a.r+b.r;if(d<m&&d>.01){const p=(m-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;b.x+=dx/d*p;b.y+=dy/d*p}}}
 if(enemies.some(e=>e.dead))enemies=enemies.filter(e=>!e.dead);
 combatT-=dt;for(const e of enemies)if(!EN[e.type].boss&&e.type!=='dummy'&&['chase','tele','atk','swing','swingTele','guard','shoot','rec'].includes(e.state)&&hyp(e.x-P.x,e.y-P.y)<240){combatT=3;break}
 for(const it of items){it.t+=dt;if(it.z>0||it.vz>0){it.vz-=260*dt;it.z+=it.vz*dt;if(it.z<0){it.z=0;it.vz=it.vz<-30?-it.vz*.35:0}}it.x+=it.vx*dt;it.y+=it.vy*dt;const k=1-Math.min(1,dt*4);it.vx*=k;it.vy*=k;
  if(it.t>.45&&P.state!=='dead'){const dx=P.x-it.x,dy=P.y-5-it.y,d=hyp(dx,dy),n=it.n||1;
   if(it.full){if(d<14&&it.id!=='concha'&&canTake(it.id,1)){it.full=false;it.t=.45}}
   else if(d<46){if(it.id!=='concha'&&!canTake(it.id,1)){it.full=true;if(T-fullT>4){fullT=T;toast('Mochila cheia')}}else{const s=70+(46-d)*9;it.x+=dx/d*s*dt;it.y+=dy/d*s*dt;if(d<7){it.gone=true;give(it.id,n,false,it.d)}}}}
  if(!it.keep&&it.t>(it.full?600:240))it.gone=true}
 if(items.some(i=>i.gone))items=items.filter(i=>!i.gone);
 for(const p of projs){p.life-=dt;if(p.homing&&!p.friendly&&p.life>4-p.homing){const ta=Math.atan2(P.y-6-p.y,P.x-p.x),ca=Math.atan2(p.vy,p.vx),na=ca+clamp(angDiff(ca,ta),-2.4*dt,2.4*dt),s=hyp(p.vx,p.vy);p.vx=Math.cos(na)*s;p.vy=Math.sin(na)*s}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(!p.friendly){if(hyp(P.x-p.x,P.y-6-p.y)<p.r+P.r){const r=hurtPlayer(p.dmg,p.x,p.y,p.owner,{proj:1});if(r==='parry')reflect(p);else if(r)p.gone=true}}
  else for(const e of enemies){if(e.dead||e.sub||e.state==='sleep')continue;if(hyp(e.x-p.x,e.y-(EN[e.type].boss?12:4)-p.y)<p.r+e.r){
   if((e.type==='hermit'||e.type==='reicrab'||e.state==='guard')&&e.state!=='stun'&&Math.abs(angDiff(e.fa,Math.atan2(-p.vy,-p.vx)))<1.05){sfx('clank');ftext(e.x,e.y-20,'Bloqueado','#cfe3e8',8);p.gone=true;break}
   if(e.broken&&e.state==='stun'&&p.pl){p.gone=true;break}const crit=e.state==='stun'||e.state==='stuck',tm=p.pl?tierMul(e,p.tier||1):1,dd=Math.max(1,Math.round(p.dmg*(crit?1.6:1)*tm));if(p.pl&&tm<1)tierNote(e,p.tier||1);damageEnemy(e,dd,crit||p.kind==='rock'||p.kind==='glob'||p.kind==='wisp'||p.kind==='spit',p.x,p.y,null);posture(e,dd*(e.type==='fly'?3:.5));if(p.pl&&e.type!=='dummy')xp('pontaria',3);p.gone=true;break}}
  const n=nodeGrid[Math.floor((p.y+8)/TS)*W+Math.floor(p.x/TS)];if(n&&!n.gone&&!p.tw&&ND[n.type].solid&&hyp(n.x-p.x,n.y-6-p.y)<(ND[n.type].r||6)+4)p.gone=true;if(p.life<=0)p.gone=true;
  if(p.kind==='wisp'&&Math.random()<.5)parts.push({x:p.x,y:p.y,vx:rnd(-6,6),vy:rnd(-6,6),g:0,life:.3,max:.3,col:p.friendly?'#6ff3ff':'#9fffe0',s:1});
  if(p.gone){burst(p.x,p.y,p.kind==='glob'||p.kind==='spit'?'#8fb04f':p.kind==='wisp'?'#9fffe0':'#9a9ea6',6,50,1);if(p.puddle&&!p.friendly&&tileAt(p.x,p.y+6)>=2)puddles.push({x:p.x,y:p.y+6,r:14,life:4})}}
 if(projs.some(p=>p.gone))projs=projs.filter(p=>!p.gone);
 for(const q of puddles){q.life-=dt;if(!P.boat&&P.state!=='dead'&&hyp(P.x-q.x,(P.y-q.y)*1.8)<q.r){P.poisonT-=dt;if(P.poisonT<=0){P.poisonT=.5;const dm=Math.max(1,Math.round(3*(1-armor()*.5)));P.hp-=dm;P.lastSrc='veneno';ftext(P.x,P.y-22,'-'+dm,'#b6f59a',8);if(P.hp<=0)die()}}}
 puddles=puddles.filter(q=>q.life>0);
 P.fome=Math.max(0,P.fome-dt*.2*gHunger()*(comfortLv>=2?.75:1)*(buffs.saciado>0?.5:1));if(P.fome<=0&&P.state!=='dead'){P.hp-=dt*1.2;P.lastSrc='fome';if(P.hp<=0)die()}
 else if(P.fome>60&&T-P.lastHurt>4&&P.state!=='dead')P.hp=Math.min(P.maxHp,P.hp+dt*.8);
 if((tick.exp-=dt)<=0){tick.exp=.25;explore()}
 if((tick.isl-=dt)<=0){tick.isl=.5;const t=tileAt(P.x,P.y),id=islAt(P.x,P.y);if(t>=2&&id&&id!==P.isl){P.isl=id;const I_=ISLB[id];if(!flags['seen'+id]){flags['seen'+id]=1;areaTitle(I_.n,I_.s);save()}else areaTitle(I_.n,'')}else if(!id&&t<2)P.isl=0}
 if((tick.regrow-=dt)<=0){tick.regrow=1;for(const n of nodes){if((n.gone||n.empty)&&n.regrowAt&&T>n.regrowAt&&hyp(n.x-P.x,n.y-P.y)>40){n.gone=false;n.empty=false;n.hp=ND[n.type].hp||1;n.regrowAt=0}}}
 if((tick.shade-=dt)<=0){tick.shade=4;if(isNight()&&!P.boat&&P.state!=='dead'&&zoneAt(P.x,P.y)>=1&&islAt(P.x,P.y)!==4&&!inHome(P)){const il=islAt(P.x,P.y),z=zoneAt(P.x,P.y),n=enemies.filter(e=>e.type==='shade').length,mx=Math.min(7,1+z+Math.floor(day/3)+(il===3?1:0));if(n<mx){const s=shadeSpot();if(s){const e=spawnEnemy('shade',s.x,s.y);e.state='alert';e.t=.3}}}}
 if((tick.save-=dt)<=0){tick.save=20;save()}
}
function titleCam(rdt){titleA+=rdt*.03;const I1=ISLB[1];cam.x=I1.cx*TS+Math.cos(titleA)*I1.r*TS*.45;cam.y=I1.cy*TS+Math.sin(titleA*1.3)*I1.r*TS*.3}
function camFollow(rdt){let tx,ty;if(P.lock){tx=P.x+(P.lock.x-P.x)*.35;ty=P.y-8+(P.lock.y-P.y)*.35}else{tx=P.x+P.fx*12;ty=P.y-8+P.fy*10}bossShowTick(rdt);if(bossShow&&bossShow.k){const b=bossShow.e;tx+=(b.x-tx)*bossShow.k;ty+=(b.y-20-ty)*bossShow.k}const k=1-Math.pow(.002,rdt);cam.x+=(tx-cam.x)*k+camKick.x;cam.y+=(ty-cam.y)*k+camKick.y;camKick.x*=Math.pow(.0005,rdt);camKick.y*=Math.pow(.0005,rdt);cam.z+=(1-cam.z)*(1-Math.pow(.02,rdt));if(Math.abs(cam.z-1)<.002)cam.z=1}
function scrInput(dt){const D=SCR[scr.id];if(D.gin&&D.grid&&D.grid(true)&&!scr.wait){D.gin(dt);return}
 if(scr.wait){if(I.p.esc||I.p.back&&lastInput==='kb'){scr.wait=null;drawScr();return}
  if(padNew>=0){const b=padNew;if(b===9||(b>=12&&b<=16)){sfx('deny');return}const a=scr.wait,old=settings.pad[a];for(const k in settings.pad)if(k!==a&&settings.pad[k]===b)settings.pad[k]=old;settings.pad[a]=b;scr.wait=null;saveSettings();sfx('craft');hudDirty=true;drawScr()}return}
 const mapOn=D.map&&D.map();if(mapOn)mapInput(dt);const[dv,dh]=mapOn?[0,0]:navAxes(dt),rows=scr.rows||[];
 if(dv&&rows.length>1){scr.idx=(scr.idx+dv+rows.length)%rows.length;scr.confirm=0;sfx('blip');drawScr()}
 if(dh){const r=rows[scr.idx];if(D.lr&&D.lr(r,dh))drawScr();else if(D.tabs&&D.tabs().length>1&&!D.lr){const n=D.tabs().length;scr.tab=(scr.tab+dh+n)%n;scr.idx=0;scr.confirm=0;sfx('blip');drawScr();return}}
 const tabs=D.tabs&&D.tabs();
 if(tabs&&tabs.length>1&&(I.p.tabL||I.p.tabR)){scr.tab=(scr.tab+(I.p.tabR?1:-1)+tabs.length)%tabs.length;scr.idx=0;scr.sub=0;scr.confirm=0;sfx('blip');drawScr();return}
 if(I.p.ok){if(D.act)D.act(rows[scr.idx]);if(scr)drawScr()}
 else if(I.p.alt&&D.alt){D.alt(rows[scr.idx]);if(scr)drawScr()}
 else if(I.p.back&&D.back)D.back();else if(I.p.back&&!D.lock)backScr();else if((I.p.start&&scr.id==='pause')||(I.p.sel&&scr.id==='bag'))closeScr()}
function frame(now){
 const rdt=Math.min(.05,(now-last)/1000);last=now;readInput();
 if(state==='title'){titleCam(rdt);cam.z=1;T+=rdt;updFx(rdt);
  const bs=titleBtns(),[dv,dh]=navAxes(rdt),d=dv||dh;if(d&&bs.length){tFocus=(tFocus+d+bs.length)%bs.length;focusTitle();sfx('blip')}
  if(I.p.ok&&bs[tFocus])bs[tFocus].click();else if(I.p.help)openHelp();
  if(getPad()&&!hc.padnote){hc.padnote=1;titleNote()}}
 else if(state==='scr'){scrInput(rdt);if(scr&&scr.from==='title'){titleCam(rdt);T+=rdt}}
 else if(state==='play'){
  if(buf.pause){buf={};openScr('pause')}else if(buf.bag){buf={};openScr('bag')}else if(buf.map){buf={};openScr('bag',{tab:3})}else if(buf.help){buf={};openHelp()}else{
   const wasFish=P.state==='fish',free=P.state!=='dead'&&!['roll','atk','spin','fish','charge','hurt'].includes(P.state);
   if(buf.build&&!P.boat&&P.state!=='dead'){P.build=!P.build;P.lastPl=null;sfx('blip');hudDirty=true;if(P.build){const l=curList();if(l.length)selId=l.includes(selId)?selId:l[0];if(!flags.tipBuild){flags.tipBuild=1;toast(`Modo construção: só peças de colocar na barra. Segure ${g('use')} e ande de lado para fazer fileiras de paredes.`)}}}
   if(buf.act&&free){const it=findInteract();if(it)interactWith(it)}
   if(!wasFish)buf.act=false;
   if(state==='play'){
    if(P.build&&B.use&&free&&!buf.use){const id=curSel(),ft=frontTile(),kk=ft.tx+','+ft.ty;if(id&&IT[id].place&&id!=='jangada'&&kk!==P.lastPl&&canPlace(id,ft.tx,ft.ty)){P.lastPl=kk;useSel()}}
    if(buf.use&&free){if(P.build){const ft=frontTile();P.lastPl=ft.tx+','+ft.ty}useSel()}if(!B.use)P.lastPl=null;
    if(buf.prev)cycle(-1);if(buf.next)cycle(1);if(buf.grab&&free)grabThing();
    buf.use=buf.prev=buf.next=buf.grab=buf.build=false;
    if(hitstop>0)hitstop-=rdt;else{const dt=rdt*(slow>0?.35:1);slow-=rdt;update(dt);buf={}}
   }
   updFx(rdt);camFollow(rdt)}}
 else if(state==='contemplate'){const c=contemplate;c.t+=rdt;ambient(rdt);updFx(rdt);const k=1-Math.pow(.35,rdt);cam.x+=(c.cx-cam.x)*k;cam.y+=(c.cy-cam.y)*k;cam.z+=(.55-cam.z)*(1-Math.pow(.25,rdt));
  if(c.t>1.4&&(I.p.ok||I.p.back||I.p.act||I.p.roll||I.p.start||I.p.atk||Math.hypot(I.mx,I.my)>.6))endContemplate()}
 else if(state==='dialog'){const[dv]=navAxes(rdt);if(dv&&dlg&&dlg.ch.length>1){dlg.i=(dlg.i+dv+dlg.ch.length)%dlg.ch.length;sfx('blip');renderDlg()}
  if(I.p.ok&&dlg)pickDlg(dlg.i);else if(I.p.back&&dlg)pickDlg(dlg.ch.length===1?0:-1)}
 else if(state==='help'){if(I.p.ok||I.p.back||I.p.help)closeHelp()}
 else if(state==='dead'){updFx(rdt);if(I.p.ok)respawn()}
 else updFx(rdt);
 musicTick();somTick(rdt);clTick(rdt);
 render();hud();requestAnimationFrame(frame);
}
addEventListener('keydown',e=>{if(e.code==='Enter')e.preventDefault()},true);
addEventListener('pointerdown',()=>unlock());
(function boot(){applyVol();genWorld(12345);titleNote();MU.want='titulo';requestAnimationFrame(frame)})();
if(/^#dev\b/.test(location.hash))window.__dev={get P(){return P},get enemies(){return enemies},get raft(){return raft},set raft(v){raft=v},get ARENA(){return ARENA},get inv(){return inv},get tools(){return tools},get state(){return state},set state(v){state=v},get dayT(){return dayT},set dayT(v){dayT=v},get day(){return day},get flags(){return flags},get explored(){return explored},get tiles(){return tiles},get islT(){return islT},get zoneP(){return zoneP},get nodes(){return nodes},get puddles(){return puddles},get projs(){return projs},get items(){return items},
 get GROUPS(){return GROUPS},get TRAILS(){return TRAILS},get VIL(){return VIL},get POIS(){return POIS},get TOTEMS(){return TOTEMS},get npcs(){return npcs},get critters(){return critters},get animals(){return animals},get contracts(){return contracts},get skills(){return skills},get coins(){return coins},set coins(v){coins=v;hudDirty=true},get weather(){return weather},get buffs(){return buffs},get furn(){return furn},get floorG(){return floorG},get scr(){return scr},get dlg(){return dlg},get cam(){return cam},get settings(){return settings},get wlvl(){return wlvl},get homeSet(){return homeSet},get comfort(){return comfort},get slot(){return slot},get startPt(){return startPt},get chunks(){return chunks},get contemplate(){return contemplate},
 get known(){return known},get knownC(){return knownC},get newRec(){return newRec},get stats(){return stats},get schools(){return schools},spawnEnemy,give:(k,n)=>give(k,n),learn,save:()=>save(),openScr,closeScr,findInteract,interactWith,hourTick,newDay,placeFurn,calcComfort,genContract,xp,readSlot,zoneAt,islAt,tileAt,progAt,ISL,ISLB,W,H,TS,
 tp:(x,y)=>{P.x=x;P.y=y;cam.x=x;cam.y=y;P.boat=false}};
