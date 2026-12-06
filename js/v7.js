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
