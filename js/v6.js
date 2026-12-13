'use strict';
/* ===== Ilhéu v0.6 · combate e chefes: guia, fogueiras, Fúria, investida, fases, bênçãos ===== */

/* ----- cozinhar em qualquer fogo ----- */
const campClear=n=>!enemies.some(e=>!e.dead&&(e.type==='saq'||e.type==='saqa'||e.type==='saql'||e.type==='saqf')&&hyp(e.x-n.x,e.y-n.y)<170);
Object.assign(NLAB,{fogacamp:n=>campClear(n)?'Cozinhar na fogueira':null,panela:()=>'Cozinhar na panela',brasa:()=>'Cozinhar na brasa',descanso:()=>'Fogueira de descanso'});
Object.assign(NACT,{fogacamp(n){if(!campClear(n)){toast('Ainda tem saqueadores por perto');return}openScr('cook')},panela(){openScr('cook')},brasa(){if(!flags.tipBrasa){flags.tipBrasa=1;toast('A brasa vulcânica cozinha tão bem quanto qualquer fogueira.')}openScr('cook')},
 descanso(n){dialog('Fogueira de descanso','O fogo ainda pega. Dá pra descansar um pouco ou preparar comida.',[{t:'Descansar',f:()=>restAt(n)},{t:'Cozinhar',f:()=>openScr('cook')},{t:'Sair'}])}});

/* ----- seta-guia do objetivo ----- */
let guide=null,guideT=0,guideA=null,blessW=0;
function goalInfo(a){const A=goalTarget(a);if(!A)return null;let isl=islAt(A.x,A.y),lab='';
 if(a==='porto'){isl=4;lab='Porto Remendo'}else if(a==='lot'){isl=4;lab='Seu lote'}else if(typeof a==='string'&&a.startsWith('cove')){isl=+a.slice(4);lab=ISLB[isl].n}
 else if(typeof a==='number'){isl=a;if(flags['boss'+a]){const t=TOTEMS.find(t=>t.isl===a);if(t)return{x:t.x,y:t.y+12,isl:a,lab:'Totem',trail:a}}lab='Covil: '+EN[BOSST[a]].n;return{x:A.hx||A.x,y:(A.hy||A.y)+14,isl:a,lab,trail:a}}
 return{x:A.x,y:A.y,isl,lab}}
function coastToward(tx,ty){let best=null,bd=1e9;const cx=Math.floor(P.x/TS),cy=Math.floor(P.y/TS);for(let j=-30;j<=30;j+=2)for(let i=-30;i<=30;i+=2){const k=(cy+j)*W+cx+i;if(k<0||k>=tiles.length||tiles[k]>1)continue;const x=(cx+i)*TS+8,y=(cy+j)*TS+8,d=hyp(x-P.x,y-P.y)+hyp(tx-x,ty-y)*.35;if(d<bd){bd=d;best={x,y}}}return best}
function trailStep(id){const tr=TRAILS[id];if(!tr)return null;const s=tr.s,px_=P.x/TS,py_=P.y/TS;let bi=0,bd=1e9;for(let i=0;i<s.length;i++){const d=hyp(s[i][0]-px_,s[i][1]-py_);if(d<bd){bd=d;bi=i}}
 if(bd>14)return{x:s[bi][0]*TS+8,y:s[bi][1]*TS+8,lab:'Trilha'};const j=Math.min(s.length-1,bi+Math.max(4,Math.round(s.length*.06)));return j>=s.length-2?null:{x:s[j][0]*TS+8,y:s[j][1]*TS+8,lab:null}}
function calcGuide(){if(!P||goalIdx<0||!GOALS[goalIdx]||GOALS[goalIdx].a===undefined)return null;const G=goalInfo(GOALS[goalIdx].a);if(!G)return null;const here=P.boat?0:islAt(P.x,P.y);
 if(!P.boat&&here!==G.isl){if(raft&&hyp(raft.x-P.x,raft.y-P.y)<2600)return{x:raft.x,y:raft.y,lab:'Jangada',fin:G};const c=coastToward(G.x,G.y);return c?{x:c.x,y:c.y,lab:inv.jangada>0?'Mar · coloque a jangada':'Mar',fin:G}:{...G,fin:G}}
 if(P.boat&&G.isl&&G.isl!==here){const tr=TRAILS[G.isl],arr=G.isl===4?VIL.dock:tr?{x:tr.cove.x*TS+8,y:tr.cove.y*TS+8}:null;if(arr&&hyp(arr.x-P.x,arr.y-P.y)>60)return{x:arr.x,y:arr.y,lab:ISLB[G.isl].n,fin:G}}
 if(G.trail&&hyp(G.x-P.x,G.y-P.y)>170){const st=trailStep(G.trail);if(st)return{x:st.x,y:st.y,lab:st.lab||G.lab,fin:G}}return{x:G.x,y:G.y,lab:G.lab,fin:G}}
function drawGuide(L,Tp,Sz,S){if(!settings.guia||!P||state!=='play'||activeBoss||contemplate)return;if((guideT-=1/60)<=0||!guide){guideT=.25;guide=calcGuide()}if(!guide)return;const g_=guide,gx=(g_.x-L)*Sz,gy=(g_.y-Tp)*Sz,m=48*Math.min(2,S/2),fin=g_.fin||g_,dist=Math.round(hyp(fin.x-P.x,fin.y-P.y)/TS);
 const lab=(g_.lab||'')+(dist>3?` · ${dist} m`:''),on=gx>m&&gy>m&&gx<cv.width-m&&gy<cv.height-m;ctx.save();ctx.font=`bold ${Math.round(5*S)}px "Pixelify Sans",monospace`;ctx.textAlign='center';
 const txt=(t,x,y)=>{ctx.lineWidth=S*1.6;ctx.strokeStyle='rgba(20,12,0,.85)';ctx.strokeText(t,x,y);ctx.fillStyle='#ffe58a';ctx.fillText(t,x,y)};
 if(on){if(hyp(g_.x-P.x,g_.y-P.y)<26){ctx.restore();return}const pu=1+Math.sin(T*5)*.15;ctx.strokeStyle='rgba(255,210,63,.85)';ctx.lineWidth=S*1.2;ctx.beginPath();ctx.ellipse(gx,gy,9*S*pu,4*S*pu,0,0,6.283);ctx.stroke();
  const by=gy-18*S-Math.abs(Math.sin(T*4))*4*S;ctx.fillStyle='#ffd23f';ctx.strokeStyle='#2a1a05';ctx.lineWidth=S;ctx.beginPath();ctx.moveTo(gx,by+5*S);ctx.lineTo(gx-4*S,by);ctx.lineTo(gx+4*S,by);ctx.closePath();ctx.stroke();ctx.fill();if(lab)txt(lab,gx,by-4*S)}
 else{const cx=cv.width/2,cy=cv.height/2,ta=Math.atan2(gy-cy,gx-cx);guideA=guideA===null?ta:guideA+angDiff(guideA,ta)*.2;const a=guideA,k=Math.min((cv.width/2-m)/Math.abs(Math.cos(a)||1e-3),(cv.height/2-m)/Math.abs(Math.sin(a)||1e-3)),ax=cx+Math.cos(a)*k,ay=cy+Math.sin(a)*k,u=S*4;
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle='#ffd23f';ctx.strokeStyle='#2a1a05';ctx.lineWidth=S;ctx.beginPath();ctx.moveTo(u*1.6,0);ctx.lineTo(-u,-u);ctx.lineTo(-u*.4,0);ctx.lineTo(-u,u);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
  if(lab){const lx=clamp(ax-Math.cos(a)*u*6,m*1.6,cv.width-m*1.6),ly=clamp(ay-Math.sin(a)*u*4+u*.5,m*.9,cv.height-m*.6);txt(lab,lx,ly)}}ctx.restore()}

/* ----- bênçãos ----- */
const BLESS={ondaAparo:['Onda do aparo','Cada aparo solta uma onda que fere e empurra quem estiver perto.'],rastroFogo:['Passo em brasa','A esquiva deixa um rastro de fogo que queima inimigos.'],
 critCura:['Golpe vivo','Golpes críticos curam 3 de vida.'],furiaRapida:['Sangue quente','A Fúria enche 50% mais rápido.'],investidaForte:['Investida do touro','O golpe de investida causa 60% mais dano e atordoa.'],
 pele:['Pele de casca','Você recebe 15% menos dano.'],folego:['Pulmão de pescador','A esquiva gasta metade do fôlego.'],contraRaio:['Contra-raio','Contra-ataques soltam um raio que salta para até 3 inimigos.'],
 especialDuplo:['Fúria que sobra','O golpe especial deixa 35% da Fúria em vez de zerar.'],vampiro:['Fome de luta','Derrotar um inimigo cura 4 de vida.'],posturaBruta:['Mão pesada','Seus golpes quebram 30% mais postura.'],
 segundoFolego:['Segundo fôlego','Uma vez por dia, ao cair, você levanta com 30% de vida.']};
const bless=k=>!!(flags.bless&&flags.bless[k]);
function blessPending(){return JOURNEY.filter(i=>flags['boss'+i]).length-Object.keys(flags.bless||{}).length}
function blessOffer(){if(blessPending()<=0)return;if(!flags.blessOpts||flags.blessOpts.some(k=>bless(k))){const pool=Object.keys(BLESS).filter(k=>!bless(k));const o=[];while(o.length<3&&pool.length)o.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);flags.blessOpts=o}openScr('bless')}
function takeBless(k){(flags.bless||(flags.bless={}))[k]=1;flags.blessOpts=null;sfx('level');burst(P.x,P.y-12,'#ffd23f',24,90);toast(`<b style="color:var(--gold)">Bênção:</b> ${BLESS[k][0]}<br><span style="opacity:.85">${BLESS[k][1]}</span>`);applyStats();save()}

/* ----- Fúria, investida e golpe especial ----- */
function gainFury(n){if(!P||n<=0)return;const was=(P.fury||0)>=100;P.fury=Math.min(100,(P.fury||0)+n*(bless('furiaRapida')?1.5:1));hudDirty=true;if(!was&&P.fury>=100){sfx('perfect');rumble(.1,.2,.5);ftext(P.x,P.y-30,'Fúria cheia!','#ff9a3a',10);
 if(!flags.tipFury){flags.tipFury=1;toast(`<b style="color:#ff9a3a">Fúria cheia!</b> Segure ${g('atk')} e solte para o golpe especial da sua arma.`)}}}
const DASHA={espada:{dur:.32,act:[.04,.17],arc:2.3,range:28,mul:1.6,kb:230,cost:0,lunge:270,stop:.08,shake:3,side:1,big:1,dash:1},lanca:{dur:.34,act:[.04,.18],arc:.9,range:46,mul:1.7,kb:250,cost:0,lunge:290,stop:.08,shake:3,side:1,dash:1},
 clava:{dur:.4,act:[.08,.22],arc:2.5,range:31,mul:1.9,kb:330,cost:0,lunge:230,stop:.1,shake:4,side:1,heavy:1,big:1,dash:1},punho:{dur:.3,act:[.04,.15],arc:2,range:22,mul:1.3,kb:200,cost:0,lunge:240,stop:.07,shake:2,side:1,dash:1}};
function startDash(dir){startAttack(0,dir);if(P.state!=='atk')return;const A=Object.assign({},DASHA[wset()]||DASHA.espada);if(bless('investidaForte')){A.mul*=1.6;A.stunE=.7}P.atkA=A;P.vx=P.fx*A.lunge;P.vy=P.fy*A.lunge;if(slashes.length)slashes[slashes.length-1].A=A;P.combo=0;
 for(let i=0;i<6;i++)parts.push({x:P.x-P.fx*i*4,y:P.y-6-P.fy*i*4,vx:-P.fx*30,vy:-P.fy*30,g:0,life:.25,max:.25,col:'#fff3b0',s:2});if(!flags.tipDash){flags.tipDash=1;toast('Golpe de investida! Ataque logo depois de esquivar para avançar golpeando.')}}
const SPECN={espada:'Vendaval',punho:'Vendaval',lanca:'Investida perfurante',clava:'Terremoto'};
function startSpecial(){const s=wset();P.fury=bless('especialDuplo')?35:0;hudDirty=true;P.state='special';P.t=0;P.spec=s;P.hitSet=new Set();P.rollIF=.5;P.counterOn=false;hitstop=.1;shake=6;rumble(.25,.6,.9);sfx('perfect');sfx('spin');ftext(P.x,P.y-30,SPECN[s]+'!','#ff9a3a',11);burst(P.x,P.y-8,'#ff9a3a',18,110);
 if(stats)stats.spec=(stats.spec||0)+1}
function updSpecial(dt){const s=P.spec;P.t+=dt;
 if(s==='lanca'){if(P.t<.32){moveEnt(P,P.fx*390*dt,P.fy*390*dt,pWalk);swingHits({dur:.45,act:[0,1],arc:1.1,range:32,mul:3.4,kb:300,stop:.05,shake:4,heavy:1,big:1,spec:1});if(Math.random()<.8)parts.push({x:P.x+rnd(-3,3),y:P.y-6,vx:-P.fx*60,vy:-P.fy*60,g:0,life:.3,max:.3,col:'#ffd23f',s:2})}if(P.t>=.48)P.state='idle';return}
 if(s==='clava'){for(const[t0,r]of[[.12,36],[.3,58],[.48,80]])if(P.t>=t0&&P.t-dt<t0){P.hitSet=new Set();swingHits({dur:.7,act:[0,1],arc:7,range:r,mul:r<40?3.2:2.1,kb:360,stop:.06,shake:8,heavy:1,big:1,spin:1,spec:1});ring(P.x,P.y,'#c9a35a');shake=Math.max(shake,8);sfx('boom');
   for(const e of enemies)if(!e.dead&&!EN[e.type].boss&&e.type!=='dummy'&&hyp(e.x-P.x,e.y-P.y)<r+e.r&&e.state!=='stun')stunEnemy(e,1.3)}if(P.t>=.72)P.state='idle';return}
 for(const t0 of[.08,.3])if(P.t>=t0&&P.t-dt<t0){P.hitSet=new Set();const A={dur:.55,act:[0,1],arc:7,range:50,mul:2.6,kb:390,stop:.06,shake:6,big:1,spin:1,spec:1};swingHits(A);slashes.push({a:0,A,t:0});ring(P.x,P.y-4,'#fff3b0');sfx('spin')}
 if(Math.random()<.6){const a=Math.random()*6.283;parts.push({x:P.x+Math.cos(a)*40,y:P.y-6+Math.sin(a)*22,vx:-Math.sin(a)*80,vy:Math.cos(a)*50,g:0,life:.3,max:.3,col:'#e6f6fb',s:2})}if(P.t>=.55)P.state='idle'}
function parryWave(){for(const e of enemies){if(e.dead||e.sub||e.type==='dummy')continue;if(hyp(e.x-P.x,e.y-P.y)<62+e.r)damageEnemy(e,Math.round(15*dmgMul()),false,P.x,P.y,{kb:260,stop:.04,shake:3},'Onda '+Math.round(15*dmgMul()))}ring(P.x,P.y-4,'#6ff3ff')}
function chainBolt(src){let from=src,n=0;const hit=new Set([src]);while(n<3){let best=null,bd=95;for(const e of enemies){if(e.dead||e.sub||hit.has(e)||e.type==='dummy')continue;const d=hyp(e.x-from.x,e.y-from.y);if(d<bd){bd=d;best=e}}if(!best)break;hit.add(best);
 for(let i=0;i<8;i++){const q=i/8;parts.push({x:lerp(from.x,best.x,q)+rnd(-3,3),y:lerp(from.y,best.y,q)-8+rnd(-3,3),vx:0,vy:0,g:0,life:.25,max:.25,col:'#9fe0ff',s:2})}damageEnemy(best,Math.round(12*dmgMul()),false,from.x,from.y,{kb:80,stop:.03,shake:2},'Raio');from=best;n++}}

/* ----- chefes: três fases ----- */
const PHM={golem:{2:'O Guardião ergue o braço-escudo, e o teto da ruína começa a cair!',3:'O Guardião perde o controle: investidas em sequência e tremores!'},toad:{2:'O brejo sobe! Pise nas vitórias-régias.',3:'Bocarra entra em fúria! Cuidado com a língua.'},
 warden:{2:'O Vigia se divide em sombras. Só o verdadeiro carrega a lanterna acesa.',3:'Fogos-fátuos fecham o círculo!'},arraia:{2:'A Arraia chama as enguias!',3:'A lagoa vira redemoinho!'},ferreiro:{2:'O martelo do Ferreiro incandesce!',3:'A cratera transborda de lava!'}};
function bossPhaseCheck(e){if(e.trans&&e.state!=='phaseT')e.trans=false;if(['sleep','return','wake'].includes(e.state))return false;
 if(e.state==='phaseT'){e.trans=true;if(Math.random()<.3)parts.push({x:e.x+rnd(-20,20),y:e.y-rnd(0,30),vx:rnd(-30,30),vy:rnd(-50,-10),g:0,life:.5,max:.5,col:'#ffd23f',s:2});if(e.t<=0){e.trans=false;e.state='idle';e.t=.4}return true}
 const np=e.hp<e.max*.33?3:e.hp<e.max*.66?2:1;if(np>e.phase){e.phase=np;e.state='phaseT';e.t=1.6;e.trans=true;e.z=0;e.sub=false;e.alpha=1;e.tl=0;e.wave=null;shake=9;rumble(.6,1,1);sfx('boom');ring(e.x,e.y,'#ffd23f');setTimeout(()=>ring(e.x,e.y,'#ff6b4a'),300);
  if(P.state!=='dead'){const k=Math.atan2(P.y-e.y,P.x-e.x);P.kbx=Math.cos(k)*260;P.kby=Math.sin(k)*260}toast(`<b style="color:var(--gold)">Fase ${np}:</b> ${PHM[e.type][np]}`);onPhase(e,np);return true}return false}
function onPhase(e,np){phaseFx(e,np);if(e.type==='toad'&&np===2){for(let i=0;i<3;i++){const f=spawnEnemy('fly',e.x+rnd(-24,24),e.y-12+rnd(-10,10),{noElite:1});f.summoned=true;f.ttl=12;f.state='chase'}}
 if(e.type==='warden'&&np===2)spawnShades(e,2);if(e.type==='golem'&&np===2){e.shield=6;e.shieldCD=12}}
function spawnShades(e,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=spawnEnemy('wshade',e.x+Math.cos(a)*50,e.y+Math.sin(a)*34,{noElite:1});s.state='chase';s.clone=1;s.dir={x:1,y:0};s.si=0;s.phase=1;s.alpha=.8;s.owner=e;burst(s.x,s.y-12,'#3a3050',14,60)}}
EN.wshade={n:'Sombra do Vigia',hp:16,r:7,spd:46,dmg:10,no:400,drop:[],coin:[0,0],gore:'#3a3050',pm:10,h:30};
AI.wshade=function(e,dt,c){const{dx,dy,dd,walk}=c;if(!e.owner||e.owner.dead||e.owner.state==='sleep'||e.owner.state==='return'){e.dead=true;burst(e.x,e.y-12,'#3a3050',12,60);return}e.alpha=.8;
 switch(e.state){case'swingTele':if(e.t>.15)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='swing';e.t=.14;e.did=false;e.kbx=e.dir.x*110;e.kby=e.dir.y*110;sfx('swing',0)}return;
 case'swing':if(!e.did&&dd<36&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.15){if(hurtPlayer(10,e.x,e.y,e))e.did=true;if(e.state!=='swing')return}if(e.t<=0){e.si++;if(e.si<2){e.state='swingTele';e.t=.34}else{e.state='rec';e.t=1}}return;
 case'rec':case'hurt':case'stun':if(e.t<=0){e.state='chase';e.t=rnd(.4,.9)}return;
 default:{e.state='chase';const ux=dx/dd,uy=dy/dd,want=dd>30?1:0;moveEnt(e,ux*want*46*dt,uy*want*46*dt,walk);if(dd<40&&e.t<=0&&tryTele(e,'swingTele',.55)){e.si=0;e.dir={x:ux,y:uy}}}}};
DRAW.wshade=(e,x,y)=>{drawWarden(e)};

/* perigos de arena */
let hz=[],hzOwner=null;
function arenaOf(e){return ARENA[EN[e.type].boss]}
function bossHazards(dt){const e=activeBoss;if(e!==hzOwner){hz=[];hzOwner=e}if(!e||e.dead||!EN[e.type].boss){if(hz.length)hz=[];return}const A=arenaOf(e),live=!['sleep','return','wake','phaseT'].includes(e.state);if(['sleep','return'].includes(e.state)){hz=[];return}
 if(live){e.hzT=(e.hzT||0)-dt;
  if(e.type==='golem'&&e.phase>=2&&e.hzT<=0){e.hzT=e.phase>=3?2:2.6;for(let i=0;i<3;i++){const x=i?P.x+rnd(-70,70):P.x,y=i?P.y+rnd(-50,50):P.y;if(tileAt(x,y)>=2)hz.push({k:'rock',x,y,t:1.1,T:1.1,r:18})}}
  if(e.type==='golem'&&e.phase>=2){e.shieldCD=(e.shieldCD||8)-dt;if(e.shield>0)e.shield-=dt;else if(e.shieldCD<=0){e.shield=6;e.shieldCD=13;sfx('clank');ftext(e.x,e.y-60,'Braço-escudo!','#ffd23f',10)}e.fa=Math.atan2(P.y-e.y,P.x-e.x)}
  if(e.type==='toad'&&e.phase>=2){if(!hz.some(h=>h.k==='lily'))for(let i=0;i<5;i++){const a=i/5*6.283+.3,x=A.x+Math.cos(a)*72,y=A.y+Math.sin(a)*44;hz.push({k:'lily',x,y,r:15})}
   if(e.hzT<=0){e.hzT=e.phase>=3?3.2:4;for(let i=0;i<3;i++){const x=A.x+rnd(-100,100),y=A.y+rnd(-60,60);if(!hz.some(h=>h.k==='lily'&&hyp(h.x-x,h.y-y)<30)&&tileAt(x,y)>=2)puddles.push({x,y,r:rnd(18,26),life:7})}}}
  if(e.type==='warden'){if(e.phase>=2&&e.hzT<=0){e.hzT=14;if(enemies.filter(s=>s.type==='wshade'&&!s.dead).length<2)spawnShades(e,2-enemies.filter(s=>s.type==='wshade'&&!s.dead).length)}if(e.phase>=3&&!hz.some(h=>h.k==='wring'))hz.push({k:'wring',x:A.x,y:A.y+8,r:190,min:96,cd:0})}
  if(e.type==='arraia'&&e.phase>=3&&!hz.some(h=>h.k==='vortex'))hz.push({k:'vortex',x:A.x,y:A.y,r:18,cd:0});
  if(e.type==='ferreiro'&&e.phase>=3&&e.hzT<=0){e.hzT=4.2;const a=Math.random()*3.14,off=rnd(-40,40);hz.push({k:'lava',x:A.x-Math.sin(a)*off,y:A.y+Math.cos(a)*off*.6,a,len:230,w:20,t:1.2,T:1.2,act:3.6,cd:0})}}
 for(const h of hz){
  if(h.k==='rock'){h.t-=dt;if(h.t<=0){h.gone=true;ring(h.x,h.y,'#c9c0a8');shake=Math.max(shake,5);sfx('boom');burst(h.x,h.y-6,'#9a9ea6',12,90,1);if(hyp(P.x-h.x,(P.y-h.y)*1.4)<h.r+4)hurtPlayer(14,h.x,h.y,null,{unb:1,cause:'pedra'})}}
  else if(h.k==='wave'){h.r+=h.v*dt;if(!h.hit&&P.rollIF<=0&&Math.abs(hyp(P.x-h.x,(P.y-h.y)*1.6)-h.r)<9){h.hit=1;hurtPlayer(h.dmg,h.x,h.y,null,{unb:1,cause:'tremor'})}if(h.r>h.max)h.gone=true}
  else if(h.k==='lily'){if(hyp(P.x-h.x,(P.y-h.y)*1.6)<h.r)P.poisonT=.5}
  else if(h.k==='wring'){h.r=Math.max(h.min,h.r-dt*9);const d=hyp(P.x-h.x,(P.y-h.y)*1.4);h.cd-=dt;if(d>h.r-6&&!P.boat&&P.state!=='dead'){const k=Math.atan2(h.y-P.y,h.x-P.x);moveEnt(P,Math.cos(k)*80*dt,Math.sin(k)*80*dt,pWalk);if(h.cd<=0){h.cd=.7;hurtPlayer(10,P.x-Math.cos(k)*10,P.y-Math.sin(k)*10,null,{unb:1,cause:'fogo-fátuo'})}}}
  else if(h.k==='vortex'){const d=hyp(P.x-h.x,P.y-h.y);h.cd-=dt;if(d<170&&d>4&&!P.boat&&P.state!=='dead'&&P.state!=='roll'){const k=Math.atan2(h.y-P.y,h.x-P.x);moveEnt(P,Math.cos(k)*42*dt,Math.sin(k)*42*dt,pWalk)}if(d<h.r+4&&h.cd<=0){h.cd=.5;hurtPlayer(8,h.x,h.y,null,{unb:1,cause:'redemoinho'})}}
  else if(h.k==='lava'){h.t-=dt;if(h.t<=0){if(!h.on){h.on=1;sfx('boom');shake=Math.max(shake,4)}h.act-=dt;h.cd-=dt;const ca=Math.cos(h.a),sa=Math.sin(h.a),rx=P.x-h.x,ry=P.y-h.y,along=rx*ca+ry*sa,perp=-rx*sa+ry*ca;if(Math.abs(along)<h.len/2&&Math.abs(perp)<h.w/2&&h.cd<=0){h.cd=.5;hurtPlayer(9,P.x,P.y-1,null,{unb:1,cause:'lava'})}if(h.act<=0)h.gone=true}}}
 hz=hz.filter(h=>!h.gone)}
function drawHazards(){for(const h of hz){
 if(h.k==='rock'){const q=1-h.t/h.T;ctx.fillStyle=`rgba(255,60,40,${.15+.35*q})`;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*q,h.r*q*.6,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,80,60,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.283);ctx.stroke();const ry=h.y-180*(1-q);pel(h.x,ry-6,5,5,'#7d8189');px(h.x-2,ry-9,2,2,'#a9adb4')}
 else if(h.k==='wave'){ctx.strokeStyle='rgba(255,90,60,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r/1.6,0,0,6.283);ctx.stroke()}
 else if(h.k==='lily'){ctx.fillStyle='#3f8a3a';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,.3,6.0);ctx.lineTo(h.x,h.y);ctx.fill();ctx.fillStyle='#6db554';ctx.beginPath();ctx.ellipse(h.x-2,h.y-1,h.r*.7,h.r*.4,0,.3,6.0);ctx.lineTo(h.x-2,h.y-1);ctx.fill();px(h.x+3,h.y-3,3,2,'#f4a0c0')}
 else if(h.k==='wring'){for(let i=0;i<28;i++){const a=i/28*6.283+T*.6,x=h.x+Math.cos(a)*h.r,y=h.y+Math.sin(a)*h.r/1.4,f=Math.floor(T*10+i)%2;px(x-2,y-6,4,6,f?'#9fe0ff':'#6ff3ff');px(x-1,y-9,2,3,'#e6f6fb');if(i%4===0)LIGHTS.push([x,y-4,26])}}
 else if(h.k==='vortex'){for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(200,240,255,${.5-i*.12})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r+i*22,(h.r+i*22)*.5,0,T*3+i,T*3+i+4.2);ctx.stroke()}}
 else if(h.k==='lava'){ctx.save();ctx.translate(h.x,h.y);ctx.rotate(h.a);if(!h.on){const q=1-h.t/h.T;ctx.fillStyle=`rgba(255,60,30,${.12+.3*q})`;ctx.fillRect(-h.len/2,-h.w/2,h.len,h.w);ctx.strokeStyle='rgba(255,90,50,.8)';ctx.strokeRect(-h.len/2,-h.w/2,h.len,h.w)}
  else{ctx.fillStyle='#e0541e';ctx.fillRect(-h.len/2,-h.w/2,h.len,h.w);ctx.fillStyle='rgba(255,210,80,.7)';for(let i=-h.len/2;i<h.len/2;i+=14)ctx.fillRect(i+(T*40%14),-2,6,3)}ctx.restore();if(h.on)LIGHTS.push([h.x,h.y,60])}}}
/* sinais no chão: vermelho = esquive, dourado = dá pra aparar */
function mk_(x,y,rx,ry,red,q){ctx.fillStyle=red?`rgba(255,50,40,${.12+.28*q})`:`rgba(255,210,63,${.1+.25*q})`;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,6.283);ctx.fill();ctx.strokeStyle=red?'rgba(255,70,50,.85)':'rgba(255,220,90,.85)';ctx.lineWidth=1;ctx.stroke()}
function cone_(x,y,a,r,arc,q){ctx.fillStyle=`rgba(255,210,63,${.1+.25*q})`;ctx.beginPath();ctx.moveTo(x,y);ctx.ellipse(x,y,r,r*.6,0,a-arc/2,a+arc/2);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,220,90,.8)';ctx.lineWidth=1;ctx.stroke()}
function line_(x,y,a,len,w,red,q){ctx.save();ctx.translate(x,y);ctx.scale(1,.7);ctx.rotate(a);ctx.fillStyle=red?`rgba(255,50,40,${.12+.25*q})`:`rgba(255,210,63,${.1+.22*q})`;ctx.fillRect(0,-w/2,len,w);ctx.strokeStyle=red?'rgba(255,70,50,.8)':'rgba(255,220,90,.8)';ctx.lineWidth=1;ctx.strokeRect(0,-w/2,len,w);ctx.restore()}
function drawBossMarks(){for(const e of enemies){if(e.dead||(!EN[e.type].boss&&e.type!=='wshade'))continue;if(!P||hyp(e.x-P.x,e.y-P.y)>420)continue;const st=e.state,a=e.dir?Math.atan2(e.dir.y,e.dir.x):0,q=e.tt?clamp(1-e.t/e.tt,0,1):clamp(1-e.t/.6,0,1);
 if(st==='slamTele'||st==='hopTele')mk_(e.tx,e.ty,st==='slamTele'?44:32,(st==='slamTele'?44:32)*.55,1,q);
 else if(st==='chargeTele'||st==='dashTele')line_(e.x,e.y,a,st==='dashTele'?150:180,24,0,q);
 else if(st==='tongueTele')line_(e.x,e.y-6,a,135,12,0,q);
 else if(st==='swingTele'||st==='ambushTele'||st==='punchTele')cone_(e.x,e.y,a,e.type==='ferreiro'?44:40,2.3,q);
 else if(st==='tailTele')cone_(e.x,e.y,a,46,2.6,q);
 else if(st==='burstTele'||st==='divePop')mk_(e.x,e.y,38,21,1,q);
 else if(st==='pulseTele')mk_(e.x,e.y,30+q*40,(30+q*40)*.6,1,q*.6);
 else if(st==='quakeTele')mk_(e.x,e.y,60,34,1,q);
 if(e.type==='golem'&&e.shield>0){ctx.strokeStyle='rgba(255,220,120,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y-12,24,16,0,e.fa-1.1,e.fa+1.1);ctx.stroke()}}}
/* golpes novos de cada chefe, por cima dos antigos */
const _B={golem:BOSS.golem,toad:BOSS.toad,warden:BOSS.warden};
BOSS.golem=function(e,dt,dx,dy,dd,sp,walk){
 if(e.state==='idle'&&e.t<=0&&e.phase>=2){const r=Math.random();if(e.phase>=3&&r<.28){e.state='quakeTele';e.t=e.tt=.75/sp;sfx('boom');return}if(dd<70&&r<.5){e.state='punchTele';e.t=e.tt=.6/sp;e.dir={x:dx/dd,y:dy/dd};sfx('clank');return}}
 if(e.state==='punchTele'){if(e.t>.2)e.dir={x:dx/dd,y:dy/dd};if(e.t<=0){e.state='punch';e.t=.22;e.did=false}return}
 if(e.state==='punch'){moveEnt(e,e.dir.x*170*dt,e.dir.y*170*dt,walk);if(!e.did&&dd<44&&Math.abs(angDiff(Math.atan2(e.dir.y,e.dir.x),Math.atan2(dy,dx)))<1.1){if(hurtPlayer(18,e.x,e.y,e))e.did=true;if(e.state!=='punch')return}if(e.t<=0){e.state='idle';e.t=.7/sp}return}
 if(e.state==='quakeTele'){if(e.t<=0){for(let i=0;i<3;i++)setTimeout(()=>{if(!e.dead&&activeBoss===e){hz.push({k:'wave',x:e.x,y:e.y,r:8,v:150,max:210,dmg:16});shake=Math.max(shake,5);sfx('boom')}},i*520);e.state='stuck';e.t=1.9}return}
 if(e.phase>=3&&e.state==='chargeTele'&&e.cc===undefined)e.cc=2;
 if(e.phase>=3&&e.state==='idle'&&e.cc>0){e.cc--;e.state='chargeTele';e.t=.45;e.dir={x:dx/dd,y:dy/dd};return}if(e.state==='idle'&&e.cc===0)e.cc=undefined;
 _B.golem(e,dt,dx,dy,dd,sp,walk)};
BOSS.toad=function(e,dt,dx,dy,dd,sp,walk){
 if(e.state==='idle'&&e.t<=0&&e.phase>=2&&Math.random()<.3){e.state='diveTele';e.t=.5;sfx('splash');return}
 if(e.state==='diveTele'){if(e.t<=0){e.state='dive';e.t=1.3;e.sub=true;burst(e.x,e.y,'#8fb04f',16,70)}return}
 if(e.state==='dive'){e.alpha=.15;const tx=P.x-e.x,ty=P.y-e.y,td=hyp(tx,ty)||1;moveEnt(e,tx/td*Math.min(110*sp,td*4)*dt,ty/td*Math.min(110*sp,td*4)*dt,walk);if(Math.random()<.4)parts.push({x:e.x+rnd(-10,10),y:e.y+rnd(-3,3),vx:0,vy:-8,g:0,life:.4,max:.4,col:'#8fb04f',s:2});if(e.t<=0){e.state='divePop';e.t=e.tt=.55/sp}return}
 if(e.state==='divePop'){moveEnt(e,dx/dd*14*dt,dy/dd*14*dt,walk);if(e.t<=0){e.sub=false;e.alpha=1;shake=7;sfx('croak');ring(e.x,e.y,'#8fb04f');burst(e.x,e.y-6,'#8fb04f',20,100);if(hyp(P.x-e.x,P.y-e.y)<36)hurtPlayer(18,e.x,e.y,e,{unb:1});puddles.push({x:e.x,y:e.y,r:24,life:5});e.state='stuck';e.t=1.2}return}
 if(e.state==='hopTele'&&e.phase>=3&&!e.hopF){e.hopF=1;e.hops=4}if(e.state==='idle')e.hopF=0;
 _B.toad(e,dt,dx,dy,dd,sp,walk)};
BOSS.warden=function(e,dt,dx,dy,dd,sp,walk){if(e.state==='idle'&&e.t<=0&&e.phase>=2&&Math.random()<.22){e.state='fade';e.t=.45;return}_B.warden(e,dt,dx,dy,dd,sp,walk)};
function toadGrab(e){P.grab={e,t:1.1};e.state='gulp';e.t=1.3;sfx('croak');ftext(P.x,P.y-28,`Role (${g('roll')}) para escapar!`,'#ffd23f',9)}
function updGrab(dt){const G=P.grab;if(!G)return;const e=G.e;if(e.dead||P.state==='dead'){P.grab=null;return}G.t-=dt;
 if(buf.roll){P.grab=null;e.state='stuck';e.t=1.2;e.tl=0;startRoll({x:-(e.x-P.x)/(hyp(e.x-P.x,e.y-P.y)||1),y:-(e.y-P.y)/(hyp(e.x-P.x,e.y-P.y)||1)});ftext(P.x,P.y-24,'Escapou!','#6ff3ff',10);return}
 const mx=e.x+(P.x<e.x?-10:10),my=e.y-4,d=hyp(mx-P.x,my-P.y);P.state='hurt';P.t=.2;if(d>8)moveEnt(P,(mx-P.x)/d*170*dt,(my-P.y)/d*170*dt,pWalk);
 if(d<10||G.t<=0){P.grab=null;e.tl=0;e.state='rec';e.t=.9;P.inv=0;P.rollIF=0;hurtPlayer(22,e.x,e.y,null,{unb:1,cause:'bocarra'});shake=8;sfx('croak');const k=Math.atan2(P.y-e.y,P.x-e.x);P.kbx=Math.cos(k)*300;P.kby=Math.sin(k)*300}}

/* tique da v0.6 */
function v6Tick(dt){if(!P)return;bossHazards(dt);updGrab(dt);
 for(const e of enemies)if(e.ttl!==undefined&&!e.dead){e.ttl-=dt;if(e.ttl<=0){e.dead=true;burst(e.x,e.y-8,'#c9c1a8',8,40)}}
 if(P.state==='roll'&&bless('rastroFogo')){P.trailT=(P.trailT||0)-dt;if(P.trailT<=0){P.trailT=.06;fires.push({x:P.x,y:P.y,r:9,life:1.6,dmg:0,friendly:1})}}
 for(const f of fires)if(f.friendly){f.cd=(f.cd||0)-dt;if(f.cd<=0){f.cd=.45;for(const e of enemies)if(!e.dead&&!e.sub&&e.type!=='dummy'&&hyp(e.x-f.x,(e.y-f.y)*1.6)<f.r+e.r)damageEnemy(e,Math.round(4*dmgMul()),false,f.x,f.y,{kb:30,stop:0,shake:0},'Brasa')}}
 if(state==='play'&&blessPending()>0&&!activeBoss&&P.state!=='dead'&&!blessW){blessW=1;setTimeout(()=>{blessW=0;if(state==='play'&&blessPending()>0&&!activeBoss)blessOffer()},3800)}}
