'use strict';
/* ===== Ilhéu v0.8 · Armas: raridade, efeitos, armas novas, lendárias ===== */

/* --- raridades e efeitos --- */
const RAR={c:{n:'Comum',col:'#b8b2a4',m:1},i:{n:'Incomum',col:'#6fbf4a',m:1.1},r:{n:'Rara',col:'#4a9ad8',m:1.2},l:{n:'Lendária',col:'#e0b04a',m:1}};
const FXD={pois:{n:'Veneno',col:'#7ad03a',d:'Envenena: tira vida aos poucos.'},burn:{n:'Fogo',col:'#ff7a2a',d:'Queima, e às vezes o fogo pula para quem está do lado.'},
 frz:{n:'Gelo',col:'#8fd8ff',d:'Deixa lento. Vários golpes seguidos congelam.'},bolt:{n:'Raio',col:'#f4e36a',d:'Às vezes o golpe pula para outro inimigo perto.'},
 blood:{n:'Sangue',col:'#d8344a',d:'Cada golpe devolve um pouco da sua vida.'}};
const FXK=Object.keys(FXD);

/* --- 12 armas base novas: spd (velocidade), rng (alcance), q (jeito) --- */
Object.assign(WP,{
 facao:{set:'espada',dmg:7,t:1,spd:1.3,rng:.9},sabre:{set:'espada',dmg:13,t:2,q:'wide'},cutelo:{set:'espada',dmg:24,t:3,spd:.8},vidronegro:{set:'espada',dmg:27,t:4,spd:1.2,q:'crit'},
 fisga:{set:'lanca',dmg:7,t:1,spd:1.25},arpao:{set:'lanca',dmg:12,t:2,rng:1.3,q:'pull'},costela:{set:'lanca',dmg:18,t:3,q:'pierce'},tridente:{set:'lanca',dmg:25,t:4,q:'wide'},
 porrete:{set:'clava',dmg:9,t:1,spd:1.15},remo:{set:'clava',dmg:16,t:2,q:'wide'},vertebra:{set:'clava',dmg:24,t:3,q:'posture'},basalto:{set:'clava',dmg:40,t:4,spd:.7,q:'quake'}});
Object.assign(IT,{facao:{n:'Facão de Mangue',tool:1},sabre:{n:'Sabre do Naufrágio',tool:1},cutelo:{n:'Cutelo de Osso',tool:1},vidronegro:{n:'Lasca de Vidro Negro',tool:1},
 fisga:{n:'Fisga de Pescador',tool:1},arpao:{n:'Arpão',tool:1},costela:{n:'Lança de Costela',tool:1},tridente:{n:'Tridente de Coral',tool:1},
 porrete:{n:'Porrete de Raiz',tool:1},remo:{n:'Remo Ferrado',tool:1},vertebra:{n:'Maça de Vértebra',tool:1},basalto:{n:'Malho de Basalto',tool:1}});
const WDESC={facao:'Rápido e curto. Bom para quem gosta de muitos golpes.',sabre:'Lâmina curva: o golpe pega um arco mais largo.',cutelo:'Lento e pesado, mas cada golpe dói.',vidronegro:'Fino e rápido. Acerta crítico mais vezes.',
 fisga:'Leve e rápida, de pescador.',arpao:'Alcança longe e puxa o inimigo para perto.',costela:'Atravessa: acerta quem está atrás também.',tridente:'Três pontas: o golpe abre mais.',
 porrete:'Uma clava que dá para balançar rápido.',remo:'Golpe largo que empurra para longe.',vertebra:'Quebra a postura do inimigo mais rápido.',basalto:'Muito lento. Quando acerta, a terra treme.'};

/* --- lendárias --- */
const LEG={
 punhoenc:{n:'Punho da Encosta',set:'clava',t:1,dmg:14,fx:'frz',boss:1,d:'O Guardião guardava a encosta com isto. Golpes fortes congelam na hora.'},
 linguabrejo:{n:'Língua do Brejo',set:'lanca',t:2,dmg:16,fx:'pois',boss:2,d:'Ainda pinga. O veneno se espalha para quem está perto.'},
 vigilia:{n:'Vigília',set:'espada',t:3,dmg:26,fx:'blood',boss:3,d:'A lâmina do Vigia. Bebe o que corta e devolve a você.'},
 ferraomare:{n:'Ferrão da Maré',set:'lanca',t:4,dmg:33,fx:'bolt',boss:5,d:'O raio pula para até três inimigos.'},
 brasaferr:{n:'Brasa do Ferreiro',set:'espada',t:4,dmg:36,fx:'burn',boss:6,d:'Nunca esfria. Cada golpe solta faíscas em volta.'},
 dentegaivota:{n:'Dente de Gaivota',set:'espada',t:4,dmg:31,fx:'bolt',spd:1.3,hide:5,d:'Leve como uma pena. Um raio fraco corre pela lâmina.'},
 ancorapartida:{n:'Âncora Partida',set:'clava',t:3,dmg:33,fx:null,spd:.75,q:'posture',hide:3,d:'Lenta e pesada. Quebra qualquer guarda.'}};
for(const k in LEG){const L=LEG[k];WP[k]={set:L.set,dmg:L.dmg,t:L.t,spd:L.spd,q:L.q};IT[k]={n:L.n,tool:1}}

/* --- materiais raros (fortalecer lendárias) --- */
Object.assign(IT,{resina:{n:'Resina do Brejo',v:12},ossoant:{n:'Osso Antigo',v:16},perolanegra:{n:'Pérola Negra',v:22},brasaviva:{n:'Brasa Viva',v:22}});
const RMAT={2:'resina',3:'ossoant',5:'perolanegra',6:'brasaviva'};

/* --- ícones 8x8 --- */
{const hd='#6b4423',hd2='#4a2f1b',wd='#8a5a2e';
 const lg=(r,a,b,c)=>{r(6,0,2,1,c);r(5,1,2,1,b);r(4,2,2,1,a);r(3,3,2,1,a);r(1,4,3,1,'#e0b04a');r(2,3,1,3,'#e0b04a');r(0,6,2,2,hd2)};
 Object.assign(ICON,{
 facao:r=>{r(4,0,3,1,'#cfd6dd');r(3,1,4,1,'#b9c4cc');r(2,2,4,1,'#a9b1b8');r(2,3,2,1,'#8f98a3');r(1,4,2,1,'#c8a060');r(0,5,2,2,hd);r(0,7,1,1,hd2)},
 sabre:r=>{r(7,0,1,2,'#c9a35a');r(6,2,1,1,'#a9b1b8');r(5,3,1,1,'#a9b1b8');r(4,4,1,1,'#8f98a3');r(3,4,1,1,'#5aa088');r(2,5,2,1,'#5aa088');r(1,6,1,1,hd);r(0,7,1,1,hd2)},
 cutelo:r=>{r(3,0,4,4,'#efe8d4');r(3,0,4,1,'#fff8e8');r(7,1,1,1,'#efe8d4');r(7,3,1,1,'#efe8d4');r(2,4,2,1,'#c9c1a8');r(1,5,1,1,hd);r(0,6,1,2,hd2)},
 vidronegro:r=>{r(7,0,1,1,'#b8a0e0');r(6,1,1,1,'#3a2e4a');r(5,2,1,1,'#2a2630');r(4,3,1,1,'#2a2630');r(5,1,1,1,'#8a7aa0');r(3,4,1,1,'#1a1620');r(2,5,1,1,'#3a3a40');r(1,6,1,1,'#2a2a2e');r(0,7,1,1,'#1a1a1e')},
 fisga:r=>{r(0,7,1,1,hd);r(1,6,1,1,wd);r(2,5,1,1,wd);r(3,4,1,1,wd);r(4,3,1,1,wd);r(5,0,1,3,'#b9c4cc');r(6,1,1,1,'#b9c4cc');r(7,0,1,3,'#b9c4cc')},
 arpao:r=>{r(0,7,1,1,hd);r(1,6,1,1,wd);r(2,5,1,1,'#d8c8a0');r(3,4,1,1,wd);r(4,3,1,1,wd);r(5,1,2,2,'#7d868f');r(7,0,1,1,'#eef4f7');r(4,1,1,1,'#7d868f');r(6,3,1,1,'#7d868f')},
 costela:r=>{r(0,7,1,1,'#3a2a1a');r(1,6,1,1,'#4a3a2a');r(2,5,1,1,'#4a3a2a');r(3,4,1,1,'#4a3a2a');r(4,2,1,2,'#efe8d4');r(5,1,1,1,'#efe8d4');r(6,0,2,1,'#efe8d4');r(4,4,1,1,'#c9c1a8')},
 tridente:r=>{r(0,7,1,1,hd);r(1,6,1,1,wd);r(2,5,1,1,wd);r(3,4,1,1,wd);r(4,3,2,1,'#d84a3a');r(4,0,1,3,'#e8604a');r(6,1,2,1,'#e8604a');r(5,2,1,1,'#d84a3a');r(7,0,1,1,'#ff9a8a')},
 porrete:r=>{r(1,6,1,2,'#5a3a1c');r(2,5,1,1,'#5a3a1c');r(3,3,2,2,'#7a5030');r(4,1,3,3,'#7a5030');r(5,1,1,1,'#9a6a40');r(7,2,1,1,'#5a3a1c');r(3,2,1,1,'#9a6a40')},
 remo:r=>{r(0,7,1,1,hd);r(1,6,1,1,wd);r(2,5,1,1,wd);r(3,4,1,1,wd);r(4,1,3,3,'#a8743f');r(5,0,3,2,'#7d848c');r(6,0,1,1,'#cfd6dd')},
 vertebra:r=>{r(1,6,1,2,'#3a2a1a');r(2,5,1,1,'#3a2a1a');r(3,4,1,1,'#efe8d4');r(4,3,1,1,'#c9c1a8');r(4,1,3,2,'#efe8d4');r(5,0,1,1,'#efe8d4');r(7,1,1,1,'#efe8d4');r(5,3,1,1,'#efe8d4')},
 basalto:r=>{r(1,6,1,2,hd);r(2,5,1,1,hd);r(3,4,1,1,hd);r(3,0,5,4,'#2e2c30');r(3,0,5,1,'#4a464e');r(4,2,2,1,'#ff7a2a');r(6,1,1,1,'#ffb04a')},
 punhoenc:r=>{r(1,6,1,2,'#c9c1a8');r(2,5,1,1,'#c9c1a8');r(3,0,5,4,'#8a9098');r(3,0,5,1,'#b0b6be');r(4,1,2,2,'#8fd8ff');r(7,3,1,1,'#e0b04a')},
 linguabrejo:r=>{r(0,7,1,1,'#3a4a2a');r(1,6,1,1,'#4a5a30');r(2,5,1,1,'#4a5a30');r(3,4,1,1,'#4a5a30');r(4,3,1,1,'#e0b04a');r(5,1,2,2,'#7ad03a');r(7,0,1,1,'#c8ff8a');r(6,3,1,1,'#5a9a2a')},
 vigilia:r=>lg(r,'#6a6e7a','#a03040','#ff6a7a'),
 ferraomare:r=>{r(0,7,1,1,'#2a3a4a');r(1,6,1,1,'#3a5a6a');r(2,5,1,1,'#3a5a6a');r(3,4,1,1,'#e0b04a');r(4,3,1,1,'#3a5a6a');r(5,1,2,2,'#4a9ad8');r(7,0,1,1,'#f4e36a');r(6,0,1,1,'#f4e36a')},
 brasaferr:r=>lg(r,'#3a3236','#ff7a2a','#ffd06a'),
 dentegaivota:r=>lg(r,'#d8e4ec','#ffffff','#f4e36a'),
 ancorapartida:r=>{r(1,6,1,2,'#5a5e66');r(2,5,1,1,'#5a5e66');r(3,4,1,1,'#5a5e66');r(4,0,1,4,'#6a6e76');r(3,1,3,1,'#6a6e76');r(5,3,3,1,'#7a7e86');r(7,2,1,1,'#7a7e86');r(5,4,1,1,'#e0b04a')},
 resina:r=>{r(2,2,4,5,'#c08a2a');r(3,1,2,1,'#e0a83a');r(3,3,1,2,'#ffd06a')},
 ossoant:r=>{r(1,3,6,2,'#d8d0b4');r(0,2,2,2,'#efe8d4');r(6,4,2,2,'#efe8d4');r(3,3,2,1,'#a89c7a')},
 perolanegra:r=>{r(2,2,4,4,'#2a2632');r(3,1,2,1,'#2a2632');r(3,6,2,1,'#2a2632');r(1,3,1,2,'#2a2632');r(6,3,1,2,'#2a2632');r(3,2,1,1,'#8a7aa0')},
 brasaviva:r=>{r(2,3,4,4,'#3a2a26');r(3,4,2,2,'#ff7a2a');r(4,4,1,1,'#ffd06a');r(3,1,1,2,'#ff9a3a');r(5,2,1,1,'#ff9a3a')}});
 for(const k of Object.keys(LEG).concat(Object.keys(WDESC),Object.values(RMAT))){const s=mk(8,8,0,0,r=>ICON[k](r));ICV[k]=s.c;IMG[k]=s.c.toDataURL()}}

/* --- dados da arma (item.d): r raridade, fx efeito, t nível da lendária, sh afiação --- */
const rarOf=it=>it&&WP[it.id]?(LEG[it.id]?'l':(it.d&&it.d.r)||'c'):'c';
const itTier=it=>it&&WP[it.id]?(LEG[it.id]&&it.d&&it.d.t)||WP[it.id].t||0:0;
const itFx=it=>it&&WP[it.id]?(LEG[it.id]?LEG[it.id].fx:it.d&&it.d.fx)||null:null;
const LGS={1:1,2:1.6,3:2.3,4:3.1};
/* dano base da arma, já com raridade e nível da lendária (sem afiação e sem habilidade) */
function wBase(it,w){if(!WP[w])return 3;if(LEG[w]){const t=itTier(it)||WP[w].t;return WP[w].dmg*LGS[t]/LGS[WP[w].t]}return WP[w].dmg*RAR[rarOf(it)].m}
function mkWeapon(id,r,fx){const d={};if(LEG[id])d.r='l';else if(r&&r!=='c')d.r=r;if(fx)d.fx=fx;return{u:nextU(),id,n:1,x:0,y:0,r:0,d}}
function rollRar(){const x=Math.random()*100;return x<60?'c':x<88?'i':'r'}
function rollWeapon(t){const pool=Object.keys(WP).filter(k=>k!=='punho'&&!LEG[k]&&WP[k].t===t);const id=pick(pool),r=rollRar(),d={};if(r!=='c')d.r=r;if(r==='r')d.fx=pick(FXK);return{id,d}}
function islTier(){const i=P?islAt(P.x,P.y):1;return IARM[i]!==undefined?IARM[i]+1:Math.min(4,1+[1,2,3,5,6].filter(b=>flags['boss'+b]).length)}

/* --- jeito de cada arma: velocidade, alcance, arco --- */
function wMods(m){const W=WP[curWeapon()];if(!W.spd&&!W.rng&&!W.q)return m;
 return m.map(A=>{const B=Object.assign({},A);if(W.spd){B.dur=A.dur/W.spd;B.act=[A.act[0]/W.spd,A.act[1]/W.spd]}if(W.rng)B.range=A.range*W.rng;
  if(W.q==='wide')B.arc=A.arc*1.35;if(W.q==='pierce')B.range=A.range+8;if(W.q==='quake'){B.shake=(A.shake||2)+3;B.kb=(A.kb||150)*1.25}return B})}
/* chamado em swingHits depois de cada golpe que acertou */
function wHit(e,dd,A){const it=curItem(),W=WP[curWeapon()],boss=EN[e.type].boss;
 if(W.q==='posture'&&!e.dead)posture(e,dd*.3);
 if(W.q==='pull'&&!boss&&!e.dead){const k=Math.atan2(P.y-e.y,P.x-e.x);e.kbx=Math.cos(k)*140;e.kby=Math.sin(k)*140}
 if(W.q==='crit'&&!e.dead&&Math.random()<.15){const x=Math.max(1,Math.round(dd*.5));e.hp-=x;ftext(e.x,e.y-(EN[e.type].h||18)-10,'Crítico! +'+x,'#ffd23f',9);if(e.hp<=0)killEnemy(e,false)}
 if(W.q==='quake'&&A&&A.heavy){shake=Math.max(shake,8);ring(e.x,e.y,'#ff9a4a')}
 if(itFx(it))applyFx(e,dd)}

/* --- efeitos de status nos inimigos (e.st) --- */
function fxParts(x,y,col,n,sp){for(let i=0;i<n;i++)parts.push({x:x+rnd(-4,4),y:y+rnd(-6,2),vx:rnd(-sp,sp),vy:rnd(-sp,-sp*.2),g:0,life:.45,max:.45,col,s:1})}
function fxNear(e,r,n){return enemies.filter(o=>o!==e&&!o.dead&&!o.sub&&o.state!=='bones'&&hyp(o.x-e.x,o.y-e.y)<r).sort((a,b)=>hyp(a.x-e.x,a.y-e.y)-hyp(b.x-e.x,b.y-e.y)).slice(0,n)}
function fxDmg(e,n,col){if(e.dead||n<=0||e.sub)return;if(e.type==='dummy'){e.sum=(e.sum||0)+n;e.sumN=(e.sumN||0)+1;e.sumT=T;ftext(e.x+rnd(-5,5),e.y-(EN[e.type].h||18),String(n),col,7);return}
 e.hp-=n;e.flash=.06;ftext(e.x+rnd(-5,5),e.y-(EN[e.type].h||18),String(n),col,7);if(e.hp<=0){e.hp=0;killEnemy(e,false)}}
const stOf=e=>e.st||(e.st={pois:0,poisD:0,burn:0,burnD:0,acc:0,slow:0,frzT:0,fh:[]});
function addPois(e,dps,t){const s=stOf(e);s.pois=Math.max(s.pois,t);s.poisD=Math.max(s.poisD,dps)}
function addBurn(e,dps,t){const s=stOf(e);s.burn=Math.max(s.burn,t);s.burnD=Math.max(s.burnD,dps)}
function applyFx(e,dd,A){const it=curItem(),fx=itFx(it);if(!fx||e.type==='dummy'&&fx==='blood')return;const L=LEG[curWeapon()],m=L?1.6:1,boss=!!EN[e.type].boss,bm=boss?.5:1,s=stOf(e),col=FXD[fx].col;
 if(fx==='pois'){addPois(e,3*m*bm,4);if(L)for(const o of fxNear(e,40,2))addPois(o,2*bm,3)}
 else if(fx==='burn'){addBurn(e,4*m*bm,3);const sp=L?fxNear(e,40,3):Math.random()<.25?fxNear(e,40,1):[];for(const o of sp){addBurn(o,3*(EN[o.type].boss?.5:1),2.5);fxParts(o.x,o.y,col,4,30)}if(L)ring(e.x,e.y-6,col)}
 else if(fx==='frz'){s.slow=2;if(!boss){s.fh=s.fh.filter(t=>T-t<3);s.fh.push(T);if(s.fh.length>=4||(L&&A&&A.heavy)){s.fh=[];s.frzT=1.2;ftext(e.x,e.y-(EN[e.type].h||20)-8,'Congelado!','#bfeeff',9);sfx('clank')}}}
 else if(fx==='bolt'){const n=L&&curWeapon()==='ferraomare'?3:1,ch=curWeapon()==='dentegaivota'?.35:.3;if(Math.random()<ch){let src=e;for(const o of fxNear(e,60,n)){const x=Math.max(1,Math.round(dd*(curWeapon()==='dentegaivota'?.35:.5)*(EN[o.type].boss?.5:1)));boltLine(src,o);fxDmg(o,x,col);src=o}}}
 else if(fx==='blood'){const h=Math.max(1,Math.round(dd*(L?.12:.06)));P.hp=Math.min(P.maxHp,P.hp+h);fxParts(P.x,P.y-8,col,3,20)}
 fxParts(e.x,e.y-6,col,5,45)}
function boltLine(a,b){const n=5;for(let i=0;i<=n;i++){const q=i/n;parts.push({x:lerp(a.x,b.x,q)+rnd(-3,3),y:lerp(a.y,b.y,q)-8+rnd(-3,3),vx:0,vy:0,g:0,life:.25,max:.25,col:'#f4e36a',s:2})}sfx('hit',true)}
const slowMul=e=>!e.st?1:e.st.frzT>0?0:e.st.slow>0?.6:1;
function v8Tick(dt){for(const e of enemies){const s=e.st;if(!s||e.dead)continue;
 if(s.slow>0)s.slow-=dt;if(s.frzT>0)s.frzT-=dt;let d=0;
 if(s.pois>0){s.pois-=dt;d+=s.poisD*dt;if(Math.random()<dt*6)fxParts(e.x,e.y-6,FXD.pois.col,1,12)}
 if(s.burn>0){s.burn-=dt;d+=s.burnD*dt;if(Math.random()<dt*10)fxParts(e.x,e.y-6,FXD.burn.col,1,18)}
 s.acc+=d;if(s.acc>=1){const n=Math.floor(s.acc);s.acc-=n;fxDmg(e,n,s.burn>0?FXD.burn.col:FXD.pois.col)}}}

/* --- saque: armas sorteadas, materiais raros, lendárias --- */
function wDrop(id,x,y,d,keep){items.push({id,n:1,d:d||{},x:x+rnd(-3,3),y:y+rnd(-3,3),vx:rnd(-40,40),vy:rnd(-30,30),z:2,vz:rnd(60,90),t:0,keep:keep?1:0})}
const legOfBoss=b=>Object.keys(LEG).find(k=>LEG[k].boss===b);
function wLoot(e){if(e.type==='dummy'||e.summoned||e.clone||e.raid&&!e.elite&&Math.random()<.5)return;const d=EN[e.type],bi=d.boss;
 if(bi){const k=legOfBoss(bi);if(k&&!flags['lg'+bi]){flags['lg'+bi]=1;wDrop(k,e.x,e.y-4,{r:'l'},1);setTimeout(()=>toast(`<b style="color:${RAR.l.col}">${LEG[k].n}</b> caiu no chão. Uma arma lendária!`),1200)}return}
 const isl=islAt(e.x,e.y);if(e.elite&&RMAT[isl]&&Math.random()<.3)drop(RMAT[isl],e.x,e.y-4,1);
 if(e.type.startsWith('saq'))return;
 if(Math.random()<(e.elite?.25:.04)){const w=rollLoot(IARM[isl]!==undefined?IARM[isl]+1:islTier());wDrop(w.id,e.x,e.y-4,w.d,w.d.r==='r');if(w.d.r)setTimeout(()=>ftext(e.x,e.y-26,RAR[w.d.r].n+'!',RAR[w.d.r].col,9),300)}}
function chestWeapon(n,g){const isl=islAt(n.x,n.y);
 for(const k in LEG){const h=LEG[k].hide;if(h&&h===isl&&n.tier===CHT[isl]+1&&!flags['lgh'+h]){flags['lgh'+h]=1;gAdd(g,k,1,{r:'l'});setTimeout(()=>toast(`No fundo do baú: <b style="color:${RAR.l.col}">${LEG[k].n}</b>!`),900)}}
 if(RMAT[isl])gAdd(g,RMAT[isl],1);
 if(Math.random()<.35){const w=rollLoot(IARM[isl]!==undefined?IARM[isl]+1:1);gAdd(g,w.id,1,w.d)}}
function bundleWeapon(g){if(Math.random()<.15){const w=Math.random()<.5?rollGear(Math.min(2,islTier()),'saq'):rollWeapon(islTier());gAdd(g,w.id,1,w.d)}}
/* quem já venceu chefes num save antigo recebe as lendárias no Baú do cais, uma vez */
function lgCatchUp(){let n=0;for(const k in LEG){const b=LEG[k].boss;if(b&&flags['boss'+b]&&!flags['lg'+b]){flags['lg'+b]=1;dockAdd(k,1,{r:'l'});n++}}
 if(n)setTimeout(()=>toast(`${n>1?n+' armas lendárias esperam':'Uma arma lendária espera'} por você no <b>Baú do cais</b>.`),1500)}
RUM.push({t:'Um pescador do Recife jura que um baú de acampamento por lá guarda uma lâmina leve como pena. Os saqueadores nem sabem o que têm.'},
 {t:'Dizem que na Ilha dos Ossos tem uma âncora quebrada que virou arma. Fica no baú mais bem guardado dos saqueadores de lá.'});
if(LORE.b3)LORE.b3[1]+=' <i>Na margem, alguém rabiscou: "a âncora ficou com eles, no acampamento".</i>';
if(LORE.b5)LORE.b5[1]+=' <i>Num canto: "o dente da gaivota está no baú do acampamento. Leve e afiado".</i>';

/* --- desenho das armas novas na mão (render.js drawWeapon chama WDRAW[w]) --- */
const WDRAW={};
{const P_=(hx,hy,a,r)=>[hx+Math.cos(a)*r,hy+Math.sin(a)*r];
 const shaft=(L,a,e,c)=>L(a,-6+e,15+e,c||'#8a5a2e',2);
 const sword=(L,a,hx,hy,len,c1,c2,hc)=>{L(a,3,len,c1,2);L(a,5,len,c2,1);const[x,y]=P_(hx,hy,a,2);px(x-1,y-1,3,3,hc||'#6b4423')};
 const knob=(hx,hy,a,r,s,c,c2)=>{const[x,y]=P_(hx,hy,a,r);pel(x,y,s,s,c);if(c2)px(x-1,y-s+1,2,1,c2);return[x,y]};
 Object.assign(WDRAW,{
 facao:(L,a,e,hx,hy)=>{L(a,3,11,'#8f98a3',3);L(a,4,11,'#cfd6dd',1);const[x,y]=P_(hx,hy,a,2);px(x-1,y-1,3,3,'#c8a060')},
 sabre:(L,a,e,hx,hy)=>{L(a,3,8,'#a9b1b8',2);L(a+.13,8,12,'#a9b1b8',2);L(a+.27,12,15,'#cfd6dd',1.5);const[x,y]=P_(hx,hy,a,3);px(x-2,y-1,4,2,'#5aa088')},
 cutelo:(L,a,e,hx,hy)=>{L(a,2,7,'#c9c1a8',2);L(a,7,15,'#efe8d4',4);L(a,8,15,'#fff8e8',1);for(const r of[9,12,15]){const[x,y]=P_(hx,hy,a+.3,r);px(x,y,1,1,'#a89c7a')}},
 vidronegro:(L,a,e,hx,hy)=>sword(L,a,hx,hy,17,'#2a2630','#8a7aa0','#1a1a1e'),
 fisga:(L,a,e)=>{L(a,-6+e,15+e,'#8a5a2e',1.5);L(a-.16,14+e,19+e,'#b9c4cc',1);L(a,14+e,20+e,'#d9e0e5',1);L(a+.16,14+e,19+e,'#b9c4cc',1)},
 arpao:(L,a,e,hx,hy)=>{L(a,-6+e,17+e,'#8a5a2e',2);L(a,17+e,22+e,'#7d868f',3);L(a,20+e,23+e,'#eef4f7',1);L(a+.3,16+e,19+e,'#7d868f',1);L(a-.3,16+e,19+e,'#7d868f',1);const[x,y]=P_(hx,hy,a,4+e);px(x-1,y-1,2,2,'#d8c8a0')},
 costela:(L,a,e)=>{shaft(L,a,e,'#4a3a2a');L(a,14+e,19+e,'#efe8d4',2);L(a+.22,18+e,22+e,'#efe8d4',2);L(a+.4,21+e,23+e,'#fff8e8',1)},
 tridente:(L,a,e)=>{shaft(L,a,e);L(a,14+e,16+e,'#d84a3a',4);L(a-.28,15+e,21+e,'#e8604a',1.5);L(a,15+e,22+e,'#ff9a8a',1.5);L(a+.28,15+e,21+e,'#e8604a',1.5)},
 porrete:(L,a,e,hx,hy)=>{L(a,2,9,'#5a3a1c',2);knob(hx,hy,a,11,3,'#7a5030','#9a6a40');const[x,y]=P_(hx,hy,a+.5,10);px(x,y,1,1,'#5a3a1c')},
 remo:(L,a)=>{L(a,2,10,'#8a5a2e',2);L(a,10,17,'#a8743f',5);L(a,14,17,'#7d848c',5);L(a,16,17,'#cfd6dd',3)},
 vertebra:(L,a,e,hx,hy)=>{L(a,2,15,'#3a2a1a',1.5);for(const r of[9,12,15])knob(hx,hy,a,r,2,'#efe8d4')},
 basalto:(L,a,e,hx,hy)=>{L(a,2,11,'#6b4423',2);const[x,y]=knob(hx,hy,a,14,4,'#2e2c30','#4a464e');px(x-1,y,2,1,'#ff7a2a');if(Math.random()<.1)parts.push({x,y,vx:rnd(-8,8),vy:-14,g:0,life:.4,max:.4,col:'#ff9a3a',s:1})},
 punhoenc:(L,a,e,hx,hy)=>{L(a,2,11,'#c9c1a8',2);const[x,y]=knob(hx,hy,a,13,4,'#8a9098','#b0b6be');px(x-1,y-1,2,2,'#8fd8ff')},
 linguabrejo:(L,a,e)=>{shaft(L,a,e,'#4a5a30');L(a,16+e,21+e,'#5a9a2a',3);L(a,19+e,23+e,'#c8ff8a',1)},
 vigilia:(L,a,e,hx,hy)=>sword(L,a,hx,hy,17,'#6a6e7a','#ff6a7a','#e0b04a'),
 ferraomare:(L,a,e)=>{shaft(L,a,e,'#3a5a6a');L(a,16+e,21+e,'#4a9ad8',3);L(a,19+e,23+e,'#f4e36a',1)},
 brasaferr:(L,a,e,hx,hy)=>{sword(L,a,hx,hy,17,'#3a3236','#ff7a2a','#e0b04a');if(Math.random()<.25){const[x,y]=P_(hx,hy,a,rnd(6,17));parts.push({x,y,vx:rnd(-10,10),vy:rnd(-20,-5),g:0,life:.35,max:.35,col:'#ffb04a',s:1})}},
 dentegaivota:(L,a,e,hx,hy)=>sword(L,a,hx,hy,16,'#d8e4ec','#ffffff','#e0b04a'),
 ancorapartida:(L,a,e,hx,hy)=>{L(a,2,14,'#5a5e66',2);L(a+Math.PI/2,-5,5,'#6a6e76',2);const[x,y]=P_(hx,hy,a,14);ctx.save();ctx.translate(x,y);ctx.rotate(a);px(-2,-5,2,10,'#7a7e86');px(-4,-5,2,2,'#7a7e86');ctx.restore()}})}
/* brilho na arma: cor do efeito, ou dourado na lendária */
function wGlow(w,a,e,L){const it=curItem(),fx=itFx(it),r=rarOf(it),col=fx?FXD[fx].col:r==='l'?RAR.l.col:null;if(!col)return;const ln=WP[w].set==='lanca';
 ctx.save();ctx.globalAlpha=.28+.14*Math.sin(T*6);L(a,ln?13+e:3,ln?23+e:16,col,5);ctx.restore();if(P.state==='atk'&&Math.random()<.35){const rr=ln?20+e:rnd(6,15);parts.push({x:P.x+P.fx*2+Math.cos(a)*rr,y:P.y-8+Math.sin(a)*rr,vx:rnd(-12,12),vy:rnd(-16,4),g:0,life:.3,max:.3,col,s:1})}}
/* marca no inimigo afetado */
function drawFxMarks(){for(const e of enemies){const s=e.st;if(!s||e.dead)continue;const col=s.frzT>0?'#bfeeff':s.burn>0?FXD.burn.col:s.pois>0?FXD.pois.col:s.slow>0?FXD.frz.col:null;if(!col)continue;
 ctx.save();ctx.globalAlpha=.45+.15*Math.sin(T*8);pel(e.x,e.y,e.r+3,(e.r+3)*.45,col);ctx.restore();if(s.frzT>0){ctx.save();ctx.globalAlpha=.35;px(e.x-e.r,e.y-(EN[e.type].h||16),e.r*2,(EN[e.type].h||16),'#bfeeff');ctx.restore()}}}

/* --- telas: borda de raridade e painel de detalhe com comparação --- */
const rarCls=it=>{if(!it||!WP[it.id]||it.id==='punho')return'';const r=rarOf(it);return r==='c'?'':' rar-'+r};
const wPow=it=>Math.round(wBase(it,it.id)*(1+.12*((it.d&&it.d.sh)||0)));
function wInfoHTML(u){const id=u.id,W=WP[id],r=rarOf(u),fx=itFx(u),L=LEG[id];
 let x=`<p><b style="color:${RAR[r].col}">${RAR[r].n}</b> · ${SETN[W.set]} de nível ${itTier(u)} · dano ${wPow(u)}</p>`;
 if(fx)x+=`<p><b style="color:${FXD[fx].col}">${FXD[fx].n}:</b> ${FXD[fx].d}</p>`;
 const ds=L?L.d:WDESC[id]||(RC.find(q=>q.id===id)||{}).d;if(ds)x+=`<p>${ds}</p>`;
 const c=curItem();if(c&&c!==u&&WP[c.id]){const df=wPow(u)-wPow(c),dt=itTier(u)-itTier(c);x+=`<p class="cmp">Contra a arma em uso: <b style="color:${df>0?'#8fd86a':df<0?'#ff8a6a':'#cfc6b0'}">${df>0?'+':''}${df} dano</b>${dt?` · nível ${dt>0?'+':''}${dt}`:''}</p>`}
 else if(!c)x+=`<p class="cmp">Você está desarmado: <b style="color:#8fd86a">+${wPow(u)-3} dano</b></p>`;
 if(L&&LEG[id].t<4)x+=`<p class="mut">A Rute pode fortalecer esta arma na forja.</p>`;return x}

/* --- forja: fortalecer lendárias com material raro da ilha seguinte --- */
const LGUP={2:['resina'],3:['ossoant'],4:['perolanegra','brasaviva']};
function lgCost(it){const t=itTier(it)+1;if(t>4)return null;const m=LGUP[t].find(k=>(inv[k]||0)>0)||LGUP[t][0];return{t,m,c:40*(t-1)}}
function lgRow(it){const c=lgCost(it);return{w:it.id,it,lg:1,c,dis:!c||coins<c.c||!(inv[c.m]>0),h:`${ic(it.id)}<span class="n">Fortalecer ${IT[it.id].n}</span><span class="rt">${c?`${ic(c.m)} <i class="${inv[c.m]>0?'ok':'no'}">${inv[c.m]||0}/1</i>`:'<i class="ok">nível 4</i>'}</span>`}}
function lgDet(r){const it=r.it,c=r.c,t=itTier(it);let x=`<div class="dh">${icb(it.id)}<div><h3 style="color:${RAR.l.col}">${IT[it.id].n}</h3><p class="sub">Lendária · nível ${t} · dano ${wPow(it)}</p></div></div>`;
 if(!c)return x+'<p>Esta arma já está no nível mais alto.</p>';const nx=Object.assign({},it,{d:Object.assign({},it.d,{t:c.t})});
 return x+`<p>Fortalecer para o nível ${c.t}: dano ${wPow(nx)}. Ela passa a ferir as criaturas de ilhas mais duras.</p><div class="needs"><div class="nl ${coins>=c.c?'ok':'no'}">${ic('concha')}<span>Conchas</span><b>${coins}/${c.c}</b></div><div class="nl ${inv[c.m]>0?'ok':'no'}">${ic(c.m)}<span>${IT[c.m].n}</span><b>${inv[c.m]||0}/1</b></div></div>`+(LGUP[c.t].length>1?`<p class="mut">Também serve: ${LGUP[c.t].map(k=>IT[k].n).join(' ou ')}.</p>`:'')}
function lgAct(r){const c=r.c;if(!c||coins<c.c||!(inv[c.m]>0)){sfx('deny');if(c&&!(inv[c.m]>0))toast(`Falta <b>${IT[c.m].n}</b>. Elites e baús do tesouro da ilha certa guardam isso.`);return}
 spend(c.c);inv[c.m]=(inv[c.m]||0)-1;r.it.d.t=c.t;sfx('clank');sfx('perfect');toast(`<b style="color:${RAR.l.col}">${IT[r.w].n}</b> agora é de nível ${c.t}!`);hudDirty=true;save()}
/* --- loja do Bento: 2 armas Incomuns por dia --- */
function shopWeapons(){const b=flags.bentoW;if(b&&b.day===day)return b.list;const t=islTier(),list=[];for(let i=0;i<2;i++){const w=rollWeapon(t);w.d={r:'i'};w.pr=20+35*t;list.push(w)}flags.bentoW={day,list};return list}
