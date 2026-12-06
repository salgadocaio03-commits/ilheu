'use strict';
/* ===== Ilhéu v0.7 · Mochila: tamanho, pilha e peso dos itens, grade, peso ===== */

/* mochilas novas: [largura, altura, kg a mais no limite] */
const BAGS={trouxa:[6,4,5],mochfibra:[7,5,10],mochcouro:[9,6,15],mochmerc:[10,7,20]};
Object.assign(IT,{trouxa:{n:'Trouxa velha',v:3,bag:1},mochfibra:{n:'Mochila de fibra',v:20,bag:1},
 mochcouro:{n:'Mochila de couro',v:45,bag:1},mochmerc:{n:'Mochila do mercador',v:120,bag:1}});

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
