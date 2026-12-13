/* ===== v0.10 Ilhotas, Base e Descoberta ===== */
/* ---------- ilhotas: nascem depois do mapa de hoje, com sorteio próprio ---------- */
const ISLETS=[
 {id:20,n:'Ilhota da Enseada',s:'um bom lugar para fincar uma bandeira',kind:'base',anchor:1,rx:12,ry:9},
 {id:21,n:'Ilhota do Remendo',s:'perto o bastante do porto',kind:'base',anchor:4,rx:11,ry:8},
 {id:22,n:'Ilhota das Gaivotas',s:'o vento traz o cheiro do recife',kind:'base',anchor:5,rx:11,ry:8},
 {id:23,n:'Ilhota da Fumaça',s:'quente, mas firme',kind:'base',anchor:6,rx:11,ry:8},
 {id:24,n:'Ilhota dos Destroços',s:'um casco partido na areia',kind:'naufr',rx:6,ry:5},
 {id:25,n:'Ilhota da Ruína',s:'pedras que alguém empilhou',kind:'ruina',rx:7,ry:6},
 {id:26,n:'Ilhota dos Pássaros',s:'ninhos por toda parte',kind:'aves',rx:6,ry:5},
 {id:27,n:'Ilhota da Gruta',s:'algo brilha lá dentro',kind:'gruta',rx:7,ry:6},
 {id:28,n:'Ilhota sem Nome',s:'nenhum mapa fala dela',kind:'semnome',rx:5,ry:4},
 {id:29,n:'Ilhota do Eremita',s:'uma cabana e fumaça fina',kind:'eremita',rx:7,ry:5}];
for(const I of ISLETS){I.bio='verde';I.ilhota=1;I.r=I.rx;I.el=I.rx/I.ry;ISLB[I.id]=I}
function seaFree(cx,cy,rx,ry){const m=9;if(cx-rx-m<3||cy-ry-m<3||cx+rx+m>W-4||cy+ry+m>H-4)return false;
 for(let y=cy-ry-m;y<=cy+ry+m;y+=2)for(let x=cx-rx-m;x<=cx+rx+m;x+=2)if(tiles[y*W+x]!==0)return false;return true}
function genIslets(sd){const R=mulberry((sd^0x1D07)>>>0),placed=[];
 const far=(x,y,I)=>placed.every(q=>hyp(q.cx-x,q.cy-y)>q.rx+I.rx+24);
 for(const I of ISLETS){I.cx=I.cy=null;
  if(I.anchor){const A=ISLB[I.anchor],a0=R()*6.283;
   for(let d=Math.round(A.r*A.el*.9);d<A.r*A.el+110&&I.cx==null;d+=3)for(let k=0;k<32;k++){const a=a0+k/32*6.283,x=Math.round(A.cx+Math.cos(a)*d),y=Math.round(A.cy+Math.sin(a)*d);if(seaFree(x,y,I.rx,I.ry)&&far(x,y,I)){I.cx=x;I.cy=y;break}}}
  else for(let t=0;t<1500&&I.cx==null;t++){const x=20+Math.floor(R()*(W-40)),y=20+Math.floor(R()*(H-40));if(seaFree(x,y,I.rx,I.ry)&&far(x,y,I)){I.cx=x;I.cy=y}}
  if(I.cx==null)continue;placed.push(I);carveIslet(I,R)}
 if(typeof raft!=='undefined'&&raft&&islAt(raft.x,raft.y)>=20)moveRaftOut()}
function carveIslet(I,R){const ph=R()*6.283,w1=.1+R()*.08;I.land=0;
 for(let y=I.cy-I.ry-3;y<=I.cy+I.ry+3;y++)for(let x=I.cx-I.rx-3;x<=I.cx+I.rx+3;x++){const dx=(x-I.cx)/I.rx,dy=(y-I.cy)/I.ry,a=Math.atan2(dy,dx),d=Math.hypot(dx,dy)*(1+w1*Math.sin(a*3+ph)+.05*Math.sin(a*7+ph*2)),k=y*W+x;
  if(d<1.32){if(tiles[k]===0)tiles[k]=1}else continue;
  islT[k]=I.id;if(d<1){tiles[k]=d>.74?2:I.kind==='gruta'&&d<.55?5:3;I.land++}}
 const add=(t,x,y,v,ex)=>{const k=y*W+x;if(tiles[k]>=2&&!nodeGrid[k])return addNode(t,x,y,v||0,ex);return null};
 const spot=(pred)=>{for(let t=0;t<80;t++){const x=I.cx+Math.round((R()*2-1)*I.rx*.8),y=I.cy+Math.round((R()*2-1)*I.ry*.8),k=y*W+x;if(tiles[k]>=2&&!nodeGrid[k]&&(!pred||pred(tiles[k])))return[x,y]}return null};
 const K=I.kind;
 if(K==='naufr'){const s=spot();if(s)add('bau',s[0],s[1],0,{tier:2});for(let i=0;i<3;i++){const p=spot();if(p)add('casco',p[0],p[1],i)}}
 if(K==='ruina'){for(let q=0;q<8;q++){const a=q/8*6.283;if(q===2)continue;add('pillar',Math.round(I.cx+Math.cos(a)*I.rx*.5),Math.round(I.cy+Math.sin(a)*I.ry*.5),R()<.4?1:0)}add('bau',I.cx,I.cy,0,{tier:3})}
 if(K==='aves')for(let i=0;i<5;i++){const s=spot();if(s)add('ninho',s[0],s[1])}
 if(K==='gruta')for(let i=0;i<5;i++){const s=spot(t=>t===5);if(s)add('cristal',s[0],s[1],i%3)}
 if(K==='eremita'){add('cabana',I.cx,I.cy-1);I.door={x:I.cx*TS+8,y:(I.cy+1)*TS+10}}
 const veg=K==='gruta'?.35:K==='semnome'?.4:1;
 for(let y=I.cy-I.ry;y<=I.cy+I.ry;y++)for(let x=I.cx-I.rx;x<=I.cx+I.rx;x++){const k=y*W+x;if(islT[k]!==I.id||nodeGrid[k])continue;const t=tiles[k],q=R();
  if(t===3){if(q<.06*veg)add('tree',x,y,R()*3|0);else if(q<.08*veg)add('rock',x,y,R()*2|0);else if(q<.11*veg)add('bush',x,y);else if(q<.15*veg)add('fiber',x,y)}
  else if(t===2&&q<.025)add('pebble',x,y)}}
function moveRaftOut(){const tx=Math.floor(raft.x/TS),ty=Math.floor(raft.y/TS);for(let r=1;r<40;r++)for(let a=0;a<16;a++){const x=Math.round(tx+Math.cos(a/16*6.283)*r),y=Math.round(ty+Math.sin(a/16*6.283)*r),k=y*W+x;if(tiles[k]===0&&!islT[k]){raft.x=x*TS+8;raft.y=y*TS+8;return}}}
const _genWorld10=genWorld;genWorld=function(sd){const r=_genWorld10.apply(this,arguments);genIslets(sd);placeSecrets(sd);placeMyst();return r};
/* nós das ilhotas */
Object.assign(ND,{casco:{solid:1,r:6,sh:7,mc:'#6b4a2e'},ninho:{act:'Pegar ovos',r:4,sh:3,regrow:300},cristal:{solid:1,r:5,hp:3,act:'Quebrar cristal',sh:5,mc:'#9fe0ff'},cabana:{solid:1,r:14,sh:16,mc:'#6b4423'}});
NACT.ninho=n=>{if(n.empty)return;n.empty=true;n.regrowAt=T+ND.ninho.regrow;give('ovo',ri(1,2));if(Math.random()<.25)give('fibra',2);sfx('pick');burst(n.x,n.y-4,'#efe8d4',5,30,1)};
NLAB.ninho=n=>n.empty?null:'Pegar ovos';
NACT.cristal=n=>{if(!tools.picareta){toast('Precisa de uma picareta.');sfx('deny');return}n.hp=(n.hp||3)-1;n.shake=.2;sfx('hit');burst(n.x,n.y-6,'#9fe0ff',6,40,1);if(n.hp<=0){n.gone=true;n.regrowAt=T+600;give('pedralua',ri(1,2))}};
DN.casco=n=>{shadow(n.x,n.y,10,3);const x=Math.round(n.x),y=Math.round(n.y),s=n.v%2?-1:1;px(x-9,y-6,18,5,'#5a3a22');px(x-9,y-6,18,1,'#7a5432');px(x-7,y-9,2,4,'#4a2e1a');px(x+3*s,y-11,2,6,'#4a2e1a');px(x-9,y-2,18,1,'#3a2414');return true};
DN.ninho=n=>{shadow(n.x,n.y,5,2);const x=Math.round(n.x),y=Math.round(n.y);px(x-5,y-4,10,3,'#8a6a3a');px(x-4,y-5,8,1,'#a8833a');if(!n.empty){px(x-2,y-6,2,2,'#efe8d4');px(x+1,y-6,2,2,'#e0d8c0')}return true};
DN.cristal=n=>{if(n.gone)return true;shadow(n.x,n.y,6,2);const x=Math.round(n.x),y=Math.round(n.y);px(x-4,y-8,3,8,'#5a8ab0');px(x-1,y-12,3,12,'#9fe0ff');px(x+2,y-7,3,7,'#7ab8d8');px(x,y-11,1,5,'#e8fbff');return true};
DN.cabana=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y+2,22,5);px(x-18,y-18,36,18,'#6b4423');for(let i=0;i<5;i++)px(x-18,y-15+i*3,36,1,'#5a3a1c');px(x-22,y-26,44,8,'#8a6a3a');px(x-18,y-30,36,4,'#a8833a');px(x-4,y-11,8,11,'#3a2414');px(x+8,y-14,6,5,'#ffd27a');return true};

/* ---------- bandeira e regras da base ---------- */
const TRAVEL=new Set(['fogueira','acamp','armadilha','covo','jangada']);
function buildOk(id,tx,ty){if(TRAVEL.has(id))return true;const il=islT[ty*W+tx];if(id==='bandeira')return !!(ISLB[il]&&ISLB[il].kind==='base');return !!flags.base&&il===flags.base}
function buildMsg(id){if(id==='bandeira'){let best=null,bd=1e9;for(const k in ISLB){const I=ISLB[k];if(!I||I.kind!=='base'||I.cx==null)continue;const d=hyp(I.cx*TS-P.x,I.cy*TS-P.y);if(d<bd){bd=d;best=I}}return 'A bandeira vai numa ilhota de base'+(best?' (a mais perto: '+best.n+')':'')}return flags.base?'Só na sua ilhota ('+ISLB[flags.base].n+')':'Finque uma Bandeira de base numa ilhota'}
function onBuilt(id,n){if(DEF[id])defInit(n);if(id!=='bandeira')return;const il=islT[n.ty*W+n.tx],old=flags.base;
 if(old&&old!==il){for(const f of furn.filter(f=>f.type==='bandeira'&&islT[f.ty*W+f.tx]===old)){removeNode(f);furn.splice(furn.indexOf(f),1)}give('bandeira',1);if(typeof raidCancel==='function')raidCancel()}
 flags.base=il;flags.baseAt=gameNow();learn(BASE_LEARN.filter(i=>!known[i]),'Coisas que só se fazem na base');hudDirty=true;save();toast(old&&old!==il?`A base mudou para a <b>${ISLB[il].n}</b>. A bandeira antiga voltou para a mochila.`:`<b>${ISLB[il].n}</b> agora é a sua base. Estações, defesas e móveis só se constroem aqui.`);sfx('level')}
IT.bandeira={n:'Bandeira de base',place:1,d:'Finque numa ilhota de base: ela vira sua ilha.'};
ICON.bandeira=r=>{r(1,0,1,8,'#6b4423');r(2,1,5,3,'#a83a2a');r(2,1,5,1,'#d8604a');r(3,2,1,1,'#efe8d4')};
ND.bandeira={solid:1,r:3,sh:4,fur:1,mc:'#a83a2a'};
DN.bandeira=n=>{const x=Math.round(n.x),y=Math.round(n.y),w=Math.sin(T*3+n.x)*1.5;shadow(x,y,4,1.5);px(x-1,y-20,2,20,'#6b4423');px(x+1,y-19,9,6,'#a83a2a');px(x+1,y-19,9,1,'#d8604a');px(x+9,y-18+Math.round(w),2,5,'#8a2a20');px(x+4,y-17,2,2,'#efe8d4');return true};
RC.push({id:'bandeira',tab:'constr',need:{madeira:4,fibra:3},d:'Finque numa ilhota de base. Lá você constrói estações, defesas e móveis.'});
START_KNOWN.push('bandeira');
function onUnflag(n){if(islT[n.ty*W+n.tx]!==flags.base)return;flags.base=0;if(typeof raidCancel==='function')raidCancel();hudDirty=true;toast('Você recolheu a bandeira. A ilhota deixou de ser sua base (o que está construído fica lá).')}

/* ---------- ícones dos itens novos (sprites.js já passou) ---------- */
function icoMk(...ks){for(const k of ks){const s=mk(8,8,0,0,r=>ICON[k](r));ICV[k]=s.c;IMG[k]=s.c.toDataURL()}}

/* ---------- estações da base ---------- */
TABS.push(['base','Base']);
const STN={forjab:'Forja da base',bancada:'Bancada de couro',estudo:'Mesa de estudo',estaleiro:'Estaleiro'};
Object.assign(IT,{forjab:{n:'Forja da base',place:1},bancada:{n:'Bancada de couro',place:1},estudo:{n:'Mesa de estudo',place:1},estaleiro:{n:'Estaleiro',place:1},
 lingote:{n:'Lingote reforçado',v:14},rebite:{n:'Rebite de basalto',v:5},bandoleira:{n:'Bandoleira',v:30,bag:1}});
Object.assign(ICON,{
 forjab:r=>{r(1,3,6,4,'#5a5a62');r(1,3,6,1,'#7a7a84');r(3,4,2,2,'#ff8a3a');r(2,1,1,2,'#3a3a40')},
 bancada:r=>{r(0,3,8,2,'#8a6a3a');r(1,5,1,3,'#5a3a1c');r(6,5,1,3,'#5a3a1c');r(2,2,3,1,'#b8834f')},
 estudo:r=>{r(0,3,8,2,'#6b4423');r(1,5,1,3,'#4a2e1a');r(6,5,1,3,'#4a2e1a');r(2,1,3,2,'#efe8d4');r(5,2,1,1,'#2a1e14')},
 estaleiro:r=>{r(0,5,8,2,'#8a6a3a');r(1,4,6,1,'#b8834f');r(3,0,1,5,'#6b4423');r(4,1,3,3,'#efe8d4')},
 lingote:r=>{r(1,3,6,3,'#7a8a9a');r(1,3,6,1,'#b8c8d8');r(2,6,5,1,'#4a5a6a')},
 rebite:r=>{r(2,2,4,2,'#3a3a40');r(3,4,2,3,'#5a5a62');r(2,2,4,1,'#7a7a84')},
 bandoleira:r=>{r(1,0,2,8,'#7a5030');r(3,3,4,4,'#b8834f');r(3,3,4,1,'#d19a62');r(5,0,2,3,'#7a5030')}});
icoMk('bandeira','forjab','bancada','estudo','estaleiro','lingote','rebite','bandoleira');
BAGS.bandoleira=[10,6,30];ISZ.bandoleira={kg:1};
Object.assign(ISZ,{lingote:{kg:2},rebite:{kg:.2},forjab:{kg:8},bancada:{kg:5},estudo:{kg:5},estaleiro:{kg:8}});
APC.botasmar={s:'pes',t:3,sty:'e',set:null,n:'Botas de marujo',c:['#3a2a1c','#c8a040'],dw:'tall'};
{const a=APC.botasmar;a.def=+(ADEF[a.t]*ASH[a.s]*ASM[a.sty]).toFixed(3);a.kg=+(AKG[a.sty][a.t]*ASH[a.s]).toFixed(1);ARM.botasmar=a.def;ARMC.botasmar=a.c;
 IT.botasmar={n:a.n,tool:1};ISZ.botasmar={w:1,h:1,kg:Math.max(.3,a.kg)};ICON.botasmar=r=>{r(1,2,2,4,a.c[0]);r(5,2,2,4,a.c[0]);r(1,6,3,2,a.c[0]);r(5,6,3,2,a.c[0]);r(1,3,2,1,a.c[1]);r(5,3,2,1,a.c[1])};icoMk('botasmar')}
Object.assign(ND,{forjab:{solid:1,r:6,sh:7,fur:1,mc:'#ff8a3a'},bancada:{solid:1,r:6,sh:7,fur:1,mc:'#b8834f'},estudo:{solid:1,r:6,sh:7,fur:1,mc:'#efe8d4'},estaleiro:{solid:1,r:7,sh:8,fur:1,mc:'#8a6a3a'}});
RC.push(
 {id:'forjab',tab:'base',need:{pedra:15,ferro:4,madeira:6},d:'Afie armas e fortaleça lendárias sem ir à Rute. Faz lingotes e rebites.'},
 {id:'bancada',tab:'base',need:{madeira:8,couro:3},d:'Faz a Bandoleira e as Botas de marujo.'},
 {id:'estudo',tab:'base',need:{madeira:8,fibra:4,pedra:4},d:'Estude com materiais e anotações: cada estudo abre uma defesa ou melhoria nova.'},
 {id:'estaleiro',tab:'base',need:{madeira:12,fibra:6},d:'Melhora a jangada depois de estudar como.'},
 {id:'lingote',tab:'base',st:'forjab',need:{ferro:2,pedra:2},d:'Ferro dobrado e batido. Para torres, portões e baús trancados.'},
 {id:'rebite',tab:'base',st:'forjab',qty:4,need:{obsidiana:1,ferro:1},d:'Prende pedra em pedra. Para muros de pedra e consertos.'},
 {id:'bandoleira',tab:'base',st:'bancada',need:{couro:5,fibra:4},d:'Mochila de 10×6 que pesa pouco no corpo (+30 kg).'},
 {id:'botasmar',tab:'base',st:'bancada',need:{couro:4,fibra:2,nacar:1},d:'Explorador, nível 3. Firmes no convés e na areia molhada.'});
const BASE_LEARN=['forjab','bancada','estudo','estaleiro','lingote','rebite','bandoleira','botasmar'];
function stNear(st){if(!P)return false;for(const n of nodes)if(n.type===st&&!n.gone&&hyp(n.x-P.x,n.y-P.y)<=80)return true;return false}
function stOk(R){return !R.st||stNear(R.st)}
NLAB.forjab=()=>'Afiar armas';NACT.forjab=()=>openScr('forge',{base:1});
NLAB.bancada=()=>'Bancada de couro (fabrique por perto)';NACT.bancada=()=>openScr('bag',{tab:1});
NLAB.estudo=()=>flags.study?'Mesa de estudo (estudando)':'Estudar';NACT.estudo=()=>openScr('study');
NLAB.estaleiro=()=>'Melhorar a jangada';
NACT.estaleiro=()=>{const ch=[];if(flags.velagK&&!flags.velag)ch.push({t:'Pôr a vela grande (8 fibra, 2 couro, 1 lingote)',f:()=>{if(!(matCount('fibra')>=8&&matCount('couro')>=2&&matCount('lingote')>=1)){sfx('deny');toast('Faltam materiais para a vela grande');return}matUse('fibra',8);matUse('couro',2);matUse('lingote',1);flags.velag=1;sfx('level');toast('A jangada ganhou a <b>vela grande</b>: navega bem mais rápido.');save()}});
 ch.push({t:'Sair',f:()=>{}});dialog('Estaleiro',flags.velag?'A jangada já tem a vela grande.':flags.velagK?'Você sabe montar a vela grande.':'Estude a vela grande na Mesa de estudo para melhorar a jangada aqui.',ch)};
DN.forjab=n=>{const x=Math.round(n.x),y=Math.round(n.y),f=.6+.4*Math.sin(T*9+n.x);shadow(x,y,9,3);px(x-8,y-10,16,10,'#4a4a52');px(x-8,y-10,16,2,'#6a6a74');px(x-4,y-7,8,5,'#2a1e14');px(x-3,y-6,6,3,`rgba(255,${120+60*f|0},40,1)`);px(x+3,y-18,4,8,'#3a3a40');px(x+3,y-18,4,1,'#5a5a62');px(x-11,y-4,4,3,'#6a6a74');return true};
DN.bancada=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,9,3);px(x-9,y-9,18,3,'#8a6a3a');px(x-9,y-9,18,1,'#b08850');px(x-8,y-6,2,6,'#5a3a1c');px(x+6,y-6,2,6,'#5a3a1c');px(x-5,y-12,7,3,'#b8834f');px(x+3,y-11,3,2,'#d19a62');return true};
DN.estudo=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,9,3);px(x-9,y-9,18,3,'#6b4423');px(x-9,y-9,18,1,'#8a5a30');px(x-8,y-6,2,6,'#4a2e1a');px(x+6,y-6,2,6,'#4a2e1a');px(x-6,y-12,8,3,'#efe8d4');px(x-5,y-11,5,1,'#8a7a5a');px(x+4,y-14,2,5,'#d8b060');if(flags.study)px(x+4,y-16,2,2,'#ffd23f');return true};
DN.estaleiro=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,11,3);px(x-11,y-5,22,4,'#8a6a3a');px(x-11,y-5,22,1,'#b08850');px(x-9,y-8,2,4,'#5a3a1c');px(x+7,y-8,2,4,'#5a3a1c');px(x-1,y-22,2,18,'#6b4423');px(x+1,y-21,8,10,flags.velag?'#efe8d4':'#a8a08a');px(x+1,y-12,8,1,'#c8553d');return true};

/* ---------- estudos: tempo de jogo, materiais e o que abrem ---------- */
const STUDY=[
 {id:'murop',n:'Muro de pedra',t:360,need:{pedra:12,rebite:2},opens:['murop'],d:'Muros que aguentam três vezes mais que os de madeira.'},
 {id:'torre',n:'Torre com besta',t:720,need:{madeira:10,lingote:2,fibra:4},opens:['torre'],d:'Uma torre que atira sozinha nos bandidos, com flechas do próprio baú.'},
 {id:'estaca2',n:'Estacas de ferro',t:360,need:{ferro:3,madeira:4},flag:'estaca2',d:'Suas estacas passam a ferir o dobro.'},
 {id:'sino2',n:'Sino de alerta forte',t:360,need:{ferro:2,lingote:1},flag:'sino2',d:'Com o sino, o aviso de ataque chega com 4 horas de folga em vez de 2.'},
 {id:'bautr',n:'Baú trancado',t:540,need:{lingote:2,madeira:6},opens:['bautr'],d:'Um baú que bandido nenhum consegue abrir.'},
 {id:'velag',n:'Vela grande',t:360,need:{fibra:10,couro:2},opens:[],flag:'velagK',d:'Ensina a montar a vela grande no Estaleiro: a jangada navega 30% mais rápido.'}];
const gameNow=()=>(day+dayT)*DAY;
function studyStart(id){const S=STUDY.find(s=>s.id===id);if(!S||flags.study||(flags.studied&&flags.studied[id]))return false;
 for(const k in S.need)if(matCount(k)<S.need[k])return false;for(const k in S.need)matUse(k,S.need[k]);flags.study={id,end:gameNow()+S.t};hudDirty=true;sfx('page');save();return true}
function studyTick(){const s=flags.study;if(!s||gameNow()<s.end)return;const S=STUDY.find(q=>q.id===s.id);flags.study=null;(flags.studied=flags.studied||{})[s.id]=1;
 if(S.flag)flags[S.flag]=1;if(S.opens&&S.opens.length)learn(S.opens.filter(i=>IT[i]),'Estudo na Mesa de estudo');toast(`<b style="color:var(--gold)">Estudo concluído:</b> ${S.n}`);sfx('level');save()}

/* ---------- defesas da base ---------- */
const DEF={murom:{hp:120,p:1,rep:{madeira:2}},murop:{hp:360,p:3,rep:{pedra:2,rebite:1}},portao:{hp:200,p:2,rep:{madeira:3}},estaca:{hp:80,p:1,rep:{madeira:1}},
 redecap:{hp:60,p:1,rep:{fibra:2}},torre:{hp:220,p:4,rep:{madeira:3}},sino:{hp:80,p:1,rep:{ferro:1}}};
Object.assign(IT,{murom:{n:'Muro de madeira',place:1},murop:{n:'Muro de pedra',place:1},portao:{n:'Portão',place:1},estaca:{n:'Estacas',place:1},redecap:{n:'Rede de captura',place:1},
 torre:{n:'Torre com besta',place:1},sino:{n:'Sino de alerta',place:1},bautr:{n:'Baú trancado',place:1}});
Object.assign(ICON,{
 murom:r=>{for(let i=0;i<4;i++){r(i*2,2,2,6,i%2?'#7a5030':'#8a6038');r(i*2,1,1,1,'#a8803a')}r(0,5,8,1,'#5a3a1c')},
 murop:r=>{r(0,2,8,6,'#6e7078');r(0,2,8,1,'#a7a9b0');r(3,2,1,3,'#4a4c52');r(0,5,8,1,'#4a4c52');r(5,5,1,3,'#4a4c52')},
 portao:r=>{r(0,1,8,7,'#8a6038');r(0,3,8,1,'#3a3a40');r(0,6,8,1,'#3a3a40');r(3,1,2,7,'#6b4423');r(5,4,1,1,'#ffd23f')},
 estaca:r=>{r(1,3,1,5,'#8a6038');r(1,2,1,1,'#efe8d4');r(4,2,1,6,'#8a6038');r(4,1,1,1,'#efe8d4');r(6,4,1,4,'#8a6038');r(6,3,1,1,'#efe8d4')},
 redecap:r=>{for(let i=0;i<8;i+=2){r(i,1,1,7,'#c8b080');r(0,i+1,8,1,'#c8b080')}},
 torre:r=>{r(2,3,1,5,'#6b4423');r(5,3,1,5,'#6b4423');r(1,1,6,2,'#8a6038');r(1,0,6,1,'#a8803a');r(3,4,2,1,'#6b4423');r(6,1,2,1,'#3a3a40')},
 sino:r=>{r(1,0,6,1,'#6b4423');r(1,0,1,8,'#6b4423');r(6,0,1,8,'#6b4423');r(3,2,2,3,'#d8b060');r(2,4,4,1,'#c8a040');r(3,5,2,1,'#8a6a2a')},
 bautr:r=>{r(0,2,8,6,'#7a5030');r(0,2,8,1,'#a8803a');r(0,4,8,1,'#3a3a40');r(3,4,2,2,'#c8c8d0');r(3,5,2,1,'#3a3a40')}});
icoMk('murom','murop','portao','estaca','redecap','torre','sino','bautr');
Object.assign(ISZ,{murom:{kg:4},murop:{kg:8},portao:{kg:5},estaca:{kg:2},redecap:{kg:1},torre:{kg:12},sino:{kg:3},bautr:{kg:6}});
Object.assign(ND,{murom:{solid:1,r:7,sh:8,fur:1,mc:'#8a6038'},murop:{solid:1,r:7,sh:8,fur:1,mc:'#8a8c94'},portao:{door:1,r:7,sh:8,fur:1,mc:'#6b4423'},
 estaca:{r:4,sh:4,fur:1,mc:'#efe8d4'},redecap:{r:4,sh:3,fur:1,mc:'#c8b080'},torre:{solid:1,r:7,sh:8,fur:1,mc:'#6b4423'},sino:{solid:1,r:4,sh:5,fur:1,mc:'#d8b060'},bautr:{solid:1,r:6,sh:6,fur:1,mc:'#c8c8d0'}});
CONT.torre=[3,2];CONT.bautr=[8,6];
RC.push(
 {id:'murom',tab:'base',need:{madeira:6},d:'Bloqueia o caminho dos bandidos. Eles param para quebrar.'},
 {id:'portao',tab:'base',need:{madeira:8,ferro:1},d:'Você passa, bandido não.'},
 {id:'estaca',tab:'base',need:{madeira:4},d:'Fere quem pisa. Ponha na frente dos muros.'},
 {id:'redecap',tab:'base',need:{fibra:6},d:'Prende o bandido por 3 segundos.'},
 {id:'sino',tab:'base',need:{ferro:2,madeira:3},d:'Toca quando vêm barcos e avisa mais cedo. Conta como defesa.'},
 {id:'murop',tab:'base',need:{pedra:6,rebite:1},d:'Três vezes mais forte que o de madeira.'},
 {id:'torre',tab:'base',need:{madeira:10,lingote:2},d:'Atira sozinha nos inimigos a até 7 casas. Ponha flechas no baú dela.'},
 {id:'bautr',tab:'base',need:{lingote:1,madeira:6},d:'Nenhum bandido consegue abrir. Guarde aqui o que não pode perder.'});
BASE_LEARN.push('murom','portao','estaca','redecap','sino');
const isDef=n=>n&&DEF[n.type];
function defInit(n){if(n.dh==null)n.dh=DEF[n.type].hp;n.mhp=DEF[n.type].hp}
function defList(){const o=[];for(const f of furn)if(DEF[f.type]){defInit(f);o.push(f)}return o}
function defBreak(n){burst(n.x,n.y-8,ND[n.type].mc,16,90,1);sfx('boom');shake=Math.max(shake,4);if(n.grid)for(const it of n.grid.items.splice(0))drop(it.id,n.x,n.y-4,it.n);removeNode(n);furn.splice(furn.indexOf(n),1);
 if(islT[n.ty*W+n.tx]===flags.base&&hyp(n.x-P.x,n.y-P.y)<400)toast(`Os bandidos derrubaram: <b>${IT[n.type].n}</b>`)}
function defHit(n,d){n.dh-=d;n.shake=.2;shaking.add(n);burst(n.x,n.y-8,ND[n.type].mc,4,50,1);sfx('chop');if(n.dh<=0)defBreak(n)}
function defTick(dt){
 const defs=defList();if(!defs.length)return;
 for(const e of enemies){if(e.dead||EN[e.type].boss||flyer(e)||e.type==='dummy')continue;
  const k=Math.floor(e.y/TS)*W+Math.floor(e.x/TS),un=nodeGrid[k];
  if(un&&un.type==='estaca'){e.spT=(e.spT||0)-dt;if(e.spT<=0){e.spT=.8;damageEnemy(e,flags.estaca2?10:5,false,e.x,e.y+4,{kb:40,stop:.02,shake:1});defHit(un,2)}}
  if(un&&un.type==='redecap'&&!(e.netCd>T)){e.state='stuck';e.t=3;e.netCd=T+8;e.kbx=e.kby=0;ftext(e.x,e.y-20,'Preso!','#ffd23f',9);defHit(un,20)}
  if(e.raid){e.wT=(e.wT||0)-dt;if(e.wT<=0){let hit=null;nodesNear(e.x,e.y,1,n=>{if(hit||!isDef(n)||!(ND[n.type].solid||ND[n.type].door))return;if(hyp(n.x-e.x,n.y-3-e.y)<ND[n.type].r+e.r+3)hit=n});if(hit){e.wT=1.1;defHit(hit,EN[e.type].dmg||10)}}}}
 for(const t of defs){if(t.type!=='torre'||t.gone)continue;t.cd=(t.cd||0)-dt;if(t.cd>0)continue;
  let best=null,bd=120;for(const e of enemies){if(e.dead||e.type==='dummy'||e.state==='sleep'||e.sub)continue;const d=hyp(e.x-t.x,e.y-t.y);if(d<bd){bd=d;best=e}}
  if(!best){t.cd=.3;continue}const g=contGrid(t);if(!gCount(g,'flecha')){t.cd=2;continue}gRemove(g,'flecha',1);
  const sx=t.x,sy=t.y-28,a=Math.atan2(best.y-6-sy,best.x-sx),sp=230;projs.push({kind:'arrow',x:sx,y:sy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:2,dmg:flags.torref?20:14,friendly:true,life:1,tw:1});sfx('shoot');t.cd=1.2}}
function defPower(){let s=0;for(const f of defList()){if(islT[f.ty*W+f.tx]!==flags.base)continue;let p=DEF[f.type].p;if(f.type==='torre'&&gCount(contGrid(f),'flecha')<5)p=1;s+=p*Math.max(.2,f.dh/f.mhp)}return Math.round(s*10)/10}
function defRest(){for(const f of defList())if(islT[f.ty*W+f.tx]===flags.base)f.dh=Math.min(f.mhp,f.dh+Math.round(f.mhp*.25))}
const repTxt=r=>Object.entries(r).map(([k,v])=>v+' '+IT[k].n.toLowerCase()).join(', ');
function defRepair(n){const r=DEF[n.type].rep;for(const k in r)if(matCount(k)<r[k]){sfx('deny');toast('Para consertar: '+repTxt(r));return false}for(const k in r)matUse(k,r[k]);n.dh=n.mhp;sfx('place');burst(n.x,n.y-8,'#ffd23f',8,50);save();return true}
for(const k in DEF){NLAB[k]=n=>{defInit(n);return n.dh<n.mhp?`Consertar (${Math.ceil(n.dh)}/${n.mhp}) · ${repTxt(DEF[k].rep)}`:k==='torre'?'Flechas da torre':k==='sino'?'Tocar o sino':null};
 NACT[k]=n=>{defInit(n);if(n.dh<n.mhp){defRepair(n);return}if(k==='torre')openScr('chest',{node:n});else if(k==='sino'){sfx('bell');toast('Blém! O sino ecoa pela ilhota.')}}}
NLAB.bautr=()=>'Abrir baú trancado';NACT.bautr=n=>openScr('chest',{node:n});
/* desenhos: com rachadura e barrinha de vida quando feridos */
function defBar(n,h){if(n.dh==null||n.dh>=n.mhp)return;if(n.dh<n.mhp*.5){px(n.x-3,n.y-h+4,1,4,'#2a1e14');px(n.x-2,n.y-h+7,2,1,'#2a1e14')}if(hyp(n.x-P.x,n.y-P.y)<70){px(n.x-7,n.y-h-4,14,2,'#2a1e14');px(n.x-7,n.y-h-4,Math.round(14*n.dh/n.mhp),2,n.dh<n.mhp*.35?'#e05a3a':'#7ad03a')}}
DN.murom=n=>{const x=Math.round(n.x)-8,y=Math.round(n.y);shadow(n.x,n.y,8,2.5);for(let i=0;i<4;i++){const h=17+(i%2)*2;px(x+i*4,y-h,4,h,i%2?'#7a5030':'#8a6038');px(x+i*4,y-h,1,h,'#a8803a');px(x+i*4+1,y-h-2,2,2,'#8a6038')}px(x,y-12,16,2,'#5a3a1c');px(x,y-5,16,2,'#5a3a1c');defBar(n,20);return true};
DN.murop=n=>{const x=Math.round(n.x)-8,y=Math.round(n.y);shadow(n.x,n.y,9,2.5);px(x,y-18,16,18,'#6e7078');px(x,y-18,16,2,'#a7a9b0');for(const[a,b,c]of[[0,-12,16],[0,-6,16]])px(x+a,y+b,c,1,'#4a4c52');px(x+7,y-18,1,6,'#4a4c52');px(x+3,y-12,1,6,'#4a4c52');px(x+11,y-12,1,6,'#4a4c52');px(x+7,y-6,1,6,'#4a4c52');px(x,y-1,16,1,'#3a3c42');defBar(n,20);return true};
DN.portao=n=>{const x=Math.round(n.x)-8,y=Math.round(n.y);shadow(n.x,n.y,8,2.5);px(x,y-18,2,18,'#5a3a1c');px(x+14,y-18,2,18,'#5a3a1c');px(x+2,y-16,12,15,'#8a6038');px(x+7,y-16,1,15,'#6b4423');px(x+2,y-13,12,1,'#3a3a40');px(x+2,y-5,12,1,'#3a3a40');px(x+9,y-10,1,2,'#ffd23f');defBar(n,20);return true};
DN.estaca=n=>{const x=Math.round(n.x),y=Math.round(n.y);for(const[a,b]of[[-5,7],[0,9],[5,7]]){px(x+a-1,y-b,2,b,'#8a6038');px(x+a-1,y-b-2,2,2,flags.estaca2?'#c8c8d0':'#efe8d4')}px(x-7,y-2,14,1,'#5a3a1c');defBar(n,12);return true};
DN.redecap=n=>{const x=Math.round(n.x)-7,y=Math.round(n.y)-5;ctx.globalAlpha=.85;for(let i=0;i<=14;i+=3){px(x+i,y,1,9,'#c8b080');}for(let j=0;j<=9;j+=3)px(x,y+j,15,1,'#c8b080');ctx.globalAlpha=1;defBar(n,10);return true};
DN.torre=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,9,3);px(x-7,y-26,2,26,'#6b4423');px(x+5,y-26,2,26,'#6b4423');px(x-6,y-14,12,1,'#5a3a1c');px(x-6,y-7,12,1,'#5a3a1c');
 px(x-9,y-30,18,4,'#8a6038');px(x-9,y-30,18,1,'#a8803a');px(x-9,y-34,2,4,'#6b4423');px(x+7,y-34,2,4,'#6b4423');const g=n.grid&&gCount(n.grid,'flecha');px(x-3,y-34,7,2,'#3a3a40');px(x+3,y-35,2,4,'#3a3a40');if(g)px(x-6,y-33,1,3,'#d8345f');defBar(n,38);return true};
DN.sino=n=>{const x=Math.round(n.x),y=Math.round(n.y),sw=Math.round(Math.sin(T*2)*.6);shadow(x,y,5,2);px(x-5,y-18,2,18,'#6b4423');px(x+3,y-18,2,18,'#6b4423');px(x-5,y-19,10,2,'#8a6038');px(x-2+sw,y-16,4,5,'#d8b060');px(x-3+sw,y-12,6,1,'#c8a040');px(x-1+sw,y-11,2,1,'#8a6a2a');defBar(n,20);return true};
DN.bautr=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,7,2);px(x-7,y-10,14,10,'#7a5030');px(x-7,y-10,14,2,'#a8803a');px(x-7,y-6,14,1,'#3a3a40');px(x-4,y-10,1,10,'#3a3a40');px(x+3,y-10,1,10,'#3a3a40');px(x-2,y-7,4,4,'#c8c8d0');px(x-1,y-5,2,1,'#3a3a40');return true};

/* ---------- ataques à base (estilo Kenshi: acontecem mesmo com você longe) ---------- */
const HOUR=DAY/24;
const raidStr=()=>4+1.6*(flags.raidN||0)+(day>12?2:0);
function raidCancel(){flags.raid=null;$('raidT').hidden=true}
function raidNext(from){flags.raid={at:from+(3+Math.random()*2)*DAY}}
function raidWarn(){const sino=furn.some(f=>f.type==='sino'&&islT[f.ty*W+f.tx]===flags.base);return (sino&&flags.sino2?4:2)*HOUR}
function baseChests(){return furn.filter(f=>(f.type==='arca'||f.type==='baugrande')&&islT[f.ty*W+f.tx]===flags.base)}
function raidComp(){const b=flags.base,n=Math.min(8,3+(flags.raidN||0)),o=[];const pool=b===23?['saqf','saqf','saqa','saql']:b===20?['saq','saq','saqa']:['saq','saq','saqa','saql'];for(let i=0;i<n;i++)o.push(pool[i%pool.length]);return o}
function raidLand(){const b=flags.base,I=ISLB[b];let k=0;for(const t of raidComp()){let x,y,ok=false;for(let a=0;a<60&&!ok;a++){const tx=I.cx+ri(-I.rx-2,I.rx+2),ty=I.cy+ri(-I.ry-2,I.ry+2),kk=ty*W+tx;if(islT[kk]!==b||tiles[kk]!==2||nodeGrid[kk])continue;x=tx*TS+8;y=ty*TS+10;ok=hyp(x-P.x,y-P.y)>90}
  if(!ok)continue;const e=spawnEnemy(t,x,y,{noElite:1});e.raid=true;e.state='alert';e.t=.4+k*.2;k++;burst(x,y,'#9fd8ff',8,50)}
 flags.raid.live=1;shake=Math.max(shake,4);sfx('bell');toast('Os bandidos desembarcaram! Defenda a base.')}
function raidLog(t){(flags.raidLog=flags.raidLog||[]).unshift({d:day,t});flags.raidLog.length=Math.min(flags.raidLog.length,10)}
/* resolve por números quando você está longe: atk é a força dos bandidos */
function raidResolve(atk){if(atk==null)atk=raidStr();const def=defPower(),out={ok:def>=atk,lost:[]};flags.raidN=(flags.raidN||0)+1;
 for(const f of defList())if(islT[f.ty*W+f.tx]===flags.base){f.dh-=Math.round(f.mhp*(out.ok?.15:.4));if(f.dh<=0)defBreak(f)}
 if(out.ok){raidLog(`Bandidos atacaram a base e voltaram de mãos vazias (defesa ${def} contra ${Math.round(atk)}).`);flags.raidMsg='Bandidos atacaram a sua base enquanto você estava fora, mas as defesas aguentaram.'}
 else{const frac=Math.min(.25,Math.max(.01,(atk-def)/atk*.25));out.lost=raidSteal(frac);
  const tx=out.lost.length?out.lost.map(([id,n])=>n+' '+IT[id].n.toLowerCase()).join(', '):'nada (os baús estavam vazios)';
  raidLog(`Bandidos saquearam a base e levaram ${tx}.${out.camp?'':''} A trouxa deles está num acampamento de saqueadores.`);flags.raidMsg=`Bandidos saquearam a sua base! Levaram: ${tx}. Dizem que a trouxa foi para um acampamento de saqueadores.`}
 raidNext(gameNow());save();return out}
/* leva uma parte dos itens dos baús da base (nunca lendária, item de missão, baú trancado ou o lote) */
function raidSteal(frac){const pool=[];for(const c of baseChests()){const g=contGrid(c);for(const it of g.items)if(!LEG[it.id]&&!isQuest(it.id))pool.push([g,it])}
 const total=pool.reduce((s,[,it])=>s+it.n,0);if(!total)return[];let want=Math.max(1,Math.round(total*frac));const got={};const dset={};
 while(want>0&&pool.length){const i=ri(0,pool.length-1),[g,it]=pool[i],n=Math.min(want,it.n,ri(1,Math.max(1,Math.ceil(it.n*frac*1.5))));const d=it.d&&Object.keys(it.d).length?it.d:null;
  const k=d?(gTake(g,it),1):gRemove(g,it.id,n);got[it.id]=(got[it.id]||0)+k;if(d)dset[it.id]=d;want-=k;if(!g.items.includes(it))pool.splice(i,1)}
 const lost=Object.entries(got);raidBundle(lost,dset);return lost}
function raidBundle(lost,dset){if(!lost.length)return;const b=ISLB[flags.base];let best=null,bd=1e9;for(const G of GROUPS){if(!G.camp)continue;const d=hyp(G.tx-b.cx,G.ty-b.cy);if(d<bd){bd=d;best=G}}if(!best)return;
 for(let r=1;r<6;r++)for(let a=0;a<12;a++){const tx=best.tx+Math.round(Math.cos(a/12*6.283)*r),ty=best.ty+Math.round(Math.sin(a/12*6.283)*r),k=ty*W+tx;if(nodeGrid[k]||tiles[k]<2||tiles[k]===7||tiles[k]===14)continue;
  const n=placeFurn('trouxaroubo',tx,ty,{});const g=contGrid(n);for(const[id,q]of lost){const l=gAdd(g,id,q,dset[id]);if(l)gAdd(g,id,l)}return n}}
Object.assign(ND,{trouxaroubo:{solid:0,r:4,sh:4,mc:'#8a6a3a'}});CONT.trouxaroubo=[8,6];NLAB.trouxaroubo=()=>'Recuperar o que roubaram';
NACT.trouxaroubo=n=>openScr('chest',{node:n});DN.trouxaroubo=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,7,2);pel(x,y-5,7,5,'#8a6a3a');pel(x-1,y-6,5,3,'#a8834a');px(x-1,y-11,3,2,'#6b4423');px(x+3,y-8,2,2,'#c8553d');return true};
function raidTick(dt){const r=flags.raid;
 if(!settings.raids||!flags.base){if(r)raidCancel();return}
 const now=gameNow();if(!r){flags.raid={at:Math.max(now+DAY,(flags.baseAt||now)+3*DAY)};return}
 const onIsl=P&&!P.boat&&islAt(P.x,P.y)===flags.base;
 if(flags.raidMsg&&onIsl&&state==='play'&&!r.live&&!r.warned){dialog('Sua base',flags.raidMsg,[{t:'Ver o Diário',f:()=>openScr('bag',{tab:2})},{t:'Ok',f:()=>{}}]);flags.raidMsg=null}
 if(r.live){const alive=enemies.filter(e=>e.raid&&!e.dead);if(!alive.length){flags.raidN=(flags.raidN||0)+1;raidLog('Você defendeu a base de um ataque.');toast('<b style="color:var(--gold)">Você defendeu a base!</b>');sfx('level');raidNext(now);$('raidT').hidden=true;save()}
  else if(!onIsl&&islAt(P.x,P.y)!==flags.base){enemies=enemies.filter(e=>!e.raid);flags.raid=r;r.live=0;raidResolve(raidStr()*alive.length/raidComp().length)}return}
 if(!r.warned&&now>=r.at-raidWarn()){r.warned=1;sfx('bell');toast('<b style="color:#ff8a6a">Barcos à vista na sua ilha!</b> '+ISLB[flags.base].n);rumble(.3,.5,.5)}
 if(r.warned&&onIsl&&r.at-now>20)r.at=now+20;
 if(r.warned){const el=$('raidT'),left=Math.max(0,r.at-now),h=Math.floor(left/HOUR),m=Math.floor(left%HOUR/HOUR*60);el.hidden=false;const tt=`Barcos chegando à base: ${h?h+'h':''}${String(m).padStart(2,'0')}min`;if(el.textContent!==tt)el.textContent=tt}
 if(now>=r.at){$('raidT').hidden=true;if(onIsl)raidLand();else raidResolve()}}

/* ---------- Descoberta: lugares secretos ---------- */
const SECRETS=[
 {id:'grutan',isl:1,n:'Gruta atrás das pedras',sub:'o mar ecoa lá dentro',dw:'gruta',w:['sabre','r','frz'],lore:'"Vinte e três marcas na parede. Vinte e três dias esperando um barco. Se alguém ler isto: o barco não vem. Construa o seu."'},
 {id:'ruinab',isl:2,n:'Ruína do Povo da Maré',sub:'pedras que ainda cantam',dw:'ruina',it:[['pedralua',3]],lore:'"Eles cantavam para a maré subir devagar. Quando pararam de cantar, a água subiu de uma vez."'},
 {id:'ossario',isl:3,n:'Ossário fundo',sub:'os mortos foram empilhados com cuidado',dw:'ossos',w:['costela','r','blood'],fer:2,lore:'Um bilhete preso num crânio: "O ferreiro desceu aqui buscando ferro dos mortos. Voltou outro."'},
 {id:'cascor',isl:5,n:'Casco afundado',sub:'a maré baixa mostra o que esconde',dw:'casco',it:[['nacar',4]],coins:60,lore:'"Navio Esperança. Carga: sal, cordas e um baú com o selo de uma bigorna."'},
 {id:'forjaab',isl:6,n:'Forja abandonada',sub:'o fogo ainda lembra',dw:'forja',w:['cutelo','r','burn'],fer:1,lore:'Um bilhete queimado nas bordas: "Aprendi a forjar no porto, com a mãe da Rute. Prometi voltar. Não voltei."'},
 {id:'semnome',isl:28,n:'Círculo de pedras',sub:'a ilhota que nenhum mapa conhece',dw:'circulo',it:[['pedralua',2],['obsidiana',2]],lore:'"Aqui o mar fica em silêncio. Até as gaivotas passam longe."'},
 {id:'porao',isl:4,n:'Porão do farol',sub:'debaixo dos pés do Abel',dw:'porao',coins:40,lore:'Um alçapão sob o farol. Uma porta de ferro com o desenho de uma bigorna, e três fechaduras.'}];
Object.assign(IT,{nota:{n:'Anotação de estudo',v:10,quest:1,d:'Leve à Mesa de estudo da sua base.'},aventalf:{n:'Avental do Ferreiro',tool:1}});
ICON.nota=r=>{r(1,1,6,6,'#efe8d4');r(2,2,4,1,'#8a7a5a');r(2,4,3,1,'#8a7a5a');r(6,0,1,3,'#c8553d')};icoMk('nota');
APC.aventalf={s:'arm',t:4,sty:'p',set:null,n:'Avental do Ferreiro',c:['#3a2a24','#c8553d'],dw:'plain'};
{const a=APC.aventalf;a.def=+(ADEF[a.t]*ASH[a.s]*ASM[a.sty]).toFixed(3);a.kg=+(AKG[a.sty][a.t]*ASH[a.s]).toFixed(1);ARM.aventalf=a.def;ARMC.aventalf=a.c;IT.aventalf={n:a.n,tool:1};ISZ.aventalf={w:2,h:2,kg:a.kg};
 ICON.aventalf=r=>{r(1,1,6,6,a.c[0]);r(0,1,1,3,a.c[0]);r(7,1,1,3,a.c[0]);r(2,3,4,4,a.c[1]);r(3,1,2,1,'#8a8c94')};icoMk('aventalf')}
STUDY.push({id:'cascof',n:'Casco reforçado',t:540,need:{nota:2,madeira:10},flag:'cascof',d:'A jangada aguenta mais e corta a água: navega 15% mais rápido.'},
 {id:'torref',n:'Besta de torre afiada',t:540,need:{nota:2,lingote:1},flag:'torref',d:'As torres passam a acertar com mais força.'});
Object.assign(ND,{segredo:{solid:1,r:6,sh:8},andarilho:{solid:1,r:5,sh:5},desertor:{solid:1,r:5,sh:5}});
let SNODE={};
function freeTile(tx,ty,ok){const k=ty*W+tx;if(tx<2||ty<2||tx>W-3||ty>H-3||nodeGrid[k])return false;return ok(tiles[k])}
function placeSecrets(sd){const R=mulberry((sd^0x5EC2)>>>0);SNODE={};
 for(const S of SECRETS){S.node=null;let tx=0,ty=0,ok=false;
  if(S.id==='porao'&&VIL&&VIL.farol){const fx=Math.floor(VIL.farol.x/TS),fy=Math.floor(VIL.farol.y/TS);for(let r=2;r<7&&!ok;r++)for(let a=0;a<16&&!ok;a++){tx=fx+Math.round(Math.cos(a/16*6.283)*r);ty=fy+Math.round(Math.sin(a/16*6.283)*r);ok=freeTile(tx,ty,t=>t>=2&&t!==7)&&islT[ty*W+tx]===4}}
  else{const I=ISLB[S.isl],water=S.id==='cascor';for(let k=0;k<4000&&!ok;k++){const a=R()*6.283,rr=(S.isl>=20?R()*.5:.45+R()*.5)*(I.r||I.rx||10);tx=Math.round(I.cx+Math.cos(a)*rr);ty=Math.round(I.cy+Math.sin(a)*rr*(S.isl>=20?I.ry/I.rx:1/(I.el||1)));
   if(islT[ty*W+tx]!==S.isl)continue;ok=freeTile(tx,ty,t=>water?t===1:(t>=2&&t!==7&&t!==14&&t!==9&&t!==10));if(ok&&!water)for(let j=-1;j<=1&&ok;j++)for(let i=-1;i<=1&&ok;i++)if(nodeGrid[(ty+j)*W+tx+i]&&ND[nodeGrid[(ty+j)*W+tx+i].type].solid)ok=false}}
  if(ok){S.node=addNode('segredo',tx,ty,0,{sid:S.id});SNODE[S.id]=S.node}}}
let secT=0;
function secretTick(dt){secT-=dt;if(secT>0||!P||state!=='play')return;secT=.3;const fs=flags.secrets||(flags.secrets={});
 for(const S of SECRETS){if(fs[S.id]||!S.node)continue;if(hyp(S.node.x-P.x,S.node.y-P.y)<40){fs[S.id]=1;secretFound(S);return}}}
function secretFound(S){const n=S.node;contemplate={n,t:0,cx:n.x,cy:n.y-16};state='contemplate';$('lbox').classList.add('on');$('hud').classList.add('dim');areaTitle(S.n,S.sub);sfx('bell');
 setTimeout(()=>{if(S.w){const[id,r,fx]=S.w;give(id,1,true,mkWeapon(id,r,fx).d)}for(const[id,q]of S.it||[])give(id,q,true);if(S.coins)earn(S.coins);give('nota',1,true);
  if(S.fer){const m=flags.myst||(flags.myst={});(m.fer=m.fer||{})[S.fer]=1;addClue('c_ferr')}
  toast(`<b style="color:var(--gold)">Lugar secreto:</b> ${S.n}. Você achou ${secPrize(S)} e uma anotação de estudo.`);save()},2200);hudDirty=true;save()}
function secPrize(S){const o=[];if(S.w)o.push(IT[S.w[0]].n+' '+RAR[S.w[1]].n.toLowerCase());for(const[id,q]of S.it||[])o.push(q+' '+IT[id].n.toLowerCase());if(S.coins)o.push(S.coins+' conchas');return o.join(', ')||'algo'}
NLAB.segredo=n=>n.sid==='porao'&&flags.secrets&&flags.secrets.porao&&!(flags.myst&&flags.myst.ferEnd)?'Porta de ferro (três fechaduras)':null;
NACT.segredo=n=>{if(n.sid!=='porao')return;const f=(flags.myst&&flags.myst.fer)||{},c=Object.keys(f).length;
 if(c<3){dialog('Porta de ferro',`Três fechaduras com o desenho de uma bigorna. Você tem <b>${c} de 3</b> bilhetes do Ferreiro. Quem mais o conheceu?`);addClue('c_ferr');return}
 flags.myst.ferEnd=1;give('aventalf',1,true);give('lingote',3,true);sfx('level');
 dialog('O Ferreiro Sem Nome','Os três bilhetes contam a mesma história. Ele se chamava <b>Tomé</b>. Aprendeu a forjar aqui no porto, com a mãe da Rute, e foi às Cinzas buscar o metal que nunca esfria. Achou, e o fogo ficou com ele.<br><br>Atrás da porta, pendurado num prego, está o avental dele. Ainda quente.<br><br><span style="color:var(--gold)">Você recebeu o Avental do Ferreiro e 3 lingotes.</span>');save()};
const SDRAW={
 gruta:(x,y)=>{pel(x,y-6,12,8,'#4a4c52');pel(x-1,y-8,10,6,'#6e7078');pel(x,y-3,6,4,'#0b0d10');px(x-3,y-11,3,2,'#5f8a3e')},
 ruina:(x,y)=>{px(x-10,y-16,4,16,'#7a8a7a');px(x-10,y-16,4,2,'#9aaa9a');px(x+6,y-11,4,11,'#7a8a7a');px(x-6,y-4,12,4,'#6a7a6a');px(x-9,y-10,2,2,'#6ff3ff');px(x+7,y-7,2,2,'#6ff3ff')},
 ossos:(x,y)=>{pel(x,y-3,11,5,'#3a3028');for(const[a,b]of[[-6,-6],[2,-7],[-2,-4],[6,-5]]){px(x+a,y+b,4,3,'#e8e2cc');px(x+a+1,y+b+1,1,1,'#2a1e14')}},
 casco:(x,y)=>{px(x-12,y-6,24,5,'#4a3020');px(x-12,y-6,24,1,'#6a4a2a');px(x-8,y-12,2,7,'#3a2418');px(x+5,y-9,2,4,'#3a2418');px(x-12,y-2,24,2,'#2a6a8a')},
 forja:(x,y)=>{px(x-9,y-10,18,10,'#3a3a40');px(x-9,y-10,18,2,'#5a5a62');px(x-4,y-7,8,4,'#2a1e14');px(x-2,y-6,4,2,`rgba(255,${90+40*Math.sin(T*3)|0},30,1)`);px(x+4,y-18,4,8,'#2a2a30')},
 circulo:(x,y)=>{for(let i=0;i<7;i++){const a=i/7*6.283;px(Math.round(x+Math.cos(a)*11)-1,Math.round(y-4+Math.sin(a)*6)-7,3,7,'#8a8c94');px(Math.round(x+Math.cos(a)*11)-1,Math.round(y-4+Math.sin(a)*6)-7,3,1,'#b0b2b8')}px(x-1,y-5,2,2,'#d8ffff')},
 porao:(x,y)=>{px(x-6,y-6,12,8,'#5a3a1c');px(x-6,y-6,12,1,'#7a5030');px(x-6,y-2,12,1,'#3a2418');px(x+3,y-4,2,2,'#c8c8d0')}};
DN.segredo=n=>{const S=SECRETS.find(s=>s.id===n.sid);if(!S)return true;const x=Math.round(n.x),y=Math.round(n.y);if(S.dw!=='casco'&&S.dw!=='porao')shadow(x,y,10,3);SDRAW[S.dw](x,y);return true};

/* ---------- pistas no Diário ---------- */
const CLUES={
 c_grutan:{t:'O vento sai de dentro das pedras, em algum canto da Ilha do Naufrágio.',reg:'Ilha do Naufrágio',ok:()=>flags.secrets&&flags.secrets.grutan},
 c_ruinab:{t:'No Brejo, pedras que cantam quando ninguém está olhando.',reg:'Brejo das Lamúrias',ok:()=>flags.secrets&&flags.secrets.ruinab},
 c_ossario:{t:'Os mortos da Ilha dos Ossos foram empilhados num buraco fundo. Alguém cuidou deles.',reg:'Ilha dos Ossos',ok:()=>flags.secrets&&flags.secrets.ossario},
 c_cascor:{t:'Na maré baixa do Recife, aparece um casco de navio.',reg:'Recife das Gaivotas',ok:()=>flags.secrets&&flags.secrets.cascor},
 c_forjaab:{t:'Tem uma forja velha nas Cinzas, longe do covil.',reg:'Ilha das Cinzas',ok:()=>flags.secrets&&flags.secrets.forjaab},
 c_semnome:{t:'Uma ilhota que nenhum mapa conhece. Os pescadores desviam dela.',reg:'mar aberto',ok:()=>flags.secrets&&flags.secrets.semnome},
 c_porao:{t:'O Abel nunca deixa ninguém descer no porão do farol.',reg:'Porto Remendo',ok:()=>flags.secrets&&flags.secrets.porao},
 c_andar:{t:'Um homem de capa anda pelas ilhas e nunca dorme no mesmo lugar. Ele sabe coisas.',reg:'várias ilhas',ok:()=>flags.myst&&flags.myst.and>=4},
 c_desert:{t:'Fumaça fina numa ilhota com uma cabana. Alguém mora lá sozinho.',reg:'Ilhota do Eremita',ok:()=>flags.myst&&flags.myst.des},
 c_ferr:{t:'O Ferreiro das Cinzas tinha um nome. Três bilhetes contam a história dele.',reg:'Cinzas, Ossos e Porto',ok:()=>flags.myst&&flags.myst.ferEnd}};
function addClue(id){const c=flags.clues||(flags.clues={});if(c[id]||!CLUES[id])return;c[id]=1;setTimeout(()=>toast('<b style="color:var(--gold)">Nova pista</b> no Diário'),400)}
RUM.push({clue:'c_grutan',t:'Na Ilha do Naufrágio tem pedra que assobia. Meu tio jura que é o vento saindo de dentro.'},{clue:'c_ruinab',t:'No Brejo tem umas pedras que cantam. Eu não volto lá.'},
 {clue:'c_cascor',t:'Quando a maré baixa no Recife, aparece um navio inteiro debaixo da água.'},{clue:'c_semnome',t:'Tem uma ilhota que não está em mapa nenhum. Os pescadores desviam dela sem saber por quê.'},
 {clue:'c_andar',t:'Ontem vi o homem da capa de novo. Ele aparece numa ilha diferente a cada dois dias.'},{clue:'c_desert',t:'Um saqueador fugiu do bando e foi morar numa ilhota com uma cabana. Dizem que não é mau.'},
 {clue:'c_porao',t:'O Abel guarda alguma coisa no porão do farol. Nunca deixa ninguém descer.'});

/* ---------- mistérios: o Andarilho e o Desertor ---------- */
const ANDP={skin:'#c89a70',hair:'#8a8a8a',top:'#4a4a3a',top2:'#6a6a50',pants:'#3a3428',boots:'#2a2420',hs:'long',beard:'#9a9a9a',beardS:1,hood:'#3a3a2a',coat:'#4a4a3a',ts:'vest',eye:'#1d1410'};
const DESP={skin:'#b8845a',hair:'#2a1e14',top:'#5a2a24',top2:'#a83a2a',pants:'#2a2420',boots:'#3a2a1c',hs:'messy',beard:'#2a1e14',beardS:3,scarf:'#a83a2a',eye:'#1d1410'};
const AND_T=['Você é o do hidroavião. O mar fala de você. Ele fala de todos que chegam... e de quase ninguém que sai.',
 'Antes do porto, havia o Povo da Maré. Cantavam para a água. Procure as pedras deles no Brejo: ainda lembram a música.',
 'Os mortos da Ilha dos Ossos não são do Povo da Maré. São de quem veio depois, buscando ferro. O Vigia guarda os dois.',
 'Eu? Só ando. Quem fica parado, o mar leva. Tome isto, eu não preciso mais.'];
const AND_CL=['c_andar','c_ruinab','c_ossario','c_forjaab'];
let andN=null;
function andSpots(){const o=[];for(const id of[1,2,3,5,6]){const I=ISLB[id];for(let k=0;k<200;k++){const a=k*2.4,r=3+k*.08,tx=Math.round(I.cx+Math.cos(a)*r),ty=Math.round(I.cy+Math.sin(a)*r);if(islT[ty*W+tx]===id&&freeTile(tx,ty,t=>t===3||t===2||t===8||t===13||t===5)){o.push([tx,ty]);break}}}return o}
let AND_S=[];
function andTick(){if(!AND_S.length)return;const i=Math.floor(day/2)%AND_S.length,[tx,ty]=AND_S[i];if(andN&&andN.tx===tx&&andN.ty===ty&&!andN.gone)return;if(andN)removeNode(andN);andN=addNode('andarilho',tx,ty,0,{})}
function placeMyst(){andN=null;AND_S=andSpots();andTick();const I=ISLB[29];if(I&&I.cx!=null){const d=I.door?{x:I.door.x/TS|0,y:I.door.y/TS|0}:{x:I.cx,y:I.cy};for(let r=1;r<5;r++)for(let a=0;a<8;a++){const tx=d.x+Math.round(Math.cos(a/8*6.283)*r),ty=d.y+1+Math.round(Math.sin(a/8*6.283)*r);if(islT[ty*W+tx]===29&&freeTile(tx,ty,t=>t>=2&&t!==7)){addNode('desertor',tx,ty,0,{});return}}}}
NLAB.andarilho=()=>'Falar com o andarilho';
NACT.andarilho=()=>{const m=flags.myst||(flags.myst={}),k=m.and||0;if(m.andDay===day&&k>0){dialog('Andarilho','Amanhã eu já estou em outro lugar. Me procure.');return}
 const i=Math.min(k,3);m.and=Math.min(4,k+1);m.andDay=day;addClue(AND_CL[i]);if(m.and===4&&!m.andGift){m.andGift=1;give('nota',2,true);earn(50)}dialog('Andarilho',AND_T[i]+(i===3?'<br><br><span style="color:var(--gold)">Ele te deu 2 anotações de estudo e 50 conchas.</span>':''));save()};
DN.andarilho=n=>{shadow(n.x,n.y,5,2);drawHuman(Math.round(n.x),Math.round(n.y),ANDP,'d',Math.sin(T*1.5)*.3,{});return true};
DN.desertor=n=>{shadow(n.x,n.y,5,2);drawHuman(Math.round(n.x),Math.round(n.y),DESP,dirOf(P.x-n.x,P.y-n.y),0,{});return true};
SHOPS.desertor={n:'O Desertor',buy:[['bandana',20],['gibao',45],['calcalona',30],['botacouro',40],['flecha',2],['bandagem',8]]};
function desShop(){openScr('shop',{shop:'desertor',tab:0})}
NLAB.desertor=()=>'Falar com o desertor';
NACT.desertor=()=>{const m=flags.myst||(flags.myst={});const first=!m.des;m.des=1;
 const ch=[{t:'Ver o que ele vende',f:desShop},{t:'Perguntar sobre o Ferreiro',f:()=>{const f=m.fer||(m.fer={});if(f[3]){dialog('Desertor','Já te contei o que sei. Os outros bilhetes estão nas Cinzas e nos Ossos.');return}f[3]=1;addClue('c_ferr');addClue('c_forjaab');addClue('c_porao');sfx('page');
  dialog('Desertor','O chefe do meu bando guardava isto. Um bilhete do Ferreiro: <i>"Se eu não voltar, a chave é a minha história. Três pedaços: o fogo, os mortos e o farol."</i><br><br><span style="color:var(--gold)">Bilhete do Ferreiro (3 de 3) anotado no Diário.</span>');save()}},{t:'Até mais',f:()=>{}}];
 dialog('Desertor',first?'Calma! Não estou mais com eles. Larguei o bando faz um ano. Eles atacam quem tem o que perder... se você tem uma base, cuide dos muros.<br><br>Tenho umas roupas do bando. Vendo barato.':'De volta? Fique à vontade.',ch);save()};
/* tudo que se coloca no chão aparece na barra de atalhos (antes a bandeira, as estações e as defesas ficavam de fora e não dava para fincar) */
for(const id in IT)if(IT[id].place){if(!HOT.includes(id))HOT.push(id);if(id!=='jangada'&&!BUILDH.includes(id))BUILDH.push(id)}
