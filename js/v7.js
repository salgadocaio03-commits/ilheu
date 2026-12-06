'use strict';
/* ===== Ilhéu v0.7 · Mochila: tamanho, pilha e peso dos itens, grade, peso ===== */

/* mochilas novas: [largura, altura, kg a mais no limite] */
const BAGS={trouxa:[6,4,5],mochfibra:[7,5,10],mochcouro:[9,6,15],mochmerc:[10,7,20]};
Object.assign(IT,{trouxa:{n:'Trouxa velha',v:3,bag:1},mochfibra:{n:'Mochila de fibra',v:20,bag:1},
 mochcouro:{n:'Mochila de couro',v:45,bag:1},mochmerc:{n:'Mochila do mercador',v:120,bag:1}});

/* ícones 8x8 das mochilas */
const bagI=(a,b,c)=>r=>{r(2,0,4,1,c);r(1,1,1,2,c);r(6,1,1,2,c);r(1,2,6,6,a);r(1,2,6,1,b);r(2,4,4,2,b);r(3,5,2,1,c);r(1,7,6,1,c)};
Object.assign(ICON,{trouxa:r=>{r(3,0,2,2,'#8a6a3a');r(1,2,6,5,'#c9a35a');r(2,3,4,1,'#e0c080');r(1,6,6,1,'#8a6a3a');r(4,1,1,1,'#6b4423')},
 mochfibra:bagI('#7fa850','#9bd164','#4f6a30'),mochcouro:bagI('#b8834f','#d19a62','#6b4423'),mochmerc:bagI('#6a4a8a','#9a7ac0','#ffd23f')});
for(const k of['trouxa','mochfibra','mochcouro','mochmerc']){const s=mk(8,8,0,0,r=>ICON[k](r));ICV[k]=s.c;IMG[k]=s.c.toDataURL()}

/* padrão por categoria: [largura, altura, pilha, kg] */
const ICAT={mat:[1,1,10,.8],small:[1,1,50,.05],food:[1,1,10,.2],fish:[1,2,5,1],weapon:[1,3,1,2.5],tool:[1,2,1,1],
 armor:[2,3,1,6],place:[2,2,1,5],bag:[2,2,1,1.5],quest:[1,1,99,0]};
/* exceções por item (só o que muda em relação à categoria) */
const ISZ={madeira:{stack:20,kg:.5},pedra:{stack:20,kg:.8},
 fibra:{stack:50,kg:.05},isca:{cat:'small'},flecha:{cat:'small'},minhoca:{cat:'small'},camarao:{cat:'small'},
 couro:{kg:.5},casco:{kg:.8},osso:{kg:.6},ferro:{kg:1},pedralua:{kg:.7},nacar:{kg:.5},obsidiana:{kg:1},
 machado:{w:2,h:2,kg:2},picareta:{w:2,h:2,kg:2},vara:{h:4,kg:2},varaforte:{h:4,kg:2.5},varamestre:{h:4,kg:3},
 arco:{w:2,h:3,kg:1},estilingue:{w:1,h:2,kg:1},
 gibao:{kg:4},couraca:{kg:6},cota:{kg:9},manto:{kg:7},escamas:{kg:10},
 jangada:{w:3,h:3,kg:10},cama:{w:2,h:3,kg:8},arca:{kg:6},baugrande:{w:2,h:3,kg:8},mesa:{w:2,h:3,kg:6},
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
let bag=mkGrid(4,3),eq={a1:null,a2:null,arm:null,moch:null},questItems={},fullT=-9;
const EQS=['a1','a2','arm','moch'];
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
function resetBag(){bag=mkGrid(4,3);eq={a1:null,a2:null,arm:null,moch:null};questItems={};inv=mkInvProxy();tools=mkToolsProxy()}

function bagDims(){const b=eq.moch&&BAGS[eq.moch.id];return b?[b[0],b[1]]:[4,3]}
function kgNow(){let s=gKg(bag);for(const k of EQS)if(eq[k])s+=itemInfo(eq[k].id).kg;return s}
function kgMax(){const b=eq.moch&&BAGS[eq.moch.id];return 40+(b?b[2]:0)}
const overKg=()=>kgNow()>kgMax();
function wSpeed(){const w=kgNow(),l=kgMax();return w<=l?1:Math.max(.5,1-(w-l)/l*.5)}

/* pilha no chão: um item com quantidade; "full" = não coube, fica parado esperando espaço */
function dropFull(id,n,d){const x=P?P.x:0,y=P?P.y:0;items.push({id,n,d:d||undefined,x:x+rnd(-6,6),y:y+rnd(2,8),vx:rnd(-30,30),vy:rnd(-20,20),z:2,vz:rnd(40,70),t:0,full:true});
 if(T-fullT>4){fullT=T;toast('Mochila cheia: o que não coube ficou no chão.')}}
function slotFor(id){const c=itemInfo(id).cat;if(c==='weapon')return!eq.a1?'a1':!eq.a2?'a2':null;if(c==='armor')return eq.arm?null:'arm';if(c==='bag')return eq.moch?null:'moch';return null}
/* põe uma peça (com seus dados) na grade; devolve false se não coube */
function gInsert(g,it){if(itemInfo(it.id).stack>1&&!Object.keys(it.d||{}).length){const l=gAdd(g,it.id,it.n);it.n=l;return!l}
 const f=gFree(g,it);if(!f)return false;it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it);return true}
function bagAdd(id,n,d){
 if(isQuest(id)){questItems[id]=(questItems[id]||0)+n;hudDirty=true;return 0}
 while(n>0){const s=slotFor(id);if(!s)break;equip(s,{u:nextU(),id,n:1,x:0,y:0,r:0,d:d?Object.assign({},d):{}});n--}
 if(n>0)n=gAdd(bag,id,n,d);hudDirty=true;return n}
function canTake(id,n){if(isQuest(id))return true;let k=n||1;if(slotFor(id))k--;if(k<=0)return true;
 const g={w:bag.w,h:bag.h,items:bag.items.map(i=>Object.assign({},i))};return gAdd(g,id,k)===0}
function equip(slot,it){
 if(it){const k=bag.items.indexOf(it);if(k>=0)bag.items.splice(k,1)}
 const old=eq[slot];eq[slot]=it||null;let left=[];
 if(slot==='moch'){const olds=bag.items;bag=mkGrid(...bagDims());bag.items=olds;left=gArrange(bag)}
 if(old&&!gInsert(bag,old))left.push(old);
 if(left.length){const x=P?P.x:0,y=P?P.y:0;for(const o of left)items.push({id:o.id,n:o.n,d:Object.keys(o.d||{}).length?o.d:undefined,x:x+rnd(-8,8),y:y+rnd(2,10),vx:0,vy:0,z:0,vz:0,t:0,full:true});
  toast('Não coube tudo: algumas coisas caíram no chão.')}
 hudDirty=true;return old}
function unequip(slot){return equip(slot,null)}
function curItem(){if(!P)return null;return(P.ws===2?eq.a2||eq.a1:eq.a1||eq.a2)||null}
/* carregar save v5 (provisório: a etapa 4 troca pela conversão completa) */
function loadBag5(d){for(const k in d.tools||{})if(d.tools[k]&&IT[k])bagAdd(k,1,WP[k]&&d.wlvl&&d.wlvl[k]?{sh:d.wlvl[k]}:null);
 for(const k in d.inv||{})if(IT[k]&&d.inv[k]>0){const l=bagAdd(k,d.inv[k]);if(l)dropFull(k,l)}}
/* equipa uma arma na Arma 1 (usado nos testes e no modo dev) */
function wield(id){let it=bag.items.find(i=>i.id===id);if(!it&&!EQS.some(s=>eq[s]&&eq[s].id===id))it={u:nextU(),id,n:1,x:0,y:0,r:0,d:{}};
 if(it)equip('a1',it);else P.ws=eq.a2&&eq.a2.id===id?2:1;if(it)P.ws=1;hudDirty=true}
