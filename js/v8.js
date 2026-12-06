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
