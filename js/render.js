'use strict';
/* ===== Ilhéu · desenho ===== */
function resize(){const dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);zoom=Math.max(2,Math.floor(Math.min(w/400,h/230)));S=zoom*dpr;dark.width=cv.width;dark.height=cv.height}
addEventListener('resize',resize);resize();
function spr(s,x,y,a){if(a!==undefined)ctx.globalAlpha=a;ctx.drawImage(s.c,Math.round(x-s.ax),Math.round(y-s.ay));ctx.globalAlpha=1}
function shadow(x,y,rx,ry){const g=MCTX;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
function mark(x,y,ch,col){const ctx=MCTX;ctx.font='bold 12px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#2a0d05';ctx.strokeText(ch,x,y);ctx.fillStyle=col;ctx.fillText(ch,x,y)}
const bang=(x,y)=>mark(x,y,'!','#ff3b30');
function stars(x,y,r){for(let i=0;i<3;i++){const a=T*6+i*2.1;px(x+Math.cos(a)*r,y+Math.sin(a)*2,2,2,'#ffd23f')}}
function flame(x,y,s){const f=Math.sin(T*18+x)*1;pel(x,y-2,(4+f*.5)*s,4*s,'#ff6b2a');pel(x,y-3,3*s,(3+f)*s,'#ffb340');px(x-1,y-6*s-(T*9%3),2,2,'#fff3b0');if(Math.random()<.08)parts.push({x:x+rnd(-2,2),y:y-6,vx:rnd(-6,6),vy:rnd(-30,-15),g:0,life:.6,max:.6,col:'#ffb340',s:1})}
let LIGHTS=[];
function drawNode(n){if(DN[n.type]&&DN[n.type](n))return;const d0=ND[n.type];const ox=n.shake>0?Math.sin(n.shake*60)*1.5:0;
 if(n.type==='canteiro'){spr(SP.canteiro[(n.wd>=day||weather.rain>.5)?1:0],n.x,n.y);if(n.crop)drawCrop(n);return}
 if(n.type==='porta'){const open=hyp(P?P.x-n.x:999,P?P.y-n.y:999)<22;spr(SP.porta[open?1:0],n.x,n.y);return}
 if(n.type==='parede'){spr(SP.parede[0],n.x,n.y);return}
 if(n.type==='armadilha'){spr(SP.armadilha[n.fish?1:0],n.x,n.y+Math.sin(T*2+n.x)*.6);if(Math.random()<.02)parts.push({x:n.x+rnd(-6,6),y:n.y-2,vx:0,vy:0,g:0,life:.5,max:.5,col:'#cdeef6',s:1});return}
 if(d0.sh)shadow(n.x,n.y,d0.sh,d0.sh>14?5:2.5);
 let s;if(n.type==='bush')s=SP.bush[n.empty?1:0];else if(n.type==='totem')s=SP.totem[flags['totem'+n.isl]?1:0];else if(n.type==='bau')s=SP.bau[n.open?1:0];else{const arr=SP[n.type];s=arr[n.v%arr.length]}
 spr(s,n.x+ox,n.y);
 if(n.type==='fogueira'||n.type==='fogacamp'){flame(n.x,n.y-6,1);LIGHTS.push([n.x,n.y-6,96])}
 else if(n.type==='descanso'){flame(n.x-1,n.y-6,1.1);LIGHTS.push([n.x,n.y-6,100])}
 else if(n.type==='acamp'){flame(n.x+17,n.y-2,.9);LIGHTS.push([n.x+16,n.y-4,90])}
 else if(n.type==='defumador'){if(n.cook&&Math.random()<.2)parts.push({x:n.x+4+rnd(-1,1),y:n.y-24,vx:rnd(-3,5),vy:-14,g:0,life:1.6,max:1.6,col:n.ready?'#e8eef0':'#9a9a96',s:3});if(n.cook)LIGHTS.push([n.x,n.y-6,26]);if(n.ready&&Math.floor(T*2)%2)px(n.x-1,n.y-32,2,2,'#ffd23f')}
 else if(n.type==='poste'){LIGHTS.push([n.x,n.y-24,70])}else if(n.type==='lampiao'){LIGHTS.push([n.x,n.y-17,62])}
 else if(n.type==='totem'&&flags['totem'+n.isl])LIGHTS.push([n.x,n.y-14,56]);
 else if(n.type==='wreck'&&Math.random()<.06)parts.push({x:n.x+rnd(-4,6),y:n.y-18,vx:rnd(-4,4),vy:rnd(-14,-8),g:0,life:1.6,max:1.6,col:'#6b6a64',s:2});
 else if(n.type==='moonrock'&&Math.random()<.02)parts.push({x:n.x+rnd(-5,5),y:n.y-rnd(6,16),vx:0,vy:-6,g:0,life:.8,max:.8,col:'#e8f4ff',s:1});
 else if(n.type==='panela'&&Math.random()<.1)parts.push({x:n.x+rnd(-3,3),y:n.y-12,vx:rnd(-3,3),vy:-14,g:0,life:1,max:1,col:'#e8eef0',s:2});
 else if(n.type==='casa'&&n.v===2){if(Math.random()<.12)parts.push({x:n.x+13+rnd(-2,2),y:n.y-46,vx:rnd(-3,5),vy:-16,g:0,life:1.4,max:1.4,col:'#8a8a86',s:3});LIGHTS.push([n.x-12,n.y-20,30])}
 else if(n.type==='casa'&&isNight())LIGHTS.push([n.x,n.y-18,40]);
}
function drawCrop(n){const g_=n.g,x=n.x,y=n.y-2,c=CROP[n.crop].c;
 for(const ox of[-4,1,5]){if(g_<.33){px(x+ox,y-3,1,2,'#7fb84e');px(x+ox-1,y-4,1,1,'#9bd164')}else if(g_<.66){px(x+ox,y-7,1,6,'#6aa140');px(x+ox-2,y-6,2,1,'#7fb84e');px(x+ox+1,y-5,2,1,'#7fb84e')}
  else{if(n.crop==='milho'){px(x+ox,y-12,1,11,'#6aa140');px(x+ox-2,y-9,2,1,'#7fb84e');px(x+ox+1,y-7,2,1,'#7fb84e');if(g_>=1){px(x+ox+1,y-11,2,4,c);px(x+ox+1,y-11,1,1,'#fff3b0')}}
   else if(n.crop==='abobora'){px(x+ox-1,y-5,3,1,'#6aa140');if(g_>=1)pel(x+ox,y-3,2,2,c);else pel(x+ox,y-3,1,1,'#9bd164')}
   else{px(x+ox,y-9,1,8,'#6f8f3a');px(x+ox-2,y-8,2,1,'#6f8f3a');px(x+ox+1,y-6,2,1,'#6f8f3a');if(g_>=1)px(x+ox-1,y-1,3,1,c)}}}
 if(g_>=1&&Math.floor(T*2)%2)px(x-1,y-16,2,2,'#ffd23f')}
const dirOf=(fx,fy)=>Math.abs(fx)>Math.abs(fy)?(fx>0?'r':'l'):(fy>0?'d':'u');
function drawPlayer(){
 const p=P,x=Math.round(p.x),y=Math.round(p.y-(p.boat?3:0)),ar=armorId(),pal={skin:'#e8b48a',hair:'#5a3418',top:ar?ARMC[ar][0]:'#e9e2cf',top2:ar?ARMC[ar][1]:'#f7f3e8',pants:'#35506e',cloak:ar==='manto'?'#d8d2bc':null};
 if(p.state==='dead'){shadow(x,y,8,3);px(x-7,y-6,6,5,'#e8b48a');px(x-7,y-7,6,2,'#5a3418');px(x-1,y-7,8,6,pal.top);px(x+7,y-6,5,4,'#35506e');return}
 if(p.inv>0&&p.state!=='hurt'&&Math.floor(T*16)%2)ctx.globalAlpha=.45;
 if(!p.boat)shadow(x,y,6,2.5);
 if(p.state==='charge'){const q=Math.min(1,p.ct/.8);ctx.strokeStyle=q>=1?`rgba(255,210,63,${.6+.3*Math.sin(T*30)})`:`rgba(255,255,255,${.3+q*.4})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,5+q*8,2+q*3,0,0,6.283);ctx.stroke()}
 if(p.counterT>0){ctx.strokeStyle=`rgba(111,243,255,${.4+.3*Math.sin(T*25)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,9,3.5,0,0,6.283);ctx.stroke()}
 if(p.state==='roll'){const a=p.t/.36*6.283*(p.rdx>=0?1:-1);ctx.save();ctx.translate(x,y-5);ctx.rotate(a);pel(0,0,5,5,pal.top);px(-5,-5,10,4,'#5a3418');px(-2,1,4,3,'#35506e');ctx.restore();ctx.globalAlpha=1;return}
 const dir=dirOf(p.fx,p.fy),ph=(p.state==='move'||p.state==='block'||p.state==='charge')&&(I.mx||I.my)?Math.sin(p.walk*14):0;
 if(dir==='u')drawWeapon();drawHuman(x,y,pal,dir,ph,{torn:!ar});if(dir!=='u')drawWeapon();
 if(p.state==='block'){const f=Math.atan2(p.fy,p.fx),fresh=p.blockT<.22+.007*(sk('defesa')-1);ctx.strokeStyle=fresh?'rgba(255,255,255,.95)':'rgba(170,220,255,.75)';ctx.lineWidth=fresh?2.5:2;ctx.beginPath();ctx.arc(x,y-7,10,f-.9,f+.9);ctx.stroke()}
 const t=tileAt(p.x,p.y);if(!p.boat&&(t===1||t===7)){ctx.fillStyle=t===7?'rgba(63,91,74,.9)':'rgba(61,159,194,.85)';ctx.fillRect(x-6,y-3,12,4);px(x-6,y-3,12,1,t===7?'#5f7f6a':'#cdeef6')}
 ctx.globalAlpha=1;
}
function drawWeapon(){
 const hx=P.x+P.fx*2,hy=P.y-8,base=Math.atan2(P.fy,P.fx);
 const line=(a,r0,r1,c,wd)=>{ctx.lineCap='square';ctx.lineWidth=wd;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(hx+Math.cos(a)*r0,hy+Math.sin(a)*r0);ctx.lineTo(hx+Math.cos(a)*r1,hy+Math.sin(a)*r1);ctx.stroke()};
 if(P.state==='fish'&&P.fish){const F=P.fish,a=Math.atan2(F.by-hy,F.bx-hx)-.9,tx=hx+Math.cos(a)*14,ty=hy+Math.sin(a)*14-4;line(Math.atan2(ty-hy,tx-hx),0,hyp(tx-hx,ty-hy),'#8a5a2e',1.5);
  const bob=F.ph==='wait'?Math.sin(T*4)*1+(F.nib>0?2:0):F.ph==='bite'?3+Math.sin(T*40):F.ph==='reel'?Math.sin(T*30)*1.5:0,bx=F.ph==='cast'?lerp(F.bx,tx,Math.max(0,F.t)/.35):F.bx,by=(F.ph==='cast'?lerp(F.by,ty,Math.max(0,F.t)/.35)-Math.sin(Math.max(0,F.t)/.35*Math.PI)*14:F.by)+bob;
  ctx.strokeStyle='rgba(230,240,245,.8)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo((tx+bx)/2,Math.max(ty,by)+(F.ph==='reel'?0:8),bx,by);ctx.stroke();px(bx-1,by-2,3,2,'#e5484d');px(bx-1,by,3,1,'#fff');if(F.ph==='bite')mark(bx,by-8,'!','#ff6b4a');return}
 const w=curWeapon(),set=WP[w].set;
 const col={espada:['#c79a5a','#e0c08a'],lamina:['#b9c4cc','#eef4f7'],espadaferro:['#8f98a3','#e6eef2'],lanca:['#a9b1b8','#d9e0e5'],lancaferro:['#7d868f','#eef4f7'],clava:['#8a5a2e','#a8743f'],martelo:['#efe8d4','#9fc4ff'],maca:['#7d848c','#cfd6dd'],espadalua:['#7aa0e0','#e8f4ff'],lancaosso:['#efe8d4','#9fc4ff'],espadanacar:['#a0e0d8','#ffffff'],lancaobs:['#2a2630','#8a7aa0'],marteloobs:['#2a2630','#c8553d']}[w]||['#9a9ea6','#e0e6ea'];
 let ang=null,ext=0;
 if(P.state==='atk'){const A=P.atkA,q=clamp((P.t-A.act[0])/(A.act[1]-A.act[0]),0,1),pre=P.t<A.act[0]?(P.t/A.act[0]):1;if(A.thrust){ang=base;ext=P.t<A.act[0]?-4*pre:q<1?10*Math.sin(q*Math.PI)+4:4}else{const side=A.side||1;ang=base+side*(-A.arc/2-(1-pre)*.25+A.arc*q)}}
 else if(P.state==='spin')ang=base+(P.t/P.atkA.dur)*6.283*2;else if(P.state==='charge')ang=base+Math.PI*.8;
 if(ang===null)return;
 if(w==='punho'){const r=P.state==='atk'?9:5;px(hx+Math.cos(ang)*r-1,hy+Math.sin(ang)*r-1,3,3,'#e8b48a');return}
 wGlow(w,ang,ext,line);if(WDRAW[w])WDRAW[w](line,ang,ext,hx,hy);
 else if(set==='espada'){const L=w==='espadanacar'?17:w==='espadalua'?16:w==='espadaferro'?15:w==='lamina'?14:12;line(ang,3,L,col[0],2);line(ang,5,L,col[1],1);px(hx+Math.cos(ang)*2-1,hy+Math.sin(ang)*2-1,3,3,'#6b4423')}
 else if(set==='lanca'){line(ang,-6+ext,16+ext,'#8a5a2e',2);line(ang,16+ext,21+ext,col[0],3);line(ang,19+ext,22+ext,col[1],1)}
 else{line(ang,2,11,w==='martelo'?'#c9c1a8':w==='maca'?'#5a4a3a':'#6b4423',2);const tx=hx+Math.cos(ang)*13,ty=hy+Math.sin(ang)*13;pel(tx,ty,3,3,col[0]);px(tx-1,ty-2,2,1,col[1])}
 if(P.state==='charge'&&P.ct>=.8&&Math.random()<.3)parts.push({x:hx+rnd(-6,6),y:hy+rnd(-8,4),vx:0,vy:-12,g:0,life:.3,max:.3,col:'#ffd23f',s:1});
}
function drawSlashes(){for(const s of slashes){const A=s.A,st=A.act[0],du=A.act[1]-A.act[0]+.1;if(s.t<st)continue;const q=(s.t-st)/du;if(q>1)continue;const cx=P.x,cy=P.y-7;ctx.lineCap='round';
 if(A.spin){const r=10+A.range*q;ctx.strokeStyle=`rgba(255,220,120,${.85*(1-q)})`;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(cx,cy+2,r,r*.6,0,0,6.283);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.5*(1-q)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy+2,r*.7,r*.42,0,0,6.283);ctx.stroke();continue}
 if(A.thrust){const a=s.a,r0=6,r1=A.range*Math.min(1,q*1.6);ctx.strokeStyle=A.big?`rgba(150,245,255,${.9*(1-q)})`:`rgba(255,255,255,${.8*(1-q)})`;ctx.lineWidth=A.big?4:2.5;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke();continue}
 const side=A.side||1,a0=s.a-side*A.arc/2,head=a0+side*A.arc*Math.min(1,q*1.5),tail=a0+side*A.arc*Math.max(0,q*1.5-.55),r=A.range*.85;
 ctx.strokeStyle=A.heavy?`rgba(255,200,120,${.9*(1-q)})`:A.big?`rgba(150,245,255,${.9*(1-q)})`:`rgba(255,255,255,${.85*(1-q)})`;ctx.lineWidth=A.heavy?6:A.big?5:3;ctx.beginPath();ctx.arc(cx,cy,r,Math.min(tail,head),Math.max(tail,head));ctx.stroke();
 ctx.strokeStyle=`rgba(255,255,255,${.35*(1-q)})`;ctx.lineWidth=A.big?3:2;ctx.beginPath();ctx.arc(cx,cy,r*.62,Math.min(tail,head),Math.max(tail,head));ctx.stroke()}}
function C(e,c){return e.flash>0?'#ffffff':c}
const SAQP={saq:{skin:'#c98a5a',hair:'#2a1a12',top:'#3a3a40',top2:'#5a5a60',pants:'#4a3a2a',band:'#a02a20'},saqa:{skin:'#a8724a',hair:'#6b3a1a',top:'#4a3a2a',top2:'#6a5a40',pants:'#3a3a40',band:'#c8a030'},saql:{skin:'#b97a4a',hair:'#1d1410',top:'#5a1a14',top2:'#8a2a20',pants:'#2a2a30',hat:'#2a1a12'}};
function drawSaq(e,x,y,tele){shadow(x,y,6,2.5);const dir=dirOf(P.x-e.x,P.y-e.y),ph=e.state==='chase'?Math.sin(T*14+e.x):0;
 const base=Math.atan2(e.dir.y,e.dir.x),hx=x,hy=y-9,side=e.si%2?-1:1,wc=tele&&Math.floor(T*14)%2?'#ff6b4a':'#b9c4cc';
 const weap=()=>{if(e.type==='saqa'){ctx.strokeStyle='#8a5a2e';ctx.lineWidth=1.5;const a=Math.atan2(P.y-e.y,P.x-e.x);ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*6,hy+Math.sin(a)*6);ctx.stroke();return}
  let a;if(e.state==='swingTele')a=base-side*1.5;else if(e.state==='swing')a=base-side*1.5+side*3*(1-Math.max(0,e.t)/.14);else if(e.state==='guard')a=Math.atan2(P.y-e.y,P.x-e.x)+1.57;else a=-1.1;
  const L=e.type==='saql'?15:12;ctx.lineCap='square';ctx.lineWidth=2;ctx.strokeStyle=wc;ctx.beginPath();ctx.moveTo(hx+Math.cos(a)*3,hy+Math.sin(a)*3);ctx.lineTo(hx+Math.cos(a)*L,hy+Math.sin(a)*L);ctx.stroke();px(hx+Math.cos(a)*2-1,hy+Math.sin(a)*2-1,3,3,'#4a2f1b')};
 if(dir==='u')weap();drawHuman(x,y,SAQP[e.type],dir,ph,{flash:e.flash>0});if(dir!=='u')weap();
 if(e.state==='guard'){const f=e.fa;ctx.strokeStyle='rgba(255,170,150,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-7,10,f-.9,f+.9);ctx.stroke()}
 if(e.state==='swing'){ctx.strokeStyle='rgba(255,120,90,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y-8,26,base-1.1,base+1.1);ctx.stroke()}
 if(tele)bang(x,y-24)}
function drawEnemy(e){
 const x=Math.round(e.x),y=Math.round(e.y),tele=e.state==='tele'||e.state==='swingTele',blink=Math.floor(T*14)%2===0;
 if(e.elite||e.type==='saql'){ctx.save();ctx.translate(e.x,e.y);ctx.scale(1.22,1.22);ctx.translate(-e.x,-e.y);if(e.elite){ctx.fillStyle=`rgba(255,80,40,${.25+.12*Math.sin(T*6)})`;ctx.beginPath();ctx.ellipse(x,y,10,4,0,0,6.283);ctx.fill()}}
 if(e.type==='slime'){const q=tele?1-e.t/.32:0,rx=6+q*2,ry=5-q*2,yy=y-e.z,wb=Math.sin(T*5+e.x)*.4;shadow(x,y,6-e.z*.2,2.5);pel(x,yy-ry,rx+wb,ry-wb,C(e,'#2e7a34'));pel(x,yy-ry-.5,rx-1+wb,ry-1,C(e,'#4fb04c'));pel(x-1,yy-ry-1.5,rx-2.5,ry-2,C(e,'#6fd068'));px(x-4,yy-ry*2+2,2,1,C(e,'#c4f4a8'));px(x-3,yy-ry*2+1,1,1,'#ffffff');px(x-rx+1,yy-1,rx*2-2,1,C(e,'#25602a'));px(x+3,yy-3,1,1,C(e,'#8ae07e'));px(x-2,yy-2,1,1,C(e,'#8ae07e'));const lx=clamp((P.x-e.x)/40,-1,1);px(x-3+lx,yy-ry-1,2,2,'#fff');px(x+1+lx,yy-ry-1,2,2,'#fff');px(x-2+lx*1.4,yy-ry,1,1,'#14301a');px(x+2+lx*1.4,yy-ry,1,1,'#14301a');if(tele){px(x-1+lx,yy-ry+2,3,1,'#14301a')}if(tele)bang(x,yy-16)}
 else if(e.type==='crab'){shadow(x,y,7,2.5);const up=tele;for(const s of[-1,1])for(let k=0;k<3;k++){px(x+s*(5+k)-(s<0?1:0),y-3+(k%2),1,2,C(e,'#8a2a1c'));px(x+s*(5+k)-(s<0?1:0),y-1+(k%2),1,1,C(e,'#5a1a12'))}pel(x,y-5,6,4,C(e,'#b8402c'));pel(x,y-5.5,5.5,3.2,C(e,'#d9533b'));pel(x-1,y-6.5,4,2,C(e,'#ee7a5a'));px(x-3,y-7,2,1,C(e,'#ffb08a'));px(x+2,y-5,1,1,C(e,'#a83a28'));px(x-1,y-4,1,1,C(e,'#a83a28'));px(x-5,y-3,10,1,C(e,'#8a2a1c'));const cy=up?y-12:y-7,cc=up&&blink?'#ff2b2b':'#e0614a';for(const s of[-1,1]){px(x+s*7-1,cy+2,2,y-5-cy,C(e,'#a83a28'));pel(x+s*8,cy,2.5,2,C(e,cc));px(x+s*8-(s<0?1:0),cy-2,1,2,C(e,'#ffb08a'));px(x+s*9-(s<0?1:0),cy-1,1,1,C(e,'#5a1a12'))}px(x-2,y-11,1,3,C(e,'#8a2a1c'));px(x+1,y-11,1,3,C(e,'#8a2a1c'));px(x-2,y-12,1,1,'#fff');px(x+1,y-12,1,1,'#fff');px(x-2,y-11,1,1,'#1d1410');px(x+1,y-11,1,1,'#1d1410');if(tele)bang(x,y-18)}
 else if(e.type==='boar'){shadow(x,y,9,3);const f=e.fx>=0?1:-1,run=e.state==='atk'||e.state==='chase'?Math.sin(T*22):0;ctx.save();ctx.translate(x,0);ctx.scale(f,1);
  px(-7,y-4+(run>0?-1:0),2,4,C(e,'#3b2414'));px(-3,y-4+(run<0?-1:0),2,4,C(e,'#4a2f1b'));px(2,y-4+(run>0?-1:0),2,4,C(e,'#3b2414'));px(5,y-4+(run<0?-1:0),2,4,C(e,'#4a2f1b'));px(-7,y-1+(run>0?-1:0),2,1,'#1d1410');px(5,y-1+(run<0?-1:0),2,1,'#1d1410');
  pel(-1,y-8,8,5,C(e,'#5e3c24'));pel(-1,y-8.5,7.5,4.3,C(e,'#7b5236'));pel(-2,y-10,6,3,C(e,'#946645'));px(-6,y-5,11,1,C(e,'#4e301c'));px(-4,y-12,5,1,C(e,'#a8784e'));for(let i=-7;i<5;i+=2){px(i,y-14,1,2,C(e,'#2a180c'));px(i+1,y-13,1,1,C(e,'#4a2f1b'))}pel(7,y-7,4,4,C(e,'#6b4528'));pel(7,y-8,3,2.5,C(e,'#8a5e3a'));px(10,y-8,3,3,C(e,'#c98a7a'));px(11,y-7,1,1,'#5a2a20');px(9,y-6,1,3,'#f4efe2');px(9,y-7,1,1,'#ffffff');px(7,y-10,2,1,tele&&blink?'#ff2b2b':'#1d1410');px(7,y-11,1,1,C(e,'#c8a080'));px(4,y-13,2,2,C(e,'#5e3c24'));px(-10,y-9,2,1,C(e,'#4a2f1b'));px(-11,y-10,1,1,C(e,'#4a2f1b'));
  ctx.restore();if(tele)bang(x,y-20)}
 else if(e.type==='shade'){ctx.globalAlpha=e.alpha*.88;const yy=y-6+Math.sin(T*4+e.x)*2;shadow(x,y,5,2);pel(x,yy-4,6,6,C(e,'#3a2459'));pel(x,yy-5,5,5,C(e,'#5b3a8a'));px(x-5,yy+1,3,4,C(e,'#3a2459'));px(x-1,yy+2,3,3,C(e,'#3a2459'));px(x+3,yy+1,2,4,C(e,'#3a2459'));px(x-3,yy-6,2,2,tele?'#ff4b8a':'#ffb3ea');px(x+1,yy-6,2,2,tele?'#ff4b8a':'#ffb3ea');ctx.globalAlpha=1;if(tele)bang(x,yy-14)}
 else if(e.type==='hermit'){shadow(x,y,8,3);const fa=e.fa,cx=x+Math.cos(fa)*8,cy=y-4+Math.sin(fa)*4;for(const s of[-1,1])for(let k=0;k<2;k++)px(x+s*(6+k*2)-1,y-2+k,1,2,C(e,'#a83a28'));
  if(Math.sin(fa)<0){pel(cx,cy,3,2,C(e,'#d9533b'));px(cx-2,cy-3,1,2,'#3b1a12');px(cx+1,cy-3,1,2,'#3b1a12')}
  pel(x,y-7,8,7,C(e,'#c98b5a'));pel(x-1,y-8,6,5,C(e,'#e0a874'));px(x-1,y-9,3,1,'#8f5a32');px(x+1,y-8,1,2,'#8f5a32');px(x-2,y-7,3,1,'#8f5a32');px(x-4,y-15,1,2,'#8f5a32');px(x,y-16,1,2,'#8f5a32');px(x+4,y-15,1,2,'#8f5a32');
  if(Math.sin(fa)>=0){pel(cx,cy,3,2,C(e,tele&&blink?'#ff2b2b':'#d9533b'));px(cx-2,cy-1,1,1,'#3b1a12');px(cx+1,cy-1,1,1,'#3b1a12')}
  if(e.state!=='stun'){ctx.strokeStyle='rgba(255,230,190,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y-6,11,7,0,fa-1,fa+1);ctx.stroke()}if(tele)bang(x,y-20)}
 else if(e.type==='frog'){const q=tele?1-e.t/.5:0,hop=e.state==='chase'?Math.abs(Math.sin(T*5+e.x))*2:0,yy=y-hop;shadow(x,y,6,2.5);px(x-7,yy-2,3,2,C(e,'#3f5a22'));px(x+4,yy-2,3,2,C(e,'#3f5a22'));pel(x,yy-5,6,4,C(e,'#55702c'));pel(x,yy-5.5,5.5,3.3,C(e,'#6f8f3a'));pel(x-1,yy-6.5,4,2.2,C(e,'#8fb04f'));pel(x,yy-3,3.5,1.5,C(e,'#c8c890'));px(x-3,yy-6,2,1,C(e,'#3f5a22'));px(x+2,yy-5,2,1,C(e,'#3f5a22'));px(x+1,yy-7,1,1,C(e,'#3f5a22'));px(x-4,yy-3,8,1,C(e,'#3f5a22'));
  if(q>0){pel(x-6,yy-5,1+q*2,1+q*2,'#e0b04a');pel(x+6,yy-5,1+q*2,1+q*2,'#e0b04a')}pel(x-3,yy-9,2,2,C(e,'#c8a028'));pel(x+3,yy-9,2,2,C(e,'#c8a028'));px(x-4,yy-10,2,1,C(e,'#ffe27a'));px(x+2,yy-10,2,1,C(e,'#ffe27a'));px(x-3,yy-10,1,2,'#1d1410');px(x+3,yy-10,1,2,'#1d1410');if(tele)bang(x,yy-16)}
 else if(e.type==='fly'){const yy=y-10+Math.sin(T*20+e.x)*1.5,wf=Math.floor(T*30)%2;shadow(x,y,3,1);px(x-2,yy,4,3,C(e,tele?'#5a1a10':'#2a2a20'));px(x-2,yy+1,4,1,'#e0b04a');ctx.globalAlpha=.7;px(x-4-wf,yy-2,3,2,'#dce6f0');px(x+1+wf,yy-2,3,2,'#dce6f0');ctx.globalAlpha=1;px(x-2,yy,1,1,'#ff3b30');px(x+1,yy,1,1,'#ff3b30')}
 else if(e.type==='skel')drawSkel(e,x,y,tele);
 else if(e.type==='saq'||e.type==='saqa'||e.type==='saql')drawSaq(e,x,y,tele);
 else if(e.type==='dummy')drawDummy(e);
 else if(e.type==='golem')drawGolem(e);else if(e.type==='toad')drawToad(e);else if(e.type==='warden')drawWarden(e);else if(DRAW[e.type])DRAW[e.type](e,x,y,tele);
 if(e.state==='guard'&&e.type!=='hermit'&&e.type!=='saq'&&e.type!=='saqa'&&e.type!=='saql'){ctx.strokeStyle='rgba(255,170,150,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-6,11,e.fa-.9,e.fa+.9);ctx.stroke()}
 if(e.state==='stun'&&!EN[e.type].boss)stars(x,y-20,7);
 if(e.broken){const b=.5+.5*Math.sin(T*14);ctx.strokeStyle=`rgba(255,220,120,${.5+.4*b})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,e.r+6+b*2,(e.r+6)/2.4,0,0,6.283);ctx.stroke()}
 const hh=EN[e.type].boss?0:(e.type==='saq'||e.type==='saqa'||e.type==='saql'?26:20);
 if(hh&&e.state==='alert')mark(x,y-hh,'?','#ffd23f');else if(hh&&e.bang>0)mark(x,y-hh,'!','#ff9a40');
 if(e.elite){px(x-3,y-23,7,2,'#ffd23f');px(x-3,y-25,1,2,'#ffd23f');px(x,y-25,1,2,'#ffd23f');px(x+3,y-25,1,2,'#ffd23f')}
 if(e.elite||e.type==='saql')ctx.restore();
 const bh=y-(e.elite||e.type==='saql'?32:e.type==='dummy'?30:24);if(e.hp<e.max&&!EN[e.type].boss&&e.state!=='bones'&&e.type!=='dummy'){const w=14;px(x-w/2,bh,w,2,'rgba(0,0,0,.6)');px(x-w/2,bh,Math.max(1,Math.round(w*e.hp/e.max)),2,'#ff6b4a')}
 if((e.pos>0||e.broken)&&!EN[e.type].boss&&e.pm){const w=14,q=e.broken?1:e.pos/e.pm;px(x-w/2,bh+3,w,2,'rgba(0,0,0,.6)');px(x-w/2,bh+3,Math.max(1,Math.round(w*q)),2,e.broken?(Math.floor(T*10)%2?'#fff3b0':'#ffd23f'):'#e0c060')}
}
function drawSkel(e,x,y,tele){
 if(e.state==='bones'){const j=e.t<1.5?Math.sin(T*40):0;shadow(x,y,6,2);pel(x+j,y-2,6,2,'#d8d2bc');px(x-4+j,y-4,3,1,'#efe8d4');px(x+2+j,y-3,4,1,'#efe8d4');px(x-2+j,y-6,4,3,'#efe8d4');px(x-1+j,y-5,1,1,'#2a2724');return}
 shadow(x,y,5,2);const bc=C(e,'#e8e2cc'),dk='#8a8270',f=Math.sign(P.x-e.x)||1,w=e.state==='chase'?Math.sin(T*14+e.x):0;
 px(x-2,y-5+(w>0?-1:0),1,5,bc);px(x+1,y-5+(w<0?-1:0),1,5,bc);px(x-2,y-6,4,1,bc);px(x,y-12,1,6,dk);for(let i=0;i<3;i++)px(x-3,y-11+i*2,6,1,bc);
 px(x-4,y-11,1,5,bc);px(x+3,y-11,1,5,bc);px(x-3,y-17,6,5,C(e,'#efe8d4'));px(x-2,y-15,1,2,tele?'#ff3b30':'#ffb340');px(x+1,y-15,1,2,tele?'#ff3b30':'#ffb340');px(x-2,y-13,4,1,dk);
 const base=Math.atan2(e.dir.y,e.dir.x);let a;if(e.state==='swingTele')a=base-(e.si%2?-1:1)*1.5;else if(e.state==='swing')a=base-(e.si%2?-1:1)*1.5+(e.si%2?-1:1)*3*(1-e.t/.14);else a=f>0?-.9:-2.2;
 const hx=x+f*3,hy=y-9;ctx.lineWidth=2;ctx.lineCap='square';ctx.strokeStyle=tele&&Math.floor(T*14)%2?'#ff6b4a':'#8f8a80';ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*12,hy+Math.sin(a)*12);ctx.stroke();
 if(e.state==='swing'){ctx.strokeStyle='rgba(255,120,90,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y-8,24,base-1.1,base+1.1);ctx.stroke()}
 if(tele)bang(x,y-21)}
function drawDummy(e){const x=Math.round(e.x),y=Math.round(e.y),f=e.flash>0,wob=e.flash>0?Math.sin(T*60)*1.5:0;shadow(x,y,6,2.5);
 px(x-1,y-6,2,6,'#6b4423');px(x-5,y-1,10,2,'#5a3418');
 const bx=x+wob;px(bx-5,y-22,10,15,f?'#fff':'#c9a35a');px(bx-5,y-22,10,2,f?'#fff':'#e0c08a');px(bx-4,y-14,8,1,'#8a6a3a');px(bx-4,y-10,8,1,'#8a6a3a');
 ctx.strokeStyle='#c8553d';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(bx,y-15,3.5,0,6.283);ctx.stroke();px(bx-1,y-16,2,2,'#c8553d');
 px(bx-3,y-29,6,6,f?'#fff':'#d9b07a');px(bx-3,y-29,6,1,'#e0c08a');px(bx-2,y-27,1,1,'#3a2a1a');px(bx+1,y-27,1,1,'#3a2a1a');
 let a;const base=Math.atan2(e.dir.y,e.dir.x);if(e.state==='swingTele')a=base-1.5;else if(e.state==='swing')a=base-1.5+3*(1-Math.max(0,e.t)/.14);else a=.6;
 ctx.strokeStyle=e.state==='swingTele'&&Math.floor(T*14)%2?'#ff6b4a':'#8a5a2e';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx,y-18);ctx.lineTo(bx+Math.cos(a)*14,y-18+Math.sin(a)*14);ctx.stroke();
 if(e.state==='swingTele')bang(x,y-36);if(e.state==='stun')stars(x,y-34,7)}
function drawGolem(e){
 const x=Math.round(e.x),y=Math.round(e.y-(e.z||0)),sl=e.state==='sleep'||e.state==='return'||e.state==='wake'&&e.t>.6;shadow(e.x,e.y,13,4);
 const rune=e.state==='stuck'||e.state==='stun'||sl?'#35606a':e.phase===2?'#ff7a3c':'#6ff3ff',raise=e.state==='slamTele'||e.state==='volleyTele',dy=sl?4:0;
 px(x-9,y-8,6,8,C(e,'#5f6168'));px(x+3,y-8,6,8,C(e,'#5f6168'));px(x-12,y-26+dy,24,18,C(e,'#7d7f86'));px(x-12,y-26+dy,24,3,C(e,'#9a9ca3'));px(x+6,y-23+dy,6,15,C(e,'#66686f'));
 px(x-6,y-20+dy,2,8,rune);px(x-2,y-16+dy,6,2,rune);px(x+3,y-22+dy,2,4,rune);px(x-12,y-26+dy,5,2,'#6d8f4e');
 const ay=raise?y-38:sl?y-18:y-24;px(x-19,ay,7,14,C(e,'#6f7178'));px(x+12,ay,7,14,C(e,'#6f7178'));px(x-19,ay+11,7,5,C(e,'#5a5c63'));px(x+12,ay+11,7,5,C(e,'#5a5c63'));
 px(x-6,y-34+dy*2,12,9,C(e,'#8a8c93'));px(x-6,y-34+dy*2,12,2,C(e,'#a3a5ab'));const ec=sl?'#2b2b2b':e.phase===2?'#ff4a2a':'#ffb340';px(x-4,y-30+dy*2,3,2,ec);px(x+1,y-30+dy*2,3,2,ec);
 if(e.state==='stun'||e.state==='stuck')stars(x,y-40,10);if(e.state==='sleep'&&Math.floor(T*1.5)%2){ctx.font='9px "Pixelify Sans",monospace';ctx.fillStyle='#d8ffff';ctx.textAlign='center';ctx.fillText('z',x+12,y-38)}}
function drawToad(e){
 const x=Math.round(e.x),y=Math.round(e.y-(e.z||0)),sl=e.state==='sleep'||e.state==='return'||e.state==='wake'&&e.t>.6,p2=e.phase===2;shadow(e.x,e.y,17,5);
 const sac=e.state==='tongueTele'||e.state==='spitTele'||e.state==='summonTele'?1-Math.max(0,e.t)/.8:0,body=C(e,'#6f8f3a'),dkc=C(e,'#4f6a2a');
 pel(x-14,y-3,4,3,dkc);pel(x+14,y-3,4,3,dkc);pel(x,y-10+(sl?2:0),16,11,dkc);pel(x,y-12+(sl?2:0),14,9,body);
 [[-8,-15],[6,-17],[-2,-10],[9,-11],[-10,-9],[2,-16]].forEach(([a,b])=>px(x+a,y+b,2,2,p2?'#a04a3a':'#3f5a22'));px(x-6,y-18,5,1,C(e,'#8fb04f'));
 if(sac>0)pel(x,y-5,4+sac*6,2+sac*4,'#e8a060');px(x-11,y-11,22,1,'#2a3a15');
 const ey=y-21+(sl?3:0);pel(x-7,ey,4,4,body);pel(x+7,ey,4,4,body);if(sl){px(x-9,ey,5,1,'#2a3a15');px(x+5,ey,5,1,'#2a3a15')}else{pel(x-7,ey-1,3,3,'#ffd23f');pel(x+7,ey-1,3,3,'#ffd23f');px(x-7,ey-3,1,5,'#1d1410');px(x+7,ey-3,1,5,'#1d1410')}
 if(e.tl>0&&(e.state==='tongue'||e.state==='stuck')){const mx=e.x+e.dir.x*10,my=e.y-9+e.dir.y*5,L=135*e.tl;ctx.lineCap='round';ctx.strokeStyle='#c04a60';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+e.dir.x*L,my+e.dir.y*L);ctx.stroke();ctx.strokeStyle='#e0607a';ctx.lineWidth=2;ctx.stroke();pel(mx+e.dir.x*L,my+e.dir.y*L,3,3,'#ff8aa8')}
 if(e.state==='stun'||e.state==='stuck')stars(x,y-30,12);if(e.state==='sleep'&&Math.floor(T*1.5)%2){ctx.font='9px "Pixelify Sans",monospace';ctx.fillStyle='#d8ffff';ctx.textAlign='center';ctx.fillText('z',x+16,y-26)}}
function drawWarden(e){
 const x=Math.round(e.x),y=Math.round(e.y),sl=e.state==='sleep'||e.state==='return',p2=e.phase===2;ctx.globalAlpha=e.alpha===undefined?1:e.alpha;shadow(e.x,e.y,9,3);
 const cl=C(e,'#3a3050'),cd=C(e,'#2a2238');for(let i=0;i<24;i++){const w=3+Math.floor(i/4);px(x-w,y-24+i,w*2,1,i%5===4?cd:cl)}for(let i=-7;i<7;i+=3)px(x+i,y-1,2,1,'#141018');
 if(p2){px(x-9,y-6,1,6,'#ff4a2a');px(x+8,y-8,1,6,'#ff4a2a')}
 px(x-4,y-33,8,8,cd);px(x-3,y-31,6,5,C(e,'#e8e2cc'));const ec=sl?'#3c3a44':p2?'#ff3b30':'#6ff3ff';px(x-2,y-30,1,2,ec);px(x+1,y-30,1,2,ec);px(x-2,y-27,4,1,'#c9c1a8');
 const lx=x-9,ly=y-18;px(lx,ly-6,1,6,'#5a4a3a');px(lx-2,ly,5,5,'#5a4a3a');px(lx-1,ly+1,3,3,sl||e.clone?'#4a3a2a':'#ffd27a');if(!sl&&!e.clone)LIGHTS.push([lx,ly+2,40]);
 const base=Math.atan2(e.dir.y,e.dir.x),side=e.si%2?-1:1;let a;if(e.state==='swingTele'||e.state==='ambushTele')a=base-side*1.6;else if(e.state==='swing')a=base-side*1.6+side*3.2*(1-Math.max(0,e.t)/.14);else a=-1.9;
 const hx=x+6,hy=y-20,L=22,tx=hx+Math.cos(a)*L,ty=hy+Math.sin(a)*L,tele=e.state==='swingTele'||e.state==='ambushTele';
 ctx.lineCap='square';ctx.lineWidth=2;ctx.strokeStyle='#4a3f36';ctx.beginPath();ctx.moveTo(hx-Math.cos(a)*4,hy-Math.sin(a)*4);ctx.lineTo(tx,ty);ctx.stroke();
 ctx.strokeStyle=tele&&Math.floor(T*14)%2?'#ff6b4a':'#cfd6dd';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(tx-Math.cos(a+1.6)*7,ty-Math.sin(a+1.6)*7,7,a+1.6-1.4,a+1.6+.2);ctx.stroke();
 if(e.state==='swing'){ctx.strokeStyle=p2?'rgba(255,90,60,.75)':'rgba(150,240,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y-12,32,base-1.15,base+1.15);ctx.stroke()}
 ctx.globalAlpha=1;if(tele)bang(x,y-38);if(e.state==='stun')stars(x,y-40,9)}
function drawProj(p){if(p.kind==='rock'){shadow(p.x,p.y+6,4,1.5);pel(p.x,p.y,4,4,p.friendly?'#6ff3ff':p.molten?'#ff6a2a':'#7d8189');px(p.x-2,p.y-3,2,2,p.friendly?'#d8ffff':p.molten?'#ffd23f':'#a9adb4');if(p.molten)LIGHTS.push([p.x,p.y,22])}
 else if(p.kind==='ember'){pel(p.x,p.y,3,3,p.friendly?'#6ff3ff':'#ff6a2a');px(p.x-1,p.y-1,2,1,'#ffd23f');LIGHTS.push([p.x,p.y,18])}
 else if(p.kind==='glob'||p.kind==='spit'){pel(p.x,p.y,p.r,p.r,p.friendly?'#6ff3ff':'#8fb04f');px(p.x-1,p.y-2,2,1,p.friendly?'#d8ffff':'#c6ec88')}
 else if(p.kind==='wisp'){pel(p.x,p.y,4,4,p.friendly?'#6ff3ff':'#2f8f7a');pel(p.x,p.y,2,2,p.friendly?'#d8ffff':'#9fffe0');LIGHTS.push([p.x,p.y,22])}
 else if(p.kind==='arrow'){const a=Math.atan2(p.vy,p.vx);ctx.strokeStyle='#efe8d4';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p.x-Math.cos(a)*7,p.y-Math.sin(a)*7);ctx.lineTo(p.x,p.y);ctx.stroke();px(p.x-1,p.y-1,2,2,'#cfd6dd')}
 else{px(p.x-1,p.y-1,3,3,p.friendly?'#9a9ea6':'#c88a5a');px(p.x-1,p.y-1,1,1,'#d9dde2')}if(p.friendly&&p.kind!=='arrow'&&p.kind!=='pellet')LIGHTS.push([p.x,p.y,20])}
function drawCritter(c){const x=Math.round(c.x),y=Math.round(c.y);
 if(c.type==='bird'||c.type==='gull'){const yy=y-c.z,fl=c.st==='fly',wf=fl?Math.floor(T*20)%2:0,col=c.type==='gull'?'#f4efe2':'#8a5a3a';ctx.globalAlpha=Math.max(0,c.a);if(!fl)shadow(x,y,2,1);px(x-2,yy-3,4,3,col);px(x+(c.f>0?2:-3),yy-4,2,2,col);px(x+(c.f>0?4:-4),yy-3,1,1,c.type==='gull'?'#ffb340':'#e0a040');if(fl){px(x-4,yy-4-wf*2,3,1,col);px(x+2,yy-4-wf*2,3,1,col)}else px(x-1,yy,1,1,'#3a2a1a');if(c.type==='gull')px(x-2,yy-2,3,1,'#9aa0a6');ctx.globalAlpha=1}
 else if(c.type==='capy'){shadow(x,y,7,2.5);ctx.save();ctx.translate(x,0);ctx.scale(c.f||1,1);const sit=c.st==='sit';pel(0,y-5+(sit?1:0),7,4,'#8a5a32');pel(-1,y-6+(sit?1:0),6,3,'#a0703c');px(4,y-9+(sit?1:0),4,4,'#8a5a32');px(7,y-8+(sit?1:0),2,2,'#6b4423');px(5,y-9+(sit?1:0),1,1,'#1d1410');px(3,y-10+(sit?1:0),1,1,'#6b4423');if(!sit){px(-5,y-2,2,2,'#6b4423');px(3,y-2,2,2,'#6b4423')}ctx.restore()}
 else if(c.type==='butterfly'){const wf=Math.floor(T*14+c.ph)%2;px(x,y-12,1,2,'#3a2a1a');px(x-2+wf,y-13,2,2,'#ffd23f');px(x+1-wf,y-13,2,2,'#ffd23f')}
 else if(c.type==='firefly'){const b=.5+.5*Math.sin(T*3+c.ph*5);ctx.globalAlpha=b;px(x,y-10,2,2,'#e8ff8a');ctx.globalAlpha=1;if(b>.5)LIGHTS.push([x,y-10,10])}
 else if(c.type==='fish'){ctx.globalAlpha=.35;pel(x,y,4,2,'#0d3550');px(x+(c.vx>0?-6:4),y-1,2,2,'#0d3550');ctx.globalAlpha=1}}
function drawAnimal(a){const x=Math.round(a.x),y=Math.round(a.y);shadow(x,y,4,1.5);ctx.save();ctx.translate(x,0);ctx.scale(a.f||1,1);const pk=a.st==='peck'&&Math.floor(T*6)%2;px(-3,y-6,6,4,'#f4efe2');px(-4,y-5,2,2,'#d9d3c4');px(2,y-9+(pk?3:0),3,3,'#f4efe2');px(3,y-10+(pk?3:0),2,1,'#e5484d');px(5,y-8+(pk?3:0),1,1,'#ffd23f');px(3,y-8+(pk?3:0),1,1,'#1d1410');px(-1,y-2,1,2,'#e0a040');px(1,y-2,1,2,'#e0a040');ctx.restore()}
function drawNPC(n){const d=hyp(P.x-n.x,P.y-n.y);shadow(n.x,n.y,6,2.5);outlined(n.x,n.y,()=>drawHuman(n.x,n.y,n.pal,dirOf(n.fx,n.fy||1),(n.vx||n.vy)?Math.sin(n.walk*12):0));
 if(d<70&&!n.vill||d<40){ctx.font='bold 7px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='#10141a';ctx.strokeText(n.name,n.x,n.y-24);ctx.fillStyle=n.vill?'#dbe9ec':'#ffd23f';ctx.fillText(n.name,n.x,n.y-24)}
 if(n.sayT>0){ctx.font='7px "Pixelify Sans",monospace';const w=Math.min(150,ctx.measureText(n.say).width+8);ctx.fillStyle='rgba(246,241,228,.95)';ctx.fillRect(n.x-w/2,n.y-46,w,13);ctx.fillStyle='#14202a';ctx.textAlign='center';let s=n.say;while(ctx.measureText(s).width>w-6&&s.length>4)s=s.slice(0,-2);if(s!==n.say)s+='…';ctx.fillText(s,n.x,n.y-37)}}
function drawDecals(){
 for(const q of puddles){const a=Math.min(1,q.life)*.55;ctx.fillStyle=`rgba(120,170,40,${a})`;ctx.beginPath();ctx.ellipse(q.x,q.y,q.r,q.r*.55,0,0,6.283);ctx.fill();if(Math.random()<.1)parts.push({x:q.x+rnd(-q.r*.6,q.r*.6),y:q.y+rnd(-3,3),vx:0,vy:-8,g:0,life:.4,max:.4,col:'#c6ec88',s:1})}
 for(const e of enemies){if(e.state==='slamTele'||e.state==='hopTele'){const R=e.type==='toad'?32:44,q=clamp(1-e.t/e.tt,0,1);ctx.fillStyle=`rgba(255,60,40,${.12+.2*q})`;ctx.beginPath();ctx.ellipse(e.tx,e.ty,R,R/2,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,90,60,.9)';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='rgba(255,90,60,.35)';ctx.beginPath();ctx.ellipse(e.tx,e.ty,R*q,R*q/2,0,0,6.283);ctx.fill()}
  if(e.state==='chargeTele'||e.state==='tongueTele'){const L=e.state==='tongueTele'?145:180,oy=e.state==='tongueTele'?9:4;ctx.save();ctx.translate(e.x,e.y-oy);ctx.rotate(Math.atan2(e.dir.y,e.dir.x));ctx.fillStyle=`rgba(255,60,40,${.18+.18*Math.sin(T*30)})`;ctx.fillRect(0,-8,L,16);ctx.restore()}}}
function drawRaft(){const b=Math.sin(T*2.2)*.7;spr(SP.jangada[0],raft.x,raft.y+b);if(Math.random()<.04)parts.push({x:raft.x+rnd(-14,14),y:raft.y+5,vx:rnd(-4,4),vy:0,g:0,life:.6,max:.6,col:'#cdeef6',s:1})}
function render(){
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#1d4f74';ctx.fillRect(0,0,cv.width,cv.height);if(!tiles)return;
 chunkTick++;chunkMade=0;LIGHTS=[];const Sz=S*cam.z,vw=cv.width/Sz,vh=cv.height/Sz,sx=shake>0?rnd(-shake,shake)*.6:0,sy=shake>0?rnd(-shake,shake)*.6:0;
 const L=Math.round((cam.x-vw/2+sx)*Sz)/Sz,Tp=Math.round((cam.y-vh/2+sy)*Sz)/Sz;ctx.setTransform(Sz,0,0,Sz,-L*Sz,-Tp*Sz);
 const cx0=Math.floor(L/(CS*TS)),cy0=Math.floor(Tp/(CS*TS)),cx1=Math.floor((L+vw)/(CS*TS)),cy1=Math.floor((Tp+vh)/(CS*TS));
 for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){if(cx<-1||cy<-1||cx*CS>W||cy*CS>H)continue;ctx.drawImage(chunkCanvas(cx,cy),cx*CS*TS,cy*CS*TS)}
 prefetchChunks(cx0,cy0,cx1,cy1);
 const tx0=Math.max(0,Math.floor(L/TS)-1),ty0=Math.max(0,Math.floor(Tp/TS)-1),tx1=Math.min(W-1,Math.ceil((L+vw)/TS)+1),ty1=Math.min(H-1,Math.ceil((Tp+vh)/TS)+2);
 for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){const k=ty*W+tx,t=tiles[k];if(floorG[k]){const X=tx*TS,Y=ty*TS;ctx.fillStyle='#a0703c';ctx.fillRect(X,Y,TS,TS);ctx.fillStyle='#8a5a2e';for(let p=3;p<TS;p+=4)ctx.fillRect(X,Y+p,TS,1);ctx.fillRect(X+((ty%2)?4:11),Y,1,TS)}
  if(t===14){if((tx*7+ty*13)%9===0&&LIGHTS.length<40)LIGHTS.push([tx*TS+8,ty*TS+8,26]);const q=Math.sin(T*2.2+tx*1.3+ty*.7);if(q>.7){ctx.fillStyle=`rgba(255,220,90,${(q-.7)*1.6})`;ctx.fillRect(tx*TS+((tx*5+ty*3)%11),ty*TS+((tx*3+ty*7)%12),4,2)}if(Math.random()<.004)parts.push({x:tx*TS+rnd(2,14),y:ty*TS+rnd(2,14),vx:0,vy:-14,g:0,life:.6,max:.6,col:'#ffd23f',s:1});continue}
  if(t>1&&t!==7)continue;const s=Math.sin(T*1.6+tx*.9+ty*1.7);if(s>.86){ctx.fillStyle=t===7?'rgba(120,150,110,.35)':t?'rgba(230,250,255,.55)':'rgba(190,230,250,.35)';ctx.fillRect(tx*TS+((tx*7+ty*3)%10),ty*TS+((tx*5+ty*11)%13),4,1)}
  if(weather.rain>.3&&Math.random()<.004*weather.rain)parts.push({x:tx*TS+rnd(0,16),y:ty*TS+rnd(0,16),vx:0,vy:0,g:0,life:.3,max:.3,col:'#cdeef6',s:1})}
 const list=[];
 for(let ty=ty0;ty<=ty1+2;ty++)for(let tx=tx0-1;tx<=tx1+1;tx++){if(tx<0||ty<0||tx>=W||ty>=H)continue;const n=nodeGrid[ty*W+tx];if(!n||n.gone)continue;if(ND[n.type].flat){spr(SP.tapete[0],n.x,n.y);continue}list.push([n.type==='canteiro'?n.y-8:ND[n.type].low?n.y-14:n.y,0,n])}
 drawDecals();drawLot();drawFires();drawHazards();drawBossMarks();drawFxMarks();
 for(const c of schools){if(c.x<L-30||c.x>L+vw+30||c.y<Tp-30||c.y>Tp+vh+30)continue;for(let i=0;i<3;i++){const q=((T*.6+i/3)%1);ctx.strokeStyle=`rgba(220,245,255,${.5*(1-q)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(c.x,c.y,4+q*14,(4+q*14)*.45,0,0,6.283);ctx.stroke()}if(Math.random()<.15)parts.push({x:c.x+rnd(-8,8),y:c.y+rnd(-3,3),vx:0,vy:-8,g:0,life:.4,max:.4,col:'#e8f8ff',s:1})}
 const inV=(x,y,m)=>x>L-m&&x<L+vw+m&&y>Tp-m&&y<Tp+vh+m+30;
 if(raft)list.push([raft.y-5,5,raft]);
 for(const e of enemies)if(!e.dead&&inV(e.x,e.y,60))list.push([e.y,1,e]);
 if(P&&state!=='title')list.push([P.y,2,P]);
 for(const it of items)list.push([it.y,3,it]);for(const p of projs)list.push([p.y+6,4,p]);
 for(const c of critters)if(inV(c.x,c.y,20))list.push([c.y,6,c]);for(const a of animals)if(inV(a.x,a.y,20))list.push([a.y,7,a]);for(const n of npcs)if(inV(n.x,n.y,40))list.push([n.y,8,n]);for(const p of PROPS)if(inV(p.x,p.y,40))list.push([p.y,9,p]);
 list.sort((a,b)=>a[0]-b[0]);
 for(const[,k,o]of list){if(k===0)drawNode(o);else if(k===1){if(EN[o.type].boss)outlined(o.x,o.y,()=>drawEnemy(o),420,420,null,210);else outlined(o.x,o.y,()=>drawEnemy(o))}else if(k===2)outlined(P.x,P.y,drawPlayer);else if(k===5)drawRaft();else if(k===3){shadow(o.x,o.y+1,3,1.2);ctx.drawImage(ICV[o.id],Math.round(o.x-4),Math.round(o.y-7-o.z-(o.z<=0?Math.sin(T*5+o.x)*1:0)))}else if(k===4)drawProj(o);else if(k===6)outlined(o.x,o.y,()=>drawCritter(o));else if(k===7)outlined(o.x,o.y,()=>drawAnimal(o));else if(k===9)drawProp(o);else drawNPC(o)}
 if(P&&state==='play'&&P.build&&!P.boat){const{tx,ty}=frontTile();ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){if(Math.abs(i)+Math.abs(j)>4)continue;ctx.strokeRect((tx+i)*TS+.5,(ty+j)*TS+.5,TS-1,TS-1)}}
 if(P&&state==='play'){const id=curSel();if(id&&IT[id].place&&P.state!=='dead'&&P.state!=='fish'&&!P.boat&&(!activeBoss||P.build)&&(id!=='jangada'||canPlace(id,frontTile().tx,frontTile().ty))){const{tx,ty}=frontTile(),ok=canPlace(id,tx,ty);if(id==='piso'){ctx.fillStyle='rgba(192,138,80,.5)';ctx.fillRect(tx*TS,ty*TS,TS,TS)}else if(id==='galinha'){ctx.globalAlpha=.55;ctx.drawImage(ICV.galinha,tx*TS+4,ty*TS+4);ctx.globalAlpha=1}else{const sp=SP[id];if(sp)spr(sp[0],tx*TS+8,ty*TS+(id==='jangada'?10:12),.55);else{ctx.globalAlpha=.55;ctx.drawImage(ICV[id],tx*TS+4,ty*TS+4);ctx.globalAlpha=1}}ctx.strokeStyle=ok?'rgba(160,255,140,.9)':'rgba(255,90,70,.9)';ctx.lineWidth=1;ctx.strokeRect(tx*TS+.5,ty*TS+.5,TS-1,TS-1)}
  if(I.rm>.35&&(tools.estilingue||tools.arco)&&P.state!=='dead'){const a=Math.atan2(I.ry,I.rx);ctx.fillStyle='rgba(255,255,255,.75)';for(let k=10;k<80;k+=7)ctx.fillRect(Math.round(P.x+Math.cos(a)*k),Math.round(P.y-7+Math.sin(a)*k),2,2)}
  if(P.lock){const e=P.lock,h=(EN[e.type].h||20)*(e.elite?1.22:1)+8,b=Math.sin(T*6)*1.5;ctx.fillStyle='#ffd23f';ctx.strokeStyle='#2a1a05';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(e.x-4,e.y-h-6+b);ctx.lineTo(e.x+4,e.y-h-6+b);ctx.lineTo(e.x,e.y-h+b);ctx.closePath();ctx.fill();ctx.stroke()}}
 drawLobs();drawRoofs();drawSlashes();
 for(const p of parts){ctx.globalAlpha=clamp(p.life/p.max,0,1);ctx.fillStyle=p.col;ctx.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}ctx.globalAlpha=1;
 ctx.textAlign='center';for(const t of texts){ctx.globalAlpha=clamp(1.6-t.t*1.8,0,1);ctx.font=`bold ${t.size}px "Pixelify Sans",monospace`;ctx.lineWidth=2.5;ctx.strokeStyle='#10141a';ctx.strokeText(t.txt,t.x,t.y);ctx.fillStyle=t.col;ctx.fillText(t.txt,t.x,t.y)}ctx.globalAlpha=1;
 ctx.setTransform(1,0,0,1,0,0);
 const il=P&&state!=='title'?islAt(P.x,P.y):0;
 if(il===2){ctx.fillStyle='rgba(40,60,20,.16)';ctx.fillRect(0,0,cv.width,cv.height)}else if(il===6){ctx.fillStyle='rgba(90,30,10,.13)';ctx.fillRect(0,0,cv.width,cv.height)}else if(il===3){ctx.fillStyle='rgba(50,50,90,.18)';ctx.fillRect(0,0,cv.width,cv.height)}
 const fogA=il===2?.6:il===3&&isNight()?.5:0,FG=il===2?FOGB:FOG;if(fogA>0){ctx.globalAlpha=fogA;const fs=256*Sz*1.6,ox=((-L*Sz*.9-T*9*Sz)%fs+fs)%fs-fs,oy=((-Tp*Sz*.9-T*4*Sz)%fs+fs)%fs-fs;for(let y=oy;y<cv.height;y+=fs)for(let x=ox;x<cv.width;x+=fs)ctx.drawImage(FG,x,y,fs,fs);ctx.globalAlpha=1}
 const dk=state==='title'||!P?0:darkness();
 if(dk>.01){dctx.setTransform(1,0,0,1,0,0);dctx.globalCompositeOperation='source-over';dctx.clearRect(0,0,dark.width,dark.height);dctx.fillStyle=`rgba(10,16,48,${dk})`;dctx.fillRect(0,0,dark.width,dark.height);dctx.globalCompositeOperation='destination-out';
  const light=(wx,wy,r)=>{const X=(wx-L)*Sz,Y=(wy-Tp)*Sz,R=r*Sz;if(X<-R||Y<-R||X>dark.width+R||Y>dark.height+R)return;const gr=dctx.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');dctx.fillStyle=gr;dctx.fillRect(X-R,Y-R,R*2,R*2)};
  if(P&&state!=='title')light(P.x,P.y-6,64);for(const l of LIGHTS)light(l[0],l[1],l[2]+Math.sin(T*9+l[0])*2);
  ctx.drawImage(dark,0,0);ctx.globalCompositeOperation='lighter';for(const l of LIGHTS){if(l[2]<50)continue;const X=(l[0]-L)*Sz,Y=(l[1]-Tp)*Sz,R=l[2]*.6*Sz,gr=ctx.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,`rgba(255,140,50,${.2*dk})`);gr.addColorStop(1,'rgba(255,140,50,0)');ctx.fillStyle=gr;ctx.fillRect(X-R,Y-R,R*2,R*2)}ctx.globalCompositeOperation='source-over'}
 if(weather.rain>.02&&P&&state!=='title'){const n=Math.round(170*weather.rain),w=cv.width,h=cv.height;ctx.strokeStyle=`rgba(200,220,255,${.35+.2*weather.rain})`;ctx.lineWidth=Math.max(1,Sz*.35);ctx.beginPath();for(let i=0;i<n;i++){const x=((i*97.31+T*60*(1+i%3))%w+w)%w,y=((i*57.13*7+T*(520+i%5*40)*Sz/3)%h+h)%h;ctx.moveTo(x,y);ctx.lineTo(x-2*Sz,y+7*Sz)}ctx.stroke()}
 drawGuide(L,Tp,Sz,S);
 if(P&&state==='play'){for(const e of enemies){if(e.dead||e.type==='dummy')continue;if(!(e.state==='tele'||e.state==='swingTele'||e.state==='chargeTele'||e.state==='slamTele'||e.state==='tongueTele'||e.state==='spitTele'||e.state==='volleyTele'||e.state==='ambushTele'))continue;
  const gx=(e.x-L)*Sz,gy=(e.y-10-Tp)*Sz,m=26*Math.min(2,S/2);if(gx>0&&gy>0&&gx<cv.width&&gy<cv.height)continue;if(hyp(e.x-P.x,e.y-P.y)>360)continue;
  const cx=cv.width/2,cy=cv.height/2,a=Math.atan2(gy-cy,gx-cx),k=Math.min((cv.width/2-m)/Math.abs(Math.cos(a)||1e-3),(cv.height/2-m)/Math.abs(Math.sin(a)||1e-3)),ax=cx+Math.cos(a)*k,ay=cy+Math.sin(a)*k,u=S*3.5,bl=.6+.4*Math.sin(T*24);
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle=`rgba(255,70,50,${bl})`;ctx.strokeStyle='#2a0d05';ctx.lineWidth=S*.8;ctx.beginPath();ctx.moveTo(u*1.4,0);ctx.lineTo(-u*.8,-u);ctx.lineTo(-u*.8,u);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}}
}
