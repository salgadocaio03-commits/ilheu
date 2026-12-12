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
for(const I of ISLETS){I.bio='verde';I.ilhota=1;ISLB[I.id]=I}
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
const _genWorld10=genWorld;genWorld=function(sd){const r=_genWorld10.apply(this,arguments);genIslets(sd);return r};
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
function buildMsg(id){if(id==='bandeira')return 'A bandeira vai numa ilhota de base';return flags.base?'Só na sua ilhota ('+ISLB[flags.base].n+')':'Finque uma Bandeira de base numa ilhota'}
function onBuilt(id,n){if(id!=='bandeira')return;const il=islT[n.ty*W+n.tx],old=flags.base;
 if(old&&old!==il){for(const f of furn.filter(f=>f.type==='bandeira'&&islT[f.ty*W+f.tx]===old)){removeNode(f);furn.splice(furn.indexOf(f),1)}give('bandeira',1);if(typeof raidCancel==='function')raidCancel()}
 flags.base=il;learn(BASE_LEARN.filter(i=>!known[i]),'Coisas que só se fazem na base');hudDirty=true;save();toast(old&&old!==il?`A base mudou para a <b>${ISLB[il].n}</b>. A bandeira antiga voltou para a mochila.`:`<b>${ISLB[il].n}</b> agora é a sua base. Estações, defesas e móveis só se constroem aqui.`);sfx('level')}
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
