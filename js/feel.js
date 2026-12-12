/* ===== polimento: sensação de golpe e HUD que descansa ===== */
let hfx=[],hurtFlash=0,lastFight=-99,calmOn=false,calmT=0;
/* faísca em cruz no ponto do acerto, cortando na direção do golpe */
function hitSpark(x,y,a,big){hfx.push({x,y,a,t:0,max:big?.17:.12,s:big?1.6:1})}
function drawHfx(){for(const h of hfx){const k=h.t/h.max,L=(6+6*k)*h.s,c=Math.cos(h.a),s=Math.sin(h.a);ctx.globalAlpha=1-k*k;ctx.strokeStyle='#ffffff';
 ctx.lineWidth=Math.max(.5,(1-k)*2.4*h.s);ctx.beginPath();ctx.moveTo(h.x-c*L,h.y-s*L);ctx.lineTo(h.x+c*L,h.y+s*L);ctx.moveTo(h.x+s*L*.4,h.y-c*L*.4);ctx.lineTo(h.x-s*L*.4,h.y+c*L*.4);ctx.stroke()}ctx.globalAlpha=1}
/* bordas vermelhas: ao apanhar e com pouca vida */
function drawVignette(){if(!P||state==='title')return;const low=P.state!=='dead'&&P.hp<P.maxHp*.3?.34+.14*Math.sin(T*5.5):0,a=Math.max(hurtFlash*.7,low);if(a<=.01)return;
 const w=cv.width,h=cv.height,g=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.28,w/2,h/2,Math.max(w,h)*.66);g.addColorStop(0,'rgba(170,0,0,0)');g.addColorStop(1,`rgba(170,8,0,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
/* calmo = sem luta por perto há 5 s, vida cheia e sem fome: o HUD fica translúcido */
function calmTick(dt){calmT-=dt;if(calmT>0)return;calmT=.25;
 const near=enemies.some(e=>!e.dead&&e.type!=='dummy'&&e.state!=='sleep'&&hyp(e.x-P.x,e.y-P.y)<150);
 const c=state==='play'&&!near&&T-lastFight>5&&P.hp>=P.maxHp*.98&&P.fome>30&&P.state!=='dead';if(c!==calmOn){calmOn=c;document.body.classList.toggle('calm',c)}}
function feelTick(dt){for(const h of hfx)h.t+=dt;if(hfx.length)hfx=hfx.filter(h=>h.t<h.max);hurtFlash=Math.max(0,hurtFlash-dt*2.2);if(P)calmTick(dt)}
