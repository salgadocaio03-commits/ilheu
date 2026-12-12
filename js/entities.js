'use strict';
/* ===== Ilhéu · entidades e regras ===== */
let state='title',T=0,dayT=.06,day=1,P=null,enemies=[],items=[],projs=[],parts=[],texts=[],slashes=[],puddles=[],critters=[],npcs=[],animals=[];
let inv={},tools={},flags={},furn=[],coins=0,skills={},wlvl={},buffs={},contracts=[],opened={},readN={},spawnPoint={x:0,y:0},comfort=0,comfortLv=0,activeBoss=null,raft=null,homeSet=null;
let hitstop=0,shake=0,slow=0,cam={x:W*TS/2,y:H*TS/2,z:1},zoom=3,S=3,selId=null,slot=1,playTime=0;
let tick={regrow:0,save:0,goal:0,exp:0,isl:0,mini:0,crit:0,amb:0,shade:0,mood:0},lastHour=-1,deadT=0,denyT=0,goalIdx=0,combatT=0,weather={rain:0,from:-1,to:-1},contemplate=null;
const shaking=new Set();
let known={},knownC={},newRec={},stats=null,schools=[],lastTele=0,camKick={x:0,y:0};
const mkStats=()=>({kills:{},wk:{},dodge:0,parry:0,exec:0,deaths:{},craft:{},fish:0,cook:0,built:0,earned:0,spent:0,isl:{}});
const absH=()=>day*24+dayT*24;
function earn(n){coins+=n;if(stats)stats.earned+=n;hudDirty=true}
function spend(n){coins-=n;if(stats)stats.spent+=n;hudDirty=true}
function learn(ids,src,quiet){const nw=[];for(const id of ids){if(known[id])continue;known[id]=1;newRec[id]=1;nw.push(id)}if(nw.length&&!quiet){toast(`<b style="color:var(--gold)">${nw.length>1?'Novas receitas':'Nova receita'}:</b> ${nw.map(i=>IT[i].n).join(', ')}${src?`<br><span style="opacity:.8">${src}</span>`:''}`);sfx('page')}if(nw.length)hudDirty=true;return nw.length}
function learnEv(ev,src,quiet){return learn(LEARN.ev[ev]||[],src,quiet)}
function learnCook(ids,quiet){const nw=ids.filter(i=>!knownC[i]);for(const i of nw)knownC[i]=1;if(nw.length&&!quiet)toast(`<b style="color:var(--gold)">Receitas de fogueira:</b> ${nw.map(i=>IT[i].n).join(', ')}`);return nw.length}
function wtier(w){if(!w){const it=curItem();if(it&&WP[it.id])return itTier(it)}w=w||curWeapon();return WP[w].t||0}
function tierMul(e,t){const need=(e.arm||0)+1;return t>=need?1:t===need-1?.5:.3}
function tierNote(e,t){if(e.type==='dummy'||t>=(e.arm||0)+1)return;if(!flags.tipTier||T-(flags.tipTierT||0)>40){flags.tipTier=1;flags.tipTierT=T;const need=(e.arm||0)+1;toast(`Sua arma mal arranha essa criatura. Aqui você precisa de arma de nível ${need} (${TIERN[need]}).`)}}

const key=n=>n.tx+','+n.ty;

/* ===== habilidades ===== */
const sk=k=>(skills[k]&&skills[k].l)||1;
const xpNeed=l=>Math.round(16*Math.pow(l,1.5));
function xp(k,a){const s=skills[k]||(skills[k]={l:1,x:0});if(s.l>=20)return;a*=(buffs.sabedoria>0?1.2:1)*(buffs.inspirado>0?1.15:1);s.x+=a;while(s.l<20&&s.x>=xpNeed(s.l)){s.x-=xpNeed(s.l);s.l++;onLevel(k,s.l)}}
function onLevel(k,l){if(k==='coleta'&&l>=3)setTimeout(()=>learnEv('coleta3','Você aprendeu a misturar ervas'),900);const u=SK[k].u[l];toast(`<b>${SK[k].n}</b> subiu para o nível ${l}${u?'<br><span style="color:var(--gold)">Novo: '+u+'</span>':''}`);sfx('level');if(P)burst(P.x,P.y-12,'#ffd23f',14,70);hudDirty=true}

/* ===== jogador ===== */
function mkPlayer(x,y){return{x,y,r:5,isP:true,fx:0,fy:1,state:'idle',t:0,combo:0,queued:false,qRoll:false,hitSet:new Set(),inv:0,rollIF:0,perfect:false,hp:100,maxHp:100,fome:85,sta:100,maxSta:100,staDelay:0,walk:0,vx:0,vy:0,rdx:0,rdy:1,qAtk:false,lastHurt:-9,kbx:0,kby:0,ws:1,boat:false,lock:null,lockCD:0,blockT:0,ct:0,rcd:0,isl:0,poisonT:0,atkA:null,fish:null,counterT:0,counterOn:false}}
function curWeapon(){const it=curItem();return it&&WP[it.id]?it.id:'punho'}
const wset=()=>WP[curWeapon()].set;
function moveset(){const s=wset(),m=MS[s].slice();if(s==='espada'&&curWeapon()!=='punho'&&sk('espada')>=10)m.push(MS4);if(s==='lanca'&&sk('lanca')>=10)m[2]=Object.assign({},m[2],{range:52});if(s==='clava'&&sk('clava')>=10)m[m.length-1]=Object.assign({},m[m.length-1],{quake:1});return wMods(m)}
const dmgMul=()=>(flags.totem3?1.15:1)*(flags.totem6?1.1:1)*(buffs.forca>0?1.15:1);
function wdmg(){const w=curWeapon(),s=WP[w].set;return wBase(curItem(),w)*(1+.03*(sk(s)-1))*(1+.12*((curItem()&&curItem().d.sh)||0))*dmgMul()}
function armorId(){return eq.arm?eq.arm.id:null}
function applyStats(){if(!P)return;const rs=buffs.descansado>0;P.maxHp=100+(flags.totem1?20:0)+(flags.totem5?20:0)+(comfortLv>=3?20:0)+(setOn('oss')?20:0)+(rs?10+5*comfortLv:0);P.maxSta=100+(flags.totem2?25:0)+(rs?20:0);P.hp=Math.min(P.hp,P.maxHp);P.sta=Math.min(P.sta,P.maxSta)}
function dirIn(){return(I.mx||I.my)?{x:I.mx/Math.hypot(I.mx,I.my),y:I.my/Math.hypot(I.mx,I.my)}:null}
function faceLock(){if(!P.lock)return false;const dx=P.lock.x-P.x,dy=P.lock.y-P.y,d=hyp(dx,dy)||1;P.fx=dx/d;P.fy=dy/d;return true}
const lockable=e=>!e.dead&&!e.sub&&e.state!=='bones'&&e.state!=='sleep'&&(e.alpha===undefined||e.alpha>.3);
function pickLock(){let best=null,bs=1e9;for(const e of enemies){if(!lockable(e))continue;const d=hyp(e.x-P.x,e.y-P.y);if(d>200)continue;const a=Math.abs(angDiff(Math.atan2(P.fy,P.fx),Math.atan2(e.y-P.y,e.x-P.x)));const s=d*(1+a*.6);if(s<bs){bs=s;best=e}}return best}
function switchLock(ang){let best=null,bs=1e9;for(const e of enemies){if(e===P.lock||!lockable(e))continue;if(hyp(e.x-P.x,e.y-P.y)>210)continue;const a=Math.abs(angDiff(ang,Math.atan2(e.y-P.lock.y,e.x-P.lock.x)));if(a>1.2)continue;const s=hyp(e.x-P.lock.x,e.y-P.lock.y)*(1+a);if(s<bs){bs=s;best=e}}if(best){P.lock=best;sfx('blip')}}
function startAttack(i,dir){
 const M=moveset(),A=M[i];if(P.sta<1){ftext(P.x,P.y-22,'Sem fôlego','#ffcf6e',8);sfx('deny');P.state='idle';return}
 const cm=sk(wset())>=5?.85:1;P.sta=Math.max(0,P.sta-A.cost*cm);P.staDelay=.6;if(dir){P.fx=dir.x;P.fy=dir.y}
 let tgt=P.lock&&lockable(P.lock)?P.lock:null;if(!faceLock()){let bd=78;for(const e of enemies){if(!lockable(e))continue;const dx=e.x-P.x,dy=e.y-P.y,d=hyp(dx,dy);if(d<bd&&Math.abs(angDiff(Math.atan2(P.fy,P.fx),Math.atan2(dy,dx)))<1.25){bd=d;tgt=e}}if(tgt){const d=hyp(tgt.x-P.x,tgt.y-P.y)||1;P.fx=(tgt.x-P.x)/d;P.fy=(tgt.y-P.y)/d}}
 P.counterOn=P.counterT>0;P.counterT=0;
 P.state='atk';P.combo=i;P.t=0;P.queued=false;P.qRoll=false;P.hitSet=new Set();let lg=A.lunge;if(tgt&&!A.spin){const d=hyp(tgt.x-P.x,tgt.y-P.y);if(d>A.range*.75)lg+=Math.min(170,(d-A.range*.6)*5)}P.vx=P.fx*lg;P.vy=P.fy*lg;P.atkA=A;P.quaked=false;
 slashes.push({a:Math.atan2(P.fy,P.fx),A,t:0});sfx('swing',A.heavy?1:0);
}
function startRoll(dir){if(P.sta<1){ftext(P.x,P.y-22,'Sem fôlego','#ffcf6e',8);sfx('deny');return}P.sta=Math.max(0,P.sta-(sk('esquiva')>=5?11:15)*(bless('folego')?.5:1)*(overKg()?1.5:1)*gRollCost());P.staDelay=.6;const d=dir||{x:P.fx,y:P.fy};P.rdx=d.x;P.rdy=d.y;P.fx=d.x;P.fy=d.y;P.state='roll';P.t=0;P.rollIF=(sk('esquiva')>=10?.38:.3)+gRollIF();P.perfect=false;P.qAtk=false;sfx('roll')}
function startSpin(q){if(P.sta<4){P.state='idle';ftext(P.x,P.y-22,'Sem fôlego','#ffcf6e',8);return}P.sta=Math.max(0,P.sta-18);P.staDelay=.7;const A={dur:.42,act:[.03,.22],arc:7,range:31,mul:1.6+1.2*q,kb:340,cost:0,lunge:0,stop:.12,shake:6,heavy:1,big:1,spin:1};P.atkA=A;P.state='spin';P.t=0;P.hitSet=new Set();P.counterOn=P.counterT>0;P.counterT=0;slashes.push({a:0,A,t:0});sfx('spin');rumble(.15,.4,.6)}
function shoot(){
 if(P.rcd>0)return;let kind=null;if(tools.arco&&(inv.flecha||0)>0)kind='arrow';else if(tools.estilingue&&(inv.pedra||0)>0)kind='pellet';
 if(!kind){if(!tools.arco&&!tools.estilingue){if(T>denyT){denyT=T+3;toast('Fabrique um estilingue (aba Armas) para atirar')}}else ftext(P.x,P.y-22,'Sem munição','#ffcf6e',8);sfx('deny');return}
 if(P.sta<1){ftext(P.x,P.y-22,'Sem fôlego','#ffcf6e',8);return}
 P.sta=Math.max(0,P.sta-6);P.staDelay=.5;P.rcd=(kind==='arrow'?.55:.4)*(sk('pontaria')>=5?.75:1);inv[kind==='arrow'?'flecha':'pedra']--;hudDirty=true;
 let a;if(I.rm>.35)a=Math.atan2(I.ry,I.rx);else if(P.lock)a=Math.atan2(P.lock.y-6-(P.y-7),P.lock.x-P.x);else{a=Math.atan2(P.fy,P.fx);let best=null,bd=200;for(const e of enemies){if(!lockable(e))continue;const d=hyp(e.x-P.x,e.y-P.y),ea=Math.atan2(e.y-6-(P.y-7),e.x-P.x);if(d<bd&&Math.abs(angDiff(a,ea))<.45){bd=d;best=ea}}if(best!==null)a=best}
 if(!P.boat){P.fx=Math.cos(a);P.fy=Math.sin(a)}const sp=kind==='arrow'?300:250,dm=Math.round((kind==='arrow'?9:5)*dmgMul()*(1+.03*(sk('pontaria')-1)));
 const shots=sk('pontaria')>=10?[-.07,.07]:[0];for(const o of shots){const b=a+o;projs.push({kind,x:P.x+Math.cos(b)*6,y:P.y-7+Math.sin(b)*6,vx:Math.cos(b)*sp,vy:Math.sin(b)*sp,r:2,dmg:dm,friendly:true,life:kind==='arrow'?.75:.6,pl:1,tier:kind==='arrow'?RT.arco:RT.estilingue})}sfx('shoot');
}
function swapWeapon(){if(!(eq.a1&&eq.a2)){ftext(P.x,P.y-24,eq.a1||eq.a2?'Só uma arma':'Sem armas','#ffcf6e',8);sfx('deny');return}P.ws=P.ws===2?1:2;ftext(P.x,P.y-24,IT[curWeapon()].n,'#fff3b0',8);sfx('blip');hudDirty=true}
function updPlayer(dt){
 P.inv=Math.max(0,P.inv-dt);P.rollIF=Math.max(0,P.rollIF-dt);P.staDelay-=dt;P.rcd-=dt;P.lockCD-=dt;P.counterT=Math.max(0,P.counterT-dt);
 const busy=['roll','atk','charge','spin','block','fish','special'].includes(P.state);P.postRoll=Math.max(0,(P.postRoll||0)-dt);
 if(P.staDelay<=0&&!busy)P.sta=Math.min(P.maxSta,P.sta+38*gRegen()*(comfortLv>=1?1.25:1)*(P.fome<20?.5:1)*(buffs.folego>0?1.4:1)*(buffs.descansado>0?1.25:1)*dt);
 if(P.lock&&(!lockable(P.lock)||hyp(P.lock.x-P.x,P.lock.y-P.y)>240))P.lock=null;
 if(buf.lock&&P.state!=='dead'&&!P.boat){if(P.lock){P.lock=null;sfx('blip')}else{P.lock=pickLock();if(P.lock)sfx('blip');else ftext(P.x,P.y-22,'Nenhum alvo','#cfe3e8',8)}}
 if(P.lock&&I.rm>.75&&P.lockCD<=0){switchLock(Math.atan2(I.ry,I.rx));P.lockCD=.35}if(I.rm<.3)P.lockCD=0;
 const dir=dirIn();
 if(P.state==='dead'){deadT-=dt;if(deadT<=0&&state==='play'){state='dead';$('dead').hidden=false;$('xfoot').innerHTML=`${g('ok')} Acordar`}return}
 if(P.state==='hurt'){P.t-=dt;moveEnt(P,P.kbx*dt,P.kby*dt,P.boat?boatWalk:pWalk,P.boat);P.kbx*=1-Math.min(1,dt*9);P.kby*=1-Math.min(1,dt*9);if(P.t<=0)P.state='idle';return}
 if(P.state==='fish'){updFish(dt);return}
 if(P.boat){if(dir){const m=Math.hypot(I.mx,I.my);moveEnt(P,dir.x*92*(flags.vela?1.4:1)*gBoat()*m*dt,dir.y*92*(flags.vela?1.4:1)*gBoat()*m*dt,boatWalk,true);P.fx=dir.x;P.fy=dir.y;P.walk+=dt;if(Math.random()<.5)parts.push({x:P.x-dir.x*12+rnd(-4,4),y:P.y+rnd(-1,3),vx:-dir.x*12,vy:-dir.y*12,g:0,life:.7,max:.7,col:'#cdeef6',s:2})}raft.x=P.x;raft.y=P.y;if(buf.shoot)shoot();P.state='idle';return}
 if(buf.shoot&&(P.state==='idle'||P.state==='move'||P.state==='block'))shoot();
 if(buf.wswap&&(P.state==='idle'||P.state==='move'))swapWeapon();
 const sh=tileAt(P.x,P.y),slowT=sh===1||sh===7?.55:sh>=9?1.08:1;
 if(P.state==='idle'||P.state==='move'){
  if(dir){const m=Math.hypot(I.mx,I.my);const ws=wSpeed();moveEnt(P,dir.x*74*m*slowT*ws*dt,dir.y*74*m*slowT*ws*dt,pWalk);P.walk+=dt*m;P.state='move';if(!(P.build&&B.use)){P.fx=dir.x;P.fy=dir.y}}else P.state='idle';
  faceLock();
  if(B.block&&!buf.atk){P.state='block';P.blockT=0}else if(buf.atk){if(P.postRoll>0)startDash(dir);else startAttack(0,dir)}else if(buf.roll)startRoll(dir);
 }else if(P.state==='block'){
  P.blockT+=dt;if(dir){moveEnt(P,dir.x*30*slowT*dt,dir.y*30*slowT*dt,pWalk);P.walk+=dt*.5;if(!P.lock){P.fx=dir.x;P.fy=dir.y}}faceLock();
  if(buf.roll)startRoll(dir);else if(buf.atk)startAttack(0,dir);else if(!B.block)P.state='idle';
 }else if(P.state==='atk'){
  const A=P.atkA,M=moveset();P.t+=dt;moveEnt(P,P.vx*dt,P.vy*dt,pWalk);const k=Math.pow(.0008,dt);P.vx*=k;P.vy*=k;
  if(buf.atk&&P.t>A.dur*.25)P.queued=true;if(buf.roll){if(P.t<A.act[0]*.75){startRoll(dir);return}P.qRoll=true}
  if(P.qRoll&&P.t>A.act[1]){P.qRoll=false;startRoll(dir);return}
  if(P.t>=A.act[0]&&P.t<=A.act[1]+.02)swingHits(A);
  if(A.quake&&!P.quaked&&P.t>=A.act[1]){P.quaked=true;quake()}
  if(P.t>=A.dur){if(P.queued&&P.combo<M.length-1)startAttack(P.combo+1,dir);else if(B.atk&&!P.queued){P.state='charge';P.ct=0;P.full=false;sfx('charge')}else P.state='idle'}
 }else if(P.state==='charge'){
  P.ct+=dt;if(dir){moveEnt(P,dir.x*28*slowT*dt,dir.y*28*slowT*dt,pWalk);P.walk+=dt*.5;if(!P.lock){P.fx=dir.x;P.fy=dir.y}}faceLock();
  if(P.ct>=.8&&!P.full){P.full=true;sfx('perfect');rumble(.06,0,.4);burst(P.x,P.y-8,'#ffd23f',8,50)}
  if(buf.roll)startRoll(dir);else if(!B.atk){if(P.ct>=.25){if((P.fury||0)>=100)startSpecial();else startSpin(Math.min(1,P.ct/.8))}else P.state='idle'}
 }else if(P.state==='special'){updSpecial(dt)}
 else if(P.state==='spin'){const A=P.atkA;P.t+=dt;if(P.t>=A.act[0]&&P.t<=A.act[1])swingHits(A);if(P.t>=A.dur)P.state='idle'}
 else if(P.state==='roll'){
  P.t+=dt;const sp=lerp(255,80,Math.min(1,P.t/.3));moveEnt(P,P.rdx*sp*dt,P.rdy*sp*dt,pWalk);if(Math.random()<.5)parts.push({x:P.x+rnd(-3,3),y:P.y,vx:rnd(-10,10),vy:rnd(-12,-2),g:0,life:.35,max:.35,col:sh===2?'#d6b874':sh>=6&&sh<9?'#7a7658':'#c9d6b0',s:2});
  if(buf.atk&&P.t>.07){startDash(dir);return}if(P.t>=.3){P.state='idle';P.postRoll=.2}
 }
}
function quake(){ring(P.x,P.y,'#ffd9a0');shake=Math.max(shake,6);sfx('boom');for(const e of enemies){if(e.dead||e.state==='sleep')continue;if(hyp(e.x-P.x,e.y-P.y)<42+e.r)damageEnemy(e,Math.round(wdmg()*.6),false,P.x,P.y,{kb:200,stop:.05,shake:3,mul:.6})}}
function guarded(e){if(!(e.type==='hermit'||e.type==='reicrab'||e.state==='guard'||e.type==='golem'&&e.shield>0))return false;if(e.state==='stun'||e.state==='bones')return false;return Math.abs(angDiff(e.fa,Math.atan2(P.y-e.y,P.x-e.x)))<1.05}
function swingHits(A){
 const a=Math.atan2(P.fy,P.fx),cy=P.y-5,inArc=(dx,dy,d,r)=>A.spin||Math.abs(angDiff(a,Math.atan2(dy,dx)))<=A.arc/2||d<r+5;
 for(const e of enemies){if(e.dead||e.sub||P.hitSet.has(e))continue;const ey=e.y-(e.type==='golem'?10:e.type==='toad'?8:e.type==='warden'?12:3),dx=e.x-P.x,dy=ey-cy,d=hyp(dx,dy);if(d>A.range+e.r)continue;if(!inArc(dx,dy,d,e.r))continue;P.hitSet.add(e);
  if(e.broken&&e.state==='stun'){execHit(e);continue}
  if((e.type==='fly'||e.type==='gull'||e.type==='bat')&&!['tele','atk','stun','hurt','flee'].includes(e.state)&&!A.spin&&!P.counterOn&&Math.random()<(e.type==='fly'?.65:.5)){const k=Math.atan2(e.y-P.y,e.x-P.x);e.kbx=Math.cos(k)*170;e.kby=Math.sin(k)*170;ftext(e.x,e.y-22,'Desviou','#cfe3e8',8);if(!flags.tipFly){flags.tipFly=1;toast('Mutucas desviam dos golpes. Uma pedrada de estilingue derruba elas.')}continue}
  if(guarded(e)){if(e.type==='reicrab'&&!flags.tipRei0){flags.tipRei0=1;toast('A carapaça do caranguejo-rei segura qualquer golpe de frente. Apare o ataque dele para abrir a guarda, ou bata pelas costas.')}if(A.heavy&&e.type!=='reicrab'&&e.type!=='golem'){stunEnemy(e,1.4);posture(e,e.pm*.35);ftext(e.x,e.y-24,'Guarda quebrada!','#ffd23f',9)}else{sfx('clank');burst(e.x,e.y-8,'#fff3b0',6,60);ftext(e.x,e.y-20,'Bloqueado','#cfe3e8',8);hitstop=Math.max(hitstop,.04);P.vx=-P.fx*60;P.vy=-P.fy*60;posture(e,e.pm*.12);if(e.state==='guard'&&!e.broken){e.gb=(e.gb||0)+1;if(e.gb>=2){e.gb=0;e.riposte=false;e.state='swingTele';e.si=0;e.sn=1;e.t=.25;e.dir={x:-dx/(d||1),y:-dy/(d||1)}}}}continue}
  if((e.type==='saq'||e.type==='saql')&&e.state==='chase'&&P.combo>=2&&!A.heavy&&!A.spin&&e.gcd<=0&&Math.random()<(e.type==='saql'?.3:.18)){e.gcd=3;sfx('parry');ftext(e.x,e.y-24,'Aparado!','#ff8a6a',10);P.state='hurt';P.t=.5;P.kbx=-P.fx*120;P.kby=-P.fy*120;burst((P.x+e.x)/2,(P.y+e.y)/2-6,'#fff3b0',10,80);e.state='swingTele';e.si=0;e.sn=1;e.t=.3;e.dir={x:-dx/(d||1),y:-dy/(d||1)};hitstop=.08;return}
  const t=wtier(),tm=tierMul(e,t),ctr=P.counterOn;let dmg=wdmg()*A.mul*tm*gBackMul(e),crit=false,lab=null;if(e.dbl&&T<e.dbl){dmg*=2;crit=true;lab='Em dobro!'}if(e.state==='stun'||e.state==='stuck'){dmg*=1.6;crit=true}if(ctr){dmg*=1.6;crit=true;lab='Contra-ataque!'}
  const dd=Math.max(1,Math.round(dmg*rnd(.9,1.1)));if(tm<1){tierNote(e,t);if(!lab&&Math.random()<.4)lab='Resistente'}
  damageEnemy(e,dd,crit,P.x,P.y,A,lab?lab+' '+dd:null);wHit(e,dd,A);posture(e,dd*(A.heavy?1.3:A.big?1:.6)*(ctr?1.8:1)*(tm<1?.6:1)*(bless('posturaBruta')?1.3:1)*(A.spec?2:1));if(!A.spec)gainFury(Math.min(6,dd*.22));if(crit&&bless('critCura'))P.hp=Math.min(P.maxHp,P.hp+3);if(ctr&&bless('contraRaio'))chainBolt(e);if(A.stunE&&!EN[e.type].boss&&!e.dead)stunEnemy(e,A.stunE);
  if(e.type!=='dummy')xp(curWeapon()==='punho'?'espada':wset(),EN[e.type].boss?3:2)}
 if(P.counterOn&&P.hitSet.size)P.counterOn=false;
 for(const p of projs){if(p.friendly||P.hitSet.has(p))continue;const dx=p.x-P.x,dy=p.y-cy,d=hyp(dx,dy);if(d>A.range+p.r+4)continue;if(!A.spin&&Math.abs(angDiff(a,Math.atan2(dy,dx)))>A.arc/2+.3)continue;P.hitSet.add(p);reflect(p)}
 nodesNear(P.x,P.y,2,n=>{const d0=ND[n.type];if(!d0.tool||P.hitSet.has(n))return;const dx=n.x-P.x,dy=(n.y-4)-cy,d=hyp(dx,dy);if(d>A.range+5)return;if(!A.spin&&Math.abs(angDiff(a,Math.atan2(dy,dx)))>A.arc/2&&d>9)return;P.hitSet.add(n);hitNode(n)});
}
function reflect(p){p.friendly=true;p.homing=0;const tgt=(p.owner&&!p.owner.dead&&p.owner)||(activeBoss&&!activeBoss.dead&&activeBoss)||null;let vx=-p.vx,vy=-p.vy;if(tgt){const gx=tgt.x-p.x,gy=tgt.y-10-p.y,gd=hyp(gx,gy)||1;vx=gx/gd*240;vy=gy/gd*240}else{const m=hyp(vx,vy)||1;vx=vx/m*240;vy=vy/m*240}p.vx=vx;p.vy=vy;p.life=2.5;p.dmg=p.kind==='rock'?18:15;p.puddle=false;
 hitstop=Math.max(hitstop,.08);shake=Math.max(shake,3);sfx('parry');rumble(.08,.2,.6);ftext(p.x,p.y-8,'Rebatida!','#6ff3ff',9);burst(p.x,p.y,'#d8ffff',8,70)}
function hitNode(n){
 const d0=ND[n.type];n.shake=.22;shaking.add(n);
 if(d0.tool==='pick'&&!tools.picareta){sfx('clank');burst(n.x,n.y-6,'#fff3b0',5,60);if(T>denyT){denyT=T+3;toast('Isso precisa de uma picareta')}return}
 const skn=d0.tool==='axe'?'lenhador':d0.tool==='pick'?'mineracao':'coleta';
 let dmg=d0.tool==='axe'?(tools.machado?2:1):d0.tool==='pick'?2:99;if(sk(skn)>=5&&dmg<99)dmg+=.5;if(sk(skn)>=10&&dmg<99)dmg+=1;n.hp-=dmg;xp(skn,1);
 if(d0.tool==='axe'){sfx('chop');burst(n.x,n.y-18,n.type==='deadtree'?'#6b5a48':n.type==='pine'?'#2a4a40':'#58a84e',5,50,1,.5)}else if(d0.tool==='pick'){sfx('clank');burst(n.x,n.y-6,n.type==='moonrock'?'#c8e0ff':n.type==='ironvein'?'#d9874f':'#c2c6cc',6,60,1)}else{sfx('blip');burst(n.x,n.y-4,n.type==='bones'?'#e8e2cc':'#9bd164',6,40,1)}
 hitstop=Math.max(hitstop,.025);rumble(.04,0,.25);
 if(n.hp<=0){n.gone=true;n.regrowAt=T+d0.regrow;const extra=Math.random()<(sk(skn)-1)*(skn==='coleta'?.05:.04)?1:0;for(const[id,a,b]of d0.drop)drop(id,n.x,n.y-6,ri(a,b)+extra);xp(skn,d0.tool==='any'?1:3);burst(n.x,n.y-8,d0.tool==='pick'?'#9a9ea6':'#8a5a2e',10,70,1,.6);shake=Math.max(shake,2)}
}
function stunEnemy(e,t){if(e.dead)return;e.state='stun';e.t=t;e.z=0;e.tl=0;e.ambush=false;if(e.type==='warden')e.alpha=1;ftext(e.x,e.y-(EN[e.type].h||20)-6,'Atordoado!','#ffd23f',9)}
function posture(e,a,par){if(!e||e.dead||!e.pm||e.state==='bones'||e.broken||e.state==='sleep')return;if(e.type==='ferreiro'&&!par)a*=.35;e.pos+=a;e.posT=0;if(e.pos>=e.pm)breakPosture(e)}
function breakPosture(e){const boss=EN[e.type].boss;e.pos=e.pm;stunEnemy(e,boss?3.6:2.2);if(boss){e.dbl=T+3.6;e.shield=0;setTimeout(()=>ftext(e.x,e.y-(EN[e.type].h||20)-26,'Dano em dobro!','#ffd23f',10),250)}e.broken=true;e.tl=0;ftext(e.x,e.y-(EN[e.type].h||20)-14,'Postura quebrada!','#fff3b0',10);ring(e.x,e.y-8,'#fff3b0');sfx('perfect');rumble(.15,.4,.8);hitstop=Math.max(hitstop,.08);if(!flags.tipBreak){flags.tipBreak=1;toast(`Postura quebrada! Ataque agora para um <b>golpe de misericórdia</b>.`)}}
function execHit(e){const boss=EN[e.type].boss,t=wtier(),dmg=Math.max(1,Math.round(wdmg()*(boss?3:4)*tierMul(e,t)));e.broken=false;e.pos=0;e.t=boss?Math.max(e.t,2.2):Math.min(e.t,.35);hitstop=.22;slow=.45;shake=10;rumble(.35,1,1);ring(e.x,e.y-8,'#ffd23f');sfx('boom');if(stats)stats.exec++;
 damageEnemy(e,dmg,true,P.x,P.y,{kb:260,stop:.2,shake:9,mul:3,heavy:1},'Misericórdia! '+dmg);if(e.type!=='dummy')xp(curWeapon()==='punho'?'espada':wset(),boss?8:5)}
function groupAlert(e){if(!e.grp)return;for(const m of e.grp.members)if(!m.dead&&m!==e&&(m.state==='idle'||m.state==='alert'||m.state==='return')){m.state='chase';m.t=rnd(.2,.6);m.bang=.6}}
function damageEnemy(e,dmg,crit,fx,fy,A,label){
 if(e.sub)return;if(e.trans){ftext(e.x,e.y-(EN[e.type].h||20),'Imune','#cfe3e8',8);return}
 if(e.state==='bones'){e.crushed=true;killEnemy(e,true);ftext(e.x,e.y-12,'Esmagado!','#e8e2cc',9);return}
 if(e.type==='dummy'){e.sum=(e.sum||0)+dmg;e.sumN=(e.sumN||0)+1;e.sumT=T}
 e.hp-=dmg;e.flash=.12;lastFight=T;if(e.type==='dummy')e.hp=e.max;{const k=Math.atan2(e.y-fy,e.x-fx);camKick.x+=Math.cos(k)*(A&&A.heavy?3:1.6);camKick.y+=Math.sin(k)*(A&&A.heavy?3:1.6)}
 if(!EN[e.type].boss&&e.type!=='dummy'){e.hs=T-e.hsT<1.3?e.hs+1:1;e.hsT=T;const gt=GUARDT[e.type];if(gt&&e.hs>=gt&&e.state!=='stun'&&!e.broken){e.wantGuard=true;e.hs=0}if(MELEE.has(e.type))e.wait=Math.max(e.wait,.8)}const ang=Math.atan2(e.y-fy,e.x-fx),kb=A?A.kb:160,heavy=A&&A.heavy,bossE=EN[e.type].boss;
 const armored=bossE||(!heavy&&((e.type==='boar'&&e.state==='atk')||(e.type==='crab'&&e.state==='atk')||(e.type==='hermit'&&e.state==='atk')||(e.type==='saql'&&e.state==='swing')));const km=bossE?.1:armored?.25:1;
 e.kbx=Math.cos(ang)*kb*km;e.kby=Math.sin(ang)*kb*km;if(!armored&&e.state!=='stun'){e.state='hurt';e.t=heavy?.45:.25;e.z=0}
 if(!bossE){groupAlert(e)}if(bossE&&e.state==='sleep')wakeBoss(e);
 const st=(A?A.stop:.07)*1.3;hitstop=Math.max(hitstop,st+(crit?.05:0));if(A&&(A.heavy||A.spec))ring(e.x,e.y-6,'#fff3b0');shake=Math.max(shake,A?A.shake:3);rumble(.08,.25+(A&&A.mul?A.mul*.15:.3),.5);
 burst(e.x,e.y-6,crit?'#ffd23f':'#ffffff',crit?10:6,90);hitSpark(e.x,e.y-8,ang+1.57+rnd(-.5,.5),crit||heavy);burst(e.x,e.y-6,EN[e.type].gore,4,60,1);
 ftext(e.x+rnd(-4,4),e.y-(EN[e.type].h||18),label||String(dmg),label&&label.startsWith('Resistente')?'#9aa6ad':crit?'#ffd23f':label?'#6ff3ff':'#fff',crit?11:9);sfx('hit',crit);
 if(e.hp<=0)killEnemy(e,heavy);
}
function killEnemy(e,heavy){
 if(e.type==='skel'&&!heavy&&!e.crushed){e.state='bones';e.t=5;e.hp=0;e.kbx=e.kby=0;burst(e.x,e.y-6,'#e8e2cc',12,70,1);sfx('clank');if(!flags.tipBones){flags.tipBones=1;toast('O Ossudo desmontou. Bata nos ossos antes que ele se remonte!')}if(P.lock===e)P.lock=null;return}
 e.dead=true;hitstop=Math.max(hitstop,.1);sfx('die');if(e.type!=='dummy'&&!EN[e.type].boss&&!enemies.some(o=>o!==e&&!o.dead&&o.type!=='dummy'&&o.state!=='sleep'&&hyp(o.x-P.x,o.y-P.y)<220)){slow=Math.max(slow,.32);hitstop=Math.max(hitstop,.14)}burst(e.x,e.y-6,EN[e.type].gore,18,110,1,.7);burst(e.x,e.y-6,'#fff',8,60);
 const d=EN[e.type],dm=e.elite?2:1,lt=[];for(const[id,a,b]of d.drop)lt.push([id,ri(a,b)*dm]);if(e.elite)lt.push([pick(['couro','ferro','osso','pedralua']),ri(1,2)]);if(e.loot)for(const k of e.loot)lt.push([k,1]);const lq=lt.filter(x=>x[1]>0);
 if(!(e.type.startsWith('saq')&&raiderBundle(e,lq)))for(const[id,q]of lq)drop(id,e.x,e.y-4,q);if(bless('vampiro')&&e.type!=='dummy'&&!e.summoned&&!e.clone)P.hp=Math.min(P.maxHp,P.hp+4);
 wLoot(e);const c=Math.round((ri(d.coin[0],d.coin[1])*(e.elite?2:1)+(e.raid?2:0))*gCoin());if(c>0)drop('concha',e.x,e.y-4,Math.min(c,12)),c>12&&(coinsPending(c-12));if(stats){stats.kills[e.type]=(stats.kills[e.type]||0)+1;const w=curWeapon();stats.wk[w]=(stats.wk[w]||0)+1}
 if(P.lock===e)P.lock=null;xp(curWeapon()==='punho'?'espada':wset(),d.boss?40:e.elite?10:4);
 for(const ct of contracts){if(ct.claimed)continue;if(ct.k==='caca'&&ct.ty===e.type)ct.prog=Math.min(ct.n,ct.prog+1);if(ct.k==='elite'&&e.elite)ct.prog=1}
 const bi=d.boss;if(bi){bossDown(e);flags['boss'+bi]=true;setTimeout(()=>{give('trofeu'+bi,1,true);toast(`Você ganhou: <b>${IT['trofeu'+bi].n}</b>. Pendure em casa.`)},2600);shake=10;rumble(.6,1,1);sfx('boom');bossBar(null);setTimeout(()=>toast(`${d.n} caiu! Leve o fragmento até o totem.`),600);save()}}
function coinsPending(n){earn(n)}
function die(){if(bless('segundoFolego')&&flags.sfDay!==day&&P.state!=='dead'){flags.sfDay=day;P.hp=Math.round(P.maxHp*.3);P.inv=1.6;P.state='idle';ftext(P.x,P.y-30,'Segundo fôlego!','#ffd23f',11);sfx('level');burst(P.x,P.y-10,'#ffd23f',20,90);return}if(stats){const c=P.lastSrc||'?';stats.deaths[c]=(stats.deaths[c]||0)+1}P.hp=0;P.state='dead';deadT=1.3;slow=0;sfx('die');rumble(.5,1,1);P.lock=null;if(P.fish)endFish()}
function hurtPlayer(dmg,sx,sy,src,o){if(bless('pele'))dmg=Math.round(dmg*.85);
 o=o||{};if(state!=='play'||P.state==='dead')return false;
 if(P.rollIF>0){if(!P.perfect){P.perfect=true;gainFury(8);ftext(P.x,P.y-24,'Esquiva!','#6ff3ff',10);P.sta=Math.min(P.maxSta,P.sta+25+sk('esquiva'));slow=.3;sfx('perfect');rumble(.05,0,.4);xp('esquiva',6);P.counterT=.9;if(stats)stats.dodge++;if(!flags.tipDodge){flags.tipDodge=1;toast('Esquiva perfeita! O próximo golpe vira contra-ataque.')}}return false}
 if(P.inv>0)return false;if(P.fish)endFish();
 if(P.state==='block'&&!o.unb){const f=Math.atan2(P.fy,P.fx),a=Math.atan2(sy-(P.y-4),sx-P.x);if(Math.abs(angDiff(f,a))<1.6){
  if(P.blockT<.22+.007*(sk('defesa')-1)){ftext(P.x,P.y-26,'Aparo!','#6ff3ff',11);slow=.35;sfx('parry');rumble(.12,.6,.8);P.sta=Math.min(P.maxSta,P.sta+15);P.inv=.2;hitstop=Math.max(hitstop,.09);shake=Math.max(shake,3);burst((P.x+sx)/2,(P.y-6+sy)/2,'#d8ffff',12,90);
   if(src&&!o.proj){stunEnemy(src,EN[src.type].boss?1.2:1.4);posture(src,(src.pm||20)*.45*(flags.desafioOk?1.25:1),1);onParry(src)}xp('defesa',8);if(stats)stats.parry++;if(sk('defesa')>=10)P.counterT=1.2;if(!flags.tipParry){flags.tipParry=1;toast('Aparo perfeito! O inimigo fica atordoado e leva crítico.')}return'parry'}
  if(src&&src.type==='dummy')dummyChal(0,src);P.sta-=dmg*1.5*(sk('defesa')>=5?.75:1);P.staDelay=.8;sfx('block');burst((P.x+sx)/2,(P.y-6+sy)/2,'#fff3b0',6,60);const k=Math.atan2(P.y-sy,P.x-sx);moveEnt(P,Math.cos(k)*5,Math.sin(k)*5,pWalk);P.inv=.25;xp('defesa',2);
  let d2;if(P.sta<0){P.sta=0;ftext(P.x,P.y-26,'Guarda quebrada!','#ffb3a0',9);P.state='hurt';P.t=.55;P.kbx=Math.cos(k)*120;P.kby=Math.sin(k)*120;d2=Math.round(dmg*.5)}else d2=Math.round(dmg*.12);
  d2=Math.round(d2*(1-armor(src)));if(d2>0){P.hp-=d2;ftext(P.x,P.y-24,'-'+d2,'#ffb3a0',9)}P.lastHurt=T;if(P.hp<=0)die();return'block'}}
 if(o.train){if(src)dummyChal(0,src);P.state='hurt';P.t=.15;const k=Math.atan2(P.y-sy,P.x-sx);P.kbx=Math.cos(k)*110;P.kby=Math.sin(k)*110;ftext(P.x,P.y-24,'Pego!','#ffcf6e',9);sfx('block');P.inv=.4;return true}
 P.lastSrc=src?src.type:(o.cause||'?');dmg=Math.max(1,Math.round(dmg*(1-armor(src))*gUndead(src)));
 P.hp-=dmg;P.inv=.75;P.lastHurt=T;const a=Math.atan2(P.y-sy,P.x-sx);P.kbx=Math.cos(a)*170*gKb();P.kby=Math.sin(a)*170*gKb();P.state='hurt';P.t=.18;P.full=false;
 hitstop=Math.max(hitstop,.08);shake=Math.max(shake,5);rumble(.25,1,.6);sfx('hurt');hurtFlash=1;lastFight=T;ftext(P.x,P.y-24,'-'+dmg,'#ff6b4a',10);burst(P.x,P.y-8,'#ff6b4a',8,80);
 const v=$('vig');v.style.opacity=1;setTimeout(()=>v.style.opacity=0,180);
 if(P.hp<=0)die();return true;
}

/* ===== inimigos ===== */
function spawnEnemy(type,x,y,o){o=o||{};const d=EN[type];const e={type,x,y,r:d.r,hp:d.hp,max:d.hp,state:'idle',t:Math.random()*2,kbx:0,kby:0,fx:1,fy:0,fa:0,flash:0,z:0,dir:{x:1,y:0},wd:{x:0,y:0},alpha:type==='shade'?0:1,did:false,oa:Math.random()*6.28,os:rnd(1.4,2.6)*(Math.random()<.5?-1:1),si:0,sn:2,sd:1,hx:x,hy:y,grp:o.grp||null,gcd:0,bang:0,gb:0,pos:0,posT:0,hs:0,hsT:-9,wait:0,pm:d.pm||20,arm:d.arm!==undefined?d.arm:type==='dummy'?0:(IARM[islAt(x,y)]||0)};
 if(o.elite||(!d.boss&&!o.noElite&&type!=='fly'&&type!=='shade'&&type!=='saql'&&type!=='dummy'&&Math.random()<(o.zone===2?.18:.05))){e.elite=true;e.hp=e.max=Math.round(d.hp*1.8);e.r=Math.round(d.r*1.15);e.pm=Math.round(e.pm*1.5)}
 enemies.push(e);if(e.grp)e.grp.members.push(e);return e}
function spawnGroup(gr){gr.members=(gr.members||[]).filter(m=>!m.dead);const need=gr.comp.slice();for(const m of gr.members){const i=need.indexOf(m.type);if(i>=0)need.splice(i,1)}
 for(const ty of need){let x=gr.x+rnd(-22,22),y=gr.y+rnd(-16,16);const t=tileAt(x,y);if(ty!=='fly'&&(t<2||t===7&&ty!=='frog')||ty==='eel'&&t>1){x=gr.x;y=gr.y}spawnEnemy(ty,x,y,{grp:gr,zone:gr.zone})}}
function refillGroups(force){for(const gr of GROUPS){if(!force&&P&&hyp(gr.x-P.x,gr.y-P.y)<380)continue;spawnGroup(gr)}}
function spawnBosses(){for(const i of JOURNEY){if(flags['boss'+i])continue;const A=ARENA[i],e=spawnEnemy(BOSST[i],A.hx,A.hy,{noElite:1});e.hx=A.hx;e.hy=A.hy;e.state='sleep';e.phase=1;e.tx=0;e.ty=0;e.boss=true;e.alpha=1}}
function wakeBoss(e){e.state='wake';e.t=1.3;shake=6;rumble(.5,.8,.6);sfx(e.type==='toad'?'croak':'boom');bossIntro(e);bossBar(e)}
function bossBar(e){activeBoss=e;if(e){$('boss').hidden=false;$('bossN').textContent=EN[e.type].n}else $('boss').hidden=true}
function inHome(o){if(!homeSet)return false;const k=Math.floor(o.y/TS)*W+Math.floor(o.x/TS);return homeSet.has(k)}
const DASH={crab:170,boar:205,shade:155,hermit:150,fly:210,saqa:130};
const MELEE=new Set(['slime','crab','boar','shade','hermit','skel','saq','saql']),GUARDT={skel:3,saq:2,saql:2,crab:3,boar:3},ATKST=new Set(['tele','atk','swingTele','swing']);
/* revezamento: no máximo 2 atacam ao mesmo tempo, e nunca dois avisos colados */
function mayAttack(e){if(T-lastTele<.4)return false;let n=0;for(const o of enemies){if(o===e||o.dead||EN[o.type].boss||o.type==='dummy')continue;if(ATKST.has(o.state)&&hyp(o.x-P.x,o.y-P.y)<240)n++}return n<2}
function circleP(e,dt,d,walk,fl,dx){const a=Math.atan2(e.y-P.y,e.x-P.x)+e.sd*.55*dt,R=58+e.r,tx=P.x+Math.cos(a)*R,ty=P.y+Math.sin(a)*R,mx=tx-e.x,my=ty-e.y,m=hyp(mx,my)||1,sp=Math.min((d.spd||0)*.75,m*4);if(sp>0)moveEnt(e,mx/m*sp*dt,my/m*sp*dt,walk,fl);e.fx=Math.sign(dx)||1;if(Math.random()<dt*.4)e.sd=-e.sd}
function updDummy(e,dt){e.flash=Math.max(0,e.flash-dt);e.t-=dt;e.posT+=dt;if(e.posT>1.6&&e.pos>0&&!e.broken)e.pos=Math.max(0,e.pos-e.pm*.3*dt);
 e.x+=(e.hx-e.x)*Math.min(1,dt*10);e.y+=(e.hy-e.y)*Math.min(1,dt*10);e.kbx=e.kby=0;if(e.broken&&e.state!=='stun'){e.broken=false;e.pos=0}
 if(e.sumN>1&&T-e.sumT>1.2){ftext(e.x,e.y-38,'Sequência: '+e.sum,'#ffd23f',9);e.sum=0;e.sumN=0}else if(T-e.sumT>1.2){e.sum=0;e.sumN=0}
 const dx=P.x-e.x,dy=P.y-e.y,dd=hyp(dx,dy)||1;
 switch(e.state){case'idle':case'chase':case'alert':e.state='idle';if(dd<34&&e.t<=0&&P.state!=='dead'){e.state='swingTele';e.t=flags.desafio?.5:.6;e.si=0;e.sn=1;e.dir={x:dx/dd,y:dy/dd}}break;
  case'swingTele':if(e.t<=0){e.state='swing';e.t=.14;e.did=false;sfx('swing',0)}break;
  case'swing':if(!e.did&&dd<30&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.2){e.did=true;hurtPlayer(0,e.x,e.y,e,{train:1})}if(e.t<=0){e.state='idle';e.t=flags.desafio?1.2:2.4}break;
  default:if(e.t<=0){e.state='idle';e.t=1.2}}}
function updEnemy(e,dt){
 if(e.type==='dummy')return updDummy(e,dt);
 const d=EN[e.type],walk=walkFor(e),fl=flyer(e),em=(e.elite?1.3:1)*(e.grp&&e.grp.zone===2?1.12:1);e.flash=Math.max(0,e.flash-dt);e.t-=dt;e.bang=Math.max(0,e.bang-dt);e.gcd-=dt;
 e.posT+=dt;if(e.posT>1.6&&e.pos>0&&!e.broken)e.pos=Math.max(0,e.pos-e.pm*.22*dt);if(e.broken&&e.state!=='stun'){e.broken=false;e.pos=0}
 if(Math.abs(e.kbx)+Math.abs(e.kby)>1){moveEnt(e,e.kbx*dt,e.kby*dt,walk,fl);const k=1-Math.min(1,dt*9);e.kbx*=k;e.kby*=k}
 const dx=P.x-e.x,dy=P.y-e.y,dd=hyp(dx,dy)||1,alive=P.state!=='dead'&&(!P.boat||fl)&&!inHome(P),dm=Math.round(d.dmg*em),no=d.no*(isNight()&&e.type!=='shade'?1.15:1),fromHome=hyp(e.x-e.hx,e.y-e.hy);
 if(e.type==='shade'){const n=isNight();e.alpha=clamp(e.alpha+(n?dt:-dt*.8),0,1);if(!n&&e.alpha<=0){e.dead=true;return}}
 if(e.raid&&!isNight()&&hyp(e.x-P.x,e.y-P.y)>260){e.dead=true;return}
 if(e.state==='bones'){if(e.t<=0){e.state='chase';e.hp=Math.round(e.max*.5);e.t=.5;ftext(e.x,e.y-18,'Ele se remonta!','#e8e2cc',8);sfx('clank')}return}
 if(e.type==='hermit'&&e.state!=='stun')e.fa+=clamp(angDiff(e.fa,Math.atan2(dy,dx)),-2.2*dt,2.2*dt);
 if(e.state==='guard')e.fa+=clamp(angDiff(e.fa,Math.atan2(dy,dx)),-3*dt,3*dt);
 const st0=e.state;
 if(AI[e.type]){AI[e.type](e,dt,{d,walk,fl,dx,dy,dd,alive,dm,no,fromHome});return}
 switch(e.state){
 case'idle':if(e.t<=0){e.t=rnd(1,3);const a=Math.random()*6.283;e.wd=Math.random()<.4?{x:0,y:0}:{x:Math.cos(a),y:Math.sin(a)};if(fromHome>40){const k=Math.atan2(e.hy-e.y,e.hx-e.x);e.wd={x:Math.cos(k),y:Math.sin(k)}}}
  if(e.type!=='slime'){const sp=(d.spd||20)*.35;moveEnt(e,e.wd.x*sp*dt,e.wd.y*sp*dt,walk,fl);if(e.wd.x)e.fx=Math.sign(e.wd.x)}
  if(alive&&(dd<no||e.raid&&dd<320)){e.state='alert';e.t=e.type==='shade'||e.raid?.15:.55;e.fx=Math.sign(dx)||1}break;
 case'alert':e.fx=Math.sign(dx)||1;if(e.t<=0){if(alive&&(dd<no*1.5||e.raid)){e.state='chase';e.t=rnd(.2,.5);e.bang=.6;groupAlert(e)}else{e.state='idle';e.t=1}}break;
 case'return':{const hx=e.hx-e.x,hy=e.hy-e.y,hd=hyp(hx,hy)||1,sp=Math.max(30,d.spd);moveEnt(e,hx/hd*sp*dt,hy/hd*sp*dt,walk,fl);e.hp=Math.min(e.max,e.hp+e.max*.15*dt);if(hd<10){e.state='idle';e.t=1}else if(alive&&dd<no*.7&&fromHome<180){e.state='chase'}break}
 case'chase':if(!alive||(!e.raid&&dd>no*2.4)||(e.grp&&fromHome>280)){e.state=e.grp?'return':'idle';e.t=1;break}e.fx=Math.sign(dx)||1;if(e.wait>0&&MELEE.has(e.type)&&dd<130){e.wait-=dt;circleP(e,dt,d,walk,fl,dx);break}{const ux=dx/dd,uy=dy/dd;
  if(e.type==='slime'){if(e.t<=0){e.state='tele';e.t=.32}}
  else if(e.type==='crab'){const w=Math.sin(T*6+e.x)*.7;moveEnt(e,(ux-uy*w)*d.spd*dt,(uy+ux*w)*d.spd*dt,walk);if(dd<58&&e.t<=0){e.state='tele';e.t=.5;e.dir={x:ux,y:uy}}}
  else if(e.type==='boar'){if(dd>70)moveEnt(e,ux*d.spd*dt,uy*d.spd*dt,walk);if(dd<115&&e.t<=0){e.state='tele';e.t=.72;e.dir={x:ux,y:uy}}}
  else if(e.type==='shade'){moveEnt(e,ux*d.spd*dt,uy*d.spd*dt,walk,true);if(dd<48&&e.t<=0){e.state='tele';e.t=.45;e.dir={x:ux,y:uy}}}
  else if(e.type==='hermit'){if(dd>26)moveEnt(e,ux*d.spd*dt,uy*d.spd*dt,walk);if(dd<34&&e.t<=0){e.state='tele';e.t=.55;e.dir={x:ux,y:uy}}}
  else if(e.type==='frog'){const want=dd<70?-1:dd>125?1:0,s=Math.sin(T*1.5+e.x)*.6;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);if(e.t<=0&&dd<175){e.state='tele';e.t=.5}}
  else if(e.type==='fly'){e.oa+=dt*e.os;const tx=P.x+Math.cos(e.oa)*34-e.x,ty=P.y-6+Math.sin(e.oa)*22-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(d.spd,td*4)*dt,ty/td*Math.min(d.spd,td*4)*dt,walk,true);if(e.t<=0&&dd<70){e.state='tele';e.t=.28;e.dir={x:ux,y:uy}}}
  else if(e.type==='skel'){if(dd>22)moveEnt(e,ux*d.spd*dt,uy*d.spd*dt,walk);if(dd<32&&e.t<=0){e.si=0;e.sn=2;e.state='swingTele';e.t=.5;e.dir={x:ux,y:uy}}}
  else if(e.type==='saq'||e.type==='saql'){const want=dd>40?1:dd<24?-1:0,s=e.sd*.7;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);if(Math.random()<dt*.6)e.sd=-e.sd;
   if((P.state==='atk'||P.state==='spin')&&dd<42&&e.gcd<=0&&Math.random()<(e.type==='saql'?.5:.32)){e.state='guard';e.t=.9;e.gcd=2.6;e.fa=Math.atan2(dy,dx);e.gb=0;break}
   if(P.state==='charge'&&dd<46&&e.gcd<=0&&Math.random()<dt*2){e.state='dodge';e.t=.3;e.dir={x:-ux,y:-uy};e.gcd=2;break}
   if(dd<36&&e.t<=0){e.si=0;e.sn=e.type==='saql'?3:2;e.state='swingTele';e.t=.45;e.dir={x:ux,y:uy}}}
  else if(e.type==='saqa'){if(dd<28&&e.t<=0){e.state='tele';e.t=.3;e.kick=true;e.dir={x:ux,y:uy}}else{const want=dd<85?-1:dd>135?1:0,s=Math.sin(T*1.3+e.x)*.6;moveEnt(e,(ux*want-uy*s)*d.spd*dt,(uy*want+ux*s)*d.spd*dt,walk);if(e.t<=0&&dd<190){e.state='tele';e.t=.55;e.kick=false}}}}
  break;
 case'tele':if(e.type==='boar'){if(e.t>.3)e.dir={x:dx/dd,y:dy/dd};e.fx=Math.sign(e.dir.x)||1;if(Math.random()<.5)parts.push({x:e.x-e.fx*6,y:e.y,vx:-e.fx*rnd(10,30),vy:rnd(-15,-5),g:0,life:.4,max:.4,col:'#c9b48a',s:2})}
  if(e.type==='crab'||e.type==='shade'||e.type==='frog'||(e.type==='saqa'&&!e.kick)||(e.type==='hermit'&&e.t>.15))e.dir={x:dx/dd,y:dy/dd};
  if(e.t<=0){e.state='atk';e.did=false;
   if(e.type==='slime'){e.t=.42;const L=Math.min(dd,64);e.dir={x:dx/dd*L/.42,y:dy/dd*L/.42}}
   else if(e.type==='frog'||(e.type==='saqa'&&!e.kick)){const a=Math.atan2(P.y-6-(e.y-6),P.x-e.x),sp=e.type==='frog'?140:190;projs.push({kind:e.type==='frog'?'spit':'pellet',x:e.x,y:e.y-6,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:3,dmg:dm,friendly:false,life:1.6,owner:e});sfx(e.type==='frog'?'croak':'shoot');e.state='rec';e.t=.35}
   else if(e.type==='crab')e.t=.28;else if(e.type==='boar'){e.t=.9;sfx('roll')}else if(e.type==='hermit')e.t=.22;else if(e.type==='fly')e.t=.2;else if(e.type==='saqa')e.t=.15;else e.t=.3}
  break;
 case'atk':
  if(e.type==='slime'){moveEnt(e,e.dir.x*dt,e.dir.y*dt,walk);e.z=Math.sin((1-e.t/.42)*Math.PI)*11;if(e.t<=0){e.z=0;burst(e.x,e.y,'#5fc95a',5,40);if(hyp(P.x-e.x,P.y-e.y)<e.r+P.r+5)hurtPlayer(dm,e.x,e.y,e);if(e.state==='atk'){e.state='rec';e.t=rnd(.5,.9)}}}
  else{const sp=DASH[e.type]||150,hit=moveEnt(e,e.dir.x*sp*dt,e.dir.y*sp*dt,walk,fl);
   if(!e.did&&hyp(P.x-e.x,P.y-e.y)<e.r+P.r+3){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='atk')break}
   if(e.type==='boar'&&hit){e.state='stun';e.t=1.6;shake=Math.max(shake,4);sfx('chop');burst(e.x+e.dir.x*8,e.y-4,'#fff3b0',8,60);ftext(e.x,e.y-20,'Tonto!','#ffd23f',9);if(hit.shake!==undefined){hit.shake=.3;shaking.add(hit)}break}
   if(e.t<=0){e.state='rec';e.t=e.type==='boar'?.6:e.type==='hermit'?.8:.7}}
  break;
 case'swingTele':if(e.t>.15)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='swing';e.t=.14;e.did=false;const lg=e.type==='skel'?80:110;e.kbx=e.dir.x*lg;e.kby=e.dir.y*lg;sfx('swing',0)}break;
 case'swing':{const reach=e.type==='skel'?28:32;if(!e.did&&dd<reach&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.15){if(hurtPlayer(dm,e.x,e.y,e))e.did=true;if(e.state!=='swing')break}
  if(e.t<=0){e.si++;if(e.si<e.sn){e.state='swingTele';e.t=e.type==='skel'?.32:.3}else{e.state='rec';e.t=e.type==='saql'?.7:.9}}break}
 case'guard':if(e.t<=0){if(e.riposte){e.riposte=false;e.bang=.4;const ux=dx/dd,uy=dy/dd;if(e.type==='skel'||e.type==='saq'||e.type==='saql'){e.state='swingTele';e.si=0;e.sn=1;e.t=.2;e.dir={x:ux,y:uy}}else{e.state='tele';e.t=.25;e.dir={x:ux,y:uy}}lastTele=T}else{e.state='chase';e.t=0}}break;
 case'dodge':moveEnt(e,e.dir.x*150*dt,e.dir.y*150*dt,walk);if(e.t<=0){e.state='chase';e.t=.3}break;
 case'rec':case'hurt':case'stun':if(e.t<=0&&e.state==='hurt'&&e.wantGuard&&alive){e.wantGuard=false;e.state='guard';e.t=.55;e.riposte=true;e.fa=Math.atan2(dy,dx);e.gb=0;ftext(e.x,e.y-22,'Defende!','#ffb3a0',8);if(!flags.tipGuard){flags.tipGuard=1;toast('Quem só aperta ataque leva o troco. Esquive ou apare o contra-ataque, ou use clava para quebrar a guarda.')}break}if(e.t<=0){e.wantGuard=false;e.state='chase';e.t=e.type==='slime'?rnd(.2,.6):e.type==='frog'?rnd(1.4,2.2):e.type==='saqa'?rnd(1.4,2.2):e.type==='fly'?rnd(1,2):rnd(.5,1)}break;
 }
 if(st0==='chase'&&(e.state==='tele'||e.state==='swingTele')){if(!mayAttack(e)){e.state='chase';e.t=rnd(.3,.7);e.wait=MELEE.has(e.type)?rnd(.6,1.2):0}else lastTele=T}
}
/* chefes */
function updBoss(e,dt){
 e.t-=dt;e.flash=Math.max(0,e.flash-dt);const walk=t=>t>=2;e.posT=(e.posT||0)+dt;if(e.posT>2&&e.pos>0&&!e.broken)e.pos=Math.max(0,e.pos-e.pm*.12*dt);if(e.broken&&e.state!=='stun'){e.broken=false;e.pos=0}
 if(Math.abs(e.kbx)+Math.abs(e.kby)>1){moveEnt(e,e.kbx*dt,e.kby*dt,walk);e.kbx*=1-Math.min(1,dt*9);e.kby*=1-Math.min(1,dt*9)}
 const dx=P.x-e.x,dy=P.y-e.y,dd=hyp(dx,dy)||1,fromHome=hyp(P.x-e.hx,P.y-e.hy),alive=P.state!=='dead'&&!P.boat;
 if(bossPhaseCheck(e))return;const sp=e.phase>=3?1.3:e.phase===2?1.15:1;
 if(!['sleep','return','wake'].includes(e.state)&&(fromHome>260||!alive)){e.state='return';e.z=0;e.tl=0;e.alpha=1;e.ambush=false;if(activeBoss===e)bossBar(null)}
 if(e.state==='sleep'){if(alive&&fromHome<92)wakeBoss(e);return}
 if(e.state==='wake'){if(e.t<=0){e.state='idle';e.t=.6}return}
 if(e.state==='return'){const hx=e.hx-e.x,hy=e.hy-e.y,hd=hyp(hx,hy);if(hd>3)moveEnt(e,hx/hd*50*dt,hy/hd*50*dt,walk);e.hp=Math.min(e.max,e.hp+30*dt);if(hd<4){if(alive&&fromHome<92)wakeBoss(e);else if(fromHome>120||!alive){e.state='sleep';e.phase=1}}return}
 if(e.state==='stun'||e.state==='rec'){if(e.t<=0){e.state='idle';e.t=.5}return}
 BOSS[e.type](e,dt,dx,dy,dd,sp,walk);
}
const BOSS={
golem(e,dt,dx,dy,dd,sp,walk){switch(e.state){
 case'idle':if(dd>34)moveEnt(e,dx/dd*24*sp*dt,dy/dd*24*sp*dt,walk);if(e.t<=0){const r=Math.random();let a=dd>110?(r<.55?'volley':'charge'):dd<64?(r<.65?'slam':'charge'):(r<.4?'slam':r<.7?'volley':'charge');
  if(a==='slam'){e.state='slamTele';e.t=e.tt=.85/sp;e.tx=P.x;e.ty=P.y}else if(a==='volley'){e.state='volleyTele';e.t=.62/sp}else{e.state='chargeTele';e.t=.72/sp;e.dir={x:dx/dd,y:dy/dd}}}break;
 case'slamTele':if(e.t<=0){e.state='slamJump';e.t=.28;e.sx=e.x;e.sy=e.y}break;
 case'slamJump':{const q=1-Math.max(0,e.t)/.28;e.x=lerp(e.sx,e.tx,q);e.y=lerp(e.sy,e.ty,q);e.z=Math.sin(q*Math.PI)*26;if(!walk(tileAt(e.x,e.y))){e.x=e.sx;e.y=e.sy}
  if(e.t<=0){e.z=0;shake=8;rumble(.3,1,.7);sfx('boom');ring(e.x,e.y,'#c9c0a8');if(hyp(P.x-e.x,P.y-e.y)<44)hurtPlayer(24,e.x,e.y,e,{unb:1});
   if(e.phase>=2&&!e.second){e.second=true;e.state='slamTele';e.t=e.tt=.55;e.tx=P.x;e.ty=P.y}else{e.second=false;e.state='stuck';e.t=1.4}}break}
 case'stuck':if(e.t<=0){e.state='idle';e.t=.9/sp}break;
 case'volleyTele':if(e.t<=0){const n=e.phase>=2?5:3,base=Math.atan2(P.y-6-(e.y-16),P.x-e.x);for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.28;projs.push({kind:'rock',x:e.x,y:e.y-16,vx:Math.cos(a)*125,vy:Math.sin(a)*125,r:4,dmg:12,friendly:false,life:3,owner:e})}sfx('chop');e.state='idle';e.t=1.15/sp}break;
 case'chargeTele':if(e.t>.3/sp)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='charge';e.t=.75;e.did=false;sfx('roll')}break;
 case'charge':{const hit=moveEnt(e,e.dir.x*235*sp*dt,e.dir.y*235*sp*dt,walk);if(Math.random()<.6)parts.push({x:e.x,y:e.y,vx:rnd(-20,20),vy:rnd(-20,-5),g:0,life:.4,max:.4,col:'#c9c0a8',s:3});
  if(!e.did&&dd<e.r+P.r+4){if(hurtPlayer(20,e.x,e.y,e))e.did=true;if(e.state!=='charge')break}
  if(hit){e.state='stun';e.t=2;shake=7;rumble(.3,.8,.5);sfx('boom');ftext(e.x,e.y-48,'Atordoado!','#ffd23f',11);burst(e.x+e.dir.x*14,e.y-10,'#fff3b0',12,90);if(hit.shake!==undefined){hit.shake=.4;shaking.add(hit)}break}
  if(e.t<=0){e.state='idle';e.t=.8/sp}break}}},
toad(e,dt,dx,dy,dd,sp,walk){const hop=()=>{e.state='hopTele';e.t=e.tt=.48/sp;e.tx=P.x;e.ty=P.y};switch(e.state){
 case'idle':if(dd>70)moveEnt(e,dx/dd*18*sp*dt,dy/dd*18*sp*dt,walk);if(e.t<=0){const fl=enemies.filter(f=>f.type==='fly'&&!f.dead&&f.summoned).length,r=Math.random();let a;
  if(e.phase>=2&&fl<1&&r<.07)a='summon';else if(dd>140)a=r<.5?'spit':'hop';else if(dd<85)a=r<.55?'tongue':'hop';else a=r<.4?'tongue':r<.7?'spit':'hop';
  if(a==='tongue'){e.state='tongueTele';e.t=.78/sp;e.dir={x:dx/dd,y:dy/dd};e.tl=0;e.tn=e.phase>=2?2:1;sfx('croak')}else if(a==='spit'){e.state='spitTele';e.t=.6/sp;sfx('croak')}else if(a==='hop'){e.hops=3;hop()}else{e.state='summonTele';e.t=.8;sfx('croak')}}break;
 case'tongueTele':if(e.t>.32)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='tongue';e.t=.24;e.tl=0;e.did=false}break;
 case'tongue':{e.tl=Math.min(1,e.tl+dt/.16);const mx=e.x+e.dir.x*10,my=e.y-9+e.dir.y*5,L=135*e.tl,tx=mx+e.dir.x*L,ty=my+e.dir.y*L;
  if(!e.did){const vx=tx-mx,vy=ty-my,q=clamp(((P.x-mx)*vx+(P.y-6-my)*vy)/(vx*vx+vy*vy||1),0,1),cx=mx+vx*q,cy=my+vy*q;if(hyp(P.x-cx,P.y-6-cy)<8){const r=hurtPlayer(16,e.x,e.y,e);if(r)e.did=true;if(r===true){if(e.phase>=3){toadGrab(e);break}P.kbx=-e.dir.x*240;P.kby=-e.dir.y*240}if(e.state!=='tongue')break}}
  if(e.t<=0){if(e.did){e.tl=0;e.tn--;if(e.tn>0){e.state='tongueTele';e.t=.5}else{e.state='rec';e.t=.6}}else{e.state='stuck';e.t=1.4/sp;if(!flags.tipTongue){flags.tipTongue=1;toast('A língua ficou presa: hora do crítico!')}}}break}
 case'stuck':if(e.t<=0){e.tl=0;e.state='idle';e.t=.7/sp}break;
 case'hopTele':if(e.t<=0){e.state='hopJump';e.t=.32;e.sx=e.x;e.sy=e.y}break;
 case'hopJump':{const q=1-Math.max(0,e.t)/.32;e.x=lerp(e.sx,e.tx,q);e.y=lerp(e.sy,e.ty,q);e.z=Math.sin(q*Math.PI)*22;if(!walk(tileAt(e.x,e.y))){e.x=e.sx;e.y=e.sy}
  if(e.t<=0){e.z=0;shake=6;rumble(.2,.8,.5);sfx('splash');ring(e.x,e.y,'#8fb04f');if(hyp(P.x-e.x,P.y-e.y)<32)hurtPlayer(14,e.x,e.y,e,{unb:1});puddles.push({x:e.x,y:e.y,r:22,life:5});e.hops--;if(e.hops>0)hop();else{e.state='stuck';e.t=.9}}break}
 case'spitTele':if(e.t<=0){const n=e.phase>=2?5:3,base=Math.atan2(P.y-6-(e.y-10),P.x-e.x);for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.32,s=rnd(105,135);projs.push({kind:'glob',x:e.x,y:e.y-10,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:4,dmg:10,friendly:false,life:1.3,owner:e,puddle:true})}e.state='idle';e.t=1.1/sp}break;
 case'summonTele':if(e.t<=0){for(let i=0;i<4;i++){const f=spawnEnemy('fly',e.x+rnd(-20,20),e.y-10+rnd(-10,10),{noElite:1});f.summoned=true;f.state='chase'}e.state='idle';e.t=1}break;}},
warden(e,dt,dx,dy,dd,sp,walk){const SW=[.5,.32,.5,.28];switch(e.state){
 case'idle':{const ux=dx/dd,uy=dy/dd,want=dd>62?1:dd<40?-1:0;moveEnt(e,(ux*want-uy*e.sd*.8)*40*sp*dt,(uy*want+ux*e.sd*.8)*40*sp*dt,walk);if(Math.random()<dt*.5)e.sd=-e.sd;
  if(e.t<=0){const r=Math.random(),sk_=enemies.filter(s=>s.type==='skel'&&!s.dead&&s.summoned).length;let a;if(e.phase>=2&&sk_<1&&r<.22)a='summon';else if(dd>110)a=r<.6?'lantern':'vanish';else a=r<.6?'combo':r<.8?'vanish':'lantern';
   if(a==='combo'){e.si=0;e.sn=e.phase>=2?4:3;e.state='swingTele';e.t=SW[0]/sp;e.dir={x:ux,y:uy}}else if(a==='lantern'){e.state='lanternTele';e.t=.6/sp}else if(a==='vanish'){e.state='fade';e.t=.45}else{e.state='summonTele';e.t=.8}}break}
 case'swingTele':if(e.t>.12)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='swing';e.t=.14;e.did=false;e.kbx=e.dir.x*130;e.kby=e.dir.y*130;sfx('swing',1)}break;
 case'swing':if(!e.did&&dd<38&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.15){if(hurtPlayer(e.ambush?18:15,e.x,e.y,e))e.did=true;if(e.state!=='swing')break}
  if(e.t<=0){e.si++;if(!e.ambush&&e.si<e.sn){e.state='swingTele';e.t=SW[e.si]/sp}else{e.ambush=false;e.state='rec';e.t=.8}}break;
 case'lanternTele':if(e.t<=0){const n=e.phase>=2?3:2;for(let i=0;i<n;i++){const a=Math.atan2(dy,dx)+(i-(n-1)/2)*.9;projs.push({kind:'wisp',x:e.x-8,y:e.y-20,vx:Math.cos(a)*85,vy:Math.sin(a)*85,r:4,dmg:12,friendly:false,life:4,owner:e,homing:2})}sfx('charge');e.state='idle';e.t=1.2/sp}break;
 case'fade':e.alpha=Math.max(0,e.t/.45);if(Math.random()<.5)parts.push({x:e.x+rnd(-6,6),y:e.y-rnd(0,24),vx:rnd(-8,8),vy:rnd(-20,-5),g:0,life:.6,max:.6,col:'#3a3050',s:3});
  if(e.t<=0){let ok=false;for(const k of[0,.8,-.8,1.6,-1.6,3.14]){const a=Math.atan2(P.fy,P.fx)+Math.PI+k,x=P.x+Math.cos(a)*28,y=P.y+Math.sin(a)*28;if(walk(tileAt(x,y))){e.x=x;e.y=y;ok=true;break}}e.state='ambushTele';e.t=ok?.42:.2;const q=hyp(P.x-e.x,P.y-e.y)||1;e.dir={x:(P.x-e.x)/q,y:(P.y-e.y)/q};burst(e.x,e.y-12,'#3a3050',14,60)}break;
 case'ambushTele':e.alpha=Math.min(1,1-e.t/.42+.2);if(e.t>.1)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.alpha=1;e.ambush=true;e.si=0;e.sn=1;e.state='swing';e.t=.14;e.did=false;e.kbx=e.dir.x*130;e.kby=e.dir.y*130;sfx('swing',1)}break;
 case'summonTele':if(e.t<=0){for(let i=0;i<2;i++){const a=Math.random()*6.28,s=spawnEnemy('skel',e.x+Math.cos(a)*30,e.y+Math.sin(a)*20,{noElite:1});s.summoned=true;s.state='chase';burst(s.x,s.y-6,'#e8e2cc',10,50,1)}sfx('clank');e.state='idle';e.t=1}break;}}};
function ring(x,y,col){for(let i=0;i<24;i++){const a=i/24*6.283;parts.push({x:x+Math.cos(a)*12,y:y+Math.sin(a)*6,vx:Math.cos(a)*110,vy:Math.sin(a)*60,g:0,life:.45,max:.45,col,s:3})}}

/* ===== coisas do mundo ===== */
function drop(id,x,y,n){for(let i=0;i<n;i++)items.push({id,x:x+rnd(-3,3),y:y+rnd(-3,3),vx:rnd(-45,45),vy:rnd(-30,30),z:2,vz:rnd(50,90),t:0})}
function give(id,n,quiet,d){if(id==='concha'){earn(n);sfx('coin')}else{const l=bagAdd(id,n,d);if(l){dropFull(id,l,d);n-=l;if(n<=0)return}if(!quiet)sfx('pick');if(!flags['got_'+id]){flags['got_'+id]=1;firstGot(id)}}hudDirty=true;if(quiet)return;const ex=texts.find(t=>t.key===id&&t.t<.6);const nm=IT[id].n;if(ex){ex.n+=n;ex.t=0;ex.txt=`+${ex.n} ${nm}`;ex.x=P.x;ex.y=P.y-26}else texts.push({x:P.x,y:P.y-26,txt:`+${n} ${nm}`,col:id==='concha'?'#f6e6d4':'#fff3b0',size:8,t:0,key:id,n})}
function firstGot(id){const L=LEARN.item[id];if(L)setTimeout(()=>learn(L,'Com '+IT[id].n.toLowerCase()+' na mão, você entende o que dá pra fazer.'),500);
 if(id==='ferro'&&!flags.ruteT2)setTimeout(()=>toast('Ferro do brejo! A <b>Rute</b>, no porto, sabe forjar armas de nível 2 com ele.'),1200);
 if((id==='osso'||id==='pedralua')&&!flags.ruteT3&&!flags.got_osso_pl){flags.got_osso_pl=1;setTimeout(()=>toast('Leve osso e pedra-lua até a <b>Rute</b>: dá pra forjar armas de nível 3.'),1200)}}
function burst(x,y,col,n,spd,gr,life,s){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=rnd(spd*.3,spd);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(gr?40:0),g:gr?220:0,life:rnd((life||.4)*.6,life||.4),max:life||.4,col,s:s||(Math.random()<.5?1:2)})}}
function ftext(x,y,txt,col,size){const num=/^[-+]?\d+$/.test(String(txt));texts.push({x,y,txt,col:col||'#fff',size:size||9,t:0,vx:num?rnd(-14,14):0,vy:num?-52:-16,g:num?80:0})}
function toast(msg){const box=$('toasts');for(const o of box.children)if(o.innerHTML===msg)o.remove();const d=document.createElement('div');d.className='toast panel';d.innerHTML=msg;box.appendChild(d);while(box.children.length>2)box.firstChild.remove();setTimeout(()=>d.remove(),3300)}
function areaTitle(n,s){const a=$('area');$('areaN').textContent=n;$('areaS').textContent=s||'';a.classList.remove('on');void a.offsetWidth;a.classList.add('on')}
const hour=()=>(6+dayT*24)%24,isNight=()=>{const h=hour();return h>=19||h<5};
function darkness(){const h=hour();let d;if(h>=19.5||h<4)d=.74;else if(h<6.5)d=.74*(1-(h-4)/2.5);else if(h<17.5)d=0;else d=.74*(h-17.5)/2;return Math.min(.82,d+weather.rain*.12)}
function calcHome(){homeSet=null;for(const b of furn){if(b.type!=='cama')continue;const s=new Set(),q=[b.ty*W+b.tx];s.add(q[0]);let ok=true;
 while(q.length&&ok){const k=q.pop(),x=k%W,y=(k/W)|0;if(Math.abs(x-b.tx)>12||Math.abs(y-b.ty)>12||s.size>260){ok=false;break}for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nk=(y+dy)*W+x+dx;if(s.has(nk))continue;const n=nodeGrid[nk];if(n&&(n.type==='parede'||n.type==='porta'))continue;if(tiles[nk]<=1){ok=false;break}s.add(nk);q.push(nk)}}
 if(ok){homeSet=s;return true}}return false}
function calcComfort(silent){calcRoofs();const enc=calcHome();let best=0;for(const b of furn){if(b.type!=='cama')continue;const cnt={};let s=0;for(const f of furn){if(!ND[f.type].fur)continue;if(hyp(f.x-b.x,f.y-b.y)<=7*TS){cnt[f.type]=(cnt[f.type]||0)+1;if(cnt[f.type]<=2)s+=ND[f.type].fur}}if(enc&&homeSet.has(b.ty*W+b.tx))s+=4;best=Math.max(best,s)}
 const old=comfortLv;comfort=best;comfortLv=best>=10?3:best>=6?2:best>=3?1:0;applyStats();if(P&&comfortLv>old&&!silent)toast(`Sua casa ficou ${['','Aconchegante','Confortável','um Lar'][comfortLv]}!`);hudDirty=true}
function frontTile(){return{tx:Math.floor((P.x+P.fx*13)/TS),ty:Math.floor((P.y-3+P.fy*13)/TS)}}
const FURNX=id=>id==='canteiro'?{crop:null,g:0,wd:-1}:id==='arca'||id==='baugrande'?{}:id==='armadilha'?{fish:0}:id==='covo'?{cat:0}:id==='aquario'?{aq:[]}:id==='defumador'?{cook:0,ready:0,at:0}:null;
function placeFurn(type,tx,ty,ex){const old=nodeGrid[ty*W+tx];if(old)removeNode(old);const n=addNode(type,tx,ty,0,ex);furn.push(n);return n}
function curList(){return(P&&P.build?BUILDH:HOT).filter(id=>(inv[id]||0)>0)}
function curSel(){const l=curList();if(!l.length)return null;if(!l.includes(selId))selId=l[0];return selId}
function cycle(d){const l=curList();if(!l.length)return;let i=l.indexOf(curSel());i=(i+d+l.length)%l.length;selId=l[i];hudDirty=true;sfx('blip')}
function eat(id){const it=IT[id];const[f0,h0,b]=it.eat,cm=1+.04*(sk('culinaria')-1),f=Math.round(f0*cm),h=h0>0?Math.round(h0*cm):h0;
 if(P.fome>=99&&(h<=0||P.hp>=P.maxHp)&&!b){toast('Você está satisfeito');sfx('deny');return}inv[id]--;P.fome=Math.min(100,P.fome+f);P.hp=clamp(P.hp+h,1,P.maxHp);sfx('eat');
 if(b){buffs[b]=BUFF[b].t*(sk('culinaria')>=5?1.5:1);toast(`<b style="color:${BUFF[b].c}">${BUFF[b].n}</b>: ${BUFF[b].d}`)}
 ftext(P.x,P.y-26,h<0?'Argh, carne crua...':(f?`+${f} fome`:'')+(h>0?` +${h} vida`:''),h<0?'#ffb3a0':'#b6f59a',8);burst(P.x,P.y-10,'#fff3b0',5,30);hudDirty=true}
function useSel(){const id=curSel();if(!id){sfx('deny');return}const it=IT[id];
 if(it.eat){eat(id);return}
 if(!it.place)return;if(P.boat){sfx('deny');return}const{tx,ty}=frontTile();if(!canPlace(id,tx,ty)){sfx('deny');ftext(P.x,P.y-24,id==='jangada'?'A jangada vai na água':(id==='covo'||id==='armadilha')?'Vai na água rasa':islT[ty*W+tx]===4?(flags.lot?'Só dentro do seu lote':'Compre um lote com a Iara'):!buildOk(id,tx,ty)?buildMsg(id):'Não cabe aí','#ffb3a0',8);return}inv[id]--;
 if(id==='jangada'){raft={x:tx*TS+8,y:ty*TS+10};flags.raftPlaced=1;sfx('splash');burst(raft.x,raft.y,'#cdeef6',12,50);toast(`Jangada na água! Chegue perto e aperte ${g('act')} para embarcar`);save();hudDirty=true;return}
 if(id==='piso'){floorG[ty*W+tx]=1;sfx('place');burst(tx*TS+8,ty*TS+10,'#c08a50',6,30,1);hudDirty=true;return}
 if(id==='galinha'){animals.push({type:'galinha',x:tx*TS+8,y:ty*TS+10,hx:tx*TS+8,hy:ty*TS+10,r:3,t:0,st:'walk',vx:0,vy:0,f:1});sfx('hen');toast('A galinha bota um ovo por dia perto de onde você a soltou');hudDirty=true;save();return}
 const n=placeFurn(IT[id].node||id,tx,ty,Object.assign(FURNX(id)||{},IT[id].node?{it:id,v:IT[id].nv}:{}));sfx(id==='porta'?'door':'place');if(stats)stats.built++;onBuilt(id,n);
 if(id==='acamp'){toast('Acampamento montado: descanse, renasça e viaje daqui.');}if(id==='armadilha')toast('A armadilha pesca sozinha ao longo do dia.');if(id==='arca')toast('Baú pronto: guarde o que não precisa carregar.');if(id==='covo')toast('O covo pega camarão e siri ao longo do dia.');if(id==='aquario')toast('Aquário pronto: interaja para soltar peixes nele.');burst(n.x,n.y-4,'#e9e2cf',8,40,1);if(id==='cama'&&!known.jangada)setTimeout(()=>learnEv('wreck','Com um lugar pra voltar, você lembra das tábuas do avião: dá pra fazer uma jangada.'),1400);if(id==='cama'){spawnPoint={x:n.x,y:n.y+14};toast('Cama pronta: este é seu ponto de renascimento')}
 if(id==='parede'||id==='porta'||id==='cama'){const was=!!homeSet;calcComfort();if(!was&&homeSet)toast('Casa fechada! +4 de conforto, e as criaturas não entram')}else calcComfort();save();hudDirty=true}
function grabThing(){if(P.boat)return;if(raft&&hyp(raft.x-P.x,raft.y-P.y)<26){raft=null;give('jangada',1);save();return}
 for(let i=0;i<animals.length;i++){const a=animals[i];if(hyp(a.x-P.x-P.fx*9,a.y-P.y-P.fy*9)<14){animals.splice(i,1);give('galinha',1);save();return}}
 const{tx,ty}=frontTile(),k=ty*W+tx,n=nodeGrid[k];if(n&&(ND[n.type].fur||ND[n.type].build)){if(n.type==='canteiro'&&n.crop){toast('Colha ou espere o canteiro esvaziar');return}if(n.type==='defumador'&&n.cook){toast('Espere o defumador terminar');return}if((n.type==='arca'||n.type==='baugrande'||n.type==='torre'||n.type==='bautr')&&n.grid)for(const it of n.grid.items.splice(0))give(it.id,it.n,true,Object.keys(it.d).length?it.d:undefined);if(n.type==='aquario'&&n.aq)for(const f of n.aq)give(f,1,true);if(n.type==='covo'&&n.cat)NACT.covo(n);if(n.type==='armadilha'&&n.fish)collectTrap(n);removeNode(n);furn.splice(furn.indexOf(n),1);give(n.it||n.type,1);if(n.type==='bandeira')onUnflag(n);calcComfort();save();return}
 if(floorG[k]){floorG[k]=0;give('piso',1);save()}}
function landSpot(){for(const r of[14,20,27])for(let k=0;k<12;k++){const a=Math.atan2(P.fy,P.fx)+(k%2?1:-1)*Math.ceil(k/2)*.5,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=tileAt(x,y);if(t>=2&&t!==7){const n=nodeGrid[Math.floor(y/TS)*W+Math.floor(x/TS)];if(!n||n.gone||!ND[n.type].solid)return{x,y}}}return null}
const nearRaft=()=>raft&&!P.boat&&hyp(raft.x-P.x,raft.y-P.y)<26;
function board(){P.boat=true;P.x=raft.x;P.y=raft.y;P.state='idle';P.lock=null;sfx('splash');burst(P.x,P.y,'#cdeef6',10,40);if(!flags.tipBoat){flags.tipBoat=1;toast(`Navegue com ${lastInput==='pad'?'o analógico':'WASD'}. Perto da terra, ${g('act')} desembarca.`)}}
function disembark(){const s=landSpot();if(!s){sfx('deny');ftext(P.x,P.y-22,'Chegue mais perto da terra','#cfe3e8',8);return}P.boat=false;raft.x=P.x;raft.y=P.y;P.x=s.x;P.y=s.y;sfx('splash');save()}
const seedList=()=>['sem_milho','sem_abobora','sem_mandioca'].filter(s=>inv[s]>0);
function nodeLabel(n){const d0=ND[n.type];if(NLAB[n.type])return NLAB[n.type](n);if(n.type==='bush')return n.empty?null:d0.act;if(n.type==='bau')return!n.open?'Abrir baú':n.grid&&n.grid.items.length?'Ver baú':null;
 if(n.type==='canteiro'){if(!n.crop)return seedList().length?'Plantar '+IT[selSeed()].n.toLowerCase():'Plantar (precisa de sementes)';if(n.g>=1)return'Colher '+CROP[n.crop].n.toLowerCase();if(n.wd<day&&weather.rain<.5)return'Regar';return null}
 if(n.type==='acamp')return'Acampamento';if(n.type==='arca')return'Abrir baú';
 if(n.type==='armadilha')return n.fish?`Recolher peixes (${n.fish})`:'Armadilha (vazia)';
 if(n.type==='defumador')return n.ready?`Pegar peixe defumado (${n.cook})`:n.cook?'Defumando...':'Defumar peixes';
 if(n.type==='fogacamp')return null;return d0.act||null}
function collectTrap(n){const k=n.fish||0;for(let i=0;i<k;i++){const id=pickFish(envAt(n.x,n.y),1,0);give(id,1);xp('pesca',3)}if(stats)stats.fish+=k;n.fish=0;if(k){sfx('splash');burst(n.x,n.y-6,'#cdeef6',8,40)}}
function selSeed(){const s=seedList();return s.includes(selId)?selId:s[0]}
function findInteract(){
 if(P.boat)return landSpot()?{k:'land',l:'Desembarcar'}:hasRod()&&waterAhead()?{k:'fish',l:landNear(P.x,P.y,6)?'Pescar da jangada':'Pescar em mar aberto'}:null;
 if(nearRaft())return{k:'raft',l:'Embarcar'};
 const fx=P.x+P.fx*9,fy=P.y-3+P.fy*9;
 for(const n of npcs){if(hyp(n.x-fx,n.y-4-fy)<20)return{k:'npc',n,l:n.vill?'Conversar com '+n.name:'Falar com '+n.name}}
 for(const a of animals)if(hyp(a.x-fx,a.y-fy)<13)return{k:'pet',a,l:'Fazer carinho na galinha'};
 for(const c of critters)if(c.type==='capy'&&hyp(c.x-fx,c.y-4-fy)<15)return{k:'capy',c,l:'Fazer carinho na capivara'};
 let bn=null,bd=19;nodesNear(fx,fy,1,n=>{if(!nodeLabel(n))return;const d=hyp(n.x-fx,n.y-4-fy)-(n.type==='wreck'?12:n.type==='rede'?6:n.type==='armadilha'?8:n.type==='acamp'?6:0);if(d<bd){bd=d;bn=n}});if(bn)return{k:'node',n:bn,l:nodeLabel(bn)};
 if(hasRod()&&waterAhead())return{k:'fish',l:'Pescar'};
 return null}
function interactWith(it){
 if(it.k==='land')return disembark();if(it.k==='raft')return board();if(it.k==='npc')return npcTalk(it.n);if(it.k==='fish')return startFish();
 if(it.k==='pet'){sfx('hen');burst(it.a.x,it.a.y-8,'#ff8aa8',4,20);ftext(it.a.x,it.a.y-14,'♥','#ff8aa8',10);return}
 if(it.k==='capy'){sfx('heart');burst(it.c.x,it.c.y-10,'#ff8aa8',5,20);ftext(it.c.x,it.c.y-18,'♥','#ff8aa8',11);it.c.st='sit';it.c.t=6;if(!flags.capy){flags.capy=1;toast('A capivara aprova.')}return}
 const n=it.n;
 if(NACT[n.type]){NACT[n.type](n);return}
 if(n.type==='bush'){const k=ri(1,2)*(sk('coleta')>=10?2:1);n.empty=true;n.regrowAt=T+ND.bush.regrow;give('baga',k);xp('coleta',2);n.shake=.2;shaking.add(n);burst(n.x,n.y-6,'#d8345f',5,40,1);if(Math.random()<.1+(sk('coleta')>=5?.1:0))give(pick(['sem_milho','sem_abobora','sem_mandioca']),1)}
 else if(n.type==='pebble'){n.gone=true;n.regrowAt=T+ND.pebble.regrow;give('pedra',1);xp('coleta',1)}
 else if(n.type==='mushroom'){n.gone=true;n.regrowAt=T+ND.mushroom.regrow;give('cogumelo',ri(1,2));xp('coleta',2)}
 else if(n.type==='fogueira')openScr('cook');
 else if(n.type==='cama')dialog('Sua cama','Dormir só a partir das 18h. Dormir em casa deixa você <b>bem descansado</b>: mais vida e fôlego no dia seguinte.',[{t:'Dormir',f:()=>sleepAt(n)},{t:'Viajar para...',f:()=>openScr('travel')},{t:'Sair'}]);
 else if(n.type==='rede')sleepAt(n);
 else if(n.type==='acamp')dialog('Acampamento','A fogueira estala. Daqui você pode descansar ou seguir para outro lugar que já conhece.',[{t:'Descansar',f:()=>restAt(n)},{t:'Cozinhar',f:()=>openScr('cook')},{t:'Viajar para...',f:()=>openScr('travel')},{t:'Sair'}]);
 else if(n.type==='arca')openScr('chest',{node:n});
 else if(n.type==='armadilha'){if(n.fish)collectTrap(n);else toast('A armadilha pesca sozinha ao longo do dia. Volte mais tarde.')}
 else if(n.type==='defumador'){if(n.ready){give('defumado',n.cook);n.cook=0;n.ready=0;sfx('craft')}else if(n.cook)toast('Ainda defumando. Fica pronto em umas 3 horas.');else{const k=Math.min(6,fishCount());if(!k){toast('Traga peixes crus para defumar');sfx('deny');return}takeNeed({peixe:k});n.cook=k;n.ready=0;n.at=absH()+3;sfx('place');toast(`${k} peixe${k>1?'s':''} no defumador. Fica pronto em umas 3 horas.`);hudDirty=true}save()}
 else if(n.type==='descanso')restAt(n);
 else if(n.type==='mirante')startContemplate(n);
 else if(n.type==='bilhete'){const L=LORE[n.lore];readN[key(n)]=1;sfx('page');dialog(L[0],L[1])}
 else if(n.type==='placa'){sfx('page');const I=ISLB[n.isl];dialog(I.n,n.isl===4?'Porto Remendo. Quem naufraga, fica. Lojas, comida, contratos e uma rede pra descansar.':'A trilha leva ao interior da ilha. Quanto mais fundo, mais perigoso. Uma fogueira de descanso espera antes do covil.')}
 else if(n.type==='bau'){if(n.open){if(n.grid&&n.grid.items.length)openScr('chest',{node:n});return}n.open=true;opened[key(n)]=1;sfx('chest');const tier=n.tier||1,c=ri(6,12)*Math.ceil(tier);drop('concha',n.x,n.y-6,Math.min(12,Math.round(c/3)));earn(c-Math.min(12,Math.round(c/3)));const pool=LEARN.proj[Math.min(3,Math.floor(tier))]||[],pj=pool.find(r=>!known[r]);if(pj)setTimeout(()=>learn([pj],'Projeto encontrado no baú'),700);const loot=tier<2?[['couro',2],['flecha',4],['pocao',1]]:tier<3?[['ferro',3],['isca',4],['pocao',1]]:[['pedralua',2],['osso',4],['pocao',2]];const g=contGrid(n);for(const[id,q]of loot){const l=gAdd(g,id,q);if(l)drop(id,n.x,n.y-6,l)}chestWeapon(n,g);burst(n.x,n.y-8,'#ffd23f',14,60);toast(`Baú aberto: ${c} conchas`);hudDirty=true;save();setTimeout(()=>{if(state==='play')openScr('chest',{node:n})},350)}
 else if(n.type==='quadro'){if(!contracts.length)for(let i=0;i<3;i++)contracts.push(genContract());openScr('board')}
 else if(n.type==='canteiro'){if(!n.crop){const s=selSeed();if(!s){toast('Compre sementes com o Bento ou procure nos arbustos');sfx('deny');return}inv[s]--;n.crop=IT[s].seed;n.g=0;n.wd=day;sfx('place');xp('agricultura',3);burst(n.x,n.y-4,'#7a5a3a',6,30,1);toast(`${CROP[n.crop].n} plantado. Regue uma vez por dia.`);hudDirty=true}
  else if(n.g>=1){const q=ri(2,3)+(sk('agricultura')>=5?1:0);give(n.crop,q);if(Math.random()<.5)give('sem_'+n.crop,1);xp('agricultura',8);n.crop=null;n.g=0;burst(n.x,n.y-8,'#ffd23f',8,40,1)}
  else{n.wd=sk('agricultura')>=10?day+1:day;sfx('splash');for(let i=0;i<8;i++)parts.push({x:n.x+rnd(-6,6),y:n.y-14,vx:0,vy:rnd(20,40),g:200,life:.4,max:.4,col:'#9fd3e6',s:1});xp('agricultura',1)}save()}
 else if(n.type==='wreck'){const first=!flags.wreck;flags.wreck=true;if(first){give('baga',3);if(!eq.moch){const l=bagAdd('trouxa',1);if(l)dropFull('trouxa',l);toast(`Você achou uma trouxa velha nos destroços. Cabe mais coisa agora: veja no ${g('bag')}.`)}}const fc=!flags.raftPlaced;known.jangada=1;dialog('Destroços do Garça','O que sobrou do hidroavião. O rádio chia e ninguém responde. Ao redor, só mar.'+(first?' Numa caixa amassada você acha algumas bagas.':'')+(fc?`<br><br>Olhando as tábuas e as cordas do flutuador, você entende: dá pra amarrar uma <b>jangada</b>. Ela está no menu ${g('bag')}, aba Fabricar: 14 madeiras e 8 fibras.`:''))}
 else if(n.type==='totem'){const i=n.isl,L=TL[i];if(flags['totem'+i]){dialog(L.t,L.l);return}
  if(inv.fragmento){inv.fragmento--;flags['totem'+i]=true;applyStats();P.hp=P.maxHp;P.sta=P.maxSta;sfx('craft');sfx('boom');shake=6;burst(n.x,n.y-16,'#6ff3ff',30,90,0,.8);hudDirty=true;save();dialog(L.t+' desperta',`<b style="color:var(--cyan)">${L.b}</b><br><br>${L.l}`)}
  else dialog(L.t,'Um totem coberto de símbolos. No centro, um encaixe vazio brilha fraco, como se esperasse uma peça.<br><br>O guardião desta ilha carrega o que falta.')}
}
function restAt(n){P.hp=P.maxHp;P.sta=P.maxSta;spawnPoint={x:n.x,y:n.y+16};burst(n.x,n.y-10,'#ffb340',14,50,1);sfx('bell');const h=hour();if(n.type==='acamp'&&(h>=18||h<5)){sleepAt(n,true);return}toast('Você descansou. Este lugar agora é seu ponto de renascimento.');save()}
function sleepAt(bed,camp){spawnPoint={x:bed.x,y:bed.y+14};const h=hour();if(!(h>=18||h<5)){toast(bed.type==='rede'?'Ponto de renascimento definido. A rede custa 10 conchas por noite, a partir das 18h.':'Ponto de renascimento definido. Dá pra dormir a partir das 18h.');save();return}
 if(bed.type==='rede'){if(coins<10){toast('A pousada cobra 10 conchas pela noite na rede');sfx('deny');return}spend(10)}
 const f=$('fade');f.classList.add('on');state='fade';setTimeout(()=>{dayT=0;if(islT[bed.ty*W+bed.tx]===flags.base)defRest();if(bed.type==='cama'){buffs.descansado=DAY*10/24*(1+.25*comfortLv)}applyStats();P.hp=P.maxHp;P.fome=Math.max(5,P.fome-18);enemies=enemies.filter(e=>e.type!=='shade'&&!e.raid);P.x=spawnPoint.x;P.y=spawnPoint.y;newDay();refillGroups(true);save();setTimeout(()=>{f.classList.remove('on');state='play';toast(bed.type==='cama'?`Bom dia! <b style="color:${BUFF.descansado.c}">Bem descansado</b>: mais vida e fôlego até a noite.`:'Bom dia! Vida recuperada.')},500)},700)}
function travelTo(d){const f=$('fade');f.classList.add('on');state='fade';setTimeout(()=>{P.x=d.x;P.y=d.y;P.boat=false;P.lock=null;P.state='idle';cam.x=P.x;cam.y=P.y;
 if(raft){let best=null,bd=1e9;const tx=Math.floor(d.x/TS),ty=Math.floor(d.y/TS);for(let r=1;r<14&&!best;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const k=(ty+j)*W+tx+i;if(tiles[k]===0||tiles[k]===1){const q=hyp(i,j);if(q<bd){bd=q;best=[tx+i,ty+j]}}}if(best)raft={x:best[0]*TS+8,y:best[1]*TS+10}}
 dayT+=1.5/24;if(dayT>=1){dayT-=1;newDay()}enemies=enemies.filter(e=>e.type!=='shade'&&!e.raid);explore();save();setTimeout(()=>{f.classList.remove('on');state='play';areaTitle(d.n,'')},400)},600)}
function respawn(){const s=spawnPoint;P.x=s.x;P.y=s.y;P.state='idle';P.boat=false;P.hp=Math.round(P.maxHp*.6);P.fome=Math.max(P.fome,45);P.sta=P.maxSta;P.inv=1.5;P.lock=null;
 enemies=enemies.filter(e=>EN[e.type].boss||(!e.raid&&e.type!=='shade'));for(const e of enemies){if(EN[e.type].boss&&e.state!=='sleep')e.state='return';else if(e.grp&&e.state!=='idle'){e.state='return'}}projs=[];puddles=[];bossBar(null);$('dead').hidden=true;state='play';cam.x=P.x;cam.y=P.y;save()}
function explore(){const R=P.boat?12:9,tx=Math.floor(P.x/TS),ty=Math.floor(P.y/TS),mc=mapCv.getContext('2d');for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){if(i*i+j*j>R*R)continue;const x=tx+i,y=ty+j;if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(explored[k])continue;explored[k]=1;paintTile(mc,x,y)}}
function paintTile(mc,x,y){const k=y*W+x,n=nodeGrid[k];mc.fillStyle=n&&ND[n.type].mc?ND[n.type].mc:MAPCOL[tiles[k]];mc.fillRect(x,y,1,1)}
const isExp=(x,y)=>{const tx=Math.floor(x/TS),ty=Math.floor(y/TS);return tx>=0&&ty>=0&&tx<W&&ty<H&&explored[ty*W+tx]};

/* ===== pesca ===== */

/* ===== fauna, galinhas, vila ===== */
const CRIT={bird:{bio:['verde','porto'],tiles:[3,4,9],day:1,max:4},gull:{tiles:[2],day:1,max:3},capy:{bio:['verde','brejo'],tiles:[3,6,2],max:2},butterfly:{bio:['verde','porto'],tiles:[3,4],day:1,max:3},firefly:{bio:['verde','brejo','porto'],tiles:[3,4,6,7,9],night:1,max:9},fish:{tiles:[1,7],max:4}};
function updCritters(dt){
 if((tick.crit-=dt)<=0){tick.crit=.8;critters=critters.filter(c=>!c.gone&&hyp(c.x-P.x,c.y-P.y)<380);const il=islAt(P.x,P.y),bio=il?ISLB[il].bio:'mar',night=isNight();
  for(const k in CRIT){const d=CRIT[k];if(d.bio&&!d.bio.includes(bio))continue;if(d.day&&night)continue;if(d.night&&!night)continue;if(critters.filter(c=>c.type===k).length>=d.max)continue;
   for(let tr=0;tr<6;tr++){const a=Math.random()*6.28,r=rnd(90,230),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,t=tileAt(x,y);if(!d.tiles.includes(t))continue;if(k==='capy'&&zoneAt(x,y)>=2)continue;critters.push({type:k,x,y,vx:0,vy:0,t:rnd(0,3),st:'idle',z:0,a:1,ph:Math.random()*6,f:1,hop:0});break}}}
 for(const c of critters){c.t-=dt;
  if(c.type==='bird'||c.type==='gull'){if(c.st==='fly'){c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=40*dt;c.a-=dt*.7;if(c.a<=0)c.gone=true}else{if(hyp(P.x-c.x,P.y-c.y)<(P.boat?20:42)){c.st='fly';const a=Math.atan2(c.y-P.y,c.x-P.x);c.vx=Math.cos(a)*70;c.vy=Math.sin(a)*40-30;c.f=Math.sign(c.vx)||1;if(c.type==='gull'&&Math.random()<.5)sfx('gull')}else if(c.t<=0){c.t=rnd(.4,1.6);c.hop=.15;const a=Math.random()*6.28;c.vx=Math.cos(a)*14;c.vy=Math.sin(a)*14;c.f=Math.sign(c.vx)||1}if(c.hop>0){c.hop-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt}}}
  else if(c.type==='capy'){if(c.t<=0){c.t=rnd(2,6);c.st=Math.random()<.45?'sit':'walk';const a=Math.random()*6.28;c.vx=Math.cos(a)*8;c.vy=Math.sin(a)*8}if(c.st==='walk'){const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;if(tileAt(nx,ny)>=1){c.x=nx;c.y=ny}if(c.vx)c.f=Math.sign(c.vx)}}
  else if(c.type==='butterfly'){c.ph+=dt*3;c.x+=Math.cos(c.ph*.7)*14*dt;c.y+=Math.sin(c.ph)*10*dt}
  else if(c.type==='firefly'){c.ph+=dt;c.x+=Math.cos(c.ph*.9+c.t)*8*dt;c.y+=Math.sin(c.ph*1.3)*6*dt;if(!isNight())c.gone=true}
  else if(c.type==='fish'){if(c.t<=0){c.t=rnd(1.5,4);const a=Math.random()*6.28;c.vx=Math.cos(a)*10;c.vy=Math.sin(a)*10}const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt,t=tileAt(nx,ny);if(t===1||t===7){c.x=nx;c.y=ny}else{c.vx*=-1;c.vy*=-1}}}}
function updAnimals(dt){for(const a of animals){a.t-=dt;if(a.t<=0){a.t=rnd(1,3);a.st=Math.random()<.4?'peck':'walk';const ang=Math.random()*6.28;a.vx=Math.cos(ang)*12;a.vy=Math.sin(ang)*12;if(hyp(a.x-a.hx,a.y-a.hy)>48){const k=Math.atan2(a.hy-a.y,a.hx-a.x);a.vx=Math.cos(k)*12;a.vy=Math.sin(k)*12}if(Math.random()<.12&&hyp(P.x-a.x,P.y-a.y)<120)sfx('hen')}if(a.st==='walk'){moveEnt(a,a.vx*dt,a.vy*dt,t=>t>=2);if(a.vx)a.f=Math.sign(a.vx)}}}

/* ===== contratos ===== */
const CBY={1:['slime','boar','crab','hermit'],2:['frog','fly','hermit','saq'],3:['skel','hermit','saqa']};
const PL={slime:'Gosmas',crab:'Caranguejos',boar:'Javalis',hermit:'Ermitões',frog:'Sapos-cuspe',fly:'Mutucas',skel:'Ossudos',saq:'Saqueadores',saqa:'Atiradoras',shade:'Sombras'};
function genContract(){const av=[1].concat(flags.seen2?[2]:[],flags.seen3?[3]:[],flags.seen5?[5]:[],flags.seen6?[6]:[]),r=Math.random();
 if(r<.4){const ty=pick(CBY[pick(av)]),n=ty==='fly'?ri(6,10):ri(3,6);return{k:'caca',ty,n,prog:0,rw:Math.round(EN[ty].hp*.45*n/(ty==='fly'?1.5:1))+10}}
 if(r<.72){const pool=[['madeira',20],['pedra',15],['fibra',15],['couro',4],['casco',3],['assada',4],['milho',5],['abobora',3],['ovo',4]].concat(flags.seen2?[['ferro',5]]:[],flags.seen3?[['osso',6],['pedralua',2]]:[],flags.seen5?[['nacar',3]]:[],flags.seen6?[['obsidiana',3]]:[]);const[id,n]=pick(pool);return{k:'entrega',id,n,prog:0,rw:Math.round((IT[id].v||1)*n*2.2)+12}}
 if(r<.88){const id=pick(['lambari','tainha','tilapia','traira','robalo'].concat(flags.seen5?['pampo','baiacu','papagaio']:[],flags.got_sardinha?['sardinha','cavala']:[]));return{k:'pesca',id,n:1,prog:0,rw:IT[id].v*4+15}}
 return{k:'elite',n:1,prog:0,rw:70}}
function ctext(c){return c.k==='caca'?`Derrote ${c.n} ${PL[c.ty]}`:c.k==='entrega'?`Entregue ${c.n} × ${IT[c.id].n}`:c.k==='pesca'?`Pesque: ${IT[c.id].n}`:'Derrote um inimigo elite (com coroa)'}
function cprog(c){return c.k==='entrega'?Math.min(c.n,inv[c.id]||0):c.prog}

/* ===== dia, clima, ataques ===== */
function rollWeather(){if(Math.random()<.32){const s=rnd(8,19);weather.from=s;weather.to=s+rnd(1.2,3)}else{weather.from=weather.to=-1}}
function newDay(){day++;rollWeather();cityDay();for(const a of animals)drop('ovo',a.x+rnd(-6,6),a.y+rnd(-4,4),1);contracts=contracts.map(c=>c.claimed?genContract():c);for(const k in flags)if(k.startsWith('raid'))delete flags[k]}
function hourTick(h){for(const n of furn){if(n.type==='armadilha'&&(n.fish||0)<3&&Math.random()<.3)n.fish=(n.fish||0)+1;if(n.type==='defumador'&&n.cook&&!n.ready&&absH()>=n.at){n.ready=1}}
 for(const n of furn)if(n.type==='canteiro'&&n.crop&&n.g<1&&(n.wd>=day||weather.rain>.5)){n.g=Math.min(1,n.g+1/CROP[n.crop].h*(1+.03*(sk('agricultura')-1)));if(n.g>.995)n.g=1;if(n.g>=1&&!n.ready){n.ready=1}}
 cityHour(Math.floor(h));if(Math.floor(h)===20)checkRaid();if(Math.floor(h)===6)refillGroups(false)}
function checkRaid(){if(!settings.raids||P.boat)return;const bed=furn.find(f=>f.type==='cama');if(!bed||islAt(bed.x,bed.y)===4||day<4||day%3!==1||flags['raid'+day])return;if(hyp(P.x-bed.x,P.y-bed.y)>320)return;flags['raid'+day]=1;
 const bi=islAt(bed.x,bed.y);for(let k=0;k<3;k++){let x=0,y=0,ok=false;for(let t=0;t<24&&!ok;t++){const a=Math.random()*6.283,r=rnd(170,260);x=bed.x+Math.cos(a)*r;y=bed.y+Math.sin(a)*r;const tt=tileAt(x,y);ok=tt>=2&&tt!==7&&islAt(x,y)===bi&&!(homeSet&&homeSet.has(Math.floor(y/TS)*W+Math.floor(x/TS)))}if(!ok)continue;const e=spawnEnemy(k===2?'saqa':'saq',x,y,{noElite:1});e.raid=true;e.state='alert';e.t=.5}
 toast('Tochas se aproximam da sua casa...');sfx('bell')}
