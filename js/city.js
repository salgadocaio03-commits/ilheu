'use strict';
/* ===== Ilhéu v0.5 · cidade: bairros, lote, telhado, projetos da vila, moradores ===== */

/* ----- sprites ----- */
SP.casa.push(
 mk(52,44,26,40,(r)=>{r(4,14,3,26,'#6b4423');r(45,14,3,26,'#6b4423');for(let x=0;x<52;x+=6){r(x,6,6,9,(x/6)%2?'#2d8a8a':'#efe8d4');r(x+1,15,4,2,(x/6)%2?'#2d8a8a':'#efe8d4')}r(3,28,46,10,'#8a5a2e');r(3,28,46,2,'#a8743f');r(3,37,46,1,'#5a3a1c');[[8,25],[15,24],[22,25],[30,24]].forEach(([a,b],i)=>{r(a,b,6,3,['#b9c4cc','#7d8f9a','#c8553d','#e0b04a'][i]);r(a+5,b,1,3,'#5d6f7a')});r(38,21,9,7,'#9fd3e6');r(39,22,2,2,'#e6f6fb')}),
 house({w:'#b08a5a',w2:'#8a6a3a',r:'#6b4423',r2:'#4a2f1b',p:'#c9a35a',x:r=>{r(0,40,11,3,'#c9a35a');r(0,43,11,2,'#a8743f');r(45,30,7,2,'#d0b880');r(45,34,7,2,'#d0b880');r(14,8,8,3,'#9a9ea6');r(14,11,1,2,'#6b4423')}}),
 house({w:'#d8d2c0',w2:'#b8b2a0',r:'#5a6a8a',r2:'#3a4a6a',p:'#3fbfa0',x:r=>{for(const x of[9,16,34,41])r(x,17,2,18,'#efe8d4');r(22,9,8,4,'#3fbfa0');r(24,10,4,2,'#ffd23f')}}),
 house({w:'#8a4a3a',w2:'#6a3a2a',r:'#3a2a1a',r2:'#2a1a10',p:'#e0b04a',win:'#ffb040',x:r=>{r(46,18,1,8,'#3a2414');r(43,26,8,7,'#c9a35a');r(45,27,4,4,'#8a5a2e');r(46,26,2,1,'#efe8d4')}}));
SP.obra=[mk(52,44,26,40,(r)=>{for(const x of[6,24,44])r(x,6,2,34,'#a8743f');for(const y of[10,22,34])r(4,y,44,2,'#8a5a2e');r(10,30,14,4,'#c9a35a');r(28,34,16,3,'#b08a5a');r(16,14,20,6,'#7d8189');r(18,12,6,2,'#9a9ea6');r(30,38,6,2,'#d0b880')})];
SP.farol=[0,1].map(on=>mk(30,74,15,70,(r,e)=>{e(15,68,13,4,'#8f8f86');for(let y=16;y<68;y++){const hw=Math.round(6+(y-16)*.09);r(15-hw,y,hw*2,1,Math.floor((y-16)/9)%2?'#c8553d':'#efe8d4')}r(7,10,16,7,'#3a3a40');r(9,11,12,5,on?'#ffd23f':'#5a5a60');if(on)r(11,12,8,3,'#fff3b0');r(5,7,20,3,'#2a2a30');tri(r,15,0,7,14,'#2a2a30');r(13,58,4,9,'#3a2414')}));
SP.barco=[mk(36,22,18,14,(r)=>{r(2,8,32,6,'#8a5a2e');r(4,14,28,2,'#6b4423');r(2,8,32,1,'#a8743f');r(17,0,2,9,'#6b4423');r(19,1,9,6,'#efe8d4');r(19,6,9,1,'#c9c1a8')})];
SP.horta=[mk(40,22,20,18,(r)=>{r(0,4,40,16,'#6b4a2e');for(let y=6;y<20;y+=4){r(1,y,38,2,'#5a3a20');for(let x=3;x<38;x+=5){r(x,y-2,1,3,'#6aa140');r(x-1,y-2,1,1,'#9bd164');r(x+1,y-3,1,1,'#7fb84e')}}})];
SP.espantalho=[mk(16,28,8,26,(r)=>{r(7,8,2,18,'#6b4423');r(2,11,12,2,'#6b4423');r(4,10,8,7,'#c8553d');r(5,3,6,6,'#e0c08a');r(4,2,8,2,'#c9a35a');r(6,5,1,1,'#3a2414');r(9,5,1,1,'#3a2414');r(3,17,2,3,'#c9a35a');r(11,17,2,3,'#c9a35a')})];
SP.lote=[mk(16,20,8,18,(r)=>{r(7,8,2,11,'#6b4423');r(1,1,14,9,'#c9a35a');r(1,1,14,1,'#e0c08a');r(3,4,10,1,'#6b4423');r(3,6,7,1,'#6b4423')})];
SP.ostra=[mk(12,8,6,7,(r,e)=>{e(6,5,5,2,'#8a8478');e(6,4,4,2,'#c8c2b0');r(3,3,6,1,'#e8e2d4');r(5,4,2,1,'#f4d0e0')})];
SP.coral=[0,1].map(v=>mk(18,18,9,16,(r)=>{const c=v?'#e07a6a':'#f0a050',c2=v?'#f4a090':'#ffd080';r(8,6,2,10,c);r(4,8,2,7,c);r(12,4,2,11,c);r(4,8,4,1,c);r(10,10,3,1,c);r(8,5,1,1,c2);r(12,3,2,1,c2);r(4,7,1,1,c2);r(3,15,12,2,'#c98a7a')}));
SP.alga=[mk(12,12,6,11,(r)=>{for(const x of[2,5,8]){r(x,2+(x%3),1,8,'#3a8a5a');r(x+1,4,1,3,'#5aaa6a')}})];
SP.obsveio=[mk(20,18,10,16,(r,e)=>{e(10,12,8,4,'#2a2224');e(10,10,7,4,'#3a3234');r(6,4,3,8,'#2a2630');r(7,2,2,3,'#5a4a6a');r(11,3,4,9,'#2a2630');r(12,1,2,3,'#8a7aa0');r(13,4,1,4,'#c0b0d8');r(8,6,1,3,'#8a7aa0')})];
SP.cinzarv=[0,1].map(v=>mk(22,30,11,28,(r)=>{r(9,8,4,20,'#2a2224');r(11,8,2,20,'#1a1416');r(7,26,8,2,'#1a1416');r(5,7,4,2,'#2a2224');r(3,3,2,4,'#2a2224');r(13,5,4,2,'#2a2224');r(16,2,2,3,'#2a2224');if(v)r(10,1,2,7,'#2a2224');r(5,12,1,1,'#ff8a40');r(12,16,1,1,'#ff6a2a')}));
SP.brasa=[mk(14,12,7,10,(r,e)=>{e(7,8,6,3,'#2a2224');e(7,7,4,2,'#a02a10');r(5,5,4,2,'#ff6a2a');r(6,4,2,1,'#ffd23f')})];
for(const k of['coral','cinzarv','obsveio','ostra'])SP[k]=SP[k].map(s=>olSp(s));
SP.bigorna=[mk(22,16,11,14,(r)=>{r(3,2,16,4,'#3a3a40');r(1,2,4,2,'#3a3a40');r(5,1,12,1,'#7d848c');r(8,6,6,4,'#2a2a30');r(5,10,12,4,'#4a2f1b');r(5,10,12,1,'#6b4423')})];
SP.ninho=[mk(14,10,7,8,(r,e)=>{e(7,6,6,3,'#a8834f');e(7,5,4,2,'#6b4a2e');r(5,4,2,2,'#efe8d4');r(8,4,2,2,'#e8e2cc')})];
SP.fogao=[mk(18,22,9,20,(r)=>{r(1,6,16,14,'#6a6a64');r(1,6,16,2,'#8a8a86');r(4,11,10,6,'#2a1a10');r(6,13,6,3,'#ff8a3a');r(7,14,4,1,'#ffd23f');r(12,0,3,7,'#5a5954');r(1,19,16,2,'#4a4944')})];
SP.estante=[mk(18,26,9,24,(r)=>{r(1,2,16,22,'#6e4325');r(1,2,16,1,'#8a5a2e');for(const y of[8,15,22])r(1,y,16,2,'#4a2f17');const bk=['#c8553d','#2d5d8a','#e0b04a','#6db554','#7a5aa0'];for(let i=0;i<5;i++){r(3+i*2.6,3,2,5,bk[i]);r(3+i*2.6,10,2,5,bk[(i+2)%5])}r(4,17,6,5,'#efe8d4');r(11,18,4,4,'#9fd3e6')})];
SP.baugrande=[mk(22,16,11,13,(r)=>{r(1,3,20,11,'#6e4325');r(1,3,20,4,'#8a5a2e');r(1,3,20,1,'#a8743f');r(1,7,20,1,'#4a2f17');r(1,13,20,1,'#4a2f17');for(const x of[3,10,17])r(x,3,1,11,'#9a9ea6');r(9,6,4,3,'#ffd23f')})];
SP.aquario=[mk(22,20,11,18,(r)=>{r(1,14,20,5,'#6e4325');r(1,14,20,1,'#8a5a2e');r(2,2,18,12,'#5aa8c8');r(2,2,18,2,'#9fd3e6');r(2,12,18,2,'#c9a35a');r(4,9,2,3,'#3a8a5a');r(15,8,1,4,'#3a8a5a')})];
SP.covo=[mk(16,10,8,8,(r)=>{r(1,2,14,7,'#a8743f');for(let x=2;x<15;x+=3)r(x,2,1,7,'#6b4423');r(1,2,14,1,'#c9a35a');r(6,0,4,2,'#c9a35a')})];
SP.trofeu=[0,1,2,3,4,5,6].map(i=>{const c=TCOL[i]||'#c9a35a';return mk(14,20,7,18,(r)=>{r(3,14,8,5,'#6b4423');r(3,14,8,1,'#8a5a2e');r(5,11,4,3,'#c9a35a');r(2,2,10,9,c);r(0,4,2,4,c);r(12,4,2,4,c);r(4,3,2,3,'#fff');r(5,0,4,2,c)})});
SP.pintura=[0,1,2,3,4,5,6].map(i=>{const c=TCOL[i]||'#6db554';return mk(18,16,9,14,(r)=>{r(1,1,16,12,'#8a5a2e');r(2,2,14,10,'#9fd3e6');r(2,8,14,4,c);r(11,3,2,2,'#ffd23f');r(4,6,4,2,'#efe8d4');r(8,13,2,3,'#5a3a1c')})});
Object.assign(ND,{farol:{solid:1,r:12,sh:14,mc:'#efe8d4',act:'Farol'},barco:{solid:1,r:10},horta:{low:1,mc:'#6b4a2e'},espantalho:{solid:1,r:3,sh:4},lote:{solid:1,r:3,act:'Ler placa',sh:3},
 ostra:{hp:2,tool:'any',drop:[['nacar',1,1]],regrow:220,mc:'#c8c2b0'},coral:{hp:5,solid:1,r:5,tool:'pick',drop:[['pedra',1,2],['nacar',0,1]],regrow:200,sh:6,mc:'#e07a6a'},alga:{hp:1,tool:'any',drop:[['fibra',1,2]],regrow:60},
 obsveio:{hp:7,solid:1,r:6,tool:'pick',drop:[['obsidiana',1,2]],regrow:240,sh:8,mc:'#3a2a4a'},cinzarv:{hp:4,solid:1,r:4,tool:'axe',drop:[['madeira',1,2]],regrow:200,sh:6,mc:'#2a2224'},
 brasa:{solid:1,r:4,sh:5,mc:'#ff6a2a'},bigorna:{solid:1,r:6,sh:7},ninho:{act:'Pegar ovos',regrow:160},
 fogao:{solid:1,r:6,act:'Cozinhar',fur:2,sh:8},estante:{solid:1,r:6,act:'Ver estante',fur:2,sh:8},baugrande:{solid:1,r:7,build:1,fur:1,sh:9,mc:'#6e4325'},aquario:{solid:1,r:7,act:'Ver aquário',fur:3,sh:9},
 covo:{build:1,flatish:1,mc:'#a8743f'},trofeu:{solid:1,r:4,act:'Ver troféu',fur:2,sh:5},pintura:{solid:1,r:4,act:'Ver quadro',fur:1,sh:5}});

/* ----- geração: Porto Remendo com bairros ----- */
function genCity(R){
 const I=ISLB[4],vx=I.cx,vy=I.cy,K=(x,y)=>y*W+x,setT=(x,y,t)=>{const k=K(x,y);tiles[k]=t;islT[k]=4};
 for(let j=-32;j<=32;j++)for(let i=-48;i<=48;i++){const k=K(vx+i,vy+j);if(islT[k]===4&&tiles[k]===4&&i*i/1700+j*j/700<1)tiles[k]=3}
 const pad=(cx,cy,rx,ry)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const t=tiles[K(cx+i,cy+j)];if(t!==9&&t!==10)setT(cx+i,cy+j,3)}};
 const road=(x0,y0,x1,y1,w)=>{const L=Math.max(1,hyp(x1-x0,y1-y0));for(let q=0;q<=L;q+=.4){const x=Math.round(lerp(x0,x1,q/L)),y=Math.round(lerp(y0,y1,q/L));for(let j=-w;j<=w;j++)for(let i=-w;i<=w;i++){const k=K(x+i,y+j);if(tiles[k]!==10)setT(x+i,y+j,9)}}};
 for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<=40)setT(vx+i,vy+j,10);
 let dk=8;while(dk<70&&islT[K(vx-dk-1,vy)]===4&&tiles[K(vx-dk-1,vy)]>=2)dk++;const lx=vx-dk;
 for(let x=lx-9;x<=vx-6;x++)for(const w of[0,1])setT(x,vy+w,10);
 VIL={tx:vx,ty:vy,x:vx*TS+8,y:vy*TS+12,dock:{x:(lx-8)*TS+8,y:vy*TS+12},spots:{},lx};
 const BL=[['iara',0,-12,0],['bento',11,-8,1],['rute',12,6,2],['nena',-11,7,10],['tiao',-21,-6,4],['cida',-21,7,7,'cais'],['joca',22,-10,8,'carpintaria'],['clara',22,10,9,'museu'],['casa1',-20,16,5],['casa2',20,17,6]];
 for(const[nm,dx,dy,v,pj]of BL){const bx=vx+dx,by=vy+dy;pad(bx,by-1,3,2);road(vx,vy,bx,by+2,0);pad(bx,by+1,1,0);addNode('casa',bx,by,v,{bld:nm,pj});VIL.spots[nm]={x:bx*TS+8,y:(by+2)*TS+10}}
 // colina do farol
 const fx=vx+36,fy=vy-1;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){if(i*i+j*j>36)continue;const k=K(fx+i,fy+j);if(i*i+j*j<=12)setT(fx+i,fy+j,3);else if(tiles[k]>=2||i*i+j*j<=25)setT(fx+i,fy+j,R()<.5?5:3)}
 road(vx+6,vy,fx-2,fy+3,1);addNode('farol',fx,fy);VIL.spots.farol={x:fx*TS+8,y:(fy+3)*TS+10};VIL.spots.abel=VIL.spots.farol;VIL.farol={x:fx*TS+8,y:fy*TS+12};
 // hortas
 const hx=vx-15,hy=vy-19;pad(hx,hy,8,3);road(vx,vy,hx,hy+3,0);for(const dx of[-6,-1,4])addNode('horta',hx+dx,hy);addNode('espantalho',hx+8,hy-1);VIL.spots.hortas={x:hx*TS+8,y:(hy+3)*TS+10};
 // bairro e lote
 let cy=vy+8;while(cy<vy+44&&tiles[K(vx,cy+1)]>=2&&islT[K(vx,cy+1)]===4)cy++;const y1=clamp(cy-2,vy+18,vy+30),y0=y1-8,x0=vx-6,x1=vx+5;
 for(let y=y0-4;y<=y1;y++)for(let x=x0-4;x<=x1+4;x++){const t=tiles[K(x,y)];if(t!==9&&t!==10)setT(x,y,3)}
 for(let x=x0-5;x<=x1+5;x++){setT(x,y1+1,2);for(const dy of[2,3,4])if(x>=x0-3&&x<=x1+3||tiles[K(x,y1+dy)]<2)setT(x,y1+dy,1)}
 road(vx,vy,vx,y0-5,0);addNode('lote',x0-6,y0+2);VIL.lot={x0,y0,x1,y1};VIL.spots.bairro={x:(vx-13)*TS+8,y:(vy+19)*TS+10};
 // praça, cais, taverna
 VIL.spots.praca={x:vx*TS+8,y:(vy+2)*TS+10};VIL.spots.cais={x:(lx+3)*TS+8,y:(vy+1)*TS+4};VIL.spots.taverna={x:(vx-11)*TS+8,y:(vy+9)*TS+14};VIL.spots.nico={x:(lx-6)*TS+8,y:vy*TS+12};
 addNode('barco',lx-8,vy+3);addNode('quadro',vx-3,vy-4);addNode('rede',vx-16,vy+11);addNode('placa',vx-9,vy-3,0,{isl:4});
 for(let q=0;q<6;q++){const a=q/6*6.2832+.52,tx=Math.round(vx+Math.cos(a)*7.4),ty=Math.round(vy+Math.sin(a)*7.4);if(!nodeGrid[K(tx,ty)]&&tiles[K(tx,ty)]>=2)addNode('poste',tx,ty)}
 for(const[x,y]of[[vx+15,vy-2],[vx+25,vy-1],[lx+4,vy-1],[vx-22,vy+2],[vx-3,vy+14],[vx+5,y0-5]])if(!nodeGrid[K(x,y)]&&tiles[K(x,y)]>=2&&tiles[K(x,y)]!==10)addNode('poste',x,y);
 const bs=VIL.spots.bento,tv=VIL.spots.taverna,bt=t=>Math.round((t-8)/TS);addNode('barril',bt(bs.x)+3,bt(bs.y)-1);addNode('caixas',bt(bs.x)+3,bt(bs.y)-3);addNode('panela',bt(tv.x)+3,bt(tv.y)-1);addNode('barril',bt(VIL.spots.rute.x)-3,bt(VIL.spots.rute.y)-1);
 mask(vx,vy,30);mask(fx,fy,7);mask(hx,hy,9);mask(vx,y0,13);mask(lx-4,vy,6)}

/* ----- lote ----- */
function lotRect(){const L=VIL.lot,l=flags.lote3?2:flags.lote2?1:0;return{x0:L.x0-2*l,x1:L.x1+2*l,y0:L.y0-l,y1:L.y1}}
function inLot(tx,ty,m){if(!flags.lot||!VIL)return false;m=m||0;const r=lotRect();return tx>=r.x0-m&&tx<=r.x1+m&&ty>=r.y0-m&&ty<=r.y1+m}
function canPlace(id,tx,ty){if(tx<1||ty<1||tx>=W-1||ty>=H-1)return false;const k=ty*W+tx,t=tiles[k];if(id==='jangada')return t<=1&&!raft;
 const town=islT[k]===4;
 if(id==='armadilha'||id==='covo'){const n=nodeGrid[k];return t===1&&(!n||n.gone)&&(!town||inLot(tx,ty,3))}
 if(id==='bandeira'&&!buildOk(id,tx,ty))return false;if(town&&!inLot(tx,ty))return false;if(!town&&!buildOk(id,tx,ty))return false;if(t<2||t===7||t===14)return false;if(id==='piso')return!floorG[k]&&(!nodeGrid[k]||!ND[nodeGrid[k].type].solid||ND[nodeGrid[k].type].fur);
 if(id==='canteiro'&&!(t===3||t===4||t===9||t===6||t===2))return false;const n=nodeGrid[k];if(n&&!n.gone)return false;if(hyp(tx*TS+8-P.x,ty*TS+12-P.y)<9&&id!=='tapete')return false;return true}
function buyLot(){if(flags.lot)return;if(coins<150){sfx('deny');toast('O lote custa 150 conchas. Contratos e peixes do dia ajudam a juntar.');return}spend(150);flags.lot=1;sfx('coin');sfx('level');hudDirty=true;save();
 dialog('Capitã Iara','Negócio fechado. O lote é seu: fica no bairro, ao sul da praça, entre as casas e o mar.<br><br>Lá dentro você constrói o que quiser. Parede, porta e um teto que aparece sozinho quando a casa fica fechada. Dá até pra pôr armadilha na água, no fundo do quintal.<br><br>Na cidade ninguém ataca sua casa. Aqui a gente cuida dos vizinhos.')}
function drawLot(){if(!VIL||!VIL.lot||!P)return;const own=flags.lot,r=own?lotRect():VIL.lot,X=r.x0*TS,Y=r.y0*TS,w=(r.x1-r.x0+1)*TS,h=(r.y1-r.y0+1)*TS;if(hyp(P.x-X-w/2,P.y-Y-h/2)>420)return;
 ctx.save();ctx.strokeStyle=own?(P.build?'rgba(160,255,140,.55)':'rgba(240,220,170,.35)'):'rgba(240,220,170,.5)';ctx.lineWidth=1;ctx.setLineDash([4,3]);ctx.strokeRect(X+.5,Y+.5,w-1,h-1);ctx.restore();
 for(const[px_,py_]of[[X,Y],[X+w,Y],[X,Y+h],[X+w,Y+h]]){ctx.fillStyle='#6b4423';ctx.fillRect(px_-1,py_-7,3,8);ctx.fillStyle='#a8743f';ctx.fillRect(px_-1,py_-7,3,1)}}

/* ----- telhado automático ----- */
let roofG=null,rooms=[];const roofA={};let roofT=0;
function calcRoofs(){rooms=[];if(!roofG||roofG.length!==W*H)roofG=new Uint8Array(W*H);else roofG.fill(0);
 const wall=k=>{const n=nodeGrid[k];return!!(n&&!n.gone&&(n.type==='parede'||n.type==='porta'))},D4=[[1,0],[-1,0],[0,1],[0,-1]],done=new Set();
 for(const w of furn){if(w.type!=='parede'&&w.type!=='porta')continue;for(const[dx,dy]of D4){const sk=(w.ty+dy)*W+w.tx+dx;if(done.has(sk)||wall(sk))continue;
  const seen=new Set([sk]),q=[sk];let ok=true;while(q.length&&ok){const k=q.pop(),x=k%W,y=(k/W)|0;if(tiles[k]<=1||seen.size>150){ok=false;break}for(const[ax,ay]of D4){const nk=(y+ay)*W+x+ax;if(seen.has(nk)||wall(nk))continue;seen.add(nk);q.push(nk)}}
  if(!ok||rooms.length>=250)continue;const id=rooms.length+1,cover=new Set(seen);for(const k of seen){done.add(k);const x=k%W,y=(k/W)|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const nk=(y+j)*W+x+i;if(wall(nk))cover.add(nk)}}
  let mx=1e9,my=1e9,Mx=-1,My=-1;for(const k of cover){const x=k%W,y=(k/W)|0;mx=Math.min(mx,x);my=Math.min(my,y);Mx=Math.max(Mx,x);My=Math.max(My,y);roofG[k]=roofG[k]||id}
  rooms.push({id,tiles:seen,cover:[...cover],bx:mx,by:my,bX:Mx,bY:My})}}
 if(rooms.length&&!flags.tipRoof){flags.tipRoof=1;setTimeout(()=>toast('Cômodo fechado: o telhado aparece sozinho e some quando você entra.'),600)}}
function roomAt(x,y){if(!roofG)return 0;const k=Math.floor(y/TS)*W+Math.floor(x/TS);for(const r of rooms)if(r.tiles.has(k))return r.id;return 0}
function drawRoofs(){if(!rooms.length||!P)return;const now=performance.now()/1000,dt=Math.min(.1,now-(roofT||now));roofT=now;const pr=roomAt(P.x,P.y-3);
 for(const r of rooms){const a0=roofA[r.id]===undefined?1:roofA[r.id],a=a0+((pr===r.id?0:1)-a0)*Math.min(1,dt*7);roofA[r.id]=a;if(a<.03)continue;if(hyp((r.bx+r.bX)/2*TS-P.x,(r.by+r.bY)/2*TS-P.y)>500)continue;
  ctx.globalAlpha=a;const cov=new Set(r.cover);for(const k of r.cover){const x=k%W,y=(k/W)|0,X=x*TS,Y=y*TS-12;ctx.fillStyle=(y-r.by)%2?'#8a3a2a':'#a04a34';ctx.fillRect(X,Y,TS,TS);ctx.fillStyle='#6a2a1e';for(let i=(y%2)*4;i<TS;i+=8)ctx.fillRect(X+i,Y,1,TS);ctx.fillStyle='rgba(255,220,180,.18)';ctx.fillRect(X,Y,TS,1);
   if(!cov.has(k+W)){ctx.fillStyle='#4a1e14';ctx.fillRect(X,Y+TS-2,TS,3)}if(!cov.has(k-W)){ctx.fillStyle='#c86a4a';ctx.fillRect(X,Y,TS,2)}}
  const cx=(r.bx+r.bX+1)/2*TS,cy=r.by*TS-12;ctx.fillStyle='#5a2a1c';ctx.fillRect(cx-1,cy-2,3,4);ctx.globalAlpha=1}}

/* ----- projetos da vila ----- */
MIRANTE.farol='Lá do alto do farol, o porto inteiro cabe na palma da mão. Ao sul, as poças do recife brilham; a leste, uma coluna de fumaça marca a Ilha das Cinzas.';
const pjDone=id=>!!(flags.pjd&&flags.pjd[id]);
function pjGot(p,k){return((flags.pj||{})[p.id]||{})[k]||0}
function pjProg(p){let a=0,b=0;for(const k in p.need){a+=Math.min(pjGot(p,k),p.need[k]);b+=p.need[k]}return a/b}
function pjDonate(p){if(!p||pjDone(p.id)){sfx('deny');return}const pj=flags.pj||(flags.pj={}),d=pj[p.id]||(pj[p.id]={});let gave=0;
 for(const k in p.need){const q=Math.min(inv[k]||0,p.need[k]-(d[k]||0));if(q>0){inv[k]-=q;d[k]=(d[k]||0)+q;gave+=q}}
 if(!gave){sfx('deny');toast('Você não tem nenhum dos materiais que faltam');return}flags.pjAny=1;if(stats)stats.don=(stats.don||0)+gave;sfx('craft');
 if(pjProg(p)>=1)pjFinish(p);else toast(`Você doou ${gave} materiais para <b>${p.n}</b> (${Math.round(pjProg(p)*100)}%)`);hudDirty=true;save()}
function pjFinish(p){(flags.pjd||(flags.pjd={}))[p.id]=1;sfx('level');sfx('bell');shake=3;burst(P.x,P.y-12,'#ffd23f',20,80);
 const msg={cais:'O cais está firme de novo. A Cida abriu o mercado de peixe, e a cada 4 dias tem torneio de pesca.',carpintaria:'O Seu Joca voltou à carpintaria: móveis novos e ampliação do lote.',horta:'As hortas estão de pé. O Bento já vende mais sementes e minhoca.',farol:'O farol está aceso!',museu:'O museu-aquário abriu. A Dona Clara espera suas doações.',barco:'O Nico consertou o barco: agora ele leva você às ilhas que você já conhece.'}[p.id];
 dialog('Projeto concluído: '+p.n,msg||p.d);addAvailNPCs();if(p.id==='farol')revealFar()}
function revealFar(){flags.map5=flags.map6=1;const mc=mapCv.getContext('2d');for(let k=0;k<tiles.length;k++){const il=islT[k];if((il===5||il===6)&&tiles[k]>=1&&!explored[k]){explored[k]=1;paintTile(mc,k%W,(k/W)|0)}}
 setTimeout(()=>toast('Do alto do farol aparecem duas ilhas no seu mapa: o <b>Recife das Gaivotas</b>, ao sul, e a <b>Ilha das Cinzas</b>, longe a leste.'),900)}

/* ----- moradores: rotina de dia e de noite ----- */
const npcAvail=id=>{const r=NPCS[id].pj;return!r||pjDone(r)};
function spotPos(key,n){const s=VIL.spots[key]||VIL.spots.praca;let h=0;for(const c of n.id)h=(h*31+c.charCodeAt(0))%997;const crowd=key==='taverna'||key==='praca'||key==='cais'||key==='hortas'||key==='bairro';return crowd?{x:s.x+((h%7)-3)*11,y:s.y+((h>>3)%3)*7}:{x:s.x,y:s.y}}
function mkNPC(id){const s=spotPos(npcSched(id),{id});return{id,name:NPCS[id].n,pal:NPCS[id].pal,x:s.x,y:s.y,fx:0,fy:1,walk:0,vx:0,vy:0,say:'',sayT:0,route:[],stuck:0,key:npcSched(id)}}
function initNPCs(){npcs=[];for(const id in NPCS)if(npcAvail(id))npcs.push(mkNPC(id));
 VILLAGERS.forEach((v,i)=>{const s=VIL.spots.praca;npcs.push({id:'v'+i,vill:1,name:v.n,pal:v.pal,x:s.x+rnd(-50,50),y:s.y+rnd(-20,30),fx:0,fy:1,walk:0,t:rnd(1,4),vx:0,vy:0,say:'',sayT:0,route:[],stuck:0})})}
function addAvailNPCs(){for(const id in NPCS)if(npcAvail(id)&&!npcs.some(n=>n.id===id))npcs.push(mkNPC(id))}
function npcSched(id){const S=NPCS[id].sch||[[0,id]],h=hour();let cur=S[S.length-1][1];for(const[t,s]of S)if(h>=t)cur=s;return cur}
function routeTo(n,tg){const pr=VIL.spots.praca,far=hyp(tg.x-n.x,tg.y-n.y)>90&&hyp(n.x-pr.x,n.y-pr.y)>60&&hyp(tg.x-pr.x,tg.y-pr.y)>60;n.route=far?[{x:pr.x+rnd(-20,20),y:pr.y+rnd(-6,10)},tg]:[tg]}
function updNPCs(dt){const h=hour();for(const n of npcs){n.sayT-=dt;const dx=P.x-n.x,dy=P.y-n.y,d=hyp(dx,dy);
 if(!n.vill){const key=npcSched(n.id);if(key!==n.key){n.key=key;routeTo(n,spotPos(key,n))}}
 else{n.t-=dt;if(n.t<=0&&!n.route.length){n.t=rnd(10,24);const key=h>=19&&h<23?'taverna':(h>=23||h<6)?'bairro':pick(['praca','hortas','cais','praca','bairro']);const s=spotPos(key,n);routeTo(n,{x:s.x+rnd(-14,14),y:s.y+rnd(-6,6)})}
  if(d<40&&n.sayT<-6&&Math.random()<dt*.5){n.say=h>=19&&h<23&&roomAt(n.x,n.y)===0&&hyp(n.x-VIL.spots.taverna.x,n.y-VIL.spots.taverna.y)<60?pick(['Mais uma, Nena!','Essa música eu conheço!','À saúde do farol!']):pick(VLINES);n.sayT=4.5}}
 if(n.route.length){const p=n.route[0],mx=p.x-n.x,my=p.y-n.y,md=hyp(mx,my);if(md<4){n.route.shift();n.vx=n.vy=0}else{const sp=n.vill?24:32,ox=n.x,oy=n.y;n.vx=mx/md*sp;n.vy=my/md*sp;moveEnt(n,n.vx*dt,n.vy*dt,t=>t>=2,false);n.walk+=dt;n.fx=Math.abs(mx)>Math.abs(my)?Math.sign(mx):0;n.fy=Math.abs(my)>=Math.abs(mx)?Math.sign(my):0;
  if(hyp(n.x-ox,n.y-oy)<sp*dt*.3){n.stuck+=dt;if(n.stuck>1.2){n.x+=mx/md*8+rnd(-4,4);n.y+=my/md*8+rnd(-4,4);n.stuck=0}}else n.stuck=0}}
 else{n.vx=n.vy=0;if(d<70){n.fx=Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0;n.fy=Math.abs(dy)>=Math.abs(dx)?Math.sign(dy):0}}}}

/* ----- conversas ----- */
function npcTalk(n){sfx('blip');if(n.vill){n.say=pick(VLINES);n.sayT=4.5;return}
 const id=n.id,bye={t:'Até logo'},cts={t:'Ver contratos',f:()=>openScr('board')},pjs={t:'Projetos da vila',f:()=>openScr('board',{tab:1})};
 if(id==='iara'){const lot=!flags.lot?[{t:'Comprar o lote (150 conchas)',f:buyLot}]:[];
  if(!flags.metIara){flags.metIara=1;if(!contracts.length)for(let i=0;i<3;i++)contracts.push(genContract());setTimeout(()=>learnEv('iara','A Iara explicou como erguer paredes, portas e piso'),300);dialog('Capitã Iara','Mais um que o mar trouxe. Bem-vindo a Porto Remendo, náufrago. Aqui ninguém pergunta de onde você veio.<br><br>O <b>Bento</b> compra e vende de tudo. A <b>Rute</b> afia sua arma na forja. A <b>Dona Nena</b> cuida da taverna, e o <b>Seu Tião</b> ensina a pescar. O quadro da praça paga em conchas por serviço e mostra os <b>projetos da vila</b>: o porto se reconstrói com o que cada um doa.<br><br>No bairro, ao sul da praça, tem um <b>lote vago</b>. Se quiser fincar raiz, é seu por 150 conchas.<br><br>E um conselho: o Guardião de Pedra dorme nas ruínas ao norte da sua ilha. Siga a trilha.',[cts,...lot,bye]);hudDirty=true;save();return}
  if(flags.boss1&&!flags.iara2){flags.iara2=1;setTimeout(()=>learnEv('iara2','Plantas da Capitã Iara'),300);dialog('Capitã Iara','O Guardião caiu? Então é verdade o que os velhos contam...<br><br>Escute: o Brejo das Lamúrias, a nordeste, engole quem atravessa de uma vez. Monte um <b>acampamento</b> na margem antes de entrar. Toma, as plantas de como eu monto os meus. Um baú também, pra guardar o que pesa.<br><br>E o que vive lá não sente madeira. Junte o <b>ferro</b> do brejo e leve pra Rute.',[cts,bye]);hudDirty=true;save();return}
  const line=!flags.boss1?'O Guardião dorme nas ruínas ao norte da sua ilha. Passe na Rute antes: lâmina afiada faz diferença.':!flags.boss2?'O Brejo das Lamúrias fica a nordeste daqui. Leve comida e cuidado com o acampamento dos saqueadores.':!flags.boss3?'A Ilha dos Ossos fica a sudeste. Os mortos do Povo da Maré dormem lá, e o Vigia não gosta de visita.':!flags.boss5?'Ao sul fica o Recife das Gaivotas. O Seu Abel diz que com o farol aceso dá pra ver até a fumaça das Cinzas. Leve iscas: lá o mar é generoso.':!flags.boss6?'A Ilha das Cinzas fica longe, a leste. Vá com vela na jangada e arma de nível 4. Lá o chão queima.':'Terra Firme... Se os totens dizem a verdade, um dia vamos precisar de um barco maior que uma jangada. Talvez o ferreiro tenha deixado o caminho.';
  dialog('Capitã Iara',line,[cts,pjs,...lot,bye]);return}
 if(id==='bento'){dialog('Bento, mercador','Compro de tudo, vendo quase tudo. Sementes, galinha, flechas... e se faltar madeira, eu tenho, mas não é de graça.'+(pjDone('horta')?' Com as hortas de pé, agora tenho minhoca também.':''),[{t:'Comprar',f:()=>openScr('shop',{shop:'bento',tab:0})},{t:'Vender',f:()=>openScr('shop',{shop:'bento',tab:1})},bye]);return}
 if(id==='rute'){let txt='Traz a arma que eu deixo ela cantando. Cada afiação aumenta o dano em 12%, e do segundo nível pra cima eu preciso de ferro. Afiar não muda o nível da arma: pra bicho mais duro, só arma nova.';
  if(flags.got_ferro&&!flags.ruteT2){flags.ruteT2=1;setTimeout(()=>learnEv('ruteT2','A Rute ensinou a trabalhar o ferro do brejo'),300);txt='Isso é ferro do brejo! Agora sim. Com ele dá pra fazer <b>armas de nível 2</b>: espada, lança e maça de ferro, e uma cota de malha.'}
  else if((flags.got_osso||flags.got_pedralua)&&flags.ruteT2&&!flags.ruteT3){flags.ruteT3=1;setTimeout(()=>learnEv('ruteT3','A Rute ensinou a trabalhar osso e pedra-lua'),300);txt='Osso antigo e pedra-lua... Os mortos daquela ilha só caem com o que veio de lá. Vou te mostrar as <b>armas de nível 3</b>, um arco e um manto de osso.'}
  else if((flags.got_nacar||flags.got_obsidiana)&&flags.ruteT3&&!flags.ruteT4){flags.ruteT4=1;setTimeout(()=>learnEv('ruteT4','A Rute ensinou a trabalhar nácar e obsidiana'),300);txt='Nácar do recife... e isso é obsidiana? Faz anos que não vejo. Com isso eu te ensino as <b>armas de nível 4</b> e uma armadura de escamas. Nada nas ilhas do sul e do leste aguenta isso.'}
  const ch=[{t:'Afiar armas',f:()=>openScr('forge')},{t:'Comprar',f:()=>openScr('shop',{shop:'rute',tab:0})}];
  if(!flags.desafioOk)ch.push({t:flags.desafio?'Sobre o desafio':'Desafio do boneco',f:startDesafio});ch.push(bye);dialog('Rute, ferreira',txt,ch);save();return}
 if(id==='nena'){if(!flags.metNena){flags.metNena=1;setTimeout(()=>learnCook(COOK.map(c=>c.id)),300)}if(flags.fishN&&!known.defumador){setTimeout(()=>learnEv('nena','A Dona Nena ensinou a defumar peixe'),900)}
  dialog('Dona Nena, taverneira',isNight()?'Chegou na hora boa! De noite a taverna enche, tem violão e caldeirada. Senta, pede alguma coisa, e escuta o que o povo anda falando.':'Senta, come alguma coisa. Na fogueira ou no fogão de casa dá pra fazer moqueca com dois peixes e um coco. Caldeirada com três peixes e mandioca segura a fome o dia inteiro.',[{t:'Comprar comida',f:()=>openScr('shop',{shop:'nena',tab:0})},{t:'Vender comida',f:()=>openScr('shop',{shop:'nena',tab:1})},{t:'Ouvir boatos',f:rumor},bye]);return}
 if(id==='tiao'){if(!flags.metTiao){flags.metTiao=1;setTimeout(()=>learnEv('tiao','O Seu Tião ensinou a fazer vara e isca'),300)}const fn=flags.fishN||0;
  if(fn>=3&&!known.armadilha)setTimeout(()=>learnEv('tiao2','O Seu Tião ensinou a armadilha de peixe'),900);
  else if(fn>=10&&!known.varaforte)setTimeout(()=>learnEv('tiao3','O Seu Tião ensinou a vara reforçada e o covo'),900);
  else if(fn>=25&&flags.got_nacar&&!known.varamestre)setTimeout(()=>learnEv('tiao4','O Seu Tião ensinou a vara de mestre'),900);
  const ch=[{t:'Comprar',f:()=>openScr('shop',{shop:'tiao',tab:0})},{t:'Vender peixes',f:()=>openScr('shop',{shop:'tiao',tab:1})}],tour=tourToday();
  if(tour&&hour()<16&&!flags.tour.reg)ch.unshift({t:`Entrar no torneio (${IT[flags.tour.id].n})`,f:tourJoin});
  ch.push(bye);dialog('Seu Tião, pescador',(tour?`Hoje tem torneio! Peixe da vez: <b>${IT[flags.tour.id].n}</b>. Ganha quem trouxer o maior até as 17h. `:'')+'Pescar é paciência. Cada peixe briga de um jeito: uns dão arrancada, outros puxam pesado, outros dão tranco de surpresa. Solte a linha quando a barra ficar vermelha. Isca certa ajuda: camarão no mar, minhoca na água doce. E da jangada, em mar aberto, tem peixe que nunca chega perto da praia. Anote tudo no seu caderno de pesca.',ch);return}
 if(id==='cida'){const hot=mktHot().map(f=>IT[f].n).join(', ');dialog('Cida, peixeira',`Peixe fresco é peixe vendido! Hoje eu pago o <b>dobro</b> por: ${hot}. O resto eu pago um pouco melhor que o Tião, porque eu revendo na cidade.`,[{t:'Vender peixes',f:()=>openScr('shop',{shop:'cida',tab:1})},{t:'Comprar iscas',f:()=>openScr('shop',{shop:'cida',tab:0})},bye]);return}
 if(id==='joca'){dialog('Seu Joca, carpinteiro','Madeira boa é madeira seca e paciência. Faço planta de fogão, estante, aquário... E se o seu lote ficou pequeno, eu amplio a cerca.',[{t:'Comprar',f:()=>openScr('shop',{shop:'joca',tab:0})},bye]);return}
 if(id==='clara'){const n_=Object.keys(flags.mus||{}).length;dialog('Dona Clara, curadora',`Cada peixe e cada pedra contam um pedaço da história destas ilhas. Já temos <b>${n_}</b> peças no acervo. Traga o que encontrar: doações rendem prêmios.`,[{t:'Doar ao museu',f:()=>openScr('museum')},bye]);return}
 if(id==='abel'){if(!pjDone('farol'))dialog('Seu Abel, faroleiro','O farol está apagado desde a última tempestade. Sem ele, ninguém acha as ilhas do sul e do leste, e os barcos que passam batem nas pedras.<br><br>Preciso de pedra, madeira, ferro e um pouco de casco pra vedar a lanterna. Se ajudar no projeto da vila, eu acendo de novo.',[pjs,bye]);
  else dialog('Seu Abel, faroleiro','Aceso e girando! Lá de cima eu vi duas ilhas: o <b>Recife das Gaivotas</b>, ao sul, e a <b>Ilha das Cinzas</b>, longe a leste, sempre soltando fumaça. Já marquei no seu mapa. Para chegar nas Cinzas, só com vela na jangada.');return}
 if(id==='nico'){dialog('Nico, barqueiro','Meu barco leva você a qualquer ilha que você já conheça. 15 conchas a viagem, e sua jangada vai rebocada.',[{t:'Viajar de barco',f:()=>openScr('ferry')},bye]);return}}
function rumor(){const rm=flags.rum||(flags.rum={}),pool=RUM.filter(r=>(!r.f||!rm[r.f])&&!(r.clue&&flags.clues&&flags.clues[r.clue])),r=pick(pool.length?pool:RUM);if(r.f)rm[r.f]=1;if(r.clue)addClue(r.clue);sfx('page');dialog('Boato da taverna',`"${r.t}"`+(r.f?'<br><br><span style="color:var(--gold)">Anotado no seu caderno de pesca.</span>':r.clue?'<br><br><span style="color:var(--gold)">Anotado no Diário, em Pistas.</span>':''));save()}
function startDesafio(){if(flags.desafio){dialog('Rute, ferreira',`Apare 3 golpes seguidos do boneco. Segure ${g('block')} no instante do golpe. Se só bloquear, ou levar uma, começa de novo.`);return}
 dialog('Rute, ferreira','Quer aprender a aparar de verdade? O boneco ali do lado vai bater mais rápido. <b>Apare 3 golpes seguidos</b>, sem levar nenhum e sem só bloquear. Se conseguir, te ensino um truque de ferreira.',[{t:'Topo',f:()=>{flags.desafio=1;flags.dch=0;toast(`Desafio do boneco: apare 3 golpes seguidos. Segure ${g('block')} no instante do golpe.`)}},{t:'Agora não'}])}
function dummyChal(ok,e){if(!flags.desafio)return;if(ok){flags.dch=(flags.dch||0)+1;ftext(e.x,e.y-40,flags.dch+'/3','#6ff3ff',12);if(flags.dch>=3){flags.desafio=0;flags.desafioOk=1;earn(60);give('pocao',2,true);sfx('level');save();setTimeout(()=>dialog('Rute, ferreira','Isso! Viu como o golpe quebra no seu ferro? Esse é o truque: <b>contra-guarda</b>. Daqui pra frente, seus aparos quebram <b>25% mais postura</b>.<br><br>E toma, 60 conchas e duas poções. Merecido.'),500)}}
 else if(flags.dch){flags.dch=0;ftext(e.x,e.y-40,'Recomece','#ffb3a0',10)}}
function spawnDummy(){if(!VIL)return;const s=VIL.spots.rute;for(let r=0;r<8;r++)for(let k=0;k<12;k++){const a=k/12*6.283,x=s.x+44+Math.cos(a)*r*8,y=s.y+10+Math.sin(a)*r*6,t=tileAt(x,y);const n=nodeGrid[Math.floor(y/TS)*W+Math.floor(x/TS)];if(t>=2&&t!==7&&(!n||n.gone||!ND[n.type].solid)){spawnEnemy('dummy',x,y,{noElite:1});return}}}

/* ----- mercado, museu, torneio, barco ----- */
function mktHot(){if(!flags.mkt||flags.mkt.day!==day){const ids=FISHL.filter(f=>!FISH[f].leg),R2=mulberry((seed^(day*7919))>>>0),hot=[];let g=0;while(hot.length<4&&g++<99){const f=ids[Math.floor(R2()*ids.length)];if(!hot.includes(f))hot.push(f)}flags.mkt={day,hot}}return flags.mkt.hot}
function sellPrice(shop,id){const v=IT[id].v;if(shop==='tiao'&&IT[id].fish)return Math.max(1,Math.round(v*1.25));if(shop==='cida')return Math.max(1,Math.round(v*(mktHot().includes(id)?2.5:1.4)));return Math.max(1,Math.round(v))}
function musDonate(id){if(!id||!(inv[id]>0)){sfx('deny');return}const m=flags.mus||(flags.mus={});if(m[id]){sfx('deny');return}inv[id]--;m[id]=1;sfx('craft');toast(`<b>${IT[id].n}</b> entrou para o acervo do museu`);
 const n=Object.keys(m).length,got=flags.musR||0;for(let i=got;i<MUSR.length;i++){if(n<MUSR[i][0])break;flags.musR=i+1;musReward(i)}hudDirty=true;save()}
function musReward(i){setTimeout(()=>{if(i===0)earn(40);else if(i===1)give('iscaboa',5,true);else if(i===2)learn(['aquario'],'Presente do museu');else if(i===3)learn(['varamestre'],'Presente do museu');else if(i===4)earn(200);else flags.musHonor=1;sfx('level');toast(`<b style="color:var(--gold)">Prêmio do museu:</b> ${MUSR[i][1]}`)},700)}
function tourToday(){if(!pjDone('cais')||day<3||day%4!==3)return false;if(!flags.tour||flags.tour.day!==day){const pool=['tainha','pescada','pampo','robalo','linguado','sardinha','lambari'];flags.tour={day,id:pool[day%pool.length],reg:0,best:0,done:0}}return true}
function tourJoin(){if(!tourToday())return;flags.tour.reg=1;sfx('bell');toast(`Inscrito no torneio! Pesque o maior <b>${IT[flags.tour.id].n}</b> que puder até as 17h, em qualquer lugar.`);save()}
function tourCatch(id,sz){if(!tourToday()||!flags.tour.reg||flags.tour.done||hour()>=17||id!==flags.tour.id)return;if(sz>flags.tour.best){flags.tour.best=sz;toast(`Torneio: seu melhor ${IT[id].n} agora tem <b>${sz} cm</b>`)}}
function tourEnd(){const t=flags.tour;if(!t||!t.reg||t.done)return;t.done=1;const R2=mulberry((seed^(day*31337))>>>0),b=FSZ[t.id],rv=[['Seu Tião',b*(1+R2()*.25)],['Zé',b*(.9+R2()*.25)],['Bia',b*(.85+R2()*.2)]].map(([n,s])=>[n,Math.round(s)]);rv.push(['Você',t.best]);rv.sort((a,c)=>c[1]-a[1]);
 const pos=rv.findIndex(r=>r[0]==='Você')+1,prize=t.best?[0,90,45,20][pos]||0:0;if(prize)earn(prize);if(pos===1&&t.best){give('iscaboa',3,true);flags.tourWins=(flags.tourWins||0)+1}
 (state==='play'?dialog:(a,b)=>toast(b))('Resultado do torneio',rv.map((r,i)=>`${i+1}º · ${r[0]}: ${r[1]?r[1]+' cm':'nada'}`).join('<br>')+'<br><br>'+(!t.best?'Você não trouxe nenhum. Fica pra próxima!':pos===1?`<b style="color:var(--gold)">Você venceu!</b> Prêmio: ${prize} conchas e 3 iscas boas.`:`Você ficou em ${pos}º. Prêmio: ${prize} conchas.`));save()}
function ferryDests(){const out=[],here=islAt(P.x,P.y);if(VIL&&here!==4)out.push({n:'Porto Remendo',x:VIL.x,y:VIL.y+30,ic:'concha'});for(const id of JOURNEY){if(!flags['seen'+id]||id===here)continue;const c=TRAILS[id].cove;out.push({n:ISLB[id].n,x:c.x*TS+8,y:c.y*TS+8,ic:'acamp'})}return out}

/* ----- objetos novos: rótulo e ação ----- */
const NLAB={lote:()=>flags.lot?'Ler placa':'Lote à venda',farol:()=>pjDone('farol')?'Subir no farol':'Farol apagado',ninho:n=>n.gone?null:'Pegar ovos',aquario:()=>'Ver aquário',covo:n=>n.cat?`Recolher o covo (${n.cat})`:'Covo (vazio)',baugrande:()=>'Abrir baú grande',estante:()=>'Ver estante',trofeu:()=>'Ver troféu',pintura:()=>'Ver quadro',fogao:()=>'Cozinhar'};
const NACT={
 lote(n){sfx('page');if(flags.lot){const r=lotRect();dialog('Seu lote',`Este lote é seu: ${r.x1-r.x0+1} por ${r.y1-r.y0+1} tiles. Construa dentro da área marcada. Cômodos fechados por paredes e porta ganham telhado sozinhos.`+(pjDone('carpintaria')?' O Seu Joca amplia a cerca.':''));return}dialog('Lote à venda','Terreno do porto. Tratar com a Capitã Iara, na praça. Preço: 150 conchas.',[{t:'Comprar agora (150)',f:buyLot},{t:'Sair'}])},
 farol(n){sfx('page');if(!pjDone('farol')){dialog('Farol apagado','A lanterna lá em cima está apagada e a escada rangendo. O Seu Abel quer acender de novo, se a vila ajudar.',[{t:'Projetos da vila',f:()=>openScr('board',{tab:1})},{t:'Sair'}]);return}if(!flags.map5)revealFar();startContemplate({x:n.x,y:n.y-30,ang:0,isl:'farol'})},
 ninho(n){n.gone=true;n.regrowAt=T+ND.ninho.regrow;give('ovo',ri(1,2));xp('coleta',2);sfx('pick')},
 fogao(){openScr('cook')},baugrande(n){openScr('chest',{node:n})},
 estante(){const rd=Object.keys(LORE).filter(k=>Object.keys(readN).some(r=>{const nd=nodes.find(q=>q.type==='bilhete'&&key(q)===r);return nd&&nd.lore===k}));if(!rd.length){dialog('Estante','Ainda vazia. Os bilhetes que você ler pelas ilhas ficam guardados aqui.');return}
  dialog('Estante',`Você guardou ${rd.length} de ${Object.keys(LORE).length} bilhetes.`,rd.slice(0,8).map(k=>({t:LORE[k][0],f:()=>dialog(LORE[k][0],LORE[k][1])})).concat([{t:'Fechar'}]))},
 trofeu(n){dialog(IT['trofeu'+n.v].n,'Uma lembrança da luta. Quem visita sua casa sempre pergunta como foi.')},
 pintura(n){dialog(IT['pintura'+n.v].n,MIRANTE[n.v]||'')},
 aquario(n){const aq=n.aq||(n.aq=[]),fish=FISHL.filter(f=>inv[f]>0&&!aq.includes(f));const ch=[];if(aq.length<3)for(const f of fish.slice(0,6))ch.push({t:'Soltar: '+IT[f].n,f:()=>{inv[f]--;aq.push(f);sfx('splash');hudDirty=true;save()}});
  if(aq.length)ch.push({t:'Tirar o último peixe',f:()=>{give(aq.pop(),1);save()}});ch.push({t:'Fechar'});dialog('Aquário',aq.length?`Nadando: ${aq.map(f=>IT[f].n).join(', ')}.`+(aq.length>=3?' O aquário está cheio.':''):'Vazio. Solte até 3 peixes da bolsa para nadarem aqui.',ch)},
 covo(n){if(!n.cat){toast('O covo pega camarão e siri ao longo do dia. Volte mais tarde.');return}for(let i=0;i<n.cat;i++)give(Math.random()<.65?'camarao':'siri',1);xp('pesca',2);n.cat=0;sfx('splash');burst(n.x,n.y-6,'#cdeef6',8,40);save()}};
function cityHour(h){for(const n of furn)if(n.type==='covo'&&(n.cat||0)<4&&Math.random()<.35)n.cat=(n.cat||0)+1;
 if(h===8&&tourToday()&&!flags.tour.ann){flags.tour.ann=1;toast(`Hoje tem <b>torneio de pesca</b> no porto! Inscreva-se com o Seu Tião até as 16h. Peixe da vez: <b>${IT[flags.tour.id].n}</b>.`)}if(h>=17&&flags.tour&&flags.tour.day===day)tourEnd()}
function cityDay(){mktHot();if(flags.tour&&flags.tour.reg&&!flags.tour.done)tourEnd()}

/* ----- desenho extra ----- */
const DN={casa(n){if(n.pj&&!pjDone(n.pj)){shadow(n.x,n.y,22,5);spr(SP.obra[0],n.x,n.y);return true}if(n.v===10&&isNight()){LIGHTS.push([n.x,n.y-18,64]);if(Math.random()<.02&&P&&hyp(P.x-n.x,P.y-n.y)<220)ftext(n.x+rnd(-14,14),n.y-40,'♪','#ffd23f',9)}return false},
 farol(n){const on=pjDone('farol');shadow(n.x,n.y,13,4);spr(SP.farol[on?1:0],n.x,n.y);if(on&&isNight()){LIGHTS.push([n.x,n.y-62,170]);const a=T*.9;ctx.save();ctx.globalAlpha=.16;ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.moveTo(n.x,n.y-62);ctx.arc(n.x,n.y-62,240,a-.14,a+.14);ctx.closePath();ctx.fill();ctx.restore()}return true},
 aquario(n){shadow(n.x,n.y,9,2.5);spr(SP.aquario[0],n.x,n.y);(n.aq||[]).forEach((f,i)=>{const ic=FISH[f].ic||['#b9c4cc','#e6eef2','#8f98a3'],xx=n.x-6+((T*(8+i*3)+i*7)%12),yy=n.y-13+i*2+Math.sin(T*2+i)*1;px(Math.round(xx),Math.round(yy),3,2,ic[0]);px(Math.round(xx)-1,Math.round(yy),1,2,ic[2])});return true},
 covo(n){spr(SP.covo[0],n.x,n.y+Math.sin(T*2+n.x)*.6);if(n.cat&&Math.floor(T*2)%2)px(n.x-1,n.y-12,2,2,'#ffd23f');return true},
 brasa(n){LIGHTS.push([n.x,n.y-6,34]);if(Math.random()<.06)parts.push({x:n.x+rnd(-3,3),y:n.y-6,vx:rnd(-4,4),vy:-18,g:0,life:.8,max:.8,col:Math.random()<.5?'#ff8a40':'#ffd23f',s:1});return false},
 bigorna(n){if(activeBoss&&activeBoss.type==='ferreiro'&&Math.random()<.1)parts.push({x:n.x+rnd(-6,6),y:n.y-10,vx:rnd(-30,30),vy:rnd(-40,-10),g:120,life:.5,max:.5,col:'#ffd23f',s:1});return false}};
function goalTarget(a){if(a==='porto')return VIL;if(a==='lot'){const L=VIL.lot;return{x:(L.x0+L.x1)/2*TS,y:(L.y0+L.y1)/2*TS}}if(typeof a==='string'&&a.startsWith('cove')){const c=TRAILS[+a.slice(4)].cove;return{x:c.x*TS+8,y:c.y*TS+8}}return ARENA[a]}

/* ----- tique da v0.5: lava, fogo, fim de dia ----- */
let fires=[];
function v5Tick(dt){studyTick();
 if(!flags.tipRaft&&!flags.raftPlaced&&!raft&&!(inv.jangada>0)&&(inv.madeira||0)>=14&&(inv.fibra||0)>=8&&state==='play'){flags.tipRaft=1;toast(`Você já tem material para a <b>jangada</b>! Menu ${g('bag')}, aba Fabricar. Depois coloque na água com ${g('use')}.`)}
 if(P&&!P.boat&&P.state!=='dead'&&state==='play'){const t=tileAt(P.x,P.y);if(t===14){P.burnT=(P.burnT||0)-dt;if(P.burnT<=0){P.burnT=.45;const dm=Math.max(2,Math.round(7*(1-armor()*.5)));P.hp-=dm;P.lastSrc='lava';P.lastHurt=T;ftext(P.x,P.y-32,'-'+dm,'#ff8a40',9);burst(P.x,P.y-2,'#ff8a40',5,40);sfx('hurt');if(!flags.tipLava){flags.tipLava=1;toast('Lava queima! Atravesse pelas pontes de pedra escura.')}if(P.hp<=0)die()}}}
 for(const f of fires){f.life-=dt;if(f.life>0&&!f.friendly&&P&&!P.boat&&P.state!=='dead'&&hyp(P.x-f.x,(P.y-f.y)*1.8)<f.r){P.fireT=(P.fireT||0)-dt;if(P.fireT<=0){P.fireT=.5;hurtPlayer(f.dmg||6,f.x,f.y,null,{unb:1,cause:'fogo'})}}}
 fires=fires.filter(f=>f.life>0)}
function drawFires(){for(const f of fires){const a=Math.min(1,f.life)*.6;ctx.fillStyle=`rgba(255,110,40,${a})`;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r,f.r*.55,0,0,6.283);ctx.fill();ctx.fillStyle=`rgba(255,210,80,${a*.7})`;ctx.beginPath();ctx.ellipse(f.x,f.y,f.r*.5,f.r*.28,0,0,6.283);ctx.fill();if(Math.random()<.25)parts.push({x:f.x+rnd(-f.r*.6,f.r*.6),y:f.y+rnd(-3,3),vx:0,vy:-20,g:0,life:.4,max:.4,col:'#ffd23f',s:1});LIGHTS.push([f.x,f.y,24])}}
/* salvar móveis com seus dados */
const FX=f=>{const o=f.type==='canteiro'?{crop:f.crop,g:f.g,wd:f.wd}:f.type==='arca'||f.type==='baugrande'?{grid:serGrid(contGrid(f))}:f.type==='armadilha'?{fish:f.fish||0}:f.type==='covo'?{cat:f.cat||0}:f.type==='aquario'?{aq:f.aq||[]}:f.type==='defumador'?{cook:f.cook||0,ready:f.ready||0,at:f.at||0}:{};if(f.it){o.it=f.it;o.v=f.v}if(f.dh!=null)o.dh=f.dh;if((f.type==='torre'||f.type==='bautr'||f.type==='trouxaroubo'||f.type==='pertences')&&f.grid)o.grid=serGrid(f.grid);return o};
