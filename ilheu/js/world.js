'use strict';
/* ===== Ilhéu · mundo: geração, trilhas, zonas, vila, desenho em pedaços ===== */
let seed=1,tiles,islT,zoneP,trailD,lakeT,exMask,nodeGrid,floorG,nodes=[],mapCv,explored,ARENA={},TOTEMS=[],POIS=[],GROUPS=[],TRAILS={},VIL=null,wreckPt,startPt;
function addNode(type,tx,ty,v,extra){const d=ND[type];const n={type,tx,ty,x:tx*TS+8,y:ty*TS+12,hp:d.hp||1,gone:false,empty:false,shake:0,v:v||0,regrowAt:0};if(extra)Object.assign(n,extra);nodes.push(n);nodeGrid[ty*W+tx]=n;return n}
function removeNode(n){const i=nodes.indexOf(n);if(i>=0)nodes.splice(i,1);if(nodeGrid[n.ty*W+n.tx]===n)nodeGrid[n.ty*W+n.tx]=null}
function tileAt(x,y){const tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=W||ty>=H)return 0;return tiles[ty*W+tx]}
function islAt(x,y){const tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=W||ty>=H)return 0;return islT[ty*W+tx]}
function progAt(x,y){const tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=W||ty>=H)return -1;const z=zoneP[ty*W+tx];return z===255?-1:z/250}
function zoneAt(x,y){const p=progAt(x,y);return p<0?0:p<.2?0:p<.5?1:p<.86?2:3}
function spline(pts,step){const out=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)],L=hyp(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(2,Math.ceil(L/step));
 for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);out.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])])}}out.push(pts[pts.length-1].slice());return out}
function carve(x,y,rad,pt,bridge){const c=Math.ceil(rad);for(let j=-c;j<=c;j++)for(let i=-c;i<=c;i++){if(i*i+j*j>rad*rad)continue;const tx=Math.round(x)+i,ty=Math.round(y)+j;if(tx<2||ty<2||tx>=W-2||ty>=H-2)continue;const k=ty*W+tx,t=tiles[k];if(t===5||t===10&&pt!==10)continue;if(t===0&&!islT[k])continue;if(t<=1||t===7){if(bridge)tiles[k]=10}else tiles[k]=pt}}
function mask(tx,ty,r){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>r*r)continue;const x=tx+i,y=ty+j;if(x>=0&&y>=0&&x<W&&y<H)exMask[y*W+x]=1}}
function okLand(k){return natL(tiles[k])}
function genWorld(sd){
 const R=mulberry(sd),n1=noiseFn(R),n2=noiseFn(R),n3=noiseFn(R);
 tiles=new Uint8Array(W*H);islT=new Uint8Array(W*H);zoneP=new Uint8Array(W*H).fill(255);trailD=new Uint8Array(W*H).fill(255);lakeT=new Uint8Array(W*H);exMask=new Uint8Array(W*H);nodeGrid=new Array(W*H).fill(null);floorG=new Uint8Array(W*H);
 nodes=[];TOTEMS=[];POIS=[];GROUPS=[];ARENA={};TRAILS={};VIL=null;chunks.clear();
 for(const I of ISL){I.ca=Math.cos(I.ang);I.sa=Math.sin(I.ang)}
 /* 1. terreno */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=-9,bi=0;
  for(const I of ISL){const dx=x-I.cx,dy=y-I.cy,lim=I.r*I.el*1.7;if(dx>lim||dx<-lim||dy>lim||dy<-lim)continue;const u=dx*I.ca+dy*I.sa,v=-dx*I.sa+dy*I.ca,d=Math.hypot(u/(I.r*I.el),v/(I.r/I.el));if(d>1.6)continue;const e=.805+(fbm(n1,x/16+I.id*37,y/16+I.id*11)-.5)*.9-.75*d*d;if(e>best){best=e;bi=I.id}}
  let t=best<-.04?0:best<.03?1:best<.1?2:3;
  if(bi===5){t=best<-.1?0:best<.07?1:best<.16?2:12;if(t===12){const m=fbm(n2,x/11+50,y/11);if(m>.63)t=2;else if(best>.2&&fbm(n3,x/7,y/7)<.27){t=1;lakeT[y*W+x]=2}}}
  else if(t===3){const b=ISLB[bi].bio,m=fbm(n2,x/11+50,y/11);
   if(b==='verde'){if(m>.56&&best>.16)t=4;if(best>.32&&fbm(n3,x/9,y/9)<.28){t=1;lakeT[y*W+x]=1}}
   else if(b==='porto'){if(m>.64&&best>.22)t=4}
   else if(b==='brejo'){t=6;if(m>.6&&best>.17)t=7}
   else if(b==='cinzas'){t=13;if(m>.63)t=5;else if(best>.22&&fbm(n3,x/8,y/8)<.24)t=14}
   else{t=8;if(m>.64)t=5}}
  if(x<2||y<2||x>W-3||y>H-3)t=0;const i=y*W+x;tiles[i]=t;islT[i]=t>=1?bi:0}
 /* 2. jornada de cada ilha de aventura */
 for(const id of JOURNEY){const I=ISLB[id],ax=I.ca,ay=I.sa;
  const inI=(x,y)=>{x=Math.round(x);y=Math.round(y);return x>2&&y>2&&x<W-3&&y<H-3&&islT[y*W+x]===id},land=(x,y)=>{x=Math.round(x);y=Math.round(y);return inI(x,y)&&tiles[y*W+x]>=2&&tiles[y*W+x]!==7};
  let k=0;while(k<300&&inI(I.cx-ax*(k+1),I.cy-ay*(k+1)))k++;while(k>0&&!land(I.cx-ax*k,I.cy-ay*k))k--;
  const cove={x:Math.round(I.cx-ax*k),y:Math.round(I.cy-ay*k)};
  let k2=0;while(k2<300&&inI(I.cx+ax*(k2+1),I.cy+ay*(k2+1)))k2++;const lk=Math.max(4,k2-13),lair={x:Math.round(I.cx+ax*lk),y:Math.round(I.cy+ay*lk)};
  // covil
  const ent=Math.atan2(-ay,-ax);
  if(id===1){for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<=42)tiles[(lair.y+j)*W+lair.x+i]=5;
   for(let q=0;q<12;q++){const a=q/12*6.2832;if(Math.abs(angDiff(a,ent))<.5)continue;const tx=Math.round(lair.x+Math.cos(a)*5.6),ty=Math.round(lair.y+Math.sin(a)*5.6);if(!nodeGrid[ty*W+tx])addNode('pillar',tx,ty,R()<.4?1:0)}
   TOTEMS.push(addNode('totem',lair.x,lair.y,0,{isl:1}));ARENA[1]={tx:lair.x,ty:lair.y,x:lair.x*TS+8,y:lair.y*TS+12,hx:lair.x*TS+8+Math.cos(ent)*30,hy:lair.y*TS+12+Math.sin(ent)*30}}
  else if(id===2){for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d2=i*i+j*j,ii=(lair.y+j)*W+lair.x+i;if(d2<=50)tiles[ii]=6;else if(d2<=81&&islT[ii]===2&&tiles[ii]>=6&&R()<.55)tiles[ii]=7}
   const tx=Math.round(lair.x+ax*5),ty=Math.round(lair.y+ay*5);TOTEMS.push(addNode('totem',tx,ty,0,{isl:2}));ARENA[2]={tx:lair.x,ty:lair.y,x:lair.x*TS+8,y:lair.y*TS+12,hx:lair.x*TS+8-ax*16,hy:lair.y*TS+12-ay*16}}
  else if(id===5){for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const d2=i*i+j*j,ii=(lair.y+j)*W+lair.x+i;if(d2<=56){tiles[ii]=1;lakeT[ii]=0;islT[ii]=5}else if(d2<=100&&(tiles[ii]!==1||d2>72)){tiles[ii]=2;islT[ii]=5}}
   for(let q=0;q<11;q++){const a=q/11*6.2832;if(Math.abs(angDiff(a,ent))<.6)continue;const tx=Math.round(lair.x+Math.cos(a)*8.6),ty=Math.round(lair.y+Math.sin(a)*8.6);if(!nodeGrid[ty*W+tx])addNode('coral',tx,ty,R()<.5?1:0)}
   const tx=Math.round(lair.x+ax*8.4),ty=Math.round(lair.y+ay*8.4);tiles[ty*W+tx]=2;TOTEMS.push(addNode('totem',tx,ty,0,{isl:5}));ARENA[5]={tx:lair.x,ty:lair.y,x:lair.x*TS+8,y:lair.y*TS+12,hx:lair.x*TS+8,hy:lair.y*TS+12}}
  else if(id===6){for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const d2=i*i+j*j,ii=(lair.y+j)*W+lair.x+i;if(d2>130)continue;islT[ii]=6;if(d2<=64)tiles[ii]=5;else if(d2<=110)tiles[ii]=Math.abs(angDiff(Math.atan2(j,i),ent))<.45?5:14;else if(tiles[ii]<2||tiles[ii]===14)tiles[ii]=13}
   addNode('bigorna',lair.x+3,lair.y-2);for(const[i,j]of[[-5,-2],[4,4],[-3,5],[2,-5]])addNode('brasa',lair.x+i,lair.y+j);
   const tx=Math.round(lair.x+ax*5),ty=Math.round(lair.y+ay*5);TOTEMS.push(addNode('totem',tx,ty,0,{isl:6}));ARENA[6]={tx:lair.x,ty:lair.y,x:lair.x*TS+8,y:lair.y*TS+12,hx:lair.x*TS+8-ax*20,hy:lair.y*TS+12-ay*20}}
  else{for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<=50)tiles[(lair.y+j)*W+lair.x+i]=5;
   for(let q=0;q<14;q++){if(R()<.22)continue;const a=q/14*6.2832;if(Math.abs(angDiff(a,ent))<.45)continue;const tx=Math.round(lair.x+Math.cos(a)*6.3),ty=Math.round(lair.y+Math.sin(a)*6.3);if(!nodeGrid[ty*W+tx])addNode('tomb',tx,ty,R()<.4?1:0)}
   const tx=Math.round(lair.x+ax*4),ty=Math.round(lair.y+ay*4);TOTEMS.push(addNode('totem',tx,ty,0,{isl:3}));ARENA[3]={tx:lair.x,ty:lair.y,x:lair.x*TS+8,y:lair.y*TS+12,hx:lair.x*TS+8-ax*16,hy:lair.y*TS+12-ay*16}}
  mask(lair.x,lair.y,id===6?12:10);
  // trilha
  const s={x:cove.x+ax*2,y:cove.y+ay*2},e={x:lair.x-ax*7,y:lair.y-ay*7},pts=[],K=7,nx=-ay,ny=ax,amp=(I.r/I.el)*.34;
  for(let i=0;i<K;i++){const t=i/(K-1);let j=(i===0||i===K-1)?0:(R()*2-1)*amp,X=lerp(s.x,e.x,t)+nx*j,Y=lerp(s.y,e.y,t)+ny*j,tr=0;while(!land(X,Y)&&tr++<6){j*=.55;X=lerp(s.x,e.x,t)+nx*j;Y=lerp(s.y,e.y,t)+ny*j}pts.push([X,Y])}
  const sm=spline(pts,.4);let L=0;const smp=[];for(let i=0;i<sm.length;i++){if(i)L+=hyp(sm[i][0]-sm[i-1][0],sm[i][1]-sm[i-1][1]);smp.push([sm[i][0],sm[i][1],L,0,0])}
  for(let i=0;i<smp.length;i++){smp[i][2]/=L||1;const a=smp[Math.max(0,i-1)],b=smp[Math.min(smp.length-1,i+1)],dd=hyp(b[0]-a[0],b[1]-a[1])||1;smp[i][3]=(b[0]-a[0])/dd;smp[i][4]=(b[1]-a[1])/dd}
  const pt=PATHT[I.bio];for(const q of smp)carve(q[0],q[1],1.25,pt,true);
  TRAILS[id]={id,s:smp,cove,lair,ax,ay,len:L};
  mask(cove.x,cove.y,id===1?6:4)}
 /* 3. zonas: progresso pela trilha */
 const Q=new Int32Array(W*H);
 for(const id of JOURNEY){let qh=0,qt=0;for(const s of TRAILS[id].s){const k=Math.round(s[1])*W+Math.round(s[0]);if(islT[k]!==id)continue;if(zoneP[k]===255){Q[qt++]=k;zoneP[k]=Math.round(s[2]*250);trailD[k]=0}}
  while(qh<qt){const k=Q[qh++],x=k%W,y=(k/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const nk=ny*W+nx;if(islT[nk]!==id||zoneP[nk]!==255)continue;zoneP[nk]=zoneP[k];trailD[nk]=Math.min(254,trailD[k]+1);Q[qt++]=nk}}}
 /* 4. cidade: Porto Remendo */
 genCity(R);
 /* 5. pontos de interesse */
 const free=(tx,ty)=>{const k=ty*W+tx;return tx>2&&ty>2&&tx<W-3&&ty<H-3&&okLand(k)&&!nodeGrid[k]};
 const poi=(type,tx,ty,ex)=>{if(!free(tx,ty)){let f=null;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])if(free(tx+i,ty+j)){f=[tx+i,ty+j];break}if(!f)return null;tx=f[0];ty=f[1]}const n=addNode(type,tx,ty,ex&&ex.v||0,ex);POIS.push(n);mask(tx,ty,2);return n};
 const tPt=(tr,p)=>{let b=tr.s[0],bd=9;for(const s of tr.s){const d=Math.abs(s[2]-p);if(d<bd){bd=d;b=s}}return b};
 const side1=(tr,p,sd,dist)=>{const s=tPt(tr,p),nx=-s[4],ny=s[3];for(let d=dist;d>=2;d--){const x=Math.round(s[0]+nx*sd*d),y=Math.round(s[1]+ny*sd*d),k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&islT[k]===tr.id&&okLand(k)&&!nodeGrid[k])return{tx:x,ty:y}}return null};
 const side=(tr,p,sd,dist)=>{for(const dp of[0,.02,-.02,.04,-.04,.07,-.07])for(const s2 of[sd,-sd]){const r=side1(tr,clamp(p+dp,.03,.97),s2,dist);if(r)return r}return null};
 const clearing=(tx,ty,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(i*i+j*j>r*r)continue;const k=(ty+j)*W+tx+i;if(tiles[k]===4)tiles[k]=3;else if(tiles[k]===7)tiles[k]=6}mask(tx,ty,r+1)};
 for(const id of JOURNEY){const tr=TRAILS[id],sA=R()<.5?1:-1,pt=PATHT[ISLB[id].bio];
  {const p=side(tr,.03,sA,3);if(p)poi('placa',p.tx,p.ty,{isl:id})}
  {const p=side(tr,.28,sA,6);if(p){clearing(p.tx,p.ty,3);poi('tenda',p.tx,p.ty,{v:1});poi('bilhete',p.tx+2,p.ty+1,{lore:'a'+id})}}
  // mirante virado para o mar
  {let done=false;for(const sd of[sA,-sA]){if(done)break;const s=tPt(tr,.46),nx=-s[4]*sd,ny=s[3]*sd;for(let d=3;d<24;d++){const x=Math.round(s[0]+nx*d),y=Math.round(s[1]+ny*d);if(x<3||y<3||x>W-4||y>H-4)break;const k=y*W+x;if(tiles[k]<=1&&!lakeT[k]){const mx=Math.round(s[0]+nx*(d-2)),my=Math.round(s[1]+ny*(d-2));if(free(mx,my)){clearing(mx,my,2);for(let q=2;q<d-2;q+=.5)carve(s[0]+nx*q,s[1]+ny*q,.6,pt,false);poi('mirante',mx,my,{ang:Math.atan2(ny,nx),isl:id});done=true}break}}}
   if(!done){const p=side(tr,.46,sA,4);if(p)poi('mirante',p.tx,p.ty,{ang:Math.atan2(tr.ay,tr.ax),isl:id})}}
  {const p=side(tr,.62,-sA,6);if(p){clearing(p.tx,p.ty,3);for(const[i,j]of[[-2,-1],[2,-1],[-2,1]])if(free(p.tx+i,p.ty+j))addNode('pillar',p.tx+i,p.ty+j,1);poi('bau',p.tx,p.ty,{tier:CHT[id]})}}
  // ramais
  for(const[pp,sd,ty,ex]of[[.36,-sA,'bau',{tier:CHT[id]+.5}],[.72,sA,'bilhete',{lore:'b'+id}]]){const s=tPt(tr,pp),p=side(tr,pp,sd,14);if(!p)continue;const L=hyp(p.tx-s[0],p.ty-s[1]);if(L<6)continue;for(let q=0;q<L;q+=.5)carve(lerp(s[0],p.tx,q/L),lerp(s[1],p.ty,q/L),.7,pt,false);clearing(p.tx,p.ty,2);poi(ty,p.tx,p.ty,ex)}
  {const p=side(tr,.85,sA,3);if(p){clearing(p.tx,p.ty,2);poi('descanso',p.tx,p.ty,{isl:id})}}
  // acampamento de saqueadores
  {const cp={1:.7,2:.55,3:.42,5:.5,6:.5}[id],p=side(tr,cp,-sA,13);if(p){clearing(p.tx,p.ty,5);poi('tenda',p.tx-2,p.ty-2,{v:0});poi('tenda',p.tx+3,p.ty-1,{v:0});poi('fogacamp',p.tx,p.ty+1);poi('bau',p.tx+2,p.ty+2,{tier:CHT[id]+1});
   GROUPS.push({camp:1,tx:p.tx,ty:p.ty,x:p.tx*TS+8,y:p.ty*TS+12,isl:id,zone:2,comp:id===1?['saq','saq','saqa']:id===6?['saqf','saqf','saqa','saql']:['saq','saq','saqa','saql']})}}}
 /* 6. grupos de inimigos */
 const tgt={1:11,2:14,3:13,5:11,6:13};
 for(const id of JOURNEY){const I=ISLB[id],bb=I.r*I.el*1.3;let made=0,tries=0;
  while(made<tgt[id]&&tries++<4000){const x=Math.round(I.cx+(R()*2-1)*bb),y=Math.round(I.cy+(R()*2-1)*bb);if(x<3||y<3||x>W-4||y>H-4)continue;const k=y*W+x;if(islT[k]!==id)continue;const t=tiles[k];if(!natL(t)||exMask[k])continue;const z=zoneP[k];if(z===255)continue;const p=z/250;if(p<.2||p>.86)continue;const td=trailD[k];if(td<3||td>16)continue;
   if(GROUPS.some(gr=>hyp(gr.tx-x,gr.ty-y)<13))continue;
   const bio=I.bio,zone=p<.5?1:2;let ty,n;
   if(bio==='recife'){const q=R();if(q<.36){ty='gull';n=3}else if(q<.72){ty='reicrab';n=1}else{ty='hermit';n=2}}
   else if(bio==='cinzas'){const q=R();if(q<.42){ty='salam';n=2}else if(q<.72){ty='bat';n=3}else{ty='saqf';n=1}}
   else if(t===2){ty=R()<.55?'hermit':'crab';n=ty==='hermit'?1:2}
   else if(bio==='verde'){ty=R()<.55?'slime':'boar';n=ty==='slime'?2:1}
   else if(bio==='brejo'){if(t===7){ty='fly';n=4}else{ty=R()<.6?'frog':'fly';n=ty==='frog'?2:4}}
   else{ty='skel';n=2}
   if(zone===2&&ty!=='fly'&&ty!=='saqf')n++;
   GROUPS.push({tx:x,ty:y,x:x*TS+8,y:y*TS+12,isl:id,zone,comp:Array(n).fill(ty)});mask(x,y,3);made++}}
 {const I=ISLB[5];let made=0,tries=0;while(made<9&&tries++<6000){const x=Math.round(I.cx+(R()*2-1)*I.r*I.el*1.3),y=Math.round(I.cy+(R()*2-1)*I.r*1.1);if(x<3||y<3||x>W-4||y>H-4)continue;const k=y*W+x;if(tiles[k]!==1||islT[k]!==5||exMask[k]||lakeT[k])continue;let nl=false;for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]])if(natL(tiles[k+dy*W+dx]))nl=true;if(!nl||GROUPS.some(g=>hyp(g.tx-x,g.ty-y)<9))continue;const z=zoneP[k];GROUPS.push({tx:x,ty:y,x:x*TS+8,y:y*TS+8,isl:5,zone:z!==255&&z/250>.5?2:1,comp:['eel']});made++}}
 /* 7. vegetação e recursos */
 const T1=TRAILS[1];
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const k=y*W+x,t=tiles[k];if(!natL(t)||nodeGrid[k]||exMask[k])continue;const q=R(),v=R()*3|0,isl=islT[k],add=(ty,vv)=>addNode(ty,x,y,vv||0);
  if(t===2){if(isl===1||isl===4){if(q<.025)add('palm',v%2);else if(q<.06)add('pebble')}else if(isl===2){if(q<.03)add('reed');else if(q<.06)add('pebble')}else if(isl===5){if(q<.02)add('palm',v%2);else if(q<.045)add('ostra');else if(q<.07)add('alga');else if(q<.085)add('pebble')}else if(isl===6){if(q<.03)add('pebble');else if(q<.045)add('rock',v%2)}else{if(q<.015)add('bones');else if(q<.05)add('pebble')}}
  else if(t===3){if(isl===4){if(q<.02)add('tree',v);else if(q<.04)add('bush');else if(q<.07)add('fiber')}else{if(q<.045)add('tree',v);else if(q<.06)add('rock',v%2);else if(q<.085)add('bush');else if(q<.13)add('fiber');else if(q<.14)add('pebble')}}
  else if(t===4){if(q<.22)add('tree',v);else if(q<.25)add('bush');else if(q<.29)add('fiber');else if(q<.30)add('rock',v%2)}
  else if(t===6){if(q<.06)add('deadtree',v%2);else if(q<.13)add('reed');else if(q<.146)add('ironvein');else if(q<.166)add('mushroom');else if(q<.176)add('pebble')}
  else if(t===7){if(q<.05)add('reed')}
  else if(t===8){if(q<.07)add('pine',v%2);else if(q<.082)add('tomb',v%2);else if(q<.107)add('bones');else if(q<.119)add('moonrock');else if(q<.134)add('rock',v%2);else if(q<.149)add('pebble');else if(q<.169)add('fiber')}
  else if(t===5){if(isl===6){if(q<.04)add('obsveio');else if(q<.06)add('rock',v%2)}else if(q<.03)add('rock',v%2);else if(q<.04)add('moonrock')}
  else if(t===12){if(q<.04)add('coral',v%2);else if(q<.075)add('ostra');else if(q<.095)add('alga');else if(q<.105)add('ninho')}
  else if(t===13){if(q<.05)add('cinzarv',v%2);else if(q<.068)add('obsveio');else if(q<.085)add('rock',v%2);else if(q<.093)add('brasa');else if(q<.11)add('pebble')}}
 /* 8. início */
 const cv_=T1.cove;const wx=cv_.x,wy=cv_.y;if(nodeGrid[wy*W+wx])removeNode(nodeGrid[wy*W+wx]);addNode('wreck',wx,wy);wreckPt={x:wx*TS+8,y:wy*TS+12};
 const ux=-T1.ax,uy=-T1.ay;// para fora (mar)
 const rel=(a,b)=>[Math.round(wx-ux*b+uy*a),Math.round(wy-uy*b-ux*a)];
 for(const[ty,a,b]of[['pebble',-3,5],['pebble',4,6],['pebble',-5,3],['tree',-6,7],['tree',6,8],['fiber',2,7],['bush',-4,8],['bush',5,4]]){const[x,y]=rel(a,b),k=y*W+x;if(okLand(k)&&!nodeGrid[k])addNode(ty,x,y,R()*3|0)}
 startPt={x:wreckPt.x-ux*28,y:wreckPt.y-uy*28};if(tileAt(startPt.x,startPt.y)<2)startPt={x:wreckPt.x,y:wreckPt.y-28};
 mapCv=document.createElement('canvas');mapCv.width=W;mapCv.height=H;explored=new Uint8Array(W*H);
}
function moveEnt(e,dx,dy,canWalk,noNodes){
 let hit=false;const nx=e.x+dx;if(canWalk(tileAt(nx,e.y)))e.x=nx;else hit=true;const ny=e.y+dy;if(canWalk(tileAt(e.x,ny)))e.y=ny;else hit=true;
 if(!noNodes)nodesNear(e.x,e.y,1,n=>{const d0=ND[n.type];if(!(d0.solid||(d0.door&&!e.isP)))return;const cx=n.x,cy=n.y-3,m=d0.r+e.r,ddx=e.x-cx,ddy=e.y-cy,d=Math.hypot(ddx,ddy);if(d<m){if(d<.01){e.x+=m;return}e.x=cx+ddx/d*m;e.y=cy+ddy/d*m;hit=n}});
 return hit;
}
function nodesNear(x,y,rad,fn){const tx=Math.floor(x/TS),ty=Math.floor(y/TS);for(let j=ty-rad;j<=ty+rad;j++)for(let i=tx-rad;i<=tx+rad;i++){if(i<0||j<0||i>=W||j>=H)continue;const n=nodeGrid[j*W+i];if(n&&!n.gone)fn(n)}if(rad<2){for(const b of bigNear(x,y))fn(b)}}
function bigNear(x,y){const out=[];const tx=Math.floor(x/TS),ty=Math.floor(y/TS);for(let j=ty-2;j<=ty+2;j++)for(let i=tx-2;i<=tx+2;i++){if(Math.abs(i-tx)<2&&Math.abs(j-ty)<2)continue;if(i<0||j<0||i>=W||j>=H)continue;const n=nodeGrid[j*W+i];if(n&&!n.gone&&(n.type==='casa'||n.type==='tenda'||n.type==='wreck'))out.push(n)}return out}
const pWalk=t=>t!==0,boatWalk=t=>t<=1,flyer=e=>e.type==='shade'||e.type==='fly'||e.type==='gull'||e.type==='bat',walkFor=e=>e.type==='crab'||e.type==='hermit'||e.type==='reicrab'?(t=>t>=1&&t!==14):e.type==='eel'?(t=>t<=2):e.type==='salam'?(t=>t>=2):flyer(e)?(()=>true):(t=>t>=2&&t!==14);

/* ===== desenho do chão em pedaços ===== */
const chunks=new Map();let chunkTick=0;
const COL=['#1f5f8b','#3d9fc2','#e6cd8c','#6db554','#549e47','#8f8f86','#5d5a3c','#3f5b4a','#8a8a6a','#b89a64','#8a5a2e','#c8c2b0','#e3b09c','#4a4448','#e0541e','#2e2a2e'];
function chunkCanvas(cx,cy){const k=cx*1000+cy;let c=chunks.get(k);if(!c){c={cv:renderChunk(cx,cy),u:0};chunks.set(k,c);if(chunks.size>70){let ok=-1,ou=Infinity;for(const[kk,v]of chunks)if(v.u<ou){ou=v.u;ok=kk}chunks.delete(ok)}}c.u=chunkTick;return c.cv}
function renderChunk(cx,cy){
 const c=document.createElement('canvas');c.width=c.height=CS*TS;const g=c.getContext('2d'),x0=cx*CS,y0=cy*CS;
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:tiles[y*W+x],dot=(col,X,Y,w,h)=>{g.fillStyle=col;g.fillRect(X,Y,w,h)};
 for(let ty=y0;ty<y0+CS;ty++)for(let tx=x0;tx<x0+CS;tx++){const X=(tx-x0)*TS,Y=(ty-y0)*TS;if(tx<0||ty<0||tx>=W||ty>=H){dot(COL[0],X,Y,TS,TS);continue}
  const t=tiles[ty*W+tx],r2=mulberry((tx*73856093)^(ty*19349663)^seed),R=n=>r2()*n|0;dot(COL[t],X,Y,TS,TS);
  if(t===0){if(r2()<.3)dot('#24689a',X+R(12),Y+R(14),4,1)}
  else if(t===1){if(r2()<.4)dot('#4bb0d0',X+R(12),Y+R(14),3,1)}
  else if(t===2){for(let k=0;k<4;k++)dot(r2()<.5?'#d6b874':'#f3e0a8',X+R(15),Y+R(15),1,1)}
  else if(t===3||t===4){const d=t===3?['#5a9e45','#86c96a']:['#43873b','#66ad55'];for(let k=0;k<3;k++){const a=X+R(13),b=Y+R(12);dot(d[0],a,b+1,1,2);dot(d[0],a+2,b,1,3);dot(d[1],a+1,b,1,2)}if(r2()<.04)dot(r2()<.5?'#f4efe2':'#ffd23f',X+R(12)+1,Y+R(12)+1,2,2)}
  else if(t===5){dot('#7c7c74',X,Y+TS-1,TS,1);dot('#7c7c74',X+TS-1,Y,1,TS);dot('#a3a39a',X,Y,TS-1,1);if(r2()<.25)dot('#6d8f4e',X+R(10),Y+R(10),4,2);if(r2()<.2){dot('#6a6a63',X+4,Y+6,5,1);dot('#6a6a63',X+8,Y+7,1,3)}}
  else if(t===6){for(let k=0;k<4;k++)dot(r2()<.5?'#4a4830':'#6e6a48',X+R(15),Y+R(15),1+R(2),1);if(r2()<.12)dot('#475c3e',X+R(11),Y+R(13),4,2)}
  else if(t===7){if(r2()<.5)dot('#4d6e5a',X+R(12),Y+R(14),3,1);if(r2()<.12){const a=X+R(11),b=Y+R(11);dot('#5f8a3a',a,b,3,2);dot('#6f9a4a',a,b,1,1)}}
  else if(t===8){for(let k=0;k<3;k++){const a=X+R(13),b=Y+R(12);dot('#77775a',a,b+1,1,2);dot('#a2a07c',a+1,b,1,2)}if(r2()<.03)dot('#e8e2cc',X+R(13),Y+R(13),2,1)}
  else if(t===9){for(let k=0;k<5;k++)dot(r2()<.5?'#9c7f50':'#d0b880',X+R(15),Y+R(15),1+R(2),1)}
  else if(t===10){for(let p=0;p<TS;p+=4){dot('#a0703c',X,Y+p,TS,1);dot('#6b4423',X,Y+p+3,TS,1)}const o=(ty%2)*8;dot('#6b4423',X+o,Y,1,TS);if(r2()<.3)dot('#5a3a1c',X+R(14),Y+R(4)*4+1,1,1)}
  else if(t===11){for(let k=0;k<6;k++)dot(r2()<.4?'#d8d2c0':r2()<.5?'#8a8478':'#e8e2cc',X+R(15),Y+R(15),1+R(2),1)}
  else if(t===12){for(let k=0;k<4;k++)dot(r2()<.5?'#f4d0c0':'#c98a7a',X+R(15),Y+R(15),1+R(2),1);if(r2()<.18){const a=X+R(11),b=Y+R(11);dot('#e07a6a',a,b,1,3);dot('#e07a6a',a+2,b+1,1,2);dot('#f4a090',a+1,b,1,1)}}
  else if(t===13){for(let k=0;k<4;k++)dot(r2()<.5?'#5e575c':'#3a3438',X+R(15),Y+R(15),1+R(2),1);if(r2()<.05)dot('#ff8a40',X+R(14),Y+R(14),1,1)}
  else if(t===14){dot('#a02a10',X,Y+TS-1,TS,1);for(let k=0;k<4;k++)dot(r2()<.5?'#ffb040':'#ff8a2a',X+R(13),Y+R(15),2+R(3),1);if(r2()<.3)dot('#5a2010',X+R(12),Y+R(12),3,2)}
  else if(t===15){for(let k=0;k<4;k++)dot(r2()<.5?'#3e3a3e':'#1e1a1e',X+R(15),Y+R(15),1+R(3),1);if(r2()<.15)dot('#5a4a6a',X+R(14),Y+R(14),1,1)}}
 const dirs=[[0,-1],[0,1],[-1,0],[1,0]],land=n=>n>=2&&n!==7&&n!==10;
 for(let ty=Math.max(0,y0);ty<Math.min(H,y0+CS);ty++)for(let tx=Math.max(0,x0);tx<Math.min(W,x0+CS);tx++){const t=tiles[ty*W+tx],X=(tx-x0)*TS,Y=(ty-y0)*TS,r2=mulberry((tx*19349663)^(ty*83492791)^seed);
  for(const[dx,dy]of dirs){const n=at(tx+dx,ty+dy);
   if(t===1&&land(n)){g.fillStyle='#cdeef6';if(dy)g.fillRect(X,dy<0?Y:Y+TS-2,TS,2);else g.fillRect(dx<0?X:X+TS-2,Y,2,TS);g.fillStyle='#8fd3e6';if(dy)g.fillRect(X,dy<0?Y+2:Y+TS-3,TS,1);else g.fillRect(dx<0?X+2:X+TS-3,Y,1,TS)}
   if(t===0&&n===1){g.fillStyle='#2b78a5';if(dy)g.fillRect(X,dy<0?Y:Y+TS-3,TS,3);else g.fillRect(dx<0?X:X+TS-3,Y,3,TS)}
   if((t<=1||t===7)&&n===10&&dy<0){g.fillStyle='rgba(10,30,40,.35)';g.fillRect(X,Y,TS,4);g.fillStyle='#4a2f1b';g.fillRect(X+3,Y,2,6);g.fillRect(X+11,Y,2,6)}
   if(t===7&&n===6){g.fillStyle='#36503f';if(dy)g.fillRect(X,dy<0?Y:Y+TS-1,TS,1);else g.fillRect(dx<0?X:X+TS-1,Y,1,TS)}
   if((t===2||t===5||t===9||t===11||t===15)&&(n===3||n===4||n===6||n===8||n===12||n===13)){g.fillStyle=COL[n];for(let i=0;i<TS;i+=2){const l=(t===5?0:1)+(r2()*3|0);if(!l)continue;if(dy)g.fillRect(X+i,dy<0?Y:Y+TS-l,2,l);else g.fillRect(dx<0?X:X+TS-l,Y+i,l,2)}}}}
 return c}
