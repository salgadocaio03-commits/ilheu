'use strict';
/* ===== Ilhéu v0.9 · Armaduras por partes, estilos, conjuntos e aparência ===== */

/* --- peças: s parte (cab, arm=tronco, per, pes), t nível, sty estilo (p pesado, l leve, e explorador), set conjunto, c cores, dw desenho --- */
const APC={
 bandana:{s:'cab',t:1,sty:'l',set:'saq',n:'Bandana de pano',c:['#a83a2a','#d8604a'],dw:'band'},
 chapeupalha:{s:'cab',t:1,sty:'e',n:'Chapéu de palha',c:['#c9a35a','#8a5a2e'],dw:'straw'},
 capuzcouro:{s:'cab',t:2,sty:'l',n:'Capuz de couro',c:['#6b4a2e','#8a6040'],dw:'hood'},
 elmocasco:{s:'cab',t:2,sty:'p',n:'Elmo de casco de tartaruga',c:['#5a7a4a','#a0b878'],dw:'shell'},
 chapeucap:{s:'cab',t:3,sty:'e',set:'cap',n:'Chapéu de capitão',c:['#26304a','#e0b04a'],dw:'captain'},
 elmoosso:{s:'cab',t:3,sty:'p',set:'oss',n:'Elmo de osso',c:['#efe8d4','#8a7e62'],dw:'helm'},
 mascoral:{s:'cab',t:4,sty:'l',set:'rec',n:'Máscara de coral',c:['#e0604a','#ffb0a0'],dw:'coral'},
 elmobasalto:{s:'cab',t:4,sty:'p',n:'Elmo de basalto',c:['#34303a','#ff7a2a'],dw:'helm'},
 camisa:{s:'arm',t:1,sty:null,n:'Camisa rasgada',c:['#e9e2cf','#f7f3e8'],dw:'torn'},
 gibao:{s:'arm',t:1,sty:'l',set:'saq',n:'Gibão',c:['#9a6a3a','#6b4423'],dw:'plain'},
 coletepesc:{s:'arm',t:2,sty:'e',n:'Colete de pescador',c:['#e0d8c0','#5a7a6a'],dw:'vest'},
 couraca:{s:'arm',t:2,sty:'p',n:'Couraça',c:['#c98b5a','#8f5a32'],dw:'plate'},
 manto:{s:'arm',t:3,sty:'l',n:'Manto',c:['#d8d2bc','#9a9480'],dw:'robe'},
 cota:{s:'arm',t:3,sty:'p',set:'oss',n:'Cota',c:['#7d848c','#b9c4cc'],dw:'chain'},
 casacocap:{s:'arm',t:3,sty:'e',set:'cap',n:'Casaco de capitão',c:['#26304a','#e0b04a'],dw:'coat'},
 jaquetaarraia:{s:'arm',t:4,sty:'l',set:'rec',n:'Jaqueta de pele de arraia',c:['#3a5a6a','#8ac0d0'],dw:'stripe'},
 peitobasalto:{s:'arm',t:4,sty:'p',n:'Peitoral de basalto',c:['#34303a','#ff7a2a'],dw:'plate'},
 bermuda:{s:'per',t:1,sty:'e',n:'Bermuda de pescador',c:['#5a7a90','#3a5a70'],dw:'shorts'},
 calcalona:{s:'per',t:1,sty:'l',set:'saq',n:'Calça de lona',c:['#8a7a5a','#6a5a3a'],dw:'pants'},
 calcacouro:{s:'per',t:2,sty:'l',n:'Calça de couro',c:['#6b4423','#4a2f1b'],dw:'pants'},
 grevasferro:{s:'per',t:2,sty:'p',n:'Grevas de ferro',c:['#8f98a3','#cfd6dd'],dw:'greaves'},
 calcaescamas:{s:'per',t:3,sty:'e',set:'cap',n:'Calça de escamas',c:['#3a6a6a','#7ab0a0'],dw:'scales'},
 grevasosso:{s:'per',t:3,sty:'p',set:'oss',n:'Grevas de osso',c:['#efe8d4','#8a7e62'],dw:'greaves'},
 calcaexpl:{s:'per',t:4,sty:'e',set:'rec',n:'Calça de explorador',c:['#5a5030','#8a7a4a'],dw:'pants'},
 sandalia:{s:'pes',t:1,sty:'e',n:'Sandália de fibra',c:['#c9a35a','#8a5a2e'],dw:'sandal'},
 botacouro:{s:'pes',t:2,sty:'l',set:'saq',n:'Bota de couro',c:['#5a3a1c','#7a5030'],dw:'boot'},
 botasferro:{s:'pes',t:2,sty:'p',n:'Botas de ferro',c:['#7d848c','#cfd6dd'],dw:'plateB'},
 botascano:{s:'pes',t:3,sty:'e',set:'cap',n:'Botas de cano alto',c:['#2a1e14','#e0b04a'],dw:'tall'},
 botasosso:{s:'pes',t:3,sty:'p',set:'oss',n:'Botas de osso',c:['#d8d0b4','#8a7e62'],dw:'plateB'},
 sapatilha:{s:'pes',t:4,sty:'l',set:'rec',n:'Sapatilha de pele de arraia',c:['#3a5a6a','#8ac0d0'],dw:'boot'},
 botasbasalto:{s:'pes',t:4,sty:'p',n:'Botas de basalto',c:['#34303a','#ff7a2a'],dw:'plateB'},
 escamas:{s:'arm',t:4,sty:'l',n:'Armadura de escamas',c:['#3fbfa0','#a0f0d8'],dw:'stripe'}};
const ASET={saq:{n:'Saqueador',d:'Golpes pelas costas do inimigo dão +25% de dano.'},cap:{n:'Capitão',d:'+20% de conchas no saque e o barco anda mais rápido.'},
 oss:{n:'Ossos',d:'+20 de vida máxima. Ossudos e sombras causam 20% menos dano.'},rec:{n:'Recife',d:'Anda 20% mais rápido na água rasa, no coral e na areia, e a linha de pesca arrebenta menos.'}};
const STYN={p:'Pesado',l:'Leve',e:'Explorador'},SLOTN={cab:'Cabeça',arm:'Tronco',per:'Pernas',pes:'Pés'};
/* defesa: base por nível × parte do corpo × estilo; peso por estilo e nível */
const ADEF={1:.2,2:.32,3:.45,4:.58},ASH={cab:.2,arm:.5,per:.2,pes:.1},ASM={p:1,l:.7,e:.55},AKG={p:{1:6,2:9,3:12,4:16},l:{1:3,2:4,3:5,4:6},e:{1:2,2:3,3:4,4:5}};
for(const k in APC){const a=APC[k];a.def=a.sty?+(ADEF[a.t]*ASH[a.s]*ASM[a.sty]).toFixed(3):0;a.kg=a.sty?+(AKG[a.sty][a.t]*ASH[a.s]).toFixed(1):.3;
 ARM[k]=a.def;ARMC[k]=a.c;IT[k]=Object.assign(IT[k]||{},{n:a.n,tool:1});ISZ[k]={w:a.s==='arm'?2:1,h:a.s==='arm'||a.s==='per'?2:1,kg:Math.max(.3,a.kg)}}
/* ícones 8x8 por parte, com formas próprias para alguns desenhos */
{const IC={cab:(r,a,b)=>{r(2,2,4,3,a);r(1,4,6,1,a);r(3,1,2,1,b);r(2,2,1,1,b)},arm:(r,a,b)=>{r(1,1,6,5,a);r(0,1,1,3,a);r(7,1,1,3,a);r(3,1,2,1,b);r(1,6,6,1,b)},
  per:(r,a,b)=>{r(2,0,4,2,a);r(2,2,2,5,a);r(4,2,2,5,a);r(4,2,1,5,b);r(2,7,2,1,b);r(4,7,2,1,b)},pes:(r,a,b)=>{r(1,2,2,4,a);r(5,2,2,4,a);r(1,6,3,2,a);r(5,6,3,2,a);r(1,2,2,1,b);r(5,2,2,1,b)}};
 const OV={straw:(r,a,b)=>{r(0,4,8,1,a);r(2,2,4,2,a);r(2,3,4,1,b)},band:(r,a,b)=>{r(1,3,6,2,a);r(1,3,6,1,b);r(6,5,2,2,a)},hood:(r,a,b)=>{r(2,1,4,1,a);r(1,2,6,5,a);r(3,4,2,2,'#2a1e14');r(1,2,1,5,b)},
  captain:(r,a,b)=>{r(0,4,8,1,a);r(1,2,6,2,a);r(3,1,2,1,a);r(1,3,6,1,b)},coral:(r,a,b)=>{r(2,2,4,4,a);r(3,0,1,2,a);r(5,1,1,1,a);r(2,3,1,1,'#2a1e14');r(5,3,1,1,'#2a1e14');r(3,5,2,1,b)},
  sandal:(r,a,b)=>{r(1,5,3,2,a);r(5,5,3,2,a);r(1,4,1,1,b);r(5,4,1,1,b)},shorts:(r,a,b)=>{r(2,1,4,2,a);r(2,3,2,2,a);r(4,3,2,2,a);r(4,3,1,2,b)}};
 for(const k in APC){const a=APC[k];ICON[k]=r=>(OV[a.dw]||IC[a.s])(r,a.c[0],a.c[1]);const s=mk(8,8,0,0,r=>ICON[k](r));ICV[k]=s.c;IMG[k]=s.c.toDataURL()}}

/* --- defesa total: soma das peças, raridade, nível contra a ilha, máximo 60% --- */
const GEAR=['cab','arm','per','pes'];
function armor(src){const need=((src&&src.arm)||0)+1;let s=0;for(const k of GEAR){const it=eq[k];if(!it||!APC[it.id])continue;s+=APC[it.id].def*RAR[rarOf(it)==='l'?'c':(it.d&&it.d.r)||'c'].m*(APC[it.id].t<need?.5:1)}return Math.min(.6,s)}

/* --- estilos (pontos de 0 a 4) e conjuntos (4 peças iguais) --- */
function gearPts(){const o={p:0,l:0,e:0};for(const k of GEAR){const it=eq[k],a=it&&APC[it.id];if(a&&a.sty)o[a.sty]++}return o}
function setOn(s){return GEAR.every(k=>eq[k]&&APC[eq[k].id]&&APC[eq[k].id].set===s)}
function gSpd(){const g=gearPts();let m=1-.04*g.p+.03*g.e;if(P&&!P.boat&&setOn('rec')){const t=tileAt(P.x,P.y);if(t===1||t===2||t===12)m*=1.2}return m}
const gRollCost=()=>1+.08*gearPts().p,gRollIF=()=>.02*gearPts().l,gRegen=()=>1+.1*gearPts().l,gHunger=()=>1-.08*gearPts().e,gKb=()=>1-.15*gearPts().p,gKgPlus=()=>5*gearPts().e;
const UNDEAD=new Set(['skel','shade','wshade']);
function gBackMul(e){if(!setOn('saq')||e.fa===undefined)return 1;const a=Math.atan2(P.y-e.y,P.x-e.x);return Math.abs(angDiff(e.fa,a))>1.745?1.25:1}
const gCoin=()=>setOn('cap')?1.2:1,gBoat=()=>setOn('cap')?1.25:1,gLine=()=>setOn('rec')?.8:1,gUndead=src=>src&&UNDEAD.has(src.type)&&setOn('oss')?.8:1;

/* --- de onde vêm as peças: bancada, Rute, lojas e saque --- */
RC.push(
 {id:'bandana',tab:'prot',need:{fibra:3},d:'Segura o suor e o cabelo. Leve.'},{id:'chapeupalha',tab:'prot',need:{fibra:4},d:'Sombra para o sol das ilhas.'},
 {id:'calcalona',tab:'prot',need:{fibra:5},d:'Calça simples e leve.'},{id:'sandalia',tab:'prot',need:{fibra:3},d:'Pés leves para andar longe.'},
 {id:'capuzcouro',tab:'prot',need:{couro:3},d:'Protege a cabeça sem pesar.'},{id:'calcacouro',tab:'prot',need:{couro:4},d:'Couro curtido, leve e firme.'},
 {id:'botacouro',tab:'prot',need:{couro:3},d:'Boa para lama e pedra.'},
 {id:'elmocasco',tab:'prot',need:{casco:3,couro:1},d:'Um casco de tartaruga virado elmo.'},{id:'grevasferro',tab:'prot',need:{ferro:4,couro:1},d:'Placas de ferro nas canelas.'},
 {id:'botasferro',tab:'prot',need:{ferro:3,couro:1},d:'Pesadas, mas nada passa.'},
 {id:'elmoosso',tab:'prot',need:{osso:6,couro:1},d:'Feito com o crânio de algo grande.'},{id:'grevasosso',tab:'prot',need:{osso:6,couro:1},d:'Ossos amarrados nas pernas.'},
 {id:'botasosso',tab:'prot',need:{osso:4,couro:1},d:'Ossos por cima do couro.'},
 {id:'elmobasalto',tab:'prot',need:{obsidiana:4,ferro:2},d:'Pedra vulcânica ainda morna.'},{id:'peitobasalto',tab:'prot',need:{obsidiana:7,ferro:3,couro:2},d:'Pesado como a ilha de onde veio.'},
 {id:'botasbasalto',tab:'prot',need:{obsidiana:3,ferro:2},d:'Cada passo afunda o chão.'});
START_KNOWN.push('bandana','chapeupalha','calcalona','sandalia');
LEARN.item.couro.push('capuzcouro','calcacouro','botacouro');
LEARN.ev.ruteT2.push('elmocasco','grevasferro','botasferro');LEARN.ev.ruteT3.push('elmoosso','grevasosso','botasosso');LEARN.ev.ruteT4.push('elmobasalto','peitobasalto','botasbasalto');
SHOPS.bento.buy.push(['chapeucap',90],['casacocap',140],['calcaescamas',110],['botascano',100]);
SHOPS.cida.buy.push(['coletepesc',45],['bermuda',25]);
function rollGear(t,set){let pool=Object.keys(APC).filter(k=>APC[k].sty&&APC[k].t===t&&k!=='escamas');if(set){const s=pool.filter(k=>APC[k].set===set);if(s.length)pool=s}
 const id=pick(pool),r=rollRar(),d={};if(r!=='c')d.r=r;return{id,d}}
/* metade das vezes o saque sorteado vira peça de armadura */
const rollLoot=(t,set)=>Math.random()<.5?rollGear(t,set):rollWeapon(t);

/* ---------- aparência e desenho do equipamento ---------- */
function look0(){return {skin:'#e8b48a',hair:'#5a3418',hs:'short',beard:0,eye:'#1d1410'}}
function curLook(){return (typeof flags==='object'&&flags&&flags.look)||look0()}
function gearPal(lk){
 const L=lk||curLook(),p={skin:L.skin,hair:L.hair,hs:L.hs,eye:L.eye,beard:L.beard?L.hair:null,pants:'#35506e',boots:L.skin,torn:false};
 const g=s=>{const it=eq&&eq[s];return it&&APC[it.id]?APC[it.id]:null};
 const a=g('arm');
 if(a){p.top=a.c[0];p.top2=a.c[1];const d=a.dw;if(d==='torn'){p.ts='torn';p.torn=true}else if(d==='coat'){p.coat=a.c[0];p.ts='vest'}else if(d!=='plain')p.ts=d}
 else{p.top=L.skin;p.top2=L.skin;p.arms=true}
 const r=g('per');if(r){p.pants=r.c[0];p.pantsB=r.c[1];if(r.dw!=='pants')p.pantsS=r.dw}
 const f=g('pes');if(f){p.boots=f.c[0];p.bootB=f.c[1];if(f.dw!=='boot')p.bootS=f.dw}
 const h=g('cab');
 if(h){const d=h.dw;if(d==='band')p.band=h.c[0];else if(d==='hood')p.hood=h.c[0];else{p.hat=d==='straw'?h.c[1]:h.c[0];p.hatB=h.c[1];p.hatS=d}}
 return p}
