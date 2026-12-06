'use strict';
/* ===== Ilhéu · interface ===== */
const hc={};function setH(el,k,h){if(hc[k]!==h){hc[k]=h;el.innerHTML=h}}
const ic=id=>`<img src="${IMG[id.startsWith('proj:')?'projeto':id.startsWith('up:')?id.slice(3):id]}" alt="">`;
const icb=id=>`<img class="big" src="${IMG[id.startsWith('proj:')?'projeto':id.startsWith('up:')?id.slice(3):id]}" alt="">`;
function markers(m,k,ox,oy,big){const P2=(x,y)=>[(x/TS-ox)*k,(y/TS-oy)*k],s=big?4:2;
 const dot=(x,y,col,r)=>{const[a,b]=P2(x,y);m.fillStyle='#0b1d2a';m.fillRect(a-r-1,b-r-1,r*2+2,r*2+2);m.fillStyle=col;m.fillRect(a-r,b-r,r*2,r*2)};
 for(const n of POIS){if(!isExp(n.x,n.y))continue;if(n.type==='descanso')dot(n.x,n.y,'#ff9a40',s);else if(n.type==='mirante')dot(n.x,n.y,'#9fe0ff',s-1>0?s-1:1)}
 if(VIL&&isExp(VIL.x,VIL.y))dot(VIL.x,VIL.y,'#ffd23f',s+1);
 for(const f of furn){if(f.type==='cama')dot(f.x,f.y,'#ff6b4a',s+1);else if(f.type==='acamp')dot(f.x,f.y,'#e0c08a',s+1)}
 if(raft&&!P.boat)dot(raft.x,raft.y,'#c08a50',s);
 for(const t of TOTEMS)if(isExp(t.x,t.y))dot(t.x,t.y,flags['totem'+t.isl]?'#6ff3ff':'#3c6f78',s);
 for(const i of JOURNEY){const A=ARENA[i];if(!flags['boss'+i]&&isExp(A.hx,A.hy))dot(A.hx,A.hy+16,'#ff3b30',s+1)}
 const[a,b]=P2(P.x,P.y),ang=Math.atan2(P.fy,P.fx),r=big?10:6;m.save();m.translate(a,b);m.rotate(ang);m.fillStyle='#fff';m.strokeStyle='#0b1d2a';m.lineWidth=2;m.beginPath();m.moveTo(r,0);m.lineTo(-r*.7,-r*.6);m.lineTo(-r*.3,0);m.lineTo(-r*.7,r*.6);m.closePath();m.stroke();m.fill();m.restore()}
function drawMini(){const c=$('mini'),m=c.getContext('2d'),k=3,n=Math.floor(c.width/k),sx=Math.round(P.x/TS-n/2),sy=Math.round(P.y/TS-n/2);m.imageSmoothingEnabled=false;m.fillStyle='#0b1d2a';m.fillRect(0,0,c.width,c.height);
 const ax=Math.max(0,sx),ay=Math.max(0,sy),bx=Math.min(W,sx+n),by=Math.min(H,sy+n);if(bx>ax&&by>ay)m.drawImage(mapCv,ax,ay,bx-ax,by-ay,(ax-sx)*k,(ay-sy)*k,(bx-ax)*k,(by-ay)*k);markers(m,k,sx,sy,false)}
function hud(){
 if(!P||state==='title'||(state==='scr'&&scr&&scr.from==='title'))return;
 $('hpI').style.width=(P.hp/P.maxHp*100)+'%';setH($('hpT'),'hpt',`Vida ${Math.ceil(P.hp)}/${P.maxHp}`);$('foI').style.width=P.fome+'%';setH($('foT'),'fot',`Fome ${Math.ceil(P.fome)}`);$('stI').style.width=(P.sta/P.maxSta*100)+'%';$('fuI').style.width=(P.fury||0)+'%';$('fuI').parentNode.classList.toggle('full',(P.fury||0)>=100);
 const h=hour(),hh=Math.floor(h),mm=Math.floor((h-hh)*6)*10;setH($('clock'),'clk',`Dia ${day} · ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}${isNight()?' · noite':''}${weather.rain>.5?' · chuva':''}`);
 setH($('coins'),'coins',`${ic('concha')}${coins} conchas`);
 const hasBed=furn.some(f=>f.type==='cama');setH($('cmf'),'cmf',hasBed?`Conforto ${comfort} · ${['Abrigo simples','Aconchegante','Confortável','Lar'][comfortLv]}`:'Sem lar ainda');
 setH($('buffs'),'buffs',Object.keys(buffs).filter(b=>buffs[b]>0).map(b=>`<span class="bf" style="border-color:${BUFF[b].c};color:${BUFF[b].c}">${BUFF[b].n} ${Math.ceil(buffs[b])}s</span>`).join(''));
 if(activeBoss&&!activeBoss.dead){$('bossI').style.width=(activeBoss.hp/activeBoss.max*100)+'%';$('bossPI').style.width=(activeBoss.broken?100:(activeBoss.pos||0)/(activeBoss.pm||1)*100)+'%'}
 if((tick.goal-=1/60)<=0){tick.goal=.4;goalIdx=GOALS.findIndex(q=>!q.d());setH($('goal'),'goal',goalIdx<0?'<small>Objetivo</small>O arquipélago é seu. Explore à vontade.':`<small>Objetivo ${goalIdx+1} de ${GOALS.length}</small>${GOALS[goalIdx].t()}`)}
 if((tick.mini-=1/60)<=0){tick.mini=.1;drawMini()}
 const nr=Object.keys(newRec).length;setH($('minik'),'mk',`${g('bag')} Menu${nr?` <span class="nb">${nr} nova${nr>1?'s':''}</span>`:''}`);
 if(hudDirty){hudDirty=false;
  setH($('res'),'res',['madeira','pedra','fibra','couro','casco','ferro','osso','pedralua','fragmento'].filter(k=>inv[k]>0||k==='madeira'||k==='pedra').map(k=>`<span title="${IT[k].n}">${ic(k)}${inv[k]||0}</span>`).join(''));
  const w=curWeapon(),ar=armorId(),rg=tools.arco?'arco':tools.estilingue?'estilingue':null,am=rg==='arco'?(inv.flecha||0):(inv.pedra||0);
  setH($('eq'),'eq',`<span>${ic(w)}${w==='punho'?'Desarmado':IT[w].n}${curItem()&&curItem().d.sh?' +'+curItem().d.sh:''}${w==='punho'?'':` <i class="tier">nv ${wtier(w)}</i>`}${eq.a1&&eq.a2?' '+g('wswap'):''}</span>`+(rg?`<span>${ic(rg)}${am}</span>`:'')+(ar?`<span>${ic(ar)}${Math.round(ARM[ar]*100)}%</span>`:'')+(overKg()?`<span style="color:#ffb35a" title="Pesado: anda mais devagar">Pesado ${Math.round(kgNow())}/${kgMax()} kg</span>`:''));
  const l=curList(),sel=curSel();
  setH($('hotbar'),'hot',l.length?l.map(id=>`<div class="slot${id===sel?' on':''}">${ic(id)}<b>${inv[id]}</b></div>`).join(''):`<span class="empty">${P.build?'Fabrique peças de construção no menu':'Comida e itens de colocar aparecem aqui'}</span>`);
  setH($('hl'),'hl',l.length>1?g('prev'):'');setH($('hr'),'hr',l.length>1?g('next'):'');
  setH($('hotname'),'hn',P.build?`<b class="bm">Modo construção</b> ${sel?IT[sel].n+' · ':''}segure ${g('use')} e ande de lado para fazer fileiras · ${g('grab')} recolhe · ${g('build')} sai`:sel?`${IT[sel].n} · ${g('use')} ${IT[sel].eat?'Comer':'Colocar'}`:'');hc.goal=''}
 let pr='';const brk=state==='play'&&enemies.find(e=>e.broken&&!e.dead&&e.state==='stun'&&hyp(e.x-P.x,e.y-P.y)<60);if(brk)pr=`${g('atk')} <b style="color:var(--gold)">Golpe de misericórdia</b>`;else if(P.state!=='dead'&&P.state!=='fish'&&state==='play'){const it=findInteract();if(it)pr=`${g('act')} ${it.l}`;if(!P.boat&&!it||it&&it.k!=='raft'){const{tx,ty}=frontTile(),fn=nodeGrid[ty*W+tx];if(fn&&(ND[fn.type].fur||ND[fn.type].build)&&!fn.gone)pr+=(pr?' &nbsp; ':'')+`${g('grab')} Recolher ${IT[fn.type].n.toLowerCase()}`}if(it&&it.k==='raft')pr+=` &nbsp; ${g('grab')} Recolher jangada`}
 const pe_=$('prompt');if(pr){pe_.hidden=false;setH(pe_,'pr',pr)}else pe_.hidden=true;
 const F=P.fish;if(F&&F.ph==='reel'){$('fprog').style.width=(F.prog*100)+'%';$('ften').style.width=(Math.min(1,F.ten)*100)+'%';$('fishui').classList.toggle('surge',F.surge>0);setH($('fhint'),'fh',(F.lbl?F.lbl+' · ':'')+(F.surge>0?`Tranco! Solte ${g('act')}`:`Segure ${g('act')} para puxar`))}
}

/* ===== helpers de receita ===== */
const needH=need=>Object.entries(need).map(([k,v])=>{const have=k==='peixe'?fishCount():(inv[k]||0);return`<span class="${have>=v?'ok':'no'}">${k==='peixe'?ic('tainha')+'peixe ':ic(k)}${have}/${v}</span>`}).join('');
const needL=need=>Object.entries(need).map(([k,v])=>{const have=k==='peixe'?fishCount():matCount(k);return`<div class="nl ${have>=v?'ok':'no'}">${k==='peixe'?ic('tainha'):ic(k)}<span>${k==='peixe'?'Qualquer peixe':IT[k].n}</span><b>${have}/${v}</b></div>`}).join('');
const fishCount=()=>FISHL.reduce((a,f)=>a+(inv[f]||0),0);
function hasNeed(need){for(const k in need){const have=k==='peixe'?fishCount():matCount(k);if(have<need[k])return false}return true}
function takeNeed(need){for(const k in need){if(k==='peixe'){let n=need[k];for(const f of FISHL.slice().sort((a,b)=>IT[a].v-IT[b].v)){while(n>0&&inv[f]>0){inv[f]--;n--}}}else matUse(k,need[k])}}
const owned=r=>(IT[r.id].tool&&tools[r.id])||(r.id==='jangada'&&(raft||inv.jangada>0));
const TIPS={lanca:'Lança: estocadas longas, ótima para manter distância.',clava:'Clava: lenta, mas quebra guardas, derruba e enche a postura do inimigo rápido.',estilingue:'Estilingue: RT atira pedras. Mire com o analógico direito.',arco:'Arco: atira flechas, mais forte e mais longe que o estilingue.',vara:'Vara de pesca: fique de frente para a água e aperte o botão de interagir.'};
const SETN={espada:'Espada',lanca:'Lança',clava:'Clava'};
const SRC={madeira:'Árvores e palmeiras. Bata com a arma, ou use o machado.',pedra:'Seixos no chão e rochas (com picareta). Também é munição do estilingue.',fibra:'Capim, juncos e gosmas.',couro:'Javalis e sapos.',casco:'Ermitões das praias.',ferro:'Veios escuros no Brejo (picareta), saqueadores e a Rute vende.',osso:'Ossadas e Ossudos da Ilha dos Ossos.',pedralua:'Cristais azuis na Ilha dos Ossos (picareta).',carne:'Caranguejos, javalis e sapos. Asse antes de comer.',fragmento:'Cai dos guardiões. Leve ao totem da ilha.',flecha:'Fabrique, ou compre com o Bento e a Rute.',isca:'Seu Tião vende, ou fabrique. Peixe morde mais rápido.',iscaboa:'Seu Tião vende. Peixe morde bem mais rápido e aparece peixe raro.',sem_milho:'Plante num canteiro.',sem_abobora:'Plante num canteiro.',sem_mandioca:'Plante num canteiro.',milho:'Colhido no canteiro.',abobora:'Colhida no canteiro.',mandioca:'Colhida no canteiro.',ovo:'Suas galinhas botam um por dia.',coco:'Palmeiras.',baga:'Arbustos.',cogumelo:'Chão da mata e do brejo.'};
function eatTxt(id){const[f,h,b]=IT[id].eat;return[(f?`+${f} fome`:''),(h>0?`+${h} vida`:h<0?`${h} vida`:''),(b?`<b style="color:${BUFF[b].c}">${BUFF[b].n}</b>: ${BUFF[b].d}`:'')].filter(Boolean).join(' · ')}
function itemDesc(id){const r=RC.find(x=>x.id===id);if(WP[id])return`${SETN[WP[id].set]} de nível ${WP[id].t} · dano ${WP[id].dmg}. ${r?r.d:''}`;if(ARM[id])return`Reduz ${Math.round(ARM[id]*100)}% do dano recebido.`;if(IT[id].eat)return eatTxt(id);if(r)return r.d;if(IT[id].fish){const rec=flags.rec&&flags.rec[id];return`Peixe. Vale ${IT[id].v} conchas com o Seu Tião (um pouco mais que nos outros).${rec?` Seu recorde: ${rec} cm.`:''}`}return SRC[id]||''}
function usedIn(id){return RC.filter(r=>known[r.id]&&r.need[id]).map(r=>IT[r.id].n).concat(COOK.filter(c=>knownC[c.id]&&(c.need[id]||(c.need.peixe&&IT[id].fish))).map(c=>IT[c.id].n))}
function doCraft(r){if(!r||!r.rc)return;const R=r.rc;if(owned(R)||!hasNeed(R.need)){sfx('deny');return}takeNeed(R.need);delete newRec[R.id];if(stats)stats.craft[R.id]=(stats.craft[R.id]||0)+1;
 if(IT[R.id].tool){const sl=slotFor(R.id),l=bagAdd(R.id,1);if(l)dropFull(R.id,l);toast(sl?`${IT[R.id].n} equipada`:`${IT[R.id].n} pronto${WP[R.id]||ARM[R.id]?' (está na mochila)':''}`);const tip=TIPS[R.id];if(tip&&!flags['tip'+R.id]){flags['tip'+R.id]=1;setTimeout(()=>toast(tip.replace('RT',g('shoot'))),400)}}
 else{const l=bagAdd(R.id,R.qty||1);if(l)dropFull(R.id,l);if(IT[R.id].eat||IT[R.id].place)selId=R.id;toast(`${IT[R.id].n}${R.qty?' ×'+R.qty:''} fabricado`);if(IT[R.id].place&&!flags.tipPlace){flags.tipPlace=1;setTimeout(()=>toast(`Para colocar: feche o menu, escolha na barra com ${g('prev')}${g('next')} e aperte ${g('use')}. Para várias peças, use o modo construção (${g('build')}).`),500)}}
 sfx('craft');rumble(.06,0,.3);applyStats();hudDirty=true;save()}

/* ===== telas ===== */
let scr=null,lastBagTab=1;
function openScr(id,o){const fr=state==='scr'&&scr?scr.from:state==='dialog'?'play':state;scr=Object.assign({id,tab:0,idx:0,from:fr},o||{});if(id==='bag'&&!(o&&o.tab!==undefined))scr.tab=lastBagTab;state='scr';$('ui').hidden=false;$('dialog').hidden=true;drawScr();sfx('blip')}
function closeScr(){$('ui').hidden=true;const f=scr&&scr.from;if(scr&&scr.id==='bag')lastBagTab=scr.tab;scr=null;state=f==='title'?'title':'play';buf={};hudDirty=true}
function backScr(){const D=SCR[scr.id];if(D.parent){const f=scr.from;openScr(D.parent,{from:f})}else closeScr()}
function drawScr(){if(!scr)return;const D=SCR[scr.id],rows=D.rows();scr.rows=rows;scr.idx=clamp(scr.idx,0,Math.max(0,rows.length-1));
 $('uiT').textContent=D.title();$('uiW').innerHTML=D.noWallet?'':`${ic('concha')}${coins}`;
 const tl=lastInput==='pad'?chip('LB'):'<b class="k">Q</b>',tr=lastInput==='pad'?chip('RB'):'<b class="k">R</b>',tabs=D.tabs?D.tabs():null;
 $('uiTabs').innerHTML=tabs&&tabs.length>1?tl+tabs.map((t,i)=>`<span class="tab${i===scr.tab?' on':''}" data-t="${i}">${t}</span>`).join('')+tr:'';
 const box=$('ui').firstElementChild,map=D.map&&D.map(),det=!map&&D.det;box.classList.toggle('two',!!det);box.classList.toggle('mapv',!!map);
 $('uiMapW').hidden=!map;$('uiBody').hidden=!!map;
 if(map)drawMapInto($('uiMapC'));
 else{let html='',cat=null;rows.forEach((r,i)=>{if(r.cat&&r.cat!==cat){cat=r.cat;html+=`<div class="cat">${cat}</div>`}html+=`<div class="rc${i===scr.idx?' on':''}${r.dis?' dis':''}${r.cls?' '+r.cls:''}" data-i="${i}">${r.h}</div>`});
  $('uiList').innerHTML=rows.length?html:`<p class="empty">${D.empty||'Nada aqui ainda.'}</p>`;
  const sel=rows[scr.idx];$('uiDet').innerHTML=det&&sel?D.det(sel):det?'<p class="empty">Escolha algo na lista.</p>':'';$('uiDet').hidden=!det;
  if(det&&sel&&sel.rc&&newRec[sel.rc.id]&&scr.id==='bag'){delete newRec[sel.rc.id]}
  const on=$('uiList').querySelector('.rc.on');if(on)on.scrollIntoView({block:'nearest'})}
 $('uiHint').innerHTML=D.hint?D.hint():'';$('uiFoot').innerHTML=D.foot?D.foot():`<span>${g('ok')} Escolher</span><span>${g('back')} Voltar</span>`}
$('uiList').addEventListener('click',e=>{const r=e.target.closest('.rc');if(!r||!scr)return;const i=+r.dataset.i;if(i!==scr.idx){scr.idx=i;drawScr();return}const D=SCR[scr.id];if(D.act)D.act(scr.rows[scr.idx]);if(scr)drawScr()});
$('uiTabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(!t||!scr)return;scr.tab=+t.dataset.t;scr.idx=0;drawScr()});
const OPT=[['mus','Volume da música'],['sfx','Volume dos efeitos'],['vib','Vibração do controle'],['raids','Ataques de saqueadores à sua casa']];
const RMAP=[['atk','Atacar'],['shoot','Atirar'],['block','Bloquear / aparar'],['roll','Esquivar'],['act','Interagir'],['use','Usar item'],['wswap','Trocar de arma'],['lock','Travar mira'],['grab','Recolher'],['bag','Menu do sobrevivente']];
const row=(o)=>o;
function bagRows(){const t=scr.tab,out=[];
 if(t===0){
  const eq=[];for(const c of['espada','lanca','clava'])for(const w of CLS[c])if(tools[w])eq.push(w);for(const id of['estilingue','arco','machado','picareta','vara'])if(tools[id])eq.push(id);for(const id in ARM)if(tools[id])eq.push(id);
  for(const id of eq){const use=(WP[id]&&curWeapon()===id)||(ARM[id]&&armorId()===id);out.push({cat:'Equipamento',id,k:'eq',h:`${ic(id)}<span class="n">${IT[id].n}${wlvl[id]?' +'+wlvl[id]:''}</span><span class="rt">${use?'<i class="ok">em uso</i>':WP[id]?'nv '+wtier(id):''}</span>`})}
  const grp=[['Comida e cura',id=>IT[id].eat],['Para colocar',id=>IT[id].place],['Peixes',id=>IT[id].fish],['Materiais',()=>true]],seen=new Set();
  for(const[cat,f]of grp)for(const id in IT){if(seen.has(id)||!(inv[id]>0)||IT[id].tool||id==='concha')continue;if(!f(id))continue;seen.add(id);out.push({cat,id,k:cat,h:`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">×${inv[id]}</span>`})}
  return out}
 if(t===1){for(const[tab,nm]of TABS)for(const R of RC){if(R.tab!==tab||!known[R.id])continue;const o=owned(R),can=!o&&hasNeed(R.need);out.push({cat:nm,rc:R,dis:!o&&!can,h:`${ic(R.id)}<span class="n">${IT[R.id].n}${R.qty?' ×'+R.qty:''}${newRec[R.id]?' <i class="nw">novo</i>':''}</span><span class="rt">${o?'<i class="ok">já tem</i>':can?'<i class="ok">pronto</i>':'<i class="no">falta</i>'}</span>`})}return out}
 if(t===2){
  const gi=GOALS.findIndex(q=>!q.d());out.push({cat:'Objetivo',k:'goal',h:`<span class="n">${gi<0?'O arquipélago é seu':'Objetivo '+(gi+1)+' de '+GOALS.length}</span>`});
  for(const k of SKL){const s=skills[k]||{l:1,x:0};out.push({cat:'Habilidades',k:'skill',sk:k,h:`<span class="lv sm">${s.l}</span><span class="n">${SK[k].n}</span><span class="rt"><span class="skb mini"><i style="width:${s.l>=20?100:Math.round(s.x/xpNeed(s.l)*100)}%"></i></span></span>`})}
  for(const c of contracts)out.push({cat:'Contratos',k:'ct',c,h:`${c.k==='caca'?ic('espada'):c.k==='entrega'||c.k==='pesca'?ic(c.id):ic('fragmento')}<span class="n">${ctext(c)}</span><span class="rt">${c.claimed?'<i class="ok">feito</i>':cprog(c)+'/'+c.n}</span>`});
  if(flags.rec)for(const id of FISHL)if(flags.rec[id])out.push({cat:'Recordes de pesca',k:'rec',id,h:`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">${flags.rec[id]} cm</span>`});
  for(const id in LORE)if(Object.keys(readN).some(kk=>{const n=nodeGrid[(+kk.split(',')[1])*W+(+kk.split(',')[0])];return n&&n.lore===id}))out.push({cat:'Bilhetes',k:'lore',id,h:`${ic('projeto')}<span class="n">${LORE[id][0]}</span>`});
  out.push({cat:'Estatísticas',k:'stats',h:`<span class="n">Resumo da sua jornada</span>`});return out}
 return[]}
function bagDet(r){const t=scr.tab;
 if(t===0){const id=r.id;let x=`<div class="dh">${icb(id)}<div><h3>${IT[id].n}${wlvl[id]?' +'+wlvl[id]:''}</h3><p class="sub">${r.k==='eq'?'Equipamento':r.cat}${inv[id]?' · você tem '+inv[id]:''}</p></div></div><p>${itemDesc(id)}</p>`;
  if(WP[id])x+=`<p class="mut">A melhor arma de cada tipo é usada automaticamente. Troque de tipo com ${g('wswap')}.</p>`;
  if(r.k==='Materiais'||r.k==='Peixes'){const u=usedIn(id);if(u.length)x+=`<p class="mut">Usado em: ${u.join(', ')}.</p>`}
  if(r.k==='Para colocar')x+=`<p class="mut">${g('ok')} seleciona na barra. Depois, ${g('use')} coloca na sua frente.</p>`;if(r.k==='Comida e cura')x+=`<p class="mut">${g('ok')} come agora.</p>`;if(r.k==='eq'&&WP[id])x+=`<p class="mut">${g('ok')} passa a usar este tipo de arma.</p>`;return x}
 if(t===1){const R=r.rc,id=R.id,o=owned(R);let x=`<div class="dh">${icb(id)}<div><h3>${IT[id].n}${R.qty?' ×'+R.qty:''}</h3><p class="sub">${TABS.find(q=>q[0]===R.tab)[1]}${o?' · você já tem':''}</p></div></div><p>${itemDesc(id)}</p>`;
  if(WP[id])x+=`<p class="mut">Nível ${WP[id].t}: ${['','bom na Ilha do Naufrágio','feito para o Brejo','feito para a Ilha dos Ossos'][WP[id].t]}. Armas abaixo do nível da ilha batem fraco.</p>`;
  x+=`<div class="needs">${needL(R.need)}</div>`;return x}
 if(t===2){if(r.k==='goal'){const gi=GOALS.findIndex(q=>!q.d());return`<h3>${gi<0?'Tudo feito':'Agora'}</h3><p>${gi<0?'O arquipélago é seu. Explore, pesque, construa.':GOALS[gi].t()}</p><p class="mut">${GOALS.filter(q=>q.d()).length} de ${GOALS.length} objetivos concluídos.</p>`}
  if(r.k==='skill'){const k=r.sk,s=skills[k]||{l:1,x:0};return`<h3>${SK[k].n} · nível ${s.l}</h3><p>${SK[k].d}</p>${Object.entries(SK[k].u).map(([l,u])=>`<p class="${s.l>=+l?'ok':'mut'}">Nível ${l}: ${u}${s.l>=+l?' ✓':''}</p>`).join('')}<div class="skb"><i style="width:${s.l>=20?100:Math.round(s.x/xpNeed(s.l)*100)}%"></i></div><p class="mut">${s.l>=20?'Nível máximo':Math.floor(s.x)+' / '+xpNeed(s.l)+' de experiência'}. Sobe usando de verdade.</p>`}
  if(r.k==='ct'){const c=r.c;return`<h3>Contrato</h3><p>${ctext(c)}</p><p>Recompensa: ${ic('concha')} ${c.rw} conchas</p><p class="mut">${c.claimed?'Recompensa recebida. Um novo contrato chega amanhã.':cprog(c)>=c.n?'Pronto: entregue no quadro de Porto Remendo.':'Progresso '+cprog(c)+' de '+c.n+'.'}</p>`}
  if(r.k==='rec')return`<div class="dh">${icb(r.id)}<div><h3>${IT[r.id].n}</h3></div></div><p>Seu maior: <b>${flags.rec[r.id]} cm</b>.</p><p class="mut">${itemDesc(r.id)}</p>`;
  if(r.k==='lore')return`<h3>${LORE[r.id][0]}</h3><p>${LORE[r.id][1]}</p>`;
  if(r.k==='stats'){const S=stats||mkStats(),tk=Object.values(S.kills).reduce((a,b)=>a+b,0),top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);const tm=x=>{const m=Math.round(x/60);return m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')};
   return`<h3>Sua jornada</h3><div class="stt"><span>Tempo de jogo</span><b>${tm(playTime)}</b><span>Dias vividos</span><b>${day}</b><span>Criaturas derrotadas</span><b>${tk}</b><span>Golpes de misericórdia</span><b>${S.exec}</b><span>Esquivas perfeitas</span><b>${S.dodge}</b><span>Aparos</span><b>${S.parry}</b><span>Peixes</span><b>${S.fish}</b><span>Construções</span><b>${S.built}</b><span>Conchas ganhas / gastas</span><b>${S.earned} / ${S.spent}</b></div>`+
   (tk?`<p class="mut">Mais derrotados: ${top(S.kills,3).map(([k,v])=>`${EN[k]?EN[k].n:k} ${v}`).join(' · ')}</p>`:'')+(Object.keys(S.wk).length?`<p class="mut">Armas que mais usou: ${top(S.wk,3).map(([k,v])=>`${IT[k]?IT[k].n:'Punhos'} ${v}`).join(' · ')}</p>`:'')+(Object.keys(S.deaths).length?`<p class="mut">Desmaios: ${top(S.deaths,3).map(([k,v])=>`${EN[k]?EN[k].n:k==='fome'?'fome':k==='veneno'?'veneno':k} ${v}`).join(' · ')}</p>`:'')+
   `<p class="mut">Tempo em cada ilha: ${[1,4,2,3].filter(i=>S.isl[i]).map(i=>ISLB[i].n.replace('Ilha do ','').replace('Ilha dos ','')+' '+tm(S.isl[i])).join(' · ')||'—'}</p>`}}
 return''}
function bagAct(r){if(!r)return;const t=scr.tab;
 if(t===0){if(r.k==='eq'&&WP[r.id]){const it=bag.items.find(i=>i.id===r.id);if(it)equip(P.ws===2?'a2':'a1',it);else P.ws=eq.a2&&eq.a2.id===r.id?2:1;sfx('blip');toast(`Usando ${IT[curWeapon()].n}`);hudDirty=true}else if(r.k==='Comida e cura'){eat(r.id);hudDirty=true}else if(r.k==='Para colocar'){selId=r.id;hudDirty=true;closeScr();toast(`${IT[r.id].n} na mão. ${g('use')} coloca na sua frente.`)}else sfx('deny')}
 else if(t===1)doCraft(r)}
const SCR={
 bag:{title:()=>'Menu do sobrevivente',tabs:()=>['Mochila','Fabricar','Diário','Mapa'],rows:()=>scr.tab===3?[]:bagRows(),det:bagDet,map:()=>scr.tab===3,act:bagAct,
  alt(r){if(scr.tab===1&&r&&r.rc&&!IT[r.rc.id].tool){for(let i=0;i<4;i++){if(!hasNeed(r.rc.need))break;doCraft(r)}}},
  empty:'Sua mochila está vazia.',
  hint:()=>scr.tab===1?'Novas receitas aparecem jogando: materiais novos, moradores do porto e projetos escondidos em baús.':scr.tab===3?`${Math.round(explored.reduce((a,b)=>a+b,0)/explored.length*100)}% do mapa explorado`:'',
  foot:()=>scr.tab===1?`<span>${g('ok')} Fabricar</span><span>${g('alt')} Fabricar 5</span><span>${g('back')} Fechar</span>`:scr.tab===0?`<span>${g('ok')} Usar</span><span>${g('back')} Fechar</span>`:`<span>${g('back')} Fechar</span>`},
 pause:{title:()=>'Pausa',noWallet:1,rows:()=>[{g:'cont',h:'<span class="n">Continuar</span>'},{g:'opts',h:'<span class="n">Opções</span>'},{g:'help',h:'<span class="n">Controles</span>'},{g:'save',h:`<span class="n">Salvar agora</span><span class="rt mut">espaço ${slot}</span>`},{g:'exp',h:'<span class="n">Exportar save</span><span class="rt mut">para colar na conversa</span>'},{g:'quit',h:'<span class="n">Salvar e voltar ao título</span>'}],
  act(r){if(!r)return;if(r.g==='cont')closeScr();else if(r.g==='opts')openScr('opts',{from:scr.from});else if(r.g==='help'){closeScr();openHelp()}else if(r.g==='save'){save();toast('Jogo salvo')}else if(r.g==='exp')exportSave();else if(r.g==='quit'){save();closeScr();toTitle()}},
  foot:()=>`<span>${g('ok')} Escolher</span><span>${g('back')} Voltar ao jogo</span>`},
 opts:{title:()=>'Opções',noWallet:1,parent:'pause',
  rows(){const o=OPT.map(([k,n])=>({opt:k,cat:'Som e jogo',h:`<span class="n">${n}</span><span class="rt">${typeof settings[k]==='number'?'◀ '+'■'.repeat(Math.round(settings[k]*10))+'□'.repeat(10-Math.round(settings[k]*10))+' ▶':settings[k]?'Ligado':'Desligado'}</span>`}));
   for(const[a,n]of RMAP)o.push({rm:a,cat:'Botões do controle',h:`<span class="n">${n}</span><span class="rt">${scr.wait===a?'<i class="ok">Aperte um botão...</i>':chip(BTN[settings.pad[a]])}</span>`});o.push({reset:1,cat:'Botões do controle',h:'<span class="n">Restaurar botões padrão</span>'});return o},
  act(r){if(!r)return;if(r.opt){const v=settings[r.opt];if(typeof v==='boolean')settings[r.opt]=!v;saveSettings();applyVol()}else if(r.rm){if(lastInput!=='pad'){toast('Conecte o controle para trocar os botões');return}scr.wait=r.rm}else if(r.reset){settings.pad=Object.assign({},DEFPAD);saveSettings();toast('Botões restaurados')}},
  lr(r,d){if(r&&r.opt&&typeof settings[r.opt]==='number'){settings[r.opt]=clamp(Math.round((settings[r.opt]+d*.1)*10)/10,0,1);saveSettings();applyVol();sfx('blip');return true}return false},
  hint:()=>'Start (pausa), os direcionais e o A/B dos menus são fixos.',foot:()=>`<span>${g('ok')} Mudar</span><span>${g('back')} Voltar</span>`},
 shop:{title:()=>SHOPS[scr.shop].n,tabs:()=>SHOPS[scr.shop].sell?['Comprar','Vender']:['Comprar'],
  rows(){const S_=SHOPS[scr.shop];if(scr.tab===0)return S_.buy.filter(([id,,,pjr])=>!(id.startsWith('proj:')&&known[id.slice(5)])&&!(id.startsWith('up:')&&flags[id.slice(3)])&&!(pjr&&!pjDone(pjr))&&!(id.startsWith('up:')&&UPG[id.slice(3)].req&&!flags[UPG[id.slice(3)].req])).map(([id,pr,q])=>{const nm=id.startsWith('proj:')?'Projeto: '+IT[id.slice(5)].n:id.startsWith('up:')?UPG[id.slice(3)].n:IT[id].n,has=IT[id]&&IT[id].tool&&tools[id];return{id,pr,q:q||1,nm,dis:coins<pr||has,h:`${ic(id)}<span class="n">${nm}${q?' ×'+q:''}</span><span class="rt"><i class="${coins>=pr?'ok':'no'}">${pr}</i> ${ic('concha')}</span>`}});
   const ok=id=>IT[id].v&&!IT[id].tool&&(inv[id]||0)>0&&(S_.sell==='all'||(S_.sell==='fish'&&IT[id].fish)||(S_.sell==='market'&&IT[id].fish)||(S_.sell==='food'&&IT[id].eat));return Object.keys(IT).filter(ok).map(id=>{const pr=sellPrice(scr.shop,id);return{id,pr,sell:1,nm:IT[id].n,h:`${ic(id)}<span class="n">${IT[id].n}${scr.shop==='cida'&&mktHot().includes(id)?' <i class="ok">peixe do dia</i>':''}</span><span class="rt">×${inv[id]} · <i class="ok">${pr}</i> ${ic('concha')}</span>`}})},
  det(r){const id=r.id,base=id.startsWith('proj:')?id.slice(5):id.startsWith('up:')?null:id;let x=`<div class="dh">${icb(id)}<div><h3>${r.nm}</h3><p class="sub">${r.sell?'Você tem '+inv[id]:'Preço: '+r.pr+' conchas'}</p></div></div>`;
   if(id.startsWith('proj:'))x+=`<p>Ensina a receita de <b>${IT[base].n}</b>.</p><p class="mut">${itemDesc(base)}</p>`;else if(id.startsWith('up:'))x+=`<p>${UPG[id.slice(3)].d}</p>`;else x+=`<p>${itemDesc(id)}</p>`;return x},
  act(r){shopDo(r,1)},alt(r){shopDo(r,r&&r.sell?999:5)},empty:'Nada para vender por aqui.',
  foot:()=>scr.tab===0?`<span>${g('ok')} Comprar 1</span><span>${g('alt')} Comprar 5</span><span>${g('back')} Sair</span>`:`<span>${g('ok')} Vender 1</span><span>${g('alt')} Vender todos</span><span>${g('back')} Sair</span>`},
 forge:{title:()=>'Forja da Rute',rows(){return[eq.a1,eq.a2].filter(i=>i&&WP[i.id]).map(it=>{const w=it.id,l=it.d.sh||0,c=FORGE[l];return{w,it,c,dis:!c||coins<c[0]||(inv.ferro||0)<c[1],h:`${ic(w)}<span class="n">${IT[w].n}${l?' +'+l:''}</span><span class="rt">${c?`<i class="${coins>=c[0]?'ok':'no'}">${c[0]}</i> ${ic('concha')}`:'<i class="ok">máx.</i>'}</span>`}})},
  det(r){const w=r.w,l=r.it.d.sh||0,c=r.c;return`<div class="dh">${icb(w)}<div><h3>${IT[w].n}${l?' +'+l:''}</h3><p class="sub">Nível ${wtier(w)} · dano ${Math.round(WP[w].dmg*(1+.12*l))}</p></div></div>`+(c?`<p>Afiar para +${l+1}: dano ${Math.round(WP[w].dmg*(1+.12*(l+1)))}${l+1===3?' e a arma passa a valer <b>um nível acima</b>':''}.</p><div class="needs"><div class="nl ${coins>=c[0]?'ok':'no'}">${ic('concha')}<span>Conchas</span><b>${coins}/${c[0]}</b></div>${c[1]?`<div class="nl ${(inv.ferro||0)>=c[1]?'ok':'no'}">${ic('ferro')}<span>Ferro</span><b>${inv.ferro||0}/${c[1]}</b></div>`:''}</div>`:'<p>Afiação máxima.</p>')},
  act(r){if(!r||!r.c||coins<r.c[0]||(inv.ferro||0)<r.c[1]){sfx('deny');return}spend(r.c[0]);inv.ferro=(inv.ferro||0)-r.c[1];r.it.d.sh=(r.it.d.sh||0)+1;sfx('clank');sfx('craft');toast(`${IT[r.w].n} afiada para +${r.it.d.sh}`);hudDirty=true;save()},empty:'Equipe uma arma (Arma 1 ou Arma 2) para afiar.',
  foot:()=>`<span>${g('ok')} Afiar</span><span>${g('back')} Sair</span>`},
 board:{title:()=>'Quadro de contratos',rows(){return contracts.map((c,i)=>{const p=cprog(c),done=p>=c.n&&!c.claimed;return{i,c,done,dis:c.claimed,h:`${c.k==='caca'?ic('espada'):c.k==='entrega'||c.k==='pesca'?ic(c.id):ic('fragmento')}<span class="n">${ctext(c)}</span><span class="rt">${c.claimed?'<i class="ok">feito</i>':done?'<i class="ok">pronto</i>':p+'/'+c.n}</span>`}})},
  det(r){const c=r.c;return`<h3>${ctext(c)}</h3><p>Recompensa: ${ic('concha')} ${c.rw} conchas</p><p class="mut">${c.claimed?'Concluído. Um novo contrato chega amanhã.':r.done?'Pronto para entregar.':'Progresso '+cprog(c)+' de '+c.n+'. '+(c.k==='entrega'?'Entregas usam o que está na sua bolsa.':'Caça e pesca contam a partir de agora.')}</p>`},
  act(r){if(!r||!r.done){sfx('deny');return}if(r.c.k==='entrega')inv[r.c.id]-=r.c.n;earn(r.c.rw);r.c.claimed=true;sfx('coin');sfx('level');toast(`Contrato concluído: +${r.c.rw} conchas`);hudDirty=true;save()},
  foot:()=>`<span>${g('ok')} Receber</span><span>${g('back')} Sair</span>`},
 cook:{title:()=>'Cozinhar',rows(){return COOK.filter(R=>knownC[R.id]).map(R=>({rc:R,dis:!hasNeed(R.need),h:`${ic(R.id)}<span class="n">${IT[R.id].n}</span><span class="rt">${hasNeed(R.need)?'<i class="ok">pronto</i>':'<i class="no">falta</i>'}</span>`}))},
  det(r){const R=r.rc;return`<div class="dh">${icb(R.id)}<div><h3>${IT[R.id].n}</h3><p class="sub">${inv[R.id]?'Você tem '+inv[R.id]:''}</p></div></div><p>${R.d}</p><div class="needs">${needL(R.need)}</div>`},
  act(r){cookDo(r,1)},alt(r){cookDo(r,5)},hint:()=>`Culinária nível ${sk('culinaria')}. A Dona Nena, no porto, ensina mais receitas.`,foot:()=>`<span>${g('ok')} Cozinhar 1</span><span>${g('alt')} Cozinhar 5</span><span>${g('back')} Sair</span>`},
 chest:{title:()=>'Baú',noWallet:1,tabs:()=>['Guardar','Retirar'],
  rows(){const g=contGrid(scr.node),st={};for(const i of g.items)st[i.id]=(st[i.id]||0)+i.n;if(scr.tab===0)return Object.keys(IT).filter(id=>(inv[id]||0)>0&&!IT[id].tool&&id!=='fragmento').map(id=>({id,h:`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">×${inv[id]}${st[id]?' · no baú '+st[id]:''}</span>`}));return Object.keys(st).filter(id=>st[id]>0).map(id=>({id,h:`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">×${st[id]}</span>`}))},
  act(r){chestMove(r,1)},alt(r){chestMove(r,999)},empty:'Vazio.',foot:()=>`<span>${g('ok')} Mover 1</span><span>${g('alt')} Mover todos</span><span>${g('back')} Fechar</span>`},
 travel:{title:()=>'Viajar para...',noWallet:1,rows(){return travelDests().map(d=>({d,h:`${ic(d.ic)}<span class="n">${d.n}</span>`}))},
  act(r){if(!r)return;closeScr();travelTo(r.d)},empty:'Você ainda não tem outro lugar para onde viajar. Monte acampamentos nas ilhas.',
  hint:()=>'A viagem leva cerca de uma hora e meia. Sua jangada vai junto.',foot:()=>`<span>${g('ok')} Viajar</span><span>${g('back')} Voltar</span>`},
 slots:{title:()=>scr.mode==='new'?'Novo jogo: escolha um espaço':'Jogos salvos',noWallet:1,rows(){return[1,2,3].map(i=>{const d=readSlot(i);return{i,d,cls:'tall',h:`<span class="lv">${i}</span><span class="n"><b>${d?`Dia ${d.day} · ${d.isl&&ISLB[d.isl]?ISLB[d.isl].n:'No mar'}`:'Espaço vazio'}</b><br><small>${d?`${Math.floor((d.pt||0)/60)} min de jogo · ${d.coins||0} conchas · ${Object.keys(d.flags||{}).filter(k=>/^boss\d$/.test(k)).length}/5 chefes${(d.v||0)<5?' · <b style="color:var(--coral)">mundo antigo (v0.4)</b>':''}`:'Comece uma nova aventura aqui'}${scr.confirm===i?' · <b style="color:var(--coral)">aperte de novo para confirmar</b>':''}</small></span>`}})},
  act(r){if(!r)return;if(scr.mode==='new'){if(r.d&&scr.confirm!==r.i){scr.confirm=r.i;sfx('deny');return}closeScr();newGame(r.i)}else{if(!r.d){closeScr();newGame(r.i)}else{closeScr();loadGame(r.d,r.i)}}},
  alt(r){if(!r||!r.d)return;if(scr.confirm!==-r.i){scr.confirm=-r.i;toast('Aperte de novo para apagar este save');return}try{localStorage.removeItem(SKEY(r.i))}catch(e){}scr.confirm=0;sfx('die');titleNote()},
  foot:()=>`<span>${g('ok')} ${scr.mode==='new'?'Começar':'Carregar'}</span>${scr.mode==='new'?'':`<span>${g('alt')} Apagar</span>`}<span>${g('back')} Voltar</span>`}};
function chestMove(r,n){if(!r)return;const g=contGrid(scr.node);if(scr.tab===0){const q=Math.min(n,inv[r.id]||0);if(!q)return;const l=gAdd(g,r.id,q);gRemove(bag,r.id,q-l);if(l)toast('Não cabe no baú')}else{const q=gRemove(g,r.id,n);if(!q)return;const l=gAdd(bag,r.id,q);if(l){gAdd(g,r.id,l);toast('Não cabe na mochila')}}sfx('pick');hudDirty=true;save()}
function travelDests(){const out=[],far=(x,y)=>hyp(x-P.x,y-P.y)>120;if(VIL&&flags.metIara&&far(VIL.x,VIL.y+30))out.push({n:'Porto Remendo',x:VIL.x,y:VIL.y+30,ic:'concha'});
 for(const f of furn){if(f.type==='cama'&&far(f.x,f.y))out.push({n:'Sua cama · '+(ISLB[islAt(f.x,f.y)]||{n:'?'}).n,x:f.x,y:f.y+14,ic:'cama'});if(f.type==='acamp'&&far(f.x,f.y))out.push({n:'Acampamento · '+(ISLB[islAt(f.x,f.y)]||{n:'?'}).n,x:f.x,y:f.y+16,ic:'acamp'})}return out}
function shopDo(r,n){if(!r)return;if(r.sell){const q=Math.min(n,inv[r.id]||0);if(q<=0){sfx('deny');return}inv[r.id]-=q;earn(q*r.pr);sfx('coin');ftext(P.x,P.y-24,`+${q*r.pr} conchas`,'#f6e6d4',8)}
 else{const id=r.id;if(coins<r.pr){sfx('deny');return}
  if(id.startsWith('proj:')){spend(r.pr);learn([id.slice(5)],'Projeto comprado');sfx('coin');drawScr();hudDirty=true;return}
  if(id.startsWith('up:')){spend(r.pr);flags[id.slice(3)]=1;toast(UPG[id.slice(3)].n+': '+UPG[id.slice(3)].d);sfx('craft');hudDirty=true;save();return}
  if(IT[id].tool){if(tools[id]){sfx('deny');return}spend(r.pr);tools[id]=true;const tip=TIPS[id];if(tip&&!flags['tip'+id]){flags['tip'+id]=1;setTimeout(()=>toast(tip),300)}}
  else{const k=Math.min(n,Math.floor(coins/r.pr));spend(k*r.pr);give(id,k*r.q,true);if(IT[id].eat||IT[id].place)selId=id}sfx('coin')}hudDirty=true}
function cookDo(r,n){if(!r)return;let made=0;for(let i=0;i<n;i++){if(!hasNeed(r.rc.need))break;takeNeed(r.rc.need);const q=sk('culinaria')>=10?2:1;{const l=bagAdd(r.rc.id,q);if(l)dropFull(r.rc.id,l)}made+=q;xp('culinaria',6)}if(!made){sfx('deny');return}
 const first=!flags.cooked;flags.cooked=true;if(stats)stats.cook+=made;selId=r.rc.id;sfx('craft');burst(P.x,P.y-10,'#ffb340',10,40,1);toast(`Você cozinhou ${made}× ${IT[r.rc.id].n}`);if(first)setTimeout(()=>learnEv('cooked','De barriga cheia, dá pra pensar num lugar pra dormir.'),900);hudDirty=true;save()}

/* ===== diálogo ===== */
let dlg=null;
function dialog(t,txt,ch){dlg={ch:ch||[{t:'Continuar'}],i:0};$('dtitle').textContent=t;showPortrait(t);$('dtext').innerHTML=txt;renderDlg();$('dialog').hidden=false;$('ui').hidden=true;state='dialog'}
function renderDlg(){$('dchoices').innerHTML=dlg.ch.map((c,i)=>`<button class="choice${i===dlg.i?' on':''}" data-i="${i}">${c.t}</button>`).join('');$('dfoot').innerHTML=`${g('ok')} Escolher`}
function pickDlg(i){const c=dlg&&dlg.ch[i];$('dialog').hidden=true;state='play';dlg=null;buf={};if(c&&c.f)c.f()}
$('dchoices').addEventListener('click',e=>{const b=e.target.closest('.choice');if(b&&dlg)pickDlg(+b.dataset.i)});

/* ===== mapa e ajuda ===== */
let helpFrom='play';
function openHelp(){helpFrom=state;state='help';const rows=[['Andar','move',0],['Atacar · segure para golpe giratório','atk',1],['Atirar · mire no analógico direito','shoot',1],['Bloquear · no tempo certo vira aparo','block',1],['Esquivar / rolar','roll',1],['Travar mira · troque de alvo no analógico direito','lock',1],['Trocar de arma','wswap',1],['Interagir · colher · pescar · embarcar','act',1],['Comer ou colocar item','use',1],['Trocar item','prev',0],['Recolher móvel, parede ou jangada','grab',1],['Modo construção','build',0],['Menu do sobrevivente (mochila, fabricar, diário, mapa)','bag',1],['Mapa direto','map',0],['Pausa e opções','pause',0]];
 $('ctl').innerHTML='<span class="h">Ação</span><span class="h">Controle</span><span class="h">Teclado</span>'+rows.map(([n,a,r])=>`<span>${n}</span><span>${a==='map'?chip(BTN[settings.pad.bag])+' → Mapa':chip(r?BTN[settings.pad[a]]:PADF[a])}${a==='prev'?chip('▶'):''}</span><span><b class="k">${KBN[a]}</b>${a==='prev'?'<b class="k">R</b>':''}</span>`).join('')+'<span style="grid-column:1/-1;color:var(--mute);font-size:13px;margin-top:6px">Combate: inimigos se revezam no ataque. Só apertar ataque faz eles defenderem e devolverem o golpe. Esquive no instante do golpe para uma esquiva perfeita (o próximo golpe vira contra-ataque) ou bloqueie no instante certo para aparar. Golpes, aparos e contra-ataques enchem a <b>postura</b> do inimigo: quando ela quebra, ataque para um golpe de misericórdia. Armas abaixo do nível da ilha batem fraco.<br>Pesca: espere a boia afundar, aperte interagir, segure para puxar e solte quando o peixe der um tranco. Água borbulhando é cardume.</span>';
 $('hfoot').innerHTML=`${g('ok')} Fechar`;$('help').hidden=false}
function closeHelp(){$('help').hidden=true;state=helpFrom==='help'?'play':helpFrom;buf={}}
$('help').addEventListener('click',closeHelp);$('dead').addEventListener('click',()=>{if(state==='dead')respawn()});

/* ===== mirante ===== */
function startContemplate(n){contemplate={n,t:0,cx:n.x+Math.cos(n.ang||0)*80,cy:n.y+Math.sin(n.ang||0)*60};state='contemplate';$('lbox').classList.add('on');$('hud').classList.add('dim');areaTitle(n.isl==='farol'?'Farol':'Mirante',MIRANTE[n.isl]||'');sfx('bell');if(IT['pintura'+n.isl]&&!flags['pint'+n.isl]){flags['pint'+n.isl]=1;setTimeout(()=>{give('pintura'+n.isl,1,true);toast(`Você pintou a vista: <b>${IT['pintura'+n.isl].n}</b>. Pendure em casa.`)},2600)}
 if(n.lastDay!==day){n.lastDay=day;buffs.inspirado=BUFF.inspirado.t;setTimeout(()=>toast(`<b style="color:${BUFF.inspirado.c}">Inspirado</b>: +15% de experiência por 5 minutos`),1600)}}
function endContemplate(){contemplate=null;state='play';$('lbox').classList.remove('on');$('hud').classList.remove('dim');buf={}}

/* ===== salvar e carregar ===== */
const SKEY=i=>'ilheu-v3-slot'+i;
function encExp(){let s='';for(let i=0;i<explored.length;i+=8){let b=0;for(let k=0;k<8;k++)if(explored[i+k])b|=1<<k;s+=String.fromCharCode(b)}return btoa(s)}
function decExp(str){try{const s=atob(str),mc=mapCv.getContext('2d');for(let i=0;i<s.length;i++){const b=s.charCodeAt(i);if(!b)continue;for(let k=0;k<8;k++){const j=i*8+k;if(b&(1<<k)&&j<explored.length){explored[j]=1;paintTile(mc,j%W,Math.floor(j/W))}}}}catch(e){}}
function saveData(){const fl=[];for(let i=0;i<floorG.length;i++)if(floorG[i])fl.push(i);
 return Object.assign(saveBag(),{v:6,seed,dayT,day,T,pt:playTime,p:{x:P.x,y:P.y,hp:P.hp,fome:P.fome,ws:P.ws,boat:P.boat},flags,coins,skills,buffs,contracts,opened,readN,spawn:spawnPoint,raft,weather:{from:weather.from,to:weather.to},
  known,knownC,newRec,stats,furn:furn.map(f=>[f.type,f.tx,f.ty,FX(f)]),floors:fl,animals:animals.map(a=>[a.x,a.y,a.hx,a.hy]),exp:encExp(),isl:islAt(P.x,P.y),at:Date.now()})}
function save(){if(!P||state==='title')return;try{localStorage.setItem(SKEY(slot),JSON.stringify(saveData()));localStorage.setItem('ilheu-v3-last',String(slot))}catch(e){}}
function exportSave(){save();let txt='';try{txt=localStorage.getItem(SKEY(slot))||JSON.stringify(saveData())}catch(e){txt=JSON.stringify(saveData())}
 let ok=false;try{const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(e){}
 if(ok){toast('Save copiado! Agora é só colar na conversa.');sfx('craft');return}
 try{if(navigator.clipboard){navigator.clipboard.writeText(txt).then(()=>{toast('Save copiado! Agora é só colar na conversa.');sfx('craft')}).catch(()=>showSaveText(txt));return}}catch(e){}showSaveText(txt)}
function showSaveText(txt){closeScr();dialog('Exportar save','Não deu para copiar sozinho. Clique no texto abaixo, aperte <b class="k">Ctrl+A</b> e depois <b class="k">Ctrl+C</b>, e cole na conversa.<textarea id="saveTxt" readonly>'+txt.replace(/</g,'&lt;')+'</textarea>');setTimeout(()=>{const t=$('saveTxt');if(t){t.focus();t.select()}},50)}
function readSlot(i){try{const s=localStorage.getItem(SKEY(i));return s?JSON.parse(s):null}catch(e){return null}}
function lastSlot(){try{const i=+localStorage.getItem('ilheu-v3-last'),d=i&&readSlot(i);return d&&(d.v||0)>=5?i:0}catch(e){return 0}}
function resetRun(){enemies=[];items=[];projs=[];parts=[];texts=[];slashes=[];puddles=[];critters=[];schools=[];shaking.clear();contemplate=null;activeBoss=null;for(const k in hc)delete hc[k];buf={}}
function begin(){resetRun();bossBar(null);for(const id of['dialog','ui','dead','help'])$(id).hidden=true;$('title').hidden=true;$('hud').hidden=false;state='play';cam.x=P.x;cam.y=P.y;cam.z=1;hudDirty=true;MU.want='verde'}
function startWorld(){for(const gr of GROUPS){gr.members=[];spawnGroup(gr)}spawnBosses();spawnDummy();initNPCs();calcComfort(true)}
function newGame(i){unlock();slot=i||1;seed=(Math.random()*1e9)|0;genWorld(seed);resetBag();flags={};furn=[];raft=null;coins=0;skills={};wlvl={};buffs={};contracts=[];opened={};readN={};animals=[];day=1;dayT=.06;T=0;playTime=0;lastHour=-1;weather.rain=0;rollWeather();
 known={};knownC={};newRec={};stats=mkStats();for(const id of START_KNOWN)known[id]=1;for(const id of START_COOK)knownC[id]=1;
 P=mkPlayer(startPt.x,startPt.y);spawnPoint={x:P.x,y:P.y};begin();startWorld();explore();save();
 dialog('Ilhéu',`Você acorda na areia, ao lado dos destroços do hidroavião. A cabeça lateja e o rádio não responde.<br><br>Vá com calma: a praia é segura, e a ilha fica mais perigosa conforme a trilha entra no interior. Novas receitas aparecem conforme você joga.<br><br>${lastInput==='pad'?`Menu do sobrevivente no ${chip(BTN[settings.pad.bag])}, pausa no ${chip('Start')}.`:'Menu do sobrevivente no <b class="k">Tab</b>, mapa no <b class="k">M</b>, pausa no <b class="k">Esc</b>.'}`)}
function loadGame(d,i){if((d.v||0)<5){oldSave(d,i);return}const mig=d.v<6;if(mig)d=migrate5to6(d);unlock();slot=i;seed=d.seed;genWorld(seed);resetBag();flags=d.flags||{};coins=d.coins||0;skills=d.skills||{};wlvl={};buffs=d.buffs||{};contracts=d.contracts||[];opened=d.opened||{};readN=d.readN||{};
 furn=[];raft=d.raft||null;day=d.day||1;dayT=d.dayT||0;T=d.T||0;playTime=d.pt||0;lastHour=-1;weather.from=d.weather?d.weather.from:-1;weather.to=d.weather?d.weather.to:-1;weather.rain=0;
 known=d.known||{};knownC=d.knownC||{};newRec=d.newRec||{};stats=Object.assign(mkStats(),d.stats||{});
 if(!d.v||d.v<4){for(const R of RC)known[R.id]=1;for(const c of COOK)knownC[c.id]=1;newRec={};if(flags.boss1){flags.iara2=1}if(flags.boss2||inv.ferro||tools.espadaferro||tools.lancaferro)flags.ruteT2=1;if(flags.boss3||tools.martelo)flags.ruteT3=1;flags.metNena=1;flags.metTiao=1;flags.wreck=1;for(const k of['pedra','couro','casco','ferro','osso','pedralua','fibra','madeira'])if(inv[k])flags['got_'+k]=1}
 known.jangada=1;
 P=mkPlayer(d.p.x,d.p.y);P.fome=d.p.fome;P.ws=d.p.ws===2?2:1;P.boat=!!(d.p.boat&&raft);spawnPoint=d.spawn||{x:startPt.x,y:startPt.y};
 for(const[t,x,y,ex]of d.furn||[])placeFurn(t,x,y,ex||FURNX(t));for(const k of d.floors||[])floorG[k]=1;animals=(d.animals||[]).map(([x,y,hx,hy])=>({type:'galinha',x,y,hx,hy,r:3,t:0,st:'walk',vx:0,vy:0,f:1}));
 for(const n of nodes)if(n.type==='bau'&&opened[key(n)])n.open=true;loadBag(d);if(d.exp)decExp(d.exp);
 begin();startWorld();P.hp=Math.min(d.p.hp,P.maxHp);P.isl=islAt(P.x,P.y);applyStats();toast(mig?`Bem-vindo à v0.7! Suas coisas foram para a mochila${dockPages.length?' e o que não coube está no <b>Baú do cais</b>, no Porto Remendo':''}.`:`Dia ${day}. Bem-vindo de volta.`)}
function toTitle(){state='title';$('hud').hidden=true;$('title').hidden=false;P=null;resetRun();npcs=[];animals=[];bossBar(null);genWorld(12345);titleNote();MU.want='titulo'}
let tFocus=0;
function titleBtns(){return['bCont','bSlots','bNew','bHelp','bImp'].map($).filter(b=>!b.hidden)}
function titleNote(){const ls=lastSlot();$('bCont').hidden=!ls;$('bSlots').hidden=![1,2,3].some(i=>readSlot(i));
 $('tnote').innerHTML=(getPad()?'Controle detectado.':'Feito para controle (Xbox ou PlayStation): conecte e aperte um botão. Teclado também funciona.')+'<br>Clique na tela uma vez para ativar o som.';tFocus=0;focusTitle()}
function focusTitle(){const bs=titleBtns();bs.forEach((b,i)=>b.classList.toggle('focus',i===tFocus))}
$('bCont').onclick=()=>{const i=lastSlot();if(i)loadGame(readSlot(i),i)};$('bSlots').onclick=()=>openScr('slots',{mode:'load'});$('bNew').onclick=()=>openScr('slots',{mode:'new'});$('bHelp').onclick=()=>{lastInput=getPad()?'pad':'kb';openHelp()};
