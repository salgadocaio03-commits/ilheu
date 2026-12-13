/* ===== polimento: sensação de golpe e HUD que descansa ===== */
let hfx=[],hurtFlash=0,lastFight=-99,calmOn=false,calmT=0;
/* faísca em cruz no ponto do acerto, cortando na direção do golpe */
function hitSpark(x,y,a,big){hfx.push({x,y,a,t:0,max:big?.17:.12,s:big?1.6:1})}
function drawHfx(){for(const h of hfx){const k=h.t/h.max,L=(6+6*k)*h.s,c=Math.cos(h.a),s=Math.sin(h.a);ctx.globalAlpha=1-k*k;ctx.strokeStyle='#ffffff';
 ctx.lineWidth=Math.max(.5,(1-k)*2.4*h.s);ctx.beginPath();ctx.moveTo(h.x-c*L,h.y-s*L);ctx.lineTo(h.x+c*L,h.y+s*L);ctx.moveTo(h.x+s*L*.4,h.y-c*L*.4);ctx.lineTo(h.x-s*L*.4,h.y+c*L*.4);ctx.stroke()}ctx.globalAlpha=1}
/* bordas vermelhas: ao apanhar e com pouca vida */
function drawVignette(){if(!P||state==='title')return;const hd=injS('ca');if(hd&&P.state!=='dead'){const w=cv.width,h=cv.height,G=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.62);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,`rgba(8,6,10,${.45*hd+.08*Math.sin(T*1.3)})`);ctx.fillStyle=G;ctx.fillRect(0,0,w,h)}const low=P.state!=='dead'&&P.hp<P.maxHp*.3?.34+.14*Math.sin(T*5.5):0,a=Math.max(hurtFlash*.7,low);if(a<=.01)return;
 const w=cv.width,h=cv.height,g=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.28,w/2,h/2,Math.max(w,h)*.66);g.addColorStop(0,'rgba(170,0,0,0)');g.addColorStop(1,`rgba(170,8,0,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
/* calmo = sem luta por perto há 5 s, vida cheia e sem fome: o HUD fica translúcido */
function calmTick(dt){calmT-=dt;if(calmT>0)return;calmT=.25;
 const near=enemies.some(e=>!e.dead&&e.type!=='dummy'&&e.state!=='sleep'&&hyp(e.x-P.x,e.y-P.y)<150);
 const c=state==='play'&&!near&&T-lastFight>5&&P.hp>=P.maxHp*.98&&P.fome>30&&P.state!=='dead';if(c!==calmOn){calmOn=c;document.body.classList.toggle('calm',c)}}
function feelTick(dt){for(const h of hfx)h.t+=dt;if(hfx.length)hfx=hfx.filter(h=>h.t<h.max);hurtFlash=Math.max(0,hurtFlash-dt*2.2);if(P)calmTick(dt)}

/* ---------- chefes: entrada, troca de fase e queda ---------- */
const BOSSEP={golem:'o que dorme nas ruínas',toad:'rainha do brejo',warden:'o que não descansa',arraia:'senhora do recife',ferreiro:'o fogo que ficou'};
let bossShow=null,screenFlash=0;
function bossCard(big,small,cls){const d=$('bossCard');d.className='';d.innerHTML=`<b>${big}</b><small>${small}</small>`;void d.offsetWidth;d.className='on '+(cls||'')}
function bossIntro(e){bossShow={e,t:0,dur:2.6,k:0};bossCard(EN[e.type].n,BOSSEP[e.type]||'')}
function phaseFx(e,np){screenFlash=Math.max(screenFlash,.5);shake=Math.max(shake,8);slow=Math.max(slow,.25);ring(e.x,e.y-10,'#ffb340');bossCard('Fase '+np,EN[e.type].n,'phase')}
function bossDown(e){slow=Math.max(slow,1.1);hitstop=Math.max(hitstop,.25);screenFlash=1;bossShow={e:{x:e.x,y:e.y},t:0,dur:2,k:0};setTimeout(()=>bossCard(EN[e.type].n,'derrotado','down'),350)}
function bossShowTick(rdt){screenFlash=Math.max(0,screenFlash-rdt*1.6);if(!bossShow)return;const b=bossShow;b.t+=rdt;const u=b.t/b.dur;b.k=u<.2?u/.2*.6:u>.75?Math.max(0,(1-u)/.25)*.6:.6;if(b.t>=b.dur)bossShow=null}
function drawCine(){const w=cv.width,h=cv.height;if(bossShow){const u=bossShow.t/bossShow.dur,e=u<.15?u/.15:u>.85?(1-u)/.15:1,bh=Math.round(h*.085*e);ctx.fillStyle='#07090c';ctx.fillRect(0,0,w,bh);ctx.fillRect(0,h-bh,w,bh)}
 if(screenFlash>.01){ctx.fillStyle=`rgba(255,250,235,${screenFlash*.55})`;ctx.fillRect(0,0,w,h)}}

/* ---------- Guardião de Pedra redesenhado: rocha com musgo, rachaduras e runas que brilham ---------- */
function drawGolem(e){
 const x=Math.round(e.x),y0=Math.round(e.y-(e.z||0)),sl=e.state==='sleep'||e.state==='return'||e.state==='wake'&&e.t>.6,dy=sl?6:0,y=y0+dy,br=sl?0:Math.round(Math.sin(T*2.2)*1);
 const dark=e.state==='stuck'||e.state==='stun'||sl,p3=e.phase>=3,p2=e.phase===2,rune=dark?'#35606a':p3?'#ff4a2a':p2?'#ff8a3c':'#6ff3ff',glow=dark?0:.35+.25*Math.sin(T*6);
 const raise=e.state==='slamTele'||e.state==='volleyTele',S0=C(e,'#55575e'),S1=C(e,'#6e7078'),S2=C(e,'#8a8c94'),S3=C(e,'#a7a9b0'),MO=C(e,'#5f8a3e'),MO2=C(e,'#7aa84e');
 shadow(e.x,e.y,18,5);
 /* pernas */
 px(x-13,y0-12,9,12,S0);px(x+4,y0-12,9,12,S0);px(x-13,y0-12,9,2,S1);px(x+4,y0-12,9,2,S1);px(x-14,y0-3,11,3,S0);px(x+3,y0-3,11,3,S0);
 /* tronco: rocha arredondada com luz em cima à esquerda */
 pel(x,y-25-br,18,14,S0);pel(x-1,y-27-br,17,12,S1);pel(x-4,y-30-br,12,8,S2);pel(x-7,y-33-br,6,3,S3);
 /* rachaduras */
 px(x+6,y-32-br,1,5,S0);px(x+7,y-27-br,1,4,S0);px(x+8,y-24-br,2,1,S0);px(x-12,y-22-br,1,4,S0);px(x-11,y-19-br,3,1,S0);
 /* musgo nos ombros */
 px(x-16,y-33-br,7,3,MO);px(x-15,y-34-br,4,1,MO2);px(x+9,y-35-br,8,3,MO);px(x+11,y-36-br,4,1,MO2);px(x-17,y-31-br,2,4,MO);px(x+15,y-33-br,2,5,MO);
 /* runas do peito com brilho */
 if(glow){ctx.globalAlpha=glow;pel(x,y-24-br,8,7,rune);ctx.globalAlpha=1}
 {const r0=y-31-br;for(const[a,b]of[[-1,0],[-3,2],[1,2],[-5,4],[3,4],[-3,6],[1,6],[-1,8]])px(x+a,r0+b,2,2,rune);px(x-1,r0+4,2,2,rune);px(x-6,r0+12,12,1,rune)}
 /* cabeça afundada nos ombros */
 const hy=y-43-br;pel(x,hy+3,9,7,S1);pel(x-2,hy+1,6,4,S2);px(x-7,hy+5,14,2,S0);
 const ec=sl?'#2b2b2b':p3?'#ff3a1a':p2?'#ff6a2a':'#ffb340';px(x-5,hy+2,3,2,ec);px(x+2,hy+2,3,2,ec);if(!sl){ctx.globalAlpha=.35;px(x-6,hy+1,5,4,ec);px(x+1,hy+1,5,4,ec);ctx.globalAlpha=1}
 /* braços e punhos de pedra */
 const ay=raise?y-46:sl?y-14:y-28+br;for(const s of[-1,1]){const ax=x+s*22;px(ax-4,ay-2,8,12,S1);px(ax-4,ay-2,8,2,S2);pel(ax,ay+14,7,6,S0);pel(ax-1,ay+12,6,4,S1);px(ax-3,ay+9,2,1,S3);
  px(x+s*15-(s>0?0:4),y-34-br,4,6,S1)}
 if(p3&&!sl&&Math.random()<.3)parts.push({x:x+rnd(-14,14),y:y-30+rnd(-8,8),vx:rnd(-8,8),vy:-20,g:0,life:.5,max:.5,col:'#ff7a3c',s:1});
 if(e.state==='stun'||e.state==='stuck')stars(x,y-52,10);if(e.state==='sleep'&&Math.floor(T*1.5)%2){ctx.font='9px "Pixelify Sans",monospace';ctx.fillStyle='#d8ffff';ctx.textAlign='center';ctx.fillText('z',x+14,y-48)}}
