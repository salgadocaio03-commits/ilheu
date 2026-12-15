'use strict';
/* ===== v0.12.5 Visual 3 "Clareira": sol e sombras, árvores grandes, capim que balança e vida no ar =====
   Só visual (mais o capim que se corta com a arma). Nada aqui vai para o save. */
const clH=(x,y,s)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041))|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const CLOFF={};const CL={rdt:1/60,sun:{a:0,dx:0,dy:0},bio:'verde',trees:[],gN:0,cut:0};
const fxOn=()=>settings.efx!==false;

/* ---------- vento: rajadas que atravessam os campos ---------- */
const WIND={s:.6};
function windAt(x,y){return WIND.s*(.45*Math.sin(T*.85-(x*.011+y*.006))+.16*Math.sin(T*2.2-x*.031))}

/* ---------- sol: a sombra gira e cresce com a hora ---------- */
function sunNow(){const h=hour(),up=clamp((h-5.3)/1.6,0,1)*clamp((19.2-h)/1.6,0,1),k=clamp((h-12.3)/6.5,-1,1),a=(72-k*58)*Math.PI/180,len=.42+.95*Math.pow(Math.abs(k),1.5);
 return{a:up*.34*(1-weather.rain*.7),dx:Math.cos(a)*len,dy:Math.sin(a)*len*.6}}

/* ---------- sombras: tudo numa camada, sem escurecer duas vezes ---------- */
const SHCV=document.createElement('canvas'),shx=SHCV.getContext('2d');let SHREC=false,SHOBJ=null;
function shadow(x,y,rx,ry){if(SHREC){if(SHOBJ)SHOBJ._sh=[x-SHOBJ.x,y-SHOBJ.y,rx,ry,T];return}const g=MCTX;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
const TREEY={tree:1,palm:1,pine:1,deadtree:1};
function nodeSpr(n){let a;if(n.type==='tree')return(n.tx*7+n.ty*13)&1?SP.treeM[n.v%SP.treeM.length]:SP.tree[n.v%SP.tree.length];
 if(n.type==='bush')a=SP.bush[n.empty?1:0];else if(n.type==='totem')a=SP.totem[flags['totem'+n.isl]?1:0];else if(n.type==='bau')a=SP.bau[n.open?1:0];else{const arr=SP[n.type];a=arr&&arr.length?arr[n.v%arr.length]:null}return a&&a.c?a:null}
function hull(p){p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(let i=p.length-1;i>=0;i--){const q=p[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}lo.pop();up.pop();return lo.concat(up)}
function clShadows(list,L,Tp,Sz){
 const sun=CL.sun;if(sun.a<.012||CLOFF.sh)return;const vw=Math.ceil(cv.width/Sz)+3,vh=Math.ceil(cv.height/Sz)+3;if(SHCV.width!==vw||SHCV.height!==vh){SHCV.width=vw;SHCV.height=vh}
 const Lf=Math.floor(L),Tf=Math.floor(Tp),dx=sun.dx,dy=sun.dy,g=shx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,vw,vh);g.setTransform(1,0,0,1,-Lf,-Tf);g.fillStyle=g.strokeStyle='#08120d';g.lineCap='round';
 const E=(x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),0,0,6.283);g.fill()},
  Cap=(x,y,w,h)=>{g.lineWidth=w;g.beginPath();g.moveTo(x,y-.5);g.lineTo(x+dx*h,y+dy*h-.5);g.stroke()},
  Box=(x,y,w,d,h)=>{const tx=dx*h,ty=dy*h,p=[];for(const[a,b]of[[x-w/2,y-d],[x+w/2,y-d],[x-w/2,y],[x+w/2,y]]){p.push([a,b]);p.push([a+tx,b+ty])}const q=hull(p);g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)g.lineTo(q[i][0],q[i][1]);g.closePath();g.fill()};
 for(const e of list){const k=e[1],o=e[2];
  if(k===0){const n=o,d0=ND[n.type];if(d0.flat)continue;const s=nodeSpr(n);
   if(!s){const r=n._sh;if(r&&T-r[4]<.4){E(n.x+r[0],n.y+r[1],r[2],r[3]);Cap(n.x+r[0],n.y+r[1],r[2]*1.3,r[2]*1.6)}else if(d0.sh)E(n.x,n.y,d0.sh,d0.sh>14?5:2.5);continue}
   const w=s.c.width,h=s.ay;
   if(TREEY[n.type]){const R=n.type==='pine'?w*.36:n.type==='deadtree'?w*.22:w*.4,hc=h*(n.type==='pine'?.55:.66);E(n.x+1,n.y,4,2);Cap(n.x,n.y,3,hc*.75);g.beginPath();g.ellipse(n.x+dx*hc,n.y+dy*hc,R,R*.72,0,0,6.283);g.fill()}
   else if(d0.low&&h<12)E(n.x+dx*2,n.y,w*.4,2);
   else if(h>=w*1.3&&w<=18){E(n.x,n.y,w*.35,2);Cap(n.x,n.y,Math.max(2,w*.45),h*.9)}
   else if(h<10)E(n.x+dx*h*.6,n.y,w*.42,Math.max(1.6,h*.32));
   else Box(n.x,n.y-1,w*.86,Math.min(10,h*.3),h*.8)}
  else{const r=o._sh;if(!r||T-r[4]>.4)continue;const x=o.x+r[0],y=o.y+r[1],rx=r[2],ry=r[3];
   if(k===4||k===3||(o.z>2&&k===6)){E(x+dx*3,y,rx,ry);continue}
   const ht=k===1?((EN[o.type]&&EN[o.type].h)||rx*2.4):k===6||k===7?rx*2:17;E(x,y,rx*.85,ry);Cap(x,y,Math.max(2,rx*1.25),ht*.85)}}
 cloudsInto(g,Lf,Tf,vw,vh);
 const c=ctx;c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.globalAlpha=sun.a;c.drawImage(SHCV,Math.round((Lf-L)*Sz),Math.round((Tf-Tp)*Sz),vw*Sz,vh*Sz);c.restore()}

/* ---------- árvores maiores, com folhagem texturizada e luz do alto à esquerda ---------- */
const TP6=[['#122a16','#1b4220','#25562a','#316a33','#438040','#5e9a4e'],['#0e2722','#153a30','#1d4d3d','#27624b','#38795c','#529472'],['#252810','#363e14','#4a581b','#5f7024','#7c8a32','#9aa646']];
function bigTree(pal,v,flip){const W2=46,H2=56,ax=23,ay=54;return pxs(W2,H2,ax,ay,(set0,get)=>{const set=(x,y,c)=>set0(flip?W2-1-x:x,y,c),gt=(x,y)=>get(flip?W2-1-x:x,y),R=mulberry(311+v*97),j=n=>(R()-.5)*2*n;
 /* tronco com raízes */
 for(let y=33;y<=ay;y++){const fl=y>ay-3?(y-(ay-3)):0;for(let x=20-fl;x<=25+fl;x++){const t=(x-(20-fl))/(5+fl*2);set(x,y,t<.2?BARK[2]:t<.7?BARK[1]:BARK[0])}}
 for(let y=36;y<ay-2;y+=3)set(21+(y%2),y,BARK[0]);set(19,ay,BARK[0]);set(26,ay,BARK[0]);
 /* copa de bolas */
 const cl=[[23,21,12]];for(let i=0;i<9;i++){const a=i/9*6.283+j(.3),d=8+j(2.5);cl.push([23+Math.cos(a)*d*1.05,21+Math.sin(a)*d*.78,6.5+R()*3])}
 cl.push([14+j(1),29,6.5],[32+j(1),29,6.5],[23+j(1),31,7.5]);cl.sort((a,b)=>a[1]-b[1]);
 canopy((x,y,c)=>set(x,y,c),gt,cl,pal.slice(0,5),v*41+7);
 /* textura de folhas e brilhos */
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const c=gt(x,y),i=pal.indexOf(c);if(i<0||i>4)continue;const q=wn(x/2.1+v*9,y/2.1+5)*.9+(R()-.5)*.5;let ni=i;if(q>.55)ni=Math.min(4,i+1);else if(q<-.6)ni=Math.max(0,i-1);
  if(ni!==i)set(x,y,pal[ni])}
 for(let k=0;k<34;k++){const x=Math.round(10+R()*22),y=Math.round(6+R()*16);const c=gt(x,y),i=pal.indexOf(c);if(i>=3){set(x,y,pal[5]);if(R()<.4)set(x+1,y,pal[4])}}
 /* folhas penduradas na borda de baixo */
 for(let k=0;k<7;k++){const x=Math.round(9+R()*28);let y=40;while(y>10&&!gt(x,y))y--;if(y>12){set(x,y+1,pal[1]);if(R()<.5)set(x,y+2,pal[0])}}})}
SP.tree=TP6.map((p,v)=>bigTree(p,v,false));SP.treeM=TP6.map((p,v)=>bigTree(p,v,true));
DN.tree=n=>{const s=nodeSpr(n),ox=n.shake>0?Math.sin(n.shake*60)*1.5:0;spr(s,n.x+ox,n.y);return true};
/* fica transparente quando você (ou um inimigo te caçando) está atrás */
function clFade(n){const d0=ND[n.type];if(!P||d0.flat)return 1;const s=nodeSpr(n);if(!s)return 1;const w=s.c.width,h=s.ay;if(h<26||w<16){n._fa=1;return 1}
 const behind=(x,y)=>y<n.y-2&&y>n.y-h+6&&Math.abs(x-n.x)<w*.42;let tg=behind(P.x,P.y-4)?.38:1;
 if(tg===1)for(const e of enemies){if(e.dead||EN[e.type].boss)continue;if((e.state==='chase'||e.state==='atk'||e.state==='tele')&&behind(e.x,e.y-4)){tg=.45;break}}
 const f=n._fa===undefined?1:n._fa;n._fa=f+(tg-f)*Math.min(1,CL.rdt*8);return n._fa>.985?1:n._fa}

/* ---------- capim alto ---------- */
const GRP={g:['#24501c','#2f6024','#3a702a','#4b8434','#5e9a3e','#7db352'],f:['#163a1a','#1d4522','#285a2a','#336a30','#43803c','#5a984a'],d:['#45412c','#57533a','#6e6a4b','#878158','#a39b6c','#c0b684'],
 r:['#1f362c','#2b4a38','#3a5e40','#4c7046','#62864e','#7c9c5c'],s:['#6a6a40','#848650','#9ea064','#b6b67a','#cac88e','#dcd8a6'],b:['#171416','#221e20','#2e292c','#3a3437','#4a4446','#5a5356']};
const GSW=9,GV=4,GRASS3={};
function gcv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),P_=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=w||y>=h)return;g.fillStyle=col;g.fillRect(x,y,1,1)};fn(P_);return c}
function mkClump(kind,v){const R=mulberry(1000+v*31+kind.charCodeAt(0)*7),p=GRP[kind],bl=[];
 const tall=kind==='r'?[10,17]:kind==='s'?[5,10]:kind==='f'?[6,10]:kind==='b'?[5,11]:[7,14],n=kind==='f'?6:kind==='s'?4:5+(R()*4|0),fl=kind==='g'&&v>=2;
 for(let i=0;i<n;i++)bl.push({x:4+R()*9,h:tall[0]+R()*(tall[1]-tall[0]),l:(R()-.5)*5,c:R(),head:kind==='r'&&R()<.45,fc:fl&&R()<.5?['#e8d36a','#e9e6d6','#b49ad0','#e08a6a'][R()*4|0]:null,em:kind==='b'&&R()<.25});
 const H=Math.ceil(tall[1])+4,Wd=18,frames=[];
 for(let k=0;k<GSW;k++){const sw=(k/(GSW-1)-.5)*(kind==='f'?4:7);
  frames.push(gcv(Wd,H,px_=>{
   if(kind==='f'){for(const b of bl){const a=-Math.PI*(.12+b.x/14*.76)+sw*.05;for(let i=0;i<b.h;i++){const t=i/b.h,x=9+Math.cos(a)*i+sw*t*t*.6,y=H-2+Math.sin(a)*i*1.05;px_(x,y,p[t<.3?2:t<.7?3:4]);if(i%2)px_(x+1,y,p[2]);if(i>2&&i%3===0)px_(x,y-1,p[t<.6?3:5])}}return}
   for(const b of bl){for(let j=0;j<b.h;j++){const t=j/b.h,x=b.x+(b.l+sw)*t*t,y=H-1-j;px_(x,y,p[t<.25?1:t<.55?2:t<.85?3:b.c<.4?5:4]);if(kind==='r'&&j<b.h*.6)px_(x+1,y,p[1])}
    const tx=b.x+(b.l+sw),ty=H-1-b.h;if(b.head){px_(tx,ty,'#5a3a22');px_(tx,ty+1,'#7a5030');px_(tx,ty+2,'#6a4428');px_(tx,ty-1,p[3])}if(b.fc){px_(tx,ty,b.fc);px_(tx+1,ty+1,b.fc)}if(b.em)px_(tx,ty,'#ff7a30')}}))}
 return{f:frames,h:H,ox:9}}
for(const k in GRP){GRASS3[k]=[];for(let v=0;v<GV;v++)GRASS3[k].push(mkClump(k,v))}
const STUB=gcv(10,4,px_=>{for(const[x,c]of[[1,'#4a6a30'],[3,'#5e8a3c'],[5,'#4a6a30'],[7,'#5e8a3c']]){px_(x,3,c);px_(x,2,c)}});
const GBEND=new Map(),GCUT=new Map();let GPOOL=[];
function grassKind(tx,ty){if(tx<1||ty<1||tx>=W-1||ty>=H-1)return 0;const k=ty*W+tx,t=tiles[k];if(nodeGrid[k]||floorG[k])return 0;const h=clH(tx,ty,seed),il=islT[k];let p=0,kd='g',n=1;
 if(t===3){const m=wn(tx/7+31,ty/7+17);p=m>.18?.9:m>-.05?.4:.14;if(m>.3&&clH(tx,ty,7)<.65)n=2;if(il===4)p*=.35}
 else if(t===4){p=.24;kd='f'}else if(t===8){p=.5;kd='d';if(clH(tx,ty,9)<.4)n=2}else if(t===7){p=.34;kd='r'}else if(t===6){p=.22;kd='r'}
 else if(t===2){const nb=tiles[k-1],nb2=tiles[k+1],nb3=tiles[k-W],nb4=tiles[k+W];p=(nb===3||nb2===3||nb3===3||nb4===3||nb===4||nb3===4)?.35:.025;kd='s'}
 else if(t===11){p=.08;kd='d'}else if(t===13){p=.08;kd='b'}
 return h<p?(n<<4)|('gfdrsb'.indexOf(kd)+1):0}
/* desenha o capim de um pedaço da tela e põe na lista de profundidade */
function clGrassList(list,tx0,ty0,tx1,ty1){if(!fxOn()||CLOFF.gs){CL.gN=0;return}let pi=0;const KS='gfdrsb';
 for(let ty=ty0;ty<=ty1+1;ty++)for(let tx=tx0;tx<=tx1;tx++){const g=grassKind(tx,ty);if(!g)continue;const n=g>>4,kd=KS[(g&15)-1];
  for(let i=0;i<n;i++){const id=(ty*W+tx)*2+i,a=clH(tx,ty,11+i),b=clH(tx,ty,23+i),c=clH(tx,ty,37+i);let o=GPOOL[pi];if(!o)o=GPOOL[pi]={};pi++;
   o.id=id;o.x=tx*TS+3+a*10+(i?5:0);o.y=ty*TS+4+b*11;o.c=GRASS3[kd][(c*GV)|0];o.ph=c*6.28;o.kd=kd;list.push([o.y,10,o])}}CL.gN=pi}
function drawGrass(o){const cut=GCUT.get(o.id);if(cut){if(T<cut){ctx.drawImage(STUB,Math.round(o.x)-5,Math.round(o.y)-3);return}GCUT.delete(o.id)}
 let tg=0;const near=(x,y,r)=>{const dx=o.x-x,dy=o.y-y;if(Math.abs(dx)<r&&Math.abs(dy)<r*.65)tg+=Math.sign(dx||1)*(1-Math.abs(dx)/r)*1.5};
 if(P&&!P.boat)near(P.x,P.y,11);if(CL.movers)for(const m of CL.movers)near(m.x,m.y,10);
 let b=GBEND.get(o.id)||0;b+=(clamp(tg,-1.6,1.6)-b)*Math.min(1,CL.rdt*9);if(Math.abs(b)<.01&&!tg)GBEND.delete(o.id);else GBEND.set(o.id,b);
 const C=o.c,w=Math.sin(T*2+o.ph+o.x*.03)*(o.kd==='f'?.12:.26)+windAt(o.x,o.y)*(o.kd==='f'?.35:1)+b,k=clamp(Math.round((w+1)/2*(GSW-1)),0,GSW-1);
 ctx.drawImage(C.f[k],Math.round(o.x)-C.ox,Math.round(o.y)-C.h+2)}
/* golpe corta o capim: pedacinhos voam, às vezes cai fibra; volta a crescer */
function clCutTick(){if(!P||!slashes.length||!fxOn())return;for(const s of slashes){const A=s.A;if(s._cut||s.t<A.act[0])continue;s._cut=1;
 const a=Math.atan2(P.fy,P.fx),R=A.range+4,cy=P.y-3;let n=0;
 for(let ty=Math.floor((P.y-R)/TS);ty<=Math.floor((P.y+R)/TS);ty++)for(let tx=Math.floor((P.x-R)/TS);tx<=Math.floor((P.x+R)/TS);tx++){const g=grassKind(tx,ty);if(!g)continue;const cnt=g>>4,kd='gfdrsb'[(g&15)-1];
  for(let i=0;i<cnt;i++){const id=(ty*W+tx)*2+i;if(GCUT.has(id))continue;const x=tx*TS+3+clH(tx,ty,11+i)*10+(i?5:0),y=ty*TS+4+clH(tx,ty,23+i)*11,dx=x-P.x,dy=y-cy,d=hyp(dx,dy);
   if(d>R||!(A.spin||Math.abs(angDiff(a,Math.atan2(dy,dx)))<=A.arc/2+.2||d<10))continue;GCUT.set(id,T+80+Math.random()*40);n++;
   const pal=GRP[kd];for(let q=0;q<5;q++)parts.push({x:x+rnd(-3,3),y:y-rnd(2,8),vx:rnd(-40,40)+dx*.8,vy:rnd(-70,-30),g:220,life:rnd(.4,.8),max:.8,col:pal[2+(q%3)],s:1});
   if(Math.random()<.05&&IT.fibra)drop('fibra',x,y,1)}}
 if(n)CL.cut+=n}}

/* ---------- pegadas ---------- */
const FP=[];let fpD=0,fpS=1,fpX=0,fpY=0;const FPC={2:'#9c8458',6:'#2c3020',13:'#221f23',9:'#6a563e',12:'#a87a68',11:'#8c8676',8:'#4e4a33'};
function clPrints(){if(!P||P.boat||P.state==='roll'||P.state==='dead'){fpX=P?P.x:0;fpY=P?P.y:0;return}const d=hyp(P.x-fpX,P.y-fpY);if(d>40){fpX=P.x;fpY=P.y;return}fpD+=d;fpX=P.x;fpY=P.y;
 if(fpD<7)return;fpD=0;fpS=-fpS;const t=tileAt(P.x,P.y),c=FPC[t];if(!c)return;const side=Math.abs(P.fx)>Math.abs(P.fy);FP.push({x:P.x+(side?0:fpS*1.5),y:P.y+(side?fpS*1:0),c,l:t===9||t===8?7:18,m:18,h:side});if(FP.length>90)FP.shift()}
function drawPrints(){drawRipples();for(const f of FP){if(f.l<=0)continue;ctx.globalAlpha=Math.min(.55,f.l/f.m*.8);ctx.fillStyle=f.c;ctx.fillRect(Math.round(f.x)-(f.h?1:0),Math.round(f.y),f.h?2:1,f.h?1:2)}ctx.globalAlpha=1}

/* ---------- vida no ar: pólen, esporos, cinza, folhas caindo ---------- */
const MOTES=[];for(let i=0;i<56;i++)MOTES.push({x:Math.random()*600,y:Math.random()*400,ph:Math.random()*6.28,s:.4+Math.random()*.8,k:Math.random()});
const LEAVES=[];
function moteStyle(){const b=CL.bio,n=isNight();if(b==='cinzas')return{c:'#8f898c',c2:'#ff8a40',vy:9,vx:4,a:.6,n:46};if(b==='ossos')return{c:'#c8d4f0',vy:-2,vx:7,a:.35,n:30};if(b==='brejo')return{c:n?null:'#b6d88a',vy:-4,vx:2,a:.4,n:34};
 if(b==='recife')return n?null:{c:'#f0fbff',vy:-1,vx:5,a:.35,n:16};if(n)return null;return{c:'#f1e7a8',vy:-1.5,vx:4,a:.45,n:b==='porto'?20:40}}
function drawAir(L,Tp,vw,vh){if(!fxOn())return;const st=moteStyle();
 if(st&&st.c){for(let i=0;i<st.n&&i<MOTES.length;i++){const m=MOTES[i],x=L+((m.x*3.1+T*(st.vx*m.s+WIND.s*6)+Math.sin(T*m.s+m.ph)*6)%vw+vw)%vw,y=Tp+((m.y*2.3+T*st.vy*m.s*(1+m.k)+Math.cos(T*m.s*.8+m.ph)*4)%vh+vh)%vh;
  ctx.globalAlpha=st.a*(.55+.45*Math.sin(T*2+m.ph));ctx.fillStyle=st.c2&&m.k>.86?st.c2:st.c;ctx.fillRect(Math.round(x),Math.round(y),1,1)}}
 for(const f of LEAVES){ctx.globalAlpha=f.rest>0?1:Math.max(0,f.life);ctx.fillStyle=f.c;const fl=Math.sin(T*9+f.ph)>0;ctx.fillRect(Math.round(f.x),Math.round(f.y),fl?2:1,1);if(!fl)ctx.fillRect(Math.round(f.x),Math.round(f.y)+1,1,1)}
 ctx.globalAlpha=1}
function leafTick(dt){for(const f of LEAVES){if(f.y<f.gy){f.y+=dt*(8+Math.sin(T*3+f.ph)*3);f.x+=dt*(Math.sin(T*2.4+f.ph)*10+WIND.s*7)}else{f.rest-=dt;if(f.rest<=0)f.life-=dt*.8}}
 for(let i=LEAVES.length-1;i>=0;i--)if(LEAVES[i].life<=0)LEAVES.splice(i,1);
 if(!fxOn()||CL.bio==='cinzas'||CL.bio==='ossos'||!CL.trees.length||LEAVES.length>40)return;if(Math.random()<dt*Math.min(1.6,CL.trees.length*.08)*(1+WIND.s)){const n=CL.trees[Math.random()*CL.trees.length|0];if(n.type!=='tree'&&n.type!=='palm')return;
  const pal=n.type==='palm'?['#4f8c45','#3e7e61']:TP6[n.v%3];LEAVES.push({x:n.x+rnd(-14,14),y:n.y-rnd(22,40),gy:n.y+rnd(-4,10),ph:Math.random()*6.28,c:Math.random()<.18?'#b39a3a':pal[3+(Math.random()*2|0)],rest:rnd(2,4),life:1})}}

/* ---------- sombra das nuvens ---------- */
const CLOUD=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),im=g.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const v=wn(x/4,y/4)*.72+wn(x/2,y/2+17)*.28,a=clamp((v-.16)/.28,0,1);im.data[(y*256+x)*4+3]=Math.round(a*255)}g.putImageData(im,0,0);return c})();
function cloudsInto(g,L,Tp,vw,vh){if(!fxOn()||CLOFF.cl)return;const sc=5,size=256*sc,ox=(T*5*(.6+WIND.s))%size,oy=(T*2)%size;
 g.globalAlpha=.5;g.imageSmoothingEnabled=true;const x0=Math.floor((L-ox)/size)*size+ox,y0=Math.floor((Tp-oy)/size)*size+oy;
 for(let y=y0;y<Tp+vh;y+=size)for(let x=x0;x<L+vw;x+=size)g.drawImage(CLOUD,x,y,size,size);g.globalAlpha=1;g.imageSmoothingEnabled=false}
function drawClouds(){}
/* ---------- cor da hora e vinheta ---------- */
const VIG=document.createElement('canvas');let VIGK='';
function drawGrade(){if(!P||state==='title'||CLOFF.gr)return;const h=hour(),bell=(c,w)=>Math.max(0,1-Math.abs(h-c)/w),gold=Math.round(bell(17.7,1.6)*20)/20,dawn=Math.round(bell(6,1.3)*20)/20,vin=settings.vin!==false;
 const key=cv.width+'x'+cv.height+'|'+gold+'|'+dawn+'|'+vin;if(key!==VIGK){VIGK=key;VIG.width=cv.width;VIG.height=cv.height;const g=VIG.getContext('2d'),w=cv.width,hh=cv.height;g.clearRect(0,0,w,hh);
  if(gold>0||dawn>0){g.fillStyle=gold>=dawn?`rgba(255,140,40,${.16*gold})`:`rgba(255,120,140,${.13*dawn})`;g.fillRect(0,0,w,hh)}
  if(vin){const G=g.createRadialGradient(w/2,hh*.52,Math.min(w,hh)*.42,w/2,hh*.52,Math.hypot(w,hh)*.56);G.addColorStop(0,'rgba(4,10,8,0)');G.addColorStop(.6,'rgba(4,10,8,.22)');G.addColorStop(1,'rgba(3,8,6,.62)');g.fillStyle=G;g.fillRect(0,0,w,hh)}
  VIG._e=gold>0||dawn>0||vin}
 if(VIG._e)ctx.drawImage(VIG,0,0)}

/* ---------- ondinhas na água rasa e poeira da esquiva ---------- */
const RIP=[];let ripT=0;
function rippleTick(dt){for(const r of RIP)r.t+=dt;while(RIP.length&&RIP[0].t>1.1)RIP.shift();if(!P||P.boat||!fxOn())return;const t=tileAt(P.x,P.y),mv=P.state==='move'||P.state==='roll';
 if((t===1||t===7)&&mv&&(ripT-=dt)<=0){ripT=.22;RIP.push({x:P.x,y:P.y+1,t:0,c:t===7?'150,180,150':'230,248,255'});if(RIP.length>24)RIP.shift()}
 if(P.state==='roll'&&[2,3,8,9,11,13,6].includes(t)&&Math.random()<.7){const c=t===2?'#d8c49a':t===13?'#6a646c':t===6?'#4a4a32':'#a89270';parts.push({x:P.x+rnd(-4,4),y:P.y-rnd(0,2),vx:rnd(-14,14),vy:rnd(-14,-4),g:0,life:rnd(.3,.55),max:.55,col:c,s:2})}}
function drawRipples(){for(const r of RIP){const q=r.t/1.1;ctx.strokeStyle=`rgba(${r.c},${.55*(1-q)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(r.x,r.y,3+q*10,(3+q*10)*.42,0,0,6.283);ctx.stroke()}}

/* ---------- por quadro ---------- */
function clTick(dt){CL.rdt=dt||1/60;if(!P||state==='title')return;CL.sun=sunNow();const il=islAt(P.x,P.y);CL.bio=il&&ISLB[il]?(il===4?'porto':ISLB[il].bio):'mar';if(il===3)CL.bio='ossos';else if(il===6)CL.bio='cinzas';else if(il===2)CL.bio='brejo';else if(il===5)CL.bio='recife';
 const tw=.55+weather.rain*.9+(CL.bio==='ossos'?.4:0)+(isNight()?-.2:0);WIND.s+=(tw-WIND.s)*Math.min(1,dt*.5);
 CL.movers=[];for(const e of enemies)if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<260)CL.movers.push(e);for(const n of npcs)if(hyp(n.x-P.x,n.y-P.y)<240)CL.movers.push(n);for(const a of animals)if(hyp(a.x-P.x,a.y-P.y)<200)CL.movers.push(a);
 for(const f of FP)f.l-=dt*(1+weather.rain*3);clPrints();clCutTick();leafTick(dt);rippleTick(dt);
 /* gafanhoto pulando do capim quando você passa */
 if(fxOn()&&state==='play'&&P.state==='move'&&Math.random()<dt*1.4){const g=grassKind(Math.floor(P.x/TS),Math.floor(P.y/TS));if(g&&'gd'.includes('gfdrsb'[(g&15)-1]))parts.push({x:P.x+rnd(-6,6),y:P.y-2,vx:rnd(-50,50),vy:rnd(-90,-60),g:300,life:.55,max:.55,col:(g&15)===3?'#a39b6c':'#7db352',s:1})}}
