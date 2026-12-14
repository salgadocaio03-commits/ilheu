'use strict';
/* ===== Ilhéu v0.7 · telas em grade: mochila (equipamento + grade) e troca lado a lado (baús, cais, lojas) ===== */
const GCS=36,EQL=[['a1','Arma 1'],['a2','Arma 2'],['cab','Cabeça'],['arm','Tronco'],['per','Pernas'],['pes','Pés'],['moch','Mochila']];
let cur={win:'bag',x:0,y:0},held=null,gMsg='',gMsgT=0,gDrag=null;
const CONTN={arca:'Baú',baugrande:'Baú grande',baucais:'Baú do cais',bau:'Baú do tesouro',trouxasaq:'Trouxa de saqueador',pertences:'Suas coisas'};

/* --- quem é quem na tela --- */
const isTrade=()=>scr&&scr.id==='trade';
const shopId=()=>isTrade()&&scr.other.kind==='shop'?scr.other.shop:null;
function wins(){return isTrade()?['bag','other']:['eq','bag']}
function otherGrid(){const o=scr.other;if(o.kind==='shop')return shopGrid(o.shop);
 if(o.node.type==='baucais'){if(!dockPages.length)dockPages.push(mkGrid(10,8));o.page=clamp(o.page||0,0,dockPages.length-1);return dockPages[o.page]}return contGrid(o.node)}
function gridOf(w){return w==='bag'?bag:w==='other'?otherGrid():null}
function recRows(){const S_=shopId();if(!S_)return[];const t=scr.tab;scr.tab=0;const r=SCR.shop.rows().filter(r=>r.id.startsWith('proj:')||r.id.startsWith('up:'));scr.tab=t;return r}
/* loja: um lote de cada coisa à venda, estoque sem fim */
function shopGrid(id){const t=scr.tab;scr.tab=0;const rows=SCR.shop.rows().filter(r=>!r.id.startsWith('proj:')&&!r.id.startsWith('up:')&&IT[r.id]);scr.tab=t;if(id==='bento')for(const w of shopWeapons())rows.push({id:w.id,pr:w.pr,q:1,wd:w.d,one:w});
 const k=id+':'+rows.map(r=>r.id).join();if(scr._sgK===k)return scr._sg;
 let g;for(let h=3;h<40;h++){g=mkGrid(8,h);let ok=true;for(const r of rows){const it={u:-1,id:r.id,n:r.q||1,x:0,y:0,r:0,d:r.wd||{},pr:r.pr,lot:r.q||1,shop:1,one:r.one},f=gFree(g,it);if(!f){ok=false;break}it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it)}if(ok)break}
 scr._sgK=k;scr._sg=g;return g}
function canSell(S_,id){const s=SHOPS[S_].sell;return!!(s&&IT[id]&&IT[id].v&&!isQuest(id)&&(s==='all'||((s==='fish'||s==='market')&&IT[id].fish)||(s==='food'&&IT[id].eat)))}
const slotOk=(slot,id)=>{const c=itemInfo(id).cat;return slot==='a1'||slot==='a2'?c==='weapon':['cab','arm','per','pes'].includes(slot)?c==='armor'&&(APC[id]?APC[id].s:'arm')===slot:c==='bag'};

/* --- regras de mover, comprar e vender --- */
function placePiece(pc,win,x,y,r){
 if(win==='eq'){const slot=EQL[y]&&EQL[y][0];if(!slot||!slotOk(slot,pc.id)||pc.n!==1)return'Não vai aí';const old=eq[slot];
  if(old){/* troca: o que estava sai para a mochila; uma mochila que não cabe cai no chão (nunca desfaz a troca, que já mexeu na grade) */
   equip(slot,pc,true);if(!gInsert(bag,old)){if(slot==='moch'){dropFull(old.id,1,old.d);return''}equip(slot,old,true);return'Não cabe'}return''}
  equip(slot,pc,true);return''}
 const g=gridOf(win);if(!g)return'Não cabe';if(r===undefined)r=pc.r||0;
 if(x===undefined){const tmp={w:g.w,h:g.h,items:g.items.map(i=>Object.assign({},i))};if(!gInsert(tmp,Object.assign({},pc)))return'Não cabe';gInsert(g,pc);return''}
 const t=gAt(g,x,y,pc);
 if(t&&t.id===pc.id&&!Object.keys(pc.d||{}).length&&!Object.keys(t.d||{}).length){if(t.n+pc.n>itemInfo(pc.id).stack)return'Não cabe';t.n+=pc.n;return''}
 if(!gFits(g,pc,x,y,r))return'Não cabe';pc.x=x;pc.y=y;pc.r=r;g.items.push(pc);return''}
function detach(it,n,win){
 if(win==='eq'){const k=EQS.find(s=>eq[s]===it);if(!k)return null;equip(k,null,true);return{pc:it,back:()=>equip(k,it,true)}}
 const g=gridOf(win);if(!g||!g.items.includes(it))return null;
 if(n>=it.n){const{x,y,r}=it;gTake(g,it);return{pc:it,back:()=>{/* devolve na grade de agora (a mochila pode ter sido trocada) */const g2=gridOf(win)||g;
  if(gFits(g2,it,x,y,r)){it.x=x;it.y=y;it.r=r;g2.items.push(it)}else if(!gInsert(g2,it))dropFull(it.id,it.n,Object.keys(it.d||{}).length?it.d:undefined)}}}
 it.n-=n;return{pc:{u:nextU(),id:it.id,n,x:it.x,y:it.y,r:it.r,d:Object.assign({},it.d)},back:()=>{it.n+=n}}}
function tradeMove(it,n,fromWin,toWin,x,y,r){
 const S_=shopId();n=Math.max(1,Math.min(n||it.n,it.n));
 if(fromWin==='other'&&S_){if(toWin==='other')return{ok:false,msg:''};
  const lot=it.lot||1,lots=Math.max(1,Math.ceil(n/lot)),cost=lots*(it.pr||0);
  if(coins<cost)return{ok:false,msg:'Conchas insuficientes'};
  const pc={u:nextU(),id:it.id,n:lots*lot,x:0,y:0,r:r===undefined?0:r,d:it.one?Object.assign({},it.d):{}};
  if(lots*lot>itemInfo(it.id).stack&&x!==undefined)return{ok:false,msg:'Não cabe'};
  const m=placePiece(pc,toWin,x,y,r);if(m)return{ok:false,msg:m};
  spend(cost);sfx('coin');if(it.one){const L=shopWeapons();if(L.includes(it.one))L.splice(L.indexOf(it.one),1);scr._sgK=null}if(!flags['got_'+it.id]){flags['got_'+it.id]=1;firstGot(it.id)}hudDirty=true;return{ok:true,msg:`-${cost} conchas`}}
 if(toWin==='other'&&S_){if(!canSell(S_,it.id))return{ok:false,msg:'Não compra isso'};
  const d=detach(it,n,fromWin);if(!d)return{ok:false,msg:''};const pr=sellPrice(S_,it.id)*n;earn(pr);sfx('coin');hudDirty=true;return{ok:true,msg:`+${pr} conchas`}}
 if(toWin==='other'&&fromWin!=='other'&&scr.other&&scr.other.node&&scr.other.node.type==='trouxasaq')return{ok:false,msg:'Só dá para pegar daqui'};
 const isMoch=fromWin==='eq'&&it===eq.moch;
 if(isMoch&&toWin!=='bag'){/* confere o destino antes de tirar a mochila (tirar encolhe a grade) */
  if(toWin==='eq')return{ok:false,msg:'Não vai aí'};const g=gridOf(toWin);
  if(!g||(x===undefined?!gFree(g,it):!gFits(g,it,x,y,r===undefined?it.r||0:r)))return{ok:false,msg:'Não cabe'}}
 const d=detach(it,n,fromWin);if(!d)return{ok:false,msg:''};
 const m=placePiece(d.pc,toWin,x,y,r);
 if(m&&isMoch){/* a mochila já saiu: vai para qualquer vaga, ou para o chão */if(!gInsert(bag,d.pc))dropFull(d.pc.id,1,d.pc.d);hudDirty=true;return{ok:true,msg:''}}
 if(m){d.back();return{ok:false,msg:m}}
 if(fromWin!==toWin)sfx('pick');hudDirty=true;return{ok:true,msg:''}}

/* --- o que está sob o cursor --- */
function pieceAt(c){if(c.win==='eq'){const s=EQL[c.y];return s?eq[s[0]]:null}const g=gridOf(c.win);return g?gAt(g,c.x,c.y):null}
function say(m){gMsg=m;gMsgT=T}
function gPick(one){const it=pieceAt(cur);if(!it){if(cur.win==='rec'){const r=recRows()[cur.y];if(r){shopDo(r,1);scr._sgK=null}}return}
 held={it,win:cur.win,n:one?(it.lot||1):it.n,r:it.r||0};sfx('blip')}
function gDrop(){if(!held)return;const c=cur;if(c.win==='rec')return;
 const res=tradeMove(held.it,held.n,held.win,c.win,c.win==='eq'?0:c.x,c.y,held.r);
 if(res.ok){held=null;if(res.msg)say(res.msg)}else{if(res.msg)say(res.msg);sfx('deny')}}
/* passa a peça sob o cursor para o outro lado (mochila <-> baú/loja), sem arrastar; na loja compra um lote */
function gPass(){if(cur.win==='rec'){gPick(false);return}const it=pieceAt(cur);if(!it){sfx('deny');return}
 const from=cur.win,to=from==='other'?'bag':'other',S_=shopId(),n=from==='other'&&S_?(it.lot||1):it.n;
 const res=tradeMove(it,n,from,to);if(res.msg)say(res.msg);if(!res.ok)sfx('deny');else if(!S_)sfx('pick');}
function gRotate(){if(held){held.r^=1;sfx('blip');return}const it=pieceAt(cur),g=gridOf(cur.win);if(it&&g&&g.items.includes(it)&&!it.shop){if(gFits(g,it,it.x,it.y,it.r^1)){it.r^=1;sfx('blip')}else{say('Sem espaço para girar');sfx('deny')}}}
function gUse(){const it=pieceAt(cur);if(!it||cur.win!=='bag')return;const c=itemInfo(it.id).cat;
 if(IT[it.id].eat){eat(it.id);hudDirty=true;return}
 if(IT[it.id].place){selId=it.id;closeScr();toast(`${IT[it.id].n} na mão. ${g('use')} coloca na sua frente.`);return}
 if(c==='weapon'){tradeMove(it,1,'bag','eq',0,P.ws===2?1:0);return}if(c==='armor'){tradeMove(it,1,'bag','eq',0,EQL.findIndex(e=>e[0]===(APC[it.id]?APC[it.id].s:'arm')));return}if(c==='bag'){tradeMove(it,1,'bag','eq',0,EQL.length-1);return}sfx('deny')}
function gArrangeBag(){const left=gArrange(bag);for(const it of left)items.push({id:it.id,n:it.n,d:Object.keys(it.d).length?it.d:undefined,x:P.x,y:P.y+6,vx:0,vy:0,z:0,vz:0,t:0,full:true});if(left.length)toast('Não coube tudo: algumas coisas caíram no chão.');sfx('pick');hudDirty=true}
function gStoreMats(){if(scr.other&&scr.other.node&&scr.other.node.type==='trouxasaq'){say('Só dá para pegar daqui');sfx('deny');return}const g=otherGrid();let n=0,full=false;for(const k of MATS){const q=gCount(bag,k);if(!q)continue;const l=gAdd(g,k,q);gRemove(bag,k,q-l);n+=q-l;if(l)full=true}say(n?`${n} materiais guardados${full?' (o baú encheu)':''}`:full?'O baú está cheio':'Nenhum material na mochila');sfx(n?'pick':'deny');hudDirty=true}
function gNav(dx,dy){const ws=wins();let w=cur.win;
 if(w==='rec'){const n=recRows().length;if(dy){cur.y+=dy;if(cur.y<0){const g=otherGrid();cur={win:'other',x:Math.min(cur.x||0,g.w-1),y:g.h-1}}else cur.y=Math.min(cur.y,n-1)}if(dx<0)cur={win:'bag',x:bag.w-1,y:bag.h-1};return}
 if(w==='eq'){if(dy)cur.y=clamp(cur.y+dy,0,EQL.length-1);if(dx>0)cur={win:'bag',x:0,y:clamp(Math.round(cur.y*bag.h/EQL.length),0,bag.h-1)};return}
 const g=gridOf(w);cur.x+=dx;cur.y+=dy;
 if(cur.x<0){const i=ws.indexOf(w);if(i>0){const nw=ws[i-1];if(nw==='eq')cur={win:'eq',x:0,y:clamp(Math.floor(cur.y*EQL.length/g.h),0,EQL.length-1)};else{const ng=gridOf(nw);cur={win:nw,x:ng.w-1,y:Math.min(cur.y,ng.h-1)}}}else cur.x=0}
 else if(cur.x>=g.w){const i=ws.indexOf(w);if(i<ws.length-1){const ng=gridOf(ws[i+1]);cur={win:ws[i+1],x:0,y:Math.min(cur.y,ng.h-1)}}else cur.x=g.w-1}
 if(cur.win===w){if(cur.y<0)cur.y=0;if(cur.y>=g.h){if(w==='other'&&recRows().length)cur={win:'rec',x:cur.x,y:0};else cur.y=g.h-1}}}

/* --- desenho --- */
function itemHTML(it,dim,cls){const[w,h]=iDim(it.id,it.r),s=Math.min(w,h)*GCS-6;
 return`<div class="gitem${cls||''}${rarCls(it)}" style="left:${it.x*GCS}px;top:${it.y*GCS}px;width:${w*GCS}px;height:${h*GCS}px"><img src="${IMG[it.id]||''}" style="width:${s}px;height:${s}px${it.r?';transform:rotate(90deg)':''}"><b>${it.shop?(it.lot>1?'×'+it.lot:'∞'):it.n>1?it.n:''}</b>${it.d&&it.d.sh?`<u>+${it.d.sh}</u>`:''}</div>`}
function gridHTML(win,g){let h=`<div class="ggrid" style="width:${g.w*GCS}px;height:${g.h*GCS}px;grid-template-columns:repeat(${g.w},${GCS}px)">`;
 for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)h+=`<div class="gcell" data-w="${win}" data-x="${x}" data-y="${y}"></div>`;
 for(const it of g.items)h+=itemHTML(it,0,held&&held.it===it&&held.n>=it.n?' src':'');
 if(cur.win===win){const u=pieceAt(cur);let x=cur.x,y=cur.y,w=1,hh=1,cls='';
  if(held){[w,hh]=iDim(held.it.id,held.r);const t=gAt(g,x,y,held.it),fit=(t&&t!==held.it&&t.id===held.it.id)||gFits(g,held.it,x,y,held.r);cls=fit?' ok':' bad';
   h+=itemHTML({id:held.it.id,n:held.n,x,y,r:held.r,d:held.it.d,shop:held.it.shop,lot:held.it.lot},0,' held')}
  else if(u){x=u.x;y=u.y;[w,hh]=iDim(u.id,u.r)}
  h+=`<div class="gcur${cls}" style="left:${x*GCS}px;top:${y*GCS}px;width:${w*GCS}px;height:${hh*GCS}px"></div>`}
 return h+'</div>'}
function eqHTML(){let h='<div class="geq"><h4>Equipado</h4>';EQL.forEach(([k,n],i)=>{const it=eq[k],on=cur.win==='eq'&&cur.y===i;
  h+=`<div class="gslot${on?' on':''}${it?rarCls(it):''}${held&&on?(slotOk(k,held.it.id)?' ok':' bad'):''}" data-w="eq" data-x="0" data-y="${i}"><span>${n}</span>${it?`<img src="${IMG[it.id]}"${held&&held.it===it?' class="src"':''}>${it.d&&it.d.sh?`<u>+${it.d.sh}</u>`:''}`:''}${k===(P.ws===2?'a2':'a1')&&it?'<i>em uso</i>':''}</div>`});return h+'</div>'}
function kgHTML(){const k=kgNow(),m=kgMax(),o=k>m;return`<div class="gkg${o?' over':''}"><i style="width:${Math.min(100,k/m*100)}%"></i><span>${k.toFixed(1).replace('.',',').replace(',0','')}/${m} kg${o?' · pesado':''}</span></div>`}
function gDetHTML(){const u=held?held.it:pieceAt(cur);if(!u){if(cur.win==='rec'){const r=recRows()[cur.y];if(r)return SCR.shop.det(r)}return'<p class="empty">Passe o cursor sobre um item.</p>'}
 const id=u.id,i=itemInfo(id),S_=shopId();let x=`<div class="dh">${icb(id)}<div><h3${WP[id]?` style="color:${RAR[rarOf(u)].col}"`:''}>${IT[id].n}${u.d&&u.d.sh?' +'+u.d.sh:''}</h3><p class="sub">${i.w}×${i.h} · ${String(i.kg).replace('.',',')} kg${i.stack>1?' cada · pilha de '+i.stack:''}</p></div></div>`;
 if(u.shop)x+=`<p><b>Preço:</b> ${u.pr} conchas${u.lot>1?' (×'+u.lot+')':''}</p>`;else if(S_)x+=canSell(S_,id)?`<p><b>Vende por:</b> ${sellPrice(S_,id)} conchas${u.n>1?' cada':''}</p>`:'<p class="mut">Esta loja não compra isso.</p>';
 if(!u.shop&&u.n>1)x+=`<p class="sub">Você tem ${u.n} nesta pilha.</p>`;x+=WP[id]&&id!=='punho'?wInfoHTML(u):`<p>${itemDesc(id)}</p>`;const us=usedIn(id);if(us.length)x+=`<p class="mut">Usado em: ${us.join(', ')}.</p>`;return x}
function drawGridScr(){
 const box=$('ui').firstElementChild;box.classList.add('two','gridv');box.classList.remove('mapv');$('uiMapW').hidden=true;$('uiBody').hidden=false;$('uiDet').hidden=false;
 scr.rows=recRows();let h='';
 if(!isTrade())h+=eqHTML();
 const bn=eq.moch?IT[eq.moch.id].n:'Bolsos';
 h+=`<div class="gpan"><h4>${bn}</h4>${kgHTML()}${gridHTML('bag',bag)}${isTrade()?'':`<button class="gbtn" data-act="arr">Organizar</button>`}</div>`;
 if(isTrade()){const o=scr.other,g=otherGrid();let t=o.kind==='shop'?SHOPS[o.shop].n:CONTN[o.node.type]||'Baú';
  if(o.kind!=='shop'&&o.node.type==='baucais')t+=` <span class="gpg"><button class="gbtn" data-act="pp">◀</button> página ${o.page+1}/${Math.max(1,dockPages.length)} <button class="gbtn" data-act="pn">▶</button></span>`;
  h+=`<div class="gpan"><h4>${t}</h4>${gridHTML('other',g)}`;
  const rr=scr.rows;if(o.kind!=='shop')h+=`<button class="gbtn" data-act="mats">Guardar materiais</button>`;if(rr.length)h+=`<h4>Receitas</h4><div class="grec">${rr.map((r,i)=>`<div class="rc${cur.win==='rec'&&cur.y===i?' on':''}${r.dis?' dis':''}" data-i="${i}">${r.h}</div>`).join('')}</div>`;h+='</div>'}
 $('uiList').innerHTML=h;$('uiDet').innerHTML=gDetHTML()+(gMsg&&T-gMsgT<3?`<p class="gmsg">${gMsg}</p>`:'');
 const tk=lastInput==='pad'?chip('X'):'<b class="k">Shift</b>';
 $('uiHint').innerHTML=isTrade()&&shopId()?`${g('ok')} compra ou vende na hora. Também dá para arrastar.`:isTrade()?`${g('ok')} passa o item para o outro lado. Também dá para arrastar.`:`Peso ${kgNow().toFixed(1).replace('.',',')} de ${kgMax()} kg. Acima do limite você anda mais devagar.`;
 $('uiFoot').innerHTML=isTrade()?`<span>${g('ok')} ${held?'Soltar':shopId()?'Comprar / vender':'Passar'}</span><span>${lastInput==='pad'?chip('X'):'<b class="k">X</b>'} ${held?'Soltar':'Pegar e arrastar'}</span>`:`<span>${g('ok')} ${held?'Soltar':'Pegar'}</span><span>${tk} Pegar um</span>`;$('uiFoot').innerHTML+=`<span>${lastInput==='pad'?chip('Y'):'<b class="k">F</b>'} Girar</span>${isTrade()?(shopId()?'':`<span>${lastInput==='pad'?chip('LT'):'<b class="k">Z</b>'} Guardar materiais</span>`):`<span>${lastInput==='pad'?chip('RT'):'<b class="k">X</b>'} Usar</span><span>${lastInput==='pad'?chip('LT'):'<b class="k">Z</b>'} Organizar</span>`}<span>${g('back')} ${held?'Cancelar':'Fechar'}</span>`}

/* --- entrada: controle e teclado --- */
function gridInput(dt){const[dv,dh]=navAxes(dt);if(dv||dh){gNav(dh,dv);sfx('blip');drawScr()}
 const p=I.p,sh=keys.ShiftLeft||keys.ShiftRight,one=p.take||sh&&p.ok;
 if(isTrade()){/* troca: A/E passa direto para o outro lado; X pega para arrastar */
  if(p.ok&&!held&&!sh){gPass();if(scr)drawScr();return}
  if(p.take||p.zin){if(held)gDrop();else gPick(false);drawScr();return}}
 if(p.ok||p.take){if(held)gDrop();else gPick(!!one);drawScr();return}
 if(p.alt){gRotate();drawScr();return}
 if(!isTrade()&&p.zin){gUse();if(scr)drawScr();return}
 if(p.zout){if(isTrade()){if(!shopId())gStoreMats()}else gArrangeBag();drawScr();return}
 const D=SCR[scr.id],tabs=D.tabs&&D.tabs();
 if((p.tabL||p.tabR)){if(isTrade()&&scr.other.kind!=='shop'&&scr.other.node.type==='baucais'){gPage(p.tabR?1:-1);return}
  if(tabs&&tabs.length>1){held=null;scr.tab=(scr.tab+(p.tabR?1:-1)+tabs.length)%tabs.length;scr.idx=0;sfx('blip');drawScr();return}}
 if(p.back){if(held){held=null;sfx('blip');drawScr()}else backScr();return}
 if(p.sel&&scr.id==='bag'){held=null;closeScr()}}
function gPage(d){const o=scr.other;let n=(o.page||0)+d;if(n>=dockPages.length&&dockPages[dockPages.length-1].items.length)dockPages.push(mkGrid(10,8));o.page=clamp(n,0,dockPages.length-1);if(cur.win==='other')cur.y=Math.min(cur.y,9);sfx('page');drawScr()}

/* --- mouse: arrastar e soltar, botão direito gira, Shift pega um --- */
function cellAt(e){const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest('[data-w]');return c?{win:c.dataset.w,x:+c.dataset.x,y:+c.dataset.y}:null}
{const L=$('uiList');
 L.addEventListener('pointerdown',e=>{if(!scr||!SCR[scr.id].grid||!SCR[scr.id].grid(true)||e.button!==0)return;const a=e.target.closest('[data-act]');
  if(a){const k=a.dataset.act;if(k==='arr')gArrangeBag();else if(k==='mats')gStoreMats();else gPage(k==='pn'?1:-1);drawScr();return}
  const c=cellAt(e);if(!c)return;e.preventDefault();cur=c;lastInput='kb';if(held){gDrop();gDrag=null}else{gPick(e.shiftKey);gDrag=held?{x:c.x,y:c.y,win:c.win}:null}drawScr()});
 addEventListener('pointermove',e=>{if(!held||!scr||state!=='scr')return;const c=cellAt(e);if(c&&(c.win!==cur.win||c.x!==cur.x||c.y!==cur.y)){cur=c;drawScr()}});
 addEventListener('pointerup',e=>{if(!gDrag||!held||!scr)return;const c=cellAt(e);if(c&&(c.win!==gDrag.win||c.x!==gDrag.x||c.y!==gDrag.y)){cur=c;gDrop();drawScr()}gDrag=null});
 L.addEventListener('contextmenu',e=>{if(!scr||!SCR[scr.id].grid||!SCR[scr.id].grid(true))return;e.preventDefault();const c=cellAt(e);if(c&&!held)cur=c;gRotate();drawScr()});
 L.addEventListener('dblclick',e=>{if(!scr)return;const c=cellAt(e);if(!c)return;
  if(scr.id==='trade'){held=null;gDrag=null;cur=c;gPass();if(scr)drawScr();return}
  if(scr.id!=='bag'||scr.tab!==0)return;held=null;cur=c;gUse();if(scr)drawScr()})}

/* --- telas --- */
SRC.trouxa='Nos destroços do hidroavião, na praia onde você acordou.';SRC.mochmerc='O Bento vende, no Porto Remendo.';
SCR.bag=Object.assign({},SCR.bag,{grid:chk=>chk?scr.tab===0:drawGridScr(),gin:gridInput});
SCR.trade={title:()=>isTrade()&&scr.other.kind==='shop'?'Loja':'Guardar e pegar',grid:chk=>chk?true:drawGridScr(),gin:gridInput,rows:recRows,
 act(r){if(r&&r.id){shopDo(r,1);scr._sgK=null}},det:r=>SCR.shop.det(r)};
const _openScr7=openScr;
openScr=function(id,o){
 if(id==='chest'&&o&&o.node)return openScr('trade',{other:{kind:'chest',node:o.node,page:o.node.page||0}});
 if(id==='shop'&&o&&o.shop)return openScr('trade',{other:{kind:'shop',shop:o.shop},shop:o.shop});
 if(id==='bag'||id==='trade'){held=null;cur={win:'bag',x:0,y:0}}return _openScr7(id,o)};
