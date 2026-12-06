'use strict';
/* ===== Ilhéu v0.5 · pesca: habitats, varas, iscas, briga por espécie, lendários ===== */
const hasRod=()=>!!(tools.vara||tools.varaforte||tools.varamestre),rodTier=()=>tools.varamestre?3:tools.varaforte?2:1,RODT=[0,1,.8,.65],RODP=[0,1,1.15,1.3];
function landNear(x,y,R){const tx=Math.floor(x/TS),ty=Math.floor(y/TS);for(let j=-R;j<=R;j+=2)for(let i=-R;i<=R;i+=2){const k=(ty+j)*W+tx+i;if(k>=0&&k<tiles.length&&tiles[k]>=2)return true}return false}
function envAt(x,y){const k=Math.floor(y/TS)*W+Math.floor(x/TS),t=tiles[k],il=islT[k];
 if(t===7||il===2&&lakeT[k])return'brejo';if(lakeT[k]===1)return'lagoa';if(il===5)return'recife';if(il===6)return'cinzas';if(il===2)return'brejo';if(il===3)return'ossos';
 if(t===0&&!il&&P&&P.boat&&!landNear(x,y,6))return'fundo';return'mar'}
function waterAhead(){for(let r=P.boat?14:18;r<=42;r+=4){const x=P.x+P.fx*r,y=P.y-3+P.fy*r,t=tileAt(x,y);if(t<=1||t===7)return{x,y};if(t>=2&&t!==10&&r>26)return null}return null}
function pickBait(env){for(const b in BAIT)if(BAIT[b].includes(env)&&inv[b]>0)return b;if(inv.iscaboa>0)return'iscaboa';if(inv.isca>0)return'isca';return null}
function startFish(){const w=waterAhead();if(!w){sfx('deny');return}const env=envAt(w.x,w.y),bt=pickBait(env);if(bt){inv[bt]--;hudDirty=true}
 P.state='fish';P.lock=null;P.fish={ph:'cast',t:.35,bx:w.x,by:w.y,env,bait:bt,isca:!!bt,boa:bt==='iscaboa',prog:0,ten:0,surge:0,sT:1.5};sfx('cast');
 if(!flags.tipFish){flags.tipFish=1;toast(`Espere a boia afundar e aperte ${g('act')}. Depois segure para puxar e solte quando o peixe der um tranco.`)}
 else if(env==='fundo'&&!flags.tipFundo){flags.tipFundo=1;toast('Mar aberto! Aqui moram peixes grandes que nunca chegam perto da praia.')}
 else if(bt&&BAIT[bt]&&!flags['tipB'+bt]){flags['tipB'+bt]=1;toast(`Usando <b>${IT[bt].n}</b>: a isca certa para ${ENVN[env].toLowerCase()}.`)}}
function endFish(){P.fish=null;if(P.state==='fish')P.state='idle';$('fishui').hidden=true}
function pickFish(env,rm,lm){rm=rm||1;lm=lm===undefined?1:lm;const night=isNight(),h=hour(),rain=weather.rain>.4,lv=sk('pesca');let tot=0;const c=[];
 for(const id in FISH){const f=FISH[id];if(!f.env.includes(env))continue;if(f.night&&!night)continue;if(f.day&&night)continue;if(f.hr&&!(h>=f.hr[0]&&h<f.hr[1]))continue;if(f.leg&&f.rain&&!rain)continue;
  let w=f.w;if(f.rare)w*=(1+(lv>=10?.6:0)+lv*.04)*(night?1.5:1)*rm;if(f.rain&&!f.leg)w*=rain?2.5:.4;if(f.leg)w*=lm*(1+lv*.03);c.push([id,w]);tot+=w}
 let r=Math.random()*tot;for(const[id,w]of c){r-=w;if(r<=0)return id}return c.length?c[0][0]:'lambari'}
function hookLabel(id){const f=FISH[id];return f.leg?'<b style="color:var(--gold)">Lendário!</b>':f.b==='heavy'?'Peixe pesado':f.b==='dart'?'Peixe ligeiro':f.b==='jerk'?'Peixe arisco':''}
function updFish(dt){const F=P.fish;if(!F){P.state='idle';return}const lv=sk('pesca'),rt=rodTier();
 if(buf.roll){endFish();ftext(P.x,P.y-22,'Linha recolhida','#cfe3e8',8);return}
 F.t-=dt;
 if(F.ph==='cast'){if(F.t<=0){F.ph='wait';const near=critters.some(c=>c.type==='fish'&&hyp(c.x-F.bx,c.y-F.by)<40);F.sch=schools.find(c=>hyp(c.x-F.bx,c.y-F.by)<38)||null;const bm=F.boa?.5:F.bait==='isca'?.6:F.bait?.55:1;F.t=rnd(2.5,6.5)*(1-.03*(lv-1))*bm*(near?.6:1)*(F.sch?.5:1)*(F.env==='fundo'?1.15:1);sfx('plop');burst(F.bx,F.by,'#cdeef6',6,30)}}
 else if(F.ph==='wait'){if(Math.random()<dt*.5){F.nib=.25;sfx('blip')}F.nib=Math.max(0,(F.nib||0)-dt);if(buf.act){endFish();ftext(P.x,P.y-22,'Cedo demais','#cfe3e8',8);return}
  if(F.t<=0){F.ph='bite';F.t=.75+.02*lv+.08*(rt-1);const rm=(F.boa?2:F.bait&&BAIT[F.bait]?1.6:1)*(F.sch?2:1);F.id=pickFish(F.env,rm,(F.boa?2.2:F.bait?1.4:1)*(F.sch?1.5:1));sfx('bite');rumble(.15,.3,.6);ftext(F.bx,F.by-10,'!','#ff6b4a',14)}}
 else if(F.ph==='bite'){if(buf.act){F.ph='reel';F.prog=.15;F.ten=.15;F.sT=rnd(.8,1.6);F.lbl=hookLabel(F.id);$('fishui').hidden=false;if(FISH[F.id].leg){shake=4;rumble(.4,.8,.8);sfx('boom')}}else if(F.t<=0){endFish();ftext(P.x,P.y-22,'Escapou...','#cfe3e8',8);sfx('deny')}}
 else if(F.ph==='reel'){const fs=FISH[F.id],str=fs.s,b=fs.b||'calm',hold=B.act,lm=(1-.025*(lv-1))*(lv>=5?.85:1)*RODT[rt];F.sT-=dt;
  if(F.surge>0)F.surge-=dt;
  else if(F.sT<=0){if(b==='dart'){F.surge=rnd(.25,.45);F.sT=rnd(.55,1.2)/str}else if(b==='heavy'){F.surge=rnd(1.1,1.8);F.sT=rnd(1.6,3)/str}else if(b==='jerk'){F.surge=rnd(.16,.3);F.sT=rnd(.6,2.2)/str;F.jerk=1}else{F.surge=rnd(.5,1);F.sT=rnd(1.2,2.8)/str}rumble(.2,b==='heavy'?.8:.5,.3)}
  if(F.surge>0){if(F.jerk){if(hold)F.ten+=.26*str*RODT[rt];F.jerk=0}if(hold)F.ten+=(b==='heavy'?.72:b==='dart'?1.3:.95)*str*dt*lm*gLine();else F.ten-=.7*dt;F.prog-=(b==='heavy'?.075:.04)*dt}
  else{if(hold){F.prog+=(.34+.012*lv)/(.6+str*.6)*dt*RODP[rt];F.ten+=.11*str*dt*RODT[rt]}else{F.prog-=(b==='heavy'?.09:.06)*dt;F.ten-=.55*dt}}
  F.ten=Math.max(0,F.ten);if(Math.random()<dt*(fs.leg?14:6))parts.push({x:F.bx+rnd(-4,4),y:F.by+rnd(-2,2),vx:0,vy:-10,g:0,life:.3,max:.3,col:fs.leg?'#ffd23f':'#cdeef6',s:1});
  if(F.ten>=1){const leg=fs.leg;endFish();sfx('deny');ftext(P.x,P.y-22,'A linha arrebentou!','#ffb3a0',9);if(leg){flags.legSeen=flags.legSeen||{};flags.legSeen[F.id]=1;setTimeout(()=>toast(`Era o <b>${IT[F.id].n}</b>! ${rt<3?'Uma vara mais forte aguentaria.':'Na próxima ele não escapa.'}`),600)}return}
  if(F.prog>=1){const id=F.id;endFish();catchFish(id,F);return}
  if(F.prog<=0){endFish();ftext(P.x,P.y-22,'Escapou...','#cfe3e8',8);return}}}
function catchFish(id,F){const fs=FISH[id],lv=sk('pesca');give(id,1);xp('pesca',10*fs.xp);for(const ct of contracts)if(!ct.claimed&&ct.k==='pesca'&&ct.id===id)ct.prog=1;sfx('level');burst(F.bx,F.by,fs.leg?'#ffd23f':'#cdeef6',fs.leg?30:12,fs.leg?90:50);if(F.sch)schools.splice(schools.indexOf(F.sch),1);
 const sz=Math.round(FSZ[id]*rnd(.75,1.3)*(1+.01*lv)),rec=flags.rec||(flags.rec={}),nr=!rec[id]||sz>rec[id];if(nr)rec[id]=sz;const fc=flags.fc||(flags.fc={}),first=!fc[id];fc[id]=(fc[id]||0)+1;flags.fishN=(flags.fishN||0)+1;if(stats)stats.fish++;tourCatch(id,sz);
 if(fs.leg){shake=6;rumble(.5,1,1);flags.legN=(flags.legN||0)+1;setTimeout(()=>dialog('Peixe lendário!',`Você pescou o <b>${IT[id].n}</b>, com ${sz} cm. Os pescadores do porto vão falar disso por anos.<br><br>A Dona Clara daria tudo por ele no museu. Ou ele pode nadar no seu aquário.`),400);return}
 toast(`Você pescou: <b>${IT[id].n}</b> · ${sz} cm${fs.rare?' <span style="color:var(--gold)">(raro)</span>':''}${first?' · <b style="color:var(--cyan)">novo no caderno!</b>':nr&&flags.fishN>1?' · <b style="color:var(--gold)">novo recorde!</b>':''}`);
 if(flags.fishN===3&&!known.armadilha)setTimeout(()=>toast('O Seu Tião vai gostar de saber que você pega peixe. Passe no rancho dele.'),1500);
 if(flags.fishN===10&&!known.varaforte)setTimeout(()=>toast('Dez peixes! O Seu Tião tem uma vara mais forte para mostrar.'),1500)}
