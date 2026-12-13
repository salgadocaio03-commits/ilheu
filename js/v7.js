'use strict';
/* ===== Ilhéu v0.7 · Mochila: tamanho, pilha e peso dos itens, grade, peso ===== */

/* mochilas novas: [largura, altura, kg a mais no limite] */
const BAGS={trouxa:[8,5,15],mochfibra:[9,6,25],mochcouro:[10,7,40],mochmerc:[12,8,60]};
Object.assign(IT,{trouxa:{n:'Trouxa velha',v:3,bag:1},mochfibra:{n:'Mochila de fibra',v:20,bag:1},
 mochcouro:{n:'Mochila de couro',v:45,bag:1},mochmerc:{n:'Mochila do mercador',v:120,bag:1}});

/* ícones 8x8 das mochilas */
const bagI=(a,b,c)=>r=>{r(2,0,4,1,c);r(1,1,1,2,c);r(6,1,1,2,c);r(1,2,6,6,a);r(1,2,6,1,b);r(2,4,4,2,b);r(3,5,2,1,c);r(1,7,6,1,c)};
Object.assign(ICON,{trouxa:r=>{r(3,0,2,2,'#8a6a3a');r(1,2,6,5,'#c9a35a');r(2,3,4,1,'#e0c080');r(1,6,6,1,'#8a6a3a');r(4,1,1,1,'#6b4423')},
 mochfibra:bagI('#7fa850','#9bd164','#4f6a30'),mochcouro:bagI('#b8834f','#d19a62','#6b4423'),mochmerc:bagI('#6a4a8a','#9a7ac0','#ffd23f')});
for(const k of['trouxa','mochfibra','mochcouro','mochmerc']){const s=mk(8,8,0,0,r=>ICON[k](r));ICV[k]=s.c;IMG[k]=s.c.toDataURL()}

/* padrão por categoria: [largura, altura, pilha, kg] */
const ICAT={mat:[1,1,25,.4],small:[1,1,50,.05],food:[1,1,20,.2],fish:[1,2,5,1],weapon:[1,3,1,2.5],tool:[1,2,1,1],
 armor:[2,3,1,6],place:[1,1,1,5],bag:[1,1,1,1.5],quest:[1,1,99,0]};
/* exceções por item (só o que muda em relação à categoria) */
const ISZ={madeira:{stack:50,kg:.3},pedra:{stack:50,kg:.5},
 fibra:{stack:50,kg:.05},isca:{cat:'small'},flecha:{cat:'small'},minhoca:{cat:'small'},camarao:{cat:'small'},
 couro:{kg:.5},casco:{kg:.8},osso:{kg:.6},ferro:{kg:1},pedralua:{kg:.7},nacar:{kg:.5},obsidiana:{kg:1},
 machado:{kg:2},picareta:{kg:2},vara:{h:4,kg:2},varaforte:{h:4,kg:2.5},varamestre:{h:4,kg:3},
 arco:{w:2,h:3,kg:1},estilingue:{w:1,h:2,kg:1},
 gibao:{kg:4},couraca:{kg:6},cota:{kg:9},manto:{kg:7},escamas:{kg:10},
 jangada:{w:2,h:2,kg:10},cama:{h:2,kg:8},arca:{kg:6},baugrande:{h:2,kg:8},mesa:{h:2,kg:6},
 fogueira:{kg:3},tapete:{kg:2},vaso:{kg:3},lampiao:{kg:2},galinha:{kg:2},
 trouxa:{kg:1},mochfibra:{kg:1.5},mochcouro:{kg:2},mochmerc:{kg:2}};

function itemCat(id){
 const it=IT[id]||{};
 if(id==='fragmento'||it.quest)return 'quest';
 if(it.bag)return 'bag';
 if(it.fish||(typeof FISH!=='undefined'&&FISH[id]))return 'fish';
 if(it.eat)return 'food';
 if(it.seed)return 'small';
 if(it.place)return 'place';
 if(typeof ARM!=='undefined'&&ARM[id]!==undefined)return 'armor';
 if(typeof WP!=='undefined'&&WP[id]&&id!=='punho')return 'weapon';
 if(it.tool)return 'tool';
 return 'mat';
}
const _iinfo={};
function itemInfo(id){
 if(_iinfo[id])return _iinfo[id];
 const o=ISZ[id]||{},cat=o.cat||itemCat(id),d=ICAT[cat];
 let w=d[0],h=d[1],kg=d[3];
 if(cat==='weapon'){const s=WP[id].set;if(s==='lanca')h=4;else if(s==='clava'){w=2;kg=5}}
 if(cat==='fish'&&FISH[id]&&FISH[id].leg){w=2;h=3;kg=3}
 const r={w:o.w||w,h:o.h||h,stack:o.stack||d[2],kg:o.kg!==undefined?o.kg:kg,cat};
 return _iinfo[id]=r;
}

/* ===== grade: cada item é uma peça {u,id,n,x,y,r,d} numa grade {w,h,items} ===== */
let _u=1;
function nextU(){return _u++}
function mkGrid(w,h){return {w,h,items:[]}}
function iDim(id,r){const i=itemInfo(id);return r?[i.h,i.w]:[i.w,i.h]}
function gAt(g,x,y,skip){
 for(const it of g.items){if(it===skip)continue;const[w,h]=iDim(it.id,it.r);if(x>=it.x&&x<it.x+w&&y>=it.y&&y<it.y+h)return it}
 return null;
}
function gFits(g,it,x,y,r){
 const[w,h]=iDim(it.id,r);
 if(x<0||y<0||x+w>g.w||y+h>g.h)return false;
 for(const o of g.items){if(o===it)continue;const[ow,oh]=iDim(o.id,o.r);
  if(x<o.x+ow&&x+w>o.x&&y<o.y+oh&&y+h>o.y)return false}
 return true;
}
function gPut(g,it,x,y,r){
 const t=gAt(g,x,y,it);
 if(t&&t.id===it.id){const st=itemInfo(it.id).stack,m=Math.min(st-t.n,it.n);
  if(m<=0)return false;t.n+=m;it.n-=m;if(!it.n)gTake(g,it);return it.n===0}
 if(!gFits(g,it,x,y,r))return false;
 it.x=x;it.y=y;it.r=r;if(!g.items.includes(it))g.items.push(it);return true;
}
function gFree(g,it){
 for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)for(const r of [0,1])if(gFits(g,it,x,y,r))return {x,y,r};
 return null;
}
function gAdd(g,id,n,d){
 const st=itemInfo(id).stack;
 if(st>1&&!d)for(const it of g.items){if(n<=0)break;if(it.id===id&&it.n<st){const m=Math.min(st-it.n,n);it.n+=m;n-=m}}
 while(n>0){const it={u:nextU(),id,n:Math.min(st,n),x:0,y:0,r:0,d:d?Object.assign({},d):{}};
  const f=gFree(g,it);if(!f)break;it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it);n-=it.n}
 return n;
}
function gCount(g,id){let n=0;for(const it of g.items)if(it.id===id)n+=it.n;return n}
function gRemove(g,id,n){
 let done=0;const l=g.items.filter(i=>i.id===id).sort((a,b)=>a.n-b.n);
 for(const it of l){if(done>=n)break;const m=Math.min(it.n,n-done);it.n-=m;done+=m;if(!it.n)gTake(g,it)}
 return done;
}
function gTake(g,it){const k=g.items.indexOf(it);if(k>=0)g.items.splice(k,1);return it}
function gArrange(g){
 const all=g.items.slice().sort((a,b)=>{const A=itemInfo(a.id),B=itemInfo(b.id);return B.w*B.h-A.w*A.h||(a.id<b.id?-1:a.id>b.id?1:0)});
 g.items=[];const left=[];
 for(const it of all){const st=itemInfo(it.id).stack;
  if(st>1&&!Object.keys(it.d||{}).length){const t=g.items.find(o=>o.id===it.id&&o.n<st);if(t){const m=Math.min(st-t.n,it.n);t.n+=m;it.n-=m;if(!it.n)continue}}
  const f=gFree(g,it);if(f){it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it)}else left.push(it)}
 return left;
}
function gKg(g){let s=0;for(const it of g.items)s+=it.n*itemInfo(it.id).kg;return s}

/* ===== mochila do jogador, equipamento e peso ===== */
let dockPages=[],bag=mkGrid(5,4),eq={a1:null,a2:null,cab:null,arm:null,per:null,pes:null,moch:null},questItems={},fullT=-9;
const EQS=['a1','a2','cab','arm','per','pes','moch'];
const isQuest=id=>itemInfo(id).cat==='quest';
function hasItem(id){return bag.items.some(i=>i.id===id)||EQS.some(s=>eq[s]&&eq[s].id===id)}
function mkInvProxy(){return new Proxy({},{
 get(t,id){if(typeof id!=='string'||!IT[id])return undefined;return isQuest(id)?(questItems[id]||0):gCount(bag,id)},
 set(t,id,v){if(!IT[id])return true;v=Math.max(0,v|0);
  if(isQuest(id)){questItems[id]=v;return true}
  const d=v-gCount(bag,id);if(d>0){const l=bagAdd(id,d);if(l)dropFull(id,l)}else if(d<0)gRemove(bag,id,-d);hudDirty=true;return true},
 has(t,id){return typeof id==='string'&&!!IT[id]&&(isQuest(id)?(questItems[id]||0)>0:gCount(bag,id)>0)},
 deleteProperty(t,id){this.set(t,id,0);return true},
 ownKeys(){const s=new Set();for(const i of bag.items)s.add(i.id);for(const k in questItems)if(questItems[k]>0)s.add(k);return[...s]},
 getOwnPropertyDescriptor(t,id){return{value:this.get(t,id),enumerable:true,configurable:true,writable:true}}})}
function mkToolsProxy(){return new Proxy({},{
 get(t,id){if(typeof id!=='string'||!IT[id])return undefined;return hasItem(id)},
 set(t,id,v){if(!IT[id])return true;if(v&&!hasItem(id)){const l=bagAdd(id,1);if(l)dropFull(id,l)}
  else if(!v){for(const s of EQS)if(eq[s]&&eq[s].id===id){eq[s]=null;return true}const it=bag.items.find(i=>i.id===id);if(it)gTake(bag,it)}hudDirty=true;return true},
 has(t,id){return typeof id==='string'&&hasItem(id)},
 ownKeys(){const s=new Set();for(const i of bag.items)if(IT[i.id].tool)s.add(i.id);for(const k of EQS)if(eq[k])s.add(eq[k].id);return[...s]},
 getOwnPropertyDescriptor(t,id){return{value:hasItem(id),enumerable:true,configurable:true,writable:true}}})}
function resetBag(){bag=mkGrid(5,4);eq={a1:null,a2:null,cab:null,arm:null,per:null,pes:null,moch:null};questItems={};dockPages=[];inv=mkInvProxy();tools=mkToolsProxy()}

function bagDims(){const b=eq.moch&&BAGS[eq.moch.id];return b?[b[0],b[1]]:[5,4]}
function kgNow(){let s=gKg(bag);for(const k of EQS)if(eq[k])s+=itemInfo(eq[k].id).kg;return s}
function kgMax(){const b=eq.moch&&BAGS[eq.moch.id];return 60+(b?b[2]:0)+gKgPlus()+attrKg()}
const overKg=()=>kgNow()>kgMax();
function wSpeed(){const w=kgNow(),l=kgMax();return(w<=l?1:Math.max(.5,1-(w-l)/l*.5))*gSpd()}

/* pilha no chão: um item com quantidade; "full" = não coube, fica parado esperando espaço */
function dropFull(id,n,d){const x=P?P.x:0,y=P?P.y:0;items.push({id,n,d:d||undefined,x:x+rnd(-6,6),y:y+rnd(2,8),vx:rnd(-30,30),vy:rnd(-20,20),z:2,vz:rnd(40,70),t:0,full:true});
 if(T-fullT>4){fullT=T;toast('Mochila cheia: o que não coube ficou no chão.')}}
function slotFor(id){const c=itemInfo(id).cat;if(c==='weapon')return!eq.a1?'a1':!eq.a2?'a2':null;if(c==='armor'){const s=APC[id]?APC[id].s:'arm';return eq[s]?null:s}if(c==='bag')return eq.moch?null:'moch';return null}
/* põe uma peça (com seus dados) na grade; devolve false se não coube */
function gInsert(g,it){if(itemInfo(it.id).stack>1&&!Object.keys(it.d||{}).length){const l=gAdd(g,it.id,it.n);it.n=l;return!l}
 const f=gFree(g,it);if(!f)return false;it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it);return true}
function bagAdd(id,n,d){
 if(isQuest(id)){questItems[id]=(questItems[id]||0)+n;hudDirty=true;return 0}
 while(n>0){const s=slotFor(id);if(!s)break;equip(s,{u:nextU(),id,n:1,x:0,y:0,r:0,d:d?Object.assign({},d):{}});n--}
 if(n>0)n=gAdd(bag,id,n,d);hudDirty=true;return n}
function canTake(id,n){if(isQuest(id))return true;let k=n||1;if(slotFor(id))k--;if(k<=0)return true;
 const g={w:bag.w,h:bag.h,items:bag.items.map(i=>Object.assign({},i))};return gAdd(g,id,k)===0}
function equip(slot,it,noBack){
 if(it){const k=bag.items.indexOf(it);if(k>=0)bag.items.splice(k,1)}
 const old=eq[slot];eq[slot]=it||null;let left=[];if(P&&GEAR.includes(slot))setTimeout(applyStats,0);
 if(slot==='moch'){const olds=bag.items;bag=mkGrid(...bagDims());bag.items=olds;left=gArrange(bag)}
 if(old&&!noBack&&!gInsert(bag,old))left.push(old);
 if(left.length){const x=P?P.x:0,y=P?P.y:0;for(const o of left)items.push({id:o.id,n:o.n,d:Object.keys(o.d||{}).length?o.d:undefined,x:x+rnd(-8,8),y:y+rnd(2,10),vx:0,vy:0,z:0,vz:0,t:0,full:true});
  toast('Não coube tudo: algumas coisas caíram no chão.')}
 hudDirty=true;return old}
function unequip(slot){return equip(slot,null)}
function curItem(){if(!P)return null;return(P.ws===2?eq.a2||eq.a1:eq.a1||eq.a2)||null}
/* equipa uma arma na Arma 1 (usado nos testes e no modo dev) */
function wield(id){let it=bag.items.find(i=>i.id===id);if(!it&&!EQS.some(s=>eq[s]&&eq[s].id===id))it={u:nextU(),id,n:1,x:0,y:0,r:0,d:{}};
 if(it)equip('a1',it);else P.ws=eq.a2&&eq.a2.id===id?2:1;if(it)P.ws=1;hudDirty=true}

/* ===== baús em grade, baú do cais, save v6 e conversão do v5 ===== */
const CONT={arca:[8,6],baugrande:[10,8],baucais:[10,8],bau:[6,4],trouxasaq:[4,3]};
function contGrid(n){if(n.type==='baucais'){if(!dockPages.length)dockPages.push(mkGrid(10,8));return dockPages[Math.min(n.page||0,dockPages.length-1)]}
 if(!n.grid){const c=CONT[n.type]||[6,4];n.grid=mkGrid(c[0],c[1])}return n.grid}
/* o cais nunca recusa: abre uma página nova quando precisa */
function dockAdd(id,n,d,pages){pages=pages||dockPages;
 for(const g of pages){if(n<=0)break;n=gAdd(g,id,n,d)}
 while(n>0){const g=mkGrid(10,8);pages.push(g);const l=gAdd(g,id,n,d);if(l===n)break;n=l}return 0}
const serIt=i=>[i.id,i.n,i.x,i.y,i.r,Object.keys(i.d||{}).length?i.d:0];
const deIt=a=>({u:nextU(),id:a[0],n:a[1],x:a[2],y:a[3],r:a[4],d:a[5]?Object.assign({},a[5]):{}});
function serGrid(g){return{w:g.w,h:g.h,items:g.items.map(serIt)}}
function deGrid(o){if(!o)return null;return{w:o.w,h:o.h,items:(o.items||[]).filter(a=>IT[a[0]]).map(a=>Array.isArray(a)?deIt(a):a)}}
function migrate5to6(d0){
 const d=JSON.parse(JSON.stringify(d0)),inv5=d.inv||{},tl=d.tools||{},wl=d.wlvl||{},pages=[];
 const own=k=>!!tl[k]&&!!IT[k],mkI=(id,sh)=>({u:nextU(),id,n:1,x:0,y:0,r:0,d:sh?{sh}:{}});
 const cls=['espada','lanca','clava'],wc=cls.includes(d.p&&d.p.wc)?d.p.wc:'espada',e={a1:null,a2:null,arm:null,moch:mkI('trouxa')},used={};
 const best=c=>CLS[c].find(w=>own(w));
 let w=best(wc)||cls.map(best).find(Boolean);if(w){e.a1=mkI(w,wl[w]);used[w]=1}
 for(const c of cls){if(e.a2)break;const b=best(c);if(b&&!used[b]&&WP[b].set!==(w&&WP[w].set)){e.a2=mkI(b,wl[b]);used[b]=1}}
 let ba=0;for(const k in ARM)if(own(k)&&ARM[k]>ba){ba=ARM[k];e.arm=mkI(k)}if(e.arm)used[e.arm.id]=1;
 const g=mkGrid(6,4),q={};
 for(const k in tl)if(own(k)&&!used[k]){const l=gAdd(g,k,1,WP[k]&&wl[k]?{sh:wl[k]}:null);if(l)dockAdd(k,l,WP[k]&&wl[k]?{sh:wl[k]}:null,pages)}
 for(const k in inv5){const n=inv5[k]|0;if(!IT[k]||n<=0||k==='concha')continue;if(itemInfo(k).cat==='quest'){q[k]=n;continue}const l=gAdd(g,k,n);if(l)dockAdd(k,l,null,pages)}
 for(const it of gArrange(g))dockAdd(it.id,it.n,Object.keys(it.d).length?it.d:null,pages);
 for(const f of d.furn||[]){const ex=f[3]||{};if((f[0]==='arca'||f[0]==='baugrande')&&ex.store){const c=CONT[f[0]],cg=mkGrid(c[0],c[1]);
  for(const k in ex.store){const n=ex.store[k]|0;if(!IT[k]||n<=0)continue;const l=gAdd(cg,k,n);if(l)dockAdd(k,l,null,pages)}delete ex.store;ex.grid=serGrid(cg);f[3]=ex}}
 d.bag=serGrid(g);d.eq={};for(const k of EQS)d.eq[k]=e[k]?serIt(e[k]):0;d.quest=q;d.dock=pages.map(serGrid);
 if(d.p)d.p.ws=1;delete d.inv;delete d.tools;delete d.wlvl;if(d.p)delete d.p.wc;d.v=6;return d}
function saveBag(){const o={bag:serGrid(bag),eq:{},quest:questItems,dock:dockPages.map(serGrid),cont:{}};for(const k of EQS)o.eq[k]=eq[k]?serIt(eq[k]):0;
 for(const n of nodes)if(n.type==='bau'&&n.grid&&n.grid.items.length)o.cont[key(n)]=serGrid(n.grid);return o}
function loadBag(d){bag=deGrid(d.bag)||mkGrid(5,4);eq={a1:null,a2:null,cab:null,arm:null,per:null,pes:null,moch:null};for(const k of EQS)if(d.eq&&d.eq[k])eq[k]=deIt(d.eq[k]);
 questItems=Object.assign({},d.quest||{});dockPages=(d.dock||[]).map(deGrid);
 const[w,h]=bagDims();if(bag.w!==w||bag.h!==h){const o=bag.items;bag=mkGrid(w,h);bag.items=o;for(const it of gArrange(bag))dockAdd(it.id,it.n,Object.keys(it.d).length?it.d:null)}
 for(const n of nodes){if(n.grid&&!n.grid.items.every(i=>i.u))n.grid=deGrid(n.grid);if(n.type==='bau'&&d.cont&&d.cont[key(n)])n.grid=deGrid(d.cont[key(n)])}}

/* baú do cais: sempre aceita tudo (páginas) */
Object.assign(ND,{baucais:{solid:1,r:7,act:'Abrir',sh:9,mc:'#6e4325'},trouxasaq:{solid:0,r:4,act:'Revirar',sh:4}});
NLAB.baucais=()=>'Baú do cais';NLAB.trouxasaq=n=>'Revirar trouxa';
NACT.baucais=n=>{n.page=0;openScr('chest',{node:n})};NACT.trouxasaq=n=>openScr('chest',{node:n});
const SPTRX=mk(10,8,5,7,r=>{r(1,2,8,5,'#8a6a3a');r(2,1,6,2,'#a8833a');r(2,3,6,1,'#c9a35a');r(4,0,2,2,'#6b4423');r(1,6,8,1,'#5a4024');r(3,4,1,1,'#3a2414');r(6,4,1,1,'#3a2414')});
DN.baucais=n=>{shadow(n.x,n.y,11,3);spr(SP.baugrande[0],n.x,n.y);return true};
DN.trouxasaq=n=>{shadow(n.x,n.y,5,2);spr(SPTRX,n.x,n.y);return true};
function placeDock(){if(!VIL)return;const lx=VIL.lx,ty=VIL.ty;
 for(let r=0;r<6;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=lx+4+dx,y=ty-2+dy,t=tiles[y*W+x];
  if(t>1&&t!==14&&!nodeGrid[y*W+x]&&!(typeof PROPS!=='undefined'&&PROPS.some(p=>p.tx===x&&p.ty===y))){addNode('baucais',x,y);return}}}
if(typeof genCity==='function'){const _genCity7=genCity;genCity=function(){const r=_genCity7.apply(this,arguments);try{placeDock()}catch(e){console.warn(e)}return r}}

/* trouxa de saqueador: guarda o saque, some em 300 s ou quando esvazia */
function raiderBundle(e,loot){if(!loot.length)return false;let tx=Math.floor(e.x/TS),ty=Math.floor(e.y/TS);
 for(let r=0;r<3&&nodeGrid[ty*W+tx];r++){tx+=r%2?1:-1}if(nodeGrid[ty*W+tx])return false;
 const n=addNode('trouxasaq',tx,ty,0,{born:T});const g=contGrid(n);for(const[id,q]of loot){const l=gAdd(g,id,q);if(l)drop(id,e.x,e.y-4,l)}bundleWeapon(g);return true}
function v7Tick(dt){for(let i=nodes.length-1;i>=0;i--){const n=nodes[i];if(n.type==='trouxasaq'&&(T-n.born>300||(n.grid&&!n.grid.items.length&&!(state==='scr'&&scr.node===n))))removeNode(n)}}

/* ===== material: mochila + baús a até 80 px (5 tiles) ===== */
function nearChests(){if(!P)return[];const o=[];for(const n of nodes)if((n.type==='arca'||n.type==='baugrande'||n.type==='baucais'||n.type==='bautr')&&hyp(n.x-P.x,n.y-P.y)<=80){if(n.type==='baucais')o.push(...(dockPages.length?dockPages:[contGrid(n)]));else o.push(contGrid(n))}return o}
function matCount(id){let n=inv[id]||0;for(const g of nearChests())n+=gCount(g,id);return n}
function matUse(id,n){if(matCount(id)<n)return false;if(isQuest(id)){questItems[id]-=n;hudDirty=true;return true}n-=gRemove(bag,id,n);for(const g of nearChests()){if(n<=0)break;n-=gRemove(g,id,n)}hudDirty=true;return true}

/* ===== mochilas novas: receitas, loja, objetivos ===== */
RC.push({id:'mochfibra',tab:'ferr',need:{fibra:20,madeira:4},d:'Mochila trançada de fibra: grade 7×5 e +10 kg no limite.'},
 {id:'mochcouro',tab:'ferr',need:{couro:8,fibra:10},d:'Mochila de couro costurado: grade 9×6 e +15 kg no limite.'});
(LEARN.item.fibra=LEARN.item.fibra||[]).push('mochfibra');LEARN.item.couro.push('mochcouro');
/* o essencial nunca some: o Bento sempre vende ferramentas e a jangada pronta */
SHOPS.bento.buy.push(['machado',25],['picareta',30],['vara',15],['jangada',40],['mochmerc',120]);
GOALS.unshift({t:()=>'Revire os destroços do hidroavião, na praia: deve ter algo para carregar suas coisas',d:()=>flags.wreck||!!eq.moch});
{const gj=GOALS.find(q=>String(q.t).includes('Fabrique a jangada'));if(gj)gj.t=()=>`Fabrique a jangada (menu ${g('bag')}, aba Fabricar; ela ocupa 3×3 na mochila) e coloque-a na água com ${g('use')}`}
