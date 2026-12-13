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

/* ===== desenho do chão em pedaços (v0.6.5: bordas orgânicas, paleta escura e natural) ===== */
const chunks=new Map();let chunkTick=0,chunkMade=0;
const COL=['#1d4f74','#357fa8','#c9b07a','#3f7a2c','#316628','#77736a','#4e4a33','#2a4639','#787453','#8d7354','#8a5a2e','#b3ab96','#cfa08c','#45404a','#e0541e','#2a262a'];
const rgbI=h=>{const v=parseInt(h.slice(1),16);return(0xff000000|((v&255)<<16)|(v&0xff00)|(v>>16))>>>0};
/* 3 tons por terreno: escuro, base, claro */
const TPAL=[['#1b4b6e','#1d4f74','#20537a'],['#3279a0','#357fa8','#3884ad'],['#bba16c','#c9b07a','#d4bd8a'],['#36702a','#3f7a2c','#478535'],['#2a5c24','#316628','#38702e'],['#6b675f','#77736a','#827e74'],['#3d4128','#454a2d','#4e5333'],['#28433a','#2a4639','#2d4a3d'],['#6d6a4b','#787453','#827e5c'],['#836a4e','#8d7354','#977d5d'],['#76502c','#76502c','#76502c'],['#a8a08b','#b3ab96','#bdb5a0'],['#c3937f','#cfa08c','#d9ad99'],['#3d3840','#45404a','#4d4852'],['#d0481a','#e0541e','#ea6426'],['#252125','#2a262a','#302c30']].map(a=>a.map(rgbI));
const PAL3=Uint32Array.from(TPAL.flat());
const TRANK=Uint8Array.from([0,0,1,2,2,3,1,0,2,1,1,1,1,1,0,1,9]);
const WETT=Uint8Array.from([1,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0]);
const EC={};for(const[k,h]of Object.entries({
 o3:'#2b5520',o4:'#22481a',o8:'#57533a',o5:'#4f4c45',
 g1:'#29501e',g2:'#30602a',s1:'#3a3833',s2:'#4a4741',s3:'#57544d',
 e1:'#2e2117',e2:'#4a3524',e3:'#5c4430',r1:'#1a171a',r2:'#2e2a2e',r3:'#3a363a',
 wet:'#a38b5e',wetc:'#b0806e',sh1:'#2a6688',sh0:'#163f5c',sh7:'#1c3028',
 f1:'#b4dbe6',f1b:'#5ea6c8',f0:'#2f6f96',f7:'#4d6e58',fl:'#ffb040',cr:'#2a1410'}))EC[k]=rgbI(h);
const WN=(()=>{const R=mulberry(91731),a=new Float32Array(4096);for(let i=0;i<4096;i++)a[i]=R()*2-1;return a})();
function wn(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=WN[((yi&63)<<6)|(xi&63)],b=WN[((yi&63)<<6)|((xi+1)&63)],c=WN[(((yi+1)&63)<<6)|(xi&63)],d=WN[(((yi+1)&63)<<6)|((xi+1)&63)];return a+(b-a)*u+(c-a+(a-b-c+d)*u)*v}
function chunkCanvas(cx,cy){const k=cx*1000+cy;let c=chunks.get(k);if(!c){c={cv:renderChunk(cx,cy),u:chunkTick};chunkMade++;chunks.set(k,c);if(chunks.size>70){let ok=-1,ou=Infinity;for(const[kk,v]of chunks)if(kk!==k&&v.u<ou){ou=v.u;ok=kk}chunks.delete(ok)}}c.u=chunkTick;return c.cv}
/* prepara um pedaço vizinho por quadro, para andar sem travadas */
function prefetchChunks(cx0,cy0,cx1,cy1){if(chunkMade)return;for(let cy=cy0-1;cy<=cy1+1;cy++)for(let cx=cx0-1;cx<=cx1+1;cx++){if(cx<-1||cy<-1||cx*CS>W||cy*CS>H)continue;if(!chunks.has(cx*1000+cy)){chunkCanvas(cx,cy);return}}}
function renderChunk(cx,cy){
 const N=CS*TS,B=3,M=N+2*B,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),x0=cx*CS,y0=cy*CS,wx0=x0*TS-B,wy0=y0*TS-B,so=(seed%977)*1.37;
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:tiles[y*W+x];
 /* 1. terreno de cada pixel, com a borda deslocada por ruído (contorno orgânico) */
 const ter=new Uint8Array(M*M),shd=new Uint8Array(M*M),TW=CS+2,tl=new Uint8Array(TW*TW),uni=new Uint8Array(TW*TW);
 for(let j=0;j<TW;j++)for(let i=0;i<TW;i++)tl[j*TW+i]=at(x0-1+i,y0-1+j);
 for(let j=0;j<TW;j++)for(let i=0;i<TW;i++){const t=tl[j*TW+i];let u=1;for(let b=-1;b<=1&&u;b++)for(let a=-1;a<=1;a++){const ii=i+a,jj=j+b;const n=ii<0||jj<0||ii>=TW||jj>=TW?at(x0-1+ii,y0-1+jj):tl[jj*TW+ii];if(n!==t){u=0;break}}uni[j*TW+i]=u}
 const QW=(M>>1)+1,QB=new Float32Array(QW*QW);for(let j=0;j<QW;j++)for(let i=0;i<QW;i++){const bx=wx0+i*2,by=wy0+j*2;QB[j*QW+i]=wn(bx/22+so,by/22+7)+wn(bx/7+5,by/7+so)*.4}
 for(let py=0;py<M;py++){const wy=wy0+py,tj=((wy+TS)>>4)-y0;let row=py*M;for(let px=0;px<M;px++){const wx=wx0+px,ti=((wx+TS)>>4)-x0,k=tj*TW+ti,own=tl[k];let t=own;
  if(own!==10&&!uni[k]){const ox=wn(wx/6+so,wy/6)*3.2+wn(wx/2.5+17,wy/2.5+so)*1.1,oy=wn(wx/6+40,wy/6+9+so)*3.2+wn(wx/2.5+so,wy/2.5+31)*1.1;const s=at(Math.floor((wx+ox)/TS),Math.floor((wy+oy)/TS));if(s!==10)t=s}
  const i=row+px;ter[i]=t;
  const q=QB[(py>>1)*QW+(px>>1)]+((Math.imul(wx,374761393)+Math.imul(wy,668265263))>>>24)/256*.22-.11;shd[i]=q<-.3?0:q>.3?2:1}}
 /* 2. cores, contornos, barrancos e espuma */
 const img=g.createImageData(N,N),D=new Uint32Array(img.data.buffer);
 for(let y=0;y<N;y++){const ur=(((y>>4)+1)*TW)+1;for(let x=0;x<N;x++){const i=(y+B)*M+x+B,t=ter[i];let col=PAL3[t*3+shd[i]];
  if(t===10||uni[ur+(x>>4)]){D[y*N+x]=col;continue}
  if(WETT[t]){
   const up1=ter[i-M],up2=ter[i-2*M];
   if(t===14){if(!WETT[up1]||!WETT[ter[i+M]]||!WETT[ter[i-1]]||!WETT[ter[i+1]])col=EC.fl}
   else if(!WETT[up1]||!WETT[up2])col=t===7?EC.sh7:t===0?EC.sh0:EC.sh1;
   else{let d=0;if(!WETT[ter[i+M]]||!WETT[ter[i-1]]||!WETT[ter[i+1]])d=1;else if(!WETT[ter[i+2*M]]||!WETT[ter[i-2]]||!WETT[ter[i+2]])d=2;
    if(d===1)col=t===7?EC.f7:t===0?EC.f0:EC.f1;else if(d===2&&t===1)col=EC.f1b;
    else if(t===0&&(ter[i+M]===1||ter[i-M]===1||ter[i-1]===1||ter[i+1]===1))col=((x+y)&1)?TPAL[1][0]:col}}
  else{const r=TRANK[t],b1=ter[i+M],b2=ter[i+2*M],b3=ter[i+3*M];
   if(WETT[b1]||WETT[b2]||WETT[b3]){/* terra acima da água */
    const d=WETT[b1]?1:WETT[b2]?2:3,lv=ter[i+d*M]===14;
    if(t===2||t===12){if(d===1&&!lv)col=t===2?EC.wet:EC.wetc;else if(d===2)col=TPAL[t][0]}
    else if(t===13||t===15||t===5||lv)col=d===1?(lv?EC.cr:EC.r1):d===2?EC.r2:EC.r3;
    else col=d===1?EC.e1:d===2?EC.e2:EC.e3}
   else if(r===3&&(TRANK[b1]<3||TRANK[b2]<3||TRANK[b3]<3))col=TRANK[b1]<3?EC.s1:TRANK[b2]<3?EC.s2:EC.s3;
   else if(r===2&&(TRANK[b1]<2||TRANK[b2]<2))col=TRANK[b1]<2?EC.g1:EC.g2;
   else if(r>=2&&(TRANK[ter[i-M]]<r||TRANK[ter[i-1]]<r||TRANK[ter[i+1]]<r))col=EC['o'+t]||col;
   else if(ter[i-1]===14||ter[i+1]===14||ter[i-M]===14)col=EC.cr}
  D[y*N+x]=col}}
 g.putImageData(img,0,0);
 /* 3. detalhes de cada terreno */
 const tt=(X,Y)=>X<-B||Y<-B||X>=N+B||Y>=N+B?255:ter[(Y+B)*M+X+B],
  dot=(col,X,Y,w,h,t)=>{if(t!==undefined&&(tt(X,Y)!==t||tt(X+w-1,Y+h-1)!==t))return;g.fillStyle=col;g.fillRect(X,Y,w,h)};
 for(let ty=y0;ty<y0+CS;ty++)for(let tx=x0;tx<x0+CS;tx++){if(tx<0||ty<0||tx>=W||ty>=H)continue;const X=(tx-x0)*TS,Y=(ty-y0)*TS,
  t=tiles[ty*W+tx],r2=mulberry((tx*73856093)^(ty*19349663)^seed),R=n=>r2()*n|0;
  if(t===0){if(r2()<.25)dot('#24618a',X+R(12),Y+R(14),4,1,0)}
  else if(t===1){if(r2()<.35)dot('#4592b8',X+R(12),Y+R(14),3,1,1)}
  else if(t===2){for(let k=0;k<4;k++)dot(r2()<.5?'#b0965f':'#dcc898',X+R(15),Y+R(15),1,1,2);if(r2()<.05){const a=X+R(12)+1,b=Y+R(12)+1;dot('#e8dcc0',a,b,2,1,2);dot('#a8957a',a,b+1,2,1,2)}if(r2()<.04)dot('#7f796c',X+R(13)+1,Y+R(13)+1,2,2,2)}
  else if(t===3||t===4){const dk=t===3?'#2c5e21':'#244f1b',lt=t===3?'#5a9440':'#4b833a';for(let k=0;k<3;k++){const a=X+R(13)+1,b=Y+R(11)+2;if(tt(a,b)!==t||tt(a+2,b+2)!==t)continue;dot(dk,a,b+1,1,2);dot(dk,a+2,b,1,3);dot(lt,a+1,b,1,2);dot(lt,a+2,b-1,1,1)}
   if(t===3&&r2()<.045){const a=X+R(12)+2,b=Y+R(12)+2,fc=['#d8d4c4','#d4b048','#9a7ab8','#c86a5a'][R(4)];dot('#2c5e21',a,b+1,1,1,t);dot(fc,a-1,b,1,1,t);dot(fc,a+1,b,1,1,t);dot(fc,a,b-1,1,1,t);dot('#f0e8b0',a,b,1,1,t)}
   if(t===3&&r2()<.04){const a=X+R(11)+2,b=Y+R(11)+2;dot('#4f8f38',a,b,2,2,t);dot('#4f8f38',a+2,b+1,2,2,t);dot('#3a7a2c',a+1,b+2,2,1,t)}
   if(t===4&&r2()<.07){const a=X+R(12)+1,b=Y+R(12)+1;dot(r2()<.5?'#6a5a2a':'#7a4a24',a,b,2,1,t)}
   if(t===4&&r2()<.025){const a=X+R(11)+2,b=Y+R(11)+3;dot('#e4dcc8',a,b,1,2,t);dot('#a8402f',a-1,b-1,3,1,t)}}
  else if(t===5){if(r2()<.3){const a=X+R(9)+1,b=Y+R(10)+2;dot('#5f5b54',a,b,5,1,t);dot('#5f5b54',a+4,b+1,1,2,t);dot('#8e8a80',a,b-1,4,1,t)}if(r2()<.22)dot('#4f6a3a',X+R(11),Y+R(12),4,2,t)}
  else if(t===6){for(let k=0;k<4;k++)dot(r2()<.5?'#3d3a27':'#66624a',X+R(15),Y+R(15),1+R(2),1,t);
   if(r2()<.2){const a=X+R(9)+1,b=Y+R(10)+2,w=4+R(3);dot('#2a3326',a,b,w,2,t);dot('#2a3326',a+1,b+2,w-2,1,t);dot('#4f5e4c',a+1,b,2,1,t)}for(let k=0;k<2;k++){const a=X+R(13)+1,b=Y+R(11)+2;if(tt(a,b)!==t||tt(a+2,b+2)!==t)continue;dot('#3a4a26',a,b+1,1,2);dot('#3a4a26',a+2,b,1,3);dot('#62743c',a+1,b,1,2)}
   if(r2()<.14){const a=X+R(12)+2,b=Y+R(10)+3;dot('#4f6034',a,b,1,3,t);dot('#5f7240',a+2,b-1,1,4,t);dot('#4f6034',a+3,b+1,1,2,t)}}
  else if(t===7){if(r2()<.4)dot('#36564a',X+R(12),Y+R(14),3,1,t);if(r2()<.035)dot('#3e5e3e',X+R(13),Y+R(13),2,2,t);
   if(r2()<.24){const a=X+R(9)+2,b=Y+R(10)+2;if(tt(a-1,b-1)===7&&tt(a+6,b+5)===7){dot('#1e3325',a,b+4,6,1);dot('#4e7a34',a,b,6,4);dot('#4e7a34',a+1,b-1,4,1);dot('#6a9644',a+1,b,3,1);dot('#2a4639',a+3,b+1,1,2);dot('#2a4639',a+4,b+2,2,1);if(r2()<.3){dot('#c88a9a',a+3,b-1,2,2);dot('#f0c0c8',a+3,b-1,1,1)}}}
   if(r2()<.02){const a=X+R(8)+3,b=Y+R(8)+4;if(tt(a-1,b-1)===7&&tt(a+6,b+5)===7){dot('#1c2e25',a-1,b+3,8,2);dot('#3e2c1e',a,b,6,4);dot('#56402a',a+1,b,4,1);dot('#4a6a34',a,b,2,1);dot('#2a1e14',a+2,b+1,2,1)}}}
  else if(t===8){for(let k=0;k<3;k++){const a=X+R(13)+1,b=Y+R(12)+2;if(tt(a,b)!==t)continue;dot('#5e5a40',a,b+1,1,2);dot('#9a9468',a+1,b,1,2)}if(r2()<.05)dot('#4a3a2a',X+R(11),Y+R(13),4,1,t);if(r2()<.03)dot('#d8d2bc',X+R(13),Y+R(13),2,1,t)}
  else if(t===9&&islT[ty*W+tx]===4){/* v0.6.6: calçada de pedra no Porto Remendo */const SC=['#8a8478','#7a756a','#968f82','#6e6a60'];for(let rw=0;rw<4;rw++)for(let cl=-1;cl<3;cl++){const a=X+cl*6+(rw%2)*3+1,b=Y+rw*4+1;if(r2()<.05)continue;const c=SC[R(4)];dot(c,a,b,5,3,t);dot('#9e988a',a,b,4,1,t);dot('#5e5a52',a+1,b+2,4,1,t)}}
  else if(t===9){for(let k=0;k<5;k++)dot(r2()<.5?'#6e5a42':'#a88e6e',X+R(15),Y+R(15),1+R(2),1,t)}
  else if(t===10&&islT[ty*W+tx]===4&&VIL&&(tx-VIL.tx)**2+(ty-VIL.ty)**2<=40){/* praça de pedra */g.fillStyle='#4a463f';g.fillRect(X,Y,TS,TS);const SC=['#8f897c','#7d786d','#9a9386','#726d63','#857f72'];for(let rw=0;rw<4;rw++){const off=((ty*4+rw)%2)*3;for(let a=-off;a<TS;a+=6){const w=Math.min(5,TS-a),aa=Math.max(a,0),ww=w-(aa-a);if(ww<=0)continue;g.fillStyle=SC[R(5)];g.fillRect(X+aa,Y+rw*4,ww,3);g.fillStyle='#aaa396';g.fillRect(X+aa,Y+rw*4,Math.max(1,ww-1),1);g.fillStyle='#5e5a52';g.fillRect(X+aa,Y+rw*4+2,ww,1)}}if(r2()<.15){g.fillStyle='#4f6a3a';g.fillRect(X+R(14),Y+R(4)*4+3,2,1)}}
  else if(t===10){for(let p=0;p<TS;p+=4){dot('#8a5e34',X,Y+p,TS,1);dot('#4e321a',X,Y+p+3,TS,1)}const o=(ty%2)*8;dot('#4e321a',X+o,Y,1,TS);if(r2()<.3)dot('#4a2f18',X+R(14),Y+R(4)*4+1,1,1)}
  else if(t===11){for(let k=0;k<6;k++)dot(r2()<.4?'#cfc9b6':r2()<.5?'#7e786c':'#ddd7c4',X+R(15),Y+R(15),1+R(2),1,t)}
  else if(t===12){for(let k=0;k<4;k++)dot(r2()<.5?'#e6c4b2':'#b07e6e',X+R(15),Y+R(15),1+R(2),1,t);if(r2()<.18){const a=X+R(11),b=Y+R(11);dot('#c86a5a',a,b,1,3,t);dot('#c86a5a',a+2,b+1,1,2,t);dot('#e8907e',a+1,b,1,1,t)}}
  else if(t===13){for(let k=0;k<4;k++)dot(r2()<.5?'#57505a':'#332e36',X+R(15),Y+R(15),1+R(2),1,t);if(r2()<.05)dot('#ff8a40',X+R(14),Y+R(14),1,1,t)}
  else if(t===14){for(let k=0;k<4;k++)dot(r2()<.5?'#ffb040':'#ff8a2a',X+R(13),Y+R(15),2+R(3),1,t);if(r2()<.3)dot('#5a2010',X+R(12),Y+R(12),3,2,t)}
  else if(t===15){for(let k=0;k<4;k++)dot(r2()<.5?'#3e3a3e':'#1a161a',X+R(15),Y+R(15),1+R(3),1,t);if(r2()<.15)dot('#5a4a6a',X+R(14),Y+R(14),1,1,t)}}
 if(VIL){/* v0.6.6: rosa dos ventos no meio da praça */const cx=(VIL.tx-x0)*TS+8,cy=(VIL.ty-y0)*TS+8;if(cx>-40&&cy>-40&&cx<N+40&&cy<N+40){const ring=(r,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(cx,cy,r,0,6.283);g.stroke()};
  g.fillStyle='#5e5a52';g.beginPath();g.arc(cx,cy,26,0,6.283);g.fill();g.fillStyle='#8f897c';g.beginPath();g.arc(cx,cy,24,0,6.283);g.fill();ring(24,'#aaa396',1);ring(18,'#5e5a52',2);g.fillStyle='#7d786d';g.beginPath();g.arc(cx,cy,16,0,6.283);g.fill();
  const star=(a,L,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);g.lineTo(cx+Math.cos(a+1.57)*4,cy+Math.sin(a+1.57)*4);g.lineTo(cx-Math.cos(a)*L,cy-Math.sin(a)*L);g.lineTo(cx+Math.cos(a-1.57)*4,cy+Math.sin(a-1.57)*4);g.closePath();g.fill()};
  star(.785,12,'#5e5a52');star(-.785,12,'#5e5a52');star(0,17,'#c9a35a');star(1.571,17,'#c9a35a');g.fillStyle='#ffd27a';g.fillRect(cx-1,cy-17,2,6);g.fillStyle='#3a3630';g.fillRect(cx-2,cy-2,4,4)}}
 return c}
