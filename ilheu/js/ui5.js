'use strict';
/* ===== Ilhéu v0.5 · telas novas: caderno de pesca, projetos, museu, barco ===== */
const sil=id=>`<img class="sil" src="${IMG[id]}" alt="">`;
const FCAT=['Mar perto da costa','Lagoas','Brejo','Mar da Ilha dos Ossos','Recife e poças de maré','Águas quentes das Cinzas','Mar aberto (da jangada)','Lendários'];
function fishWhen(f){const t=f.night?'só de noite':f.day?'só de dia':f.hr?`entre ${f.hr[0]}h e ${Math.floor(f.hr[1])}h`:'a qualquer hora';return t+(f.rain?(f.leg?', com chuva':', mais com chuva'):'')}
function fishRows(){const fc=flags.fc||{},rec=flags.rec||{},rm=flags.rum||{};
 return FISHL.map(id=>{const f=FISH[id],got=fc[id]||rec[id],cat=f.leg?'Lendários':ENVN[f.env[0]];
  return{fish:id,cat,got,h:got?`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">${rec[id]?rec[id]+' cm':''}${fc[id]?' · ×'+fc[id]:''}</span>`:`${sil(id)}<span class="n mut">???</span><span class="rt mut">${f.leg&&rm[id]?'boato ouvido':''}</span>`}}).sort((a,b)=>FCAT.indexOf(a.cat)-FCAT.indexOf(b.cat))}
function fishDet(r){const id=r.fish,f=FISH[id],rec=(flags.rec||{})[id],n=(flags.fc||{})[id]||0,rm=(flags.rum||{})[id];
 if(!r.got&&f.leg&&!rm)return`<div class="dh">${sil(id).replace('class="sil"','class="sil big"')}<div><h3>???</h3><p class="sub">Peixe lendário</p></div></div><p>Dizem que existe. Ouça os boatos na taverna da Dona Nena.</p>`;
 const head=r.got?`<div class="dh">${icb(id)}<div><h3>${IT[id].n}</h3><p class="sub">${f.leg?'<b style="color:var(--gold)">Lendário</b>':f.rare?'Raro':'Comum'} · vale ${IT[id].v} conchas</p></div></div>`:`<div class="dh">${sil(id).replace('class="sil"','class="sil big"')}<div><h3>???</h3><p class="sub">Ainda não pescado</p></div></div>`;
 return head+`<p><b>Onde:</b> ${f.env.map(e=>ENVN[e]).join(', ')}.<br><b>Quando:</b> ${fishWhen(f)}.</p>`+(r.got?`<p><b>Briga:</b> ${BEHN[f.b||'calm']}.</p><p class="mut">Pescados: ${n}${rec?' · recorde '+rec+' cm':''}</p>`:'<p class="mut">Pesque um para descobrir como ele briga.</p>')}
const _bag=SCR.bag;
SCR.bag=Object.assign({},_bag,{tabs:()=>['Mochila','Fabricar','Diário','Mapa','Pesca'],rows:()=>scr.tab===4?fishRows():_bag.rows(),det:r=>scr.tab===4?fishDet(r):_bag.det(r),
 act:r=>{if(scr.tab!==4)_bag.act(r)},alt:r=>{if(scr.tab!==4&&_bag.alt)_bag.alt(r)},
 hint:()=>{if(scr.tab!==4)return _bag.hint();const fc=flags.fc||{},n=FISHL.filter(id=>fc[id]||(flags.rec||{})[id]).length;return`Caderno de pesca: ${n} de ${FISHL.length} espécies · ${flags.legN||0} de 5 lendários`},
 foot:()=>scr.tab===4?`<span>${g('back')} Fechar</span>`:_bag.foot()});
const _board=SCR.board;
SCR.board=Object.assign({},_board,{title:()=>scr.tab===1?'Projetos da vila':'Quadro da praça',tabs:()=>['Contratos','Projetos da vila'],
 rows(){if(scr.tab!==1)return _board.rows();return PJ.map(p=>{const dn=pjDone(p.id),pr=pjProg(p);return{p,dn,h:`${ic('projeto')}<span class="n">${p.n}</span><span class="rt">${dn?'<i class="ok">pronto</i>':Math.round(pr*100)+'%'}</span>`}})},
 det(r){if(!r.p)return _board.det(r);const p=r.p;let x=`<h3>${p.n}</h3><p>${p.d}</p>`;if(r.dn)return x+'<p class="mut">Projeto concluído. Obrigado, vizinho.</p>';
  x+='<div class="needs">'+Object.keys(p.need).map(k=>{const got=pjGot(p,k),nd=p.need[k],ok=got>=nd;return`<div class="nl ${ok?'ok':(inv[k]||0)>0?'':'no'}">${ic(k)}<span>${IT[k].n}${!ok&&inv[k]?` <i class="mut">(você tem ${inv[k]})</i>`:''}</span><b>${got}/${nd}</b></div>`}).join('')+'</div>';return x+'<p class="mut">Doe aos poucos: o que você entregar fica guardado no projeto.</p>'},
 act(r){if(r&&r.p){pjDonate(r.p);if(state==='scr')drawScr();return}_board.act(r)},
 foot:()=>scr.tab===1?`<span>${g('ok')} Doar o que tenho</span><span>${g('back')} Sair</span>`:_board.foot()});
SCR.museum={title:()=>'Museu-aquário da Dona Clara',tabs:()=>['Doar','Acervo'],
 rows(){const m=flags.mus||{},all=FISHL.concat(MUSM);if(scr.tab===0)return all.filter(id=>!m[id]&&inv[id]>0).map(id=>({id,h:`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt">×${inv[id]}</span>`}));
  return all.map(id=>({id,cat:IT[id].fish?'Peixes':'Achados',h:m[id]?`${ic(id)}<span class="n">${IT[id].n}</span><span class="rt"><i class="ok">no acervo</i></span>`:`${sil(id)}<span class="n mut">???</span>`}))},
 det(r){const m=flags.mus||{},n=Object.keys(m).length,nx=MUSR.find(x=>x[0]>n),known_=m[r.id]||scr.tab===0;return(known_?`<div class="dh">${icb(r.id)}<div><h3>${IT[r.id].n}</h3><p class="sub">${m[r.id]?'No acervo':'Ainda não doado'}</p></div></div>`:'<h3>???</h3><p class="mut">Ainda falta no acervo.</p>')+`<p>Acervo: <b>${n}</b> de ${FISHL.length+MUSM.length} peças.</p>`+(nx?`<p class="mut">Próximo prêmio com ${nx[0]} peças: ${nx[1]}.</p>`:'<p class="mut">Todos os prêmios recebidos.</p>')},
 act(r){if(scr.tab===0&&r){musDonate(r.id);if(state==='scr')drawScr()}},empty:'Nada novo para doar agora. Peixes e achados diferentes aparecem pescando e explorando.',
 foot:()=>scr.tab===0?`<span>${g('ok')} Doar</span><span>${g('back')} Sair</span>`:`<span>${g('back')} Sair</span>`};
SCR.ferry={title:()=>'Barco do Nico',rows(){return ferryDests().map(d=>({d,dis:coins<15,h:`${ic(d.ic)}<span class="n">${d.n}</span><span class="rt"><i class="${coins>=15?'ok':'no'}">15</i> ${ic('concha')}</span>`}))},
 act(r){if(!r)return;if(coins<15){sfx('deny');return}spend(15);closeScr();travelTo(r.d)},empty:'Você ainda não conhece outras ilhas.',hint:()=>'Sua jangada vai rebocada até lá.',foot:()=>`<span>${g('ok')} Viajar</span><span>${g('back')} Voltar</span>`};
const MATS=['madeira','pedra','fibra','couro','casco','ferro','osso','pedralua','nacar','obsidiana','camarao','minhoca','sem_milho','sem_abobora','sem_mandioca'];
const _chest=SCR.chest;
SCR.chest=Object.assign({},_chest,{title:()=>scr.node&&scr.node.type==='baugrande'?'Baú grande':'Baú',
 rows(){const r=_chest.rows();if(scr.node.type==='baugrande'&&scr.tab===0&&MATS.some(k=>inv[k]>0))r.unshift({all:1,h:`${ic('baugrande')}<span class="n"><b>Guardar todos os materiais</b></span>`});return r},
 act(r){if(r&&r.all){const st=scr.node.store||(scr.node.store={});let n=0;for(const k of MATS)if(inv[k]>0){st[k]=(st[k]||0)+inv[k];n+=inv[k];inv[k]=0}sfx('pick');toast(`${n} materiais guardados`);hudDirty=true;save();drawScr();return}_chest.act(r)},
 alt(r){if(r&&r.all)return SCR.chest.act(r);_chest.alt(r)}});
function oldSave(d,i){toast('Esse save é da v0.4. A v0.5 tem um mapa novo e maior, então ele não continua. Comece um jogo novo: o save antigo fica guardado no espaço dele.');openScr('slots',{mode:'new'})}
SCR.slots.hint=()=>[1,2,3].some(i=>{const d=readSlot(i);return d&&(d.v||0)<5})?'Saves da v0.4 são de um mapa antigo e não continuam na v0.5. Comece um jogo novo: o save antigo fica guardado até você usar o espaço.':'';
/* ===== v0.6 · mapa com zoom, bênçãos ===== */
let mapV={z:1,cx:W/2,cy:H/2};
function drawMapInto(c){const k=3;if(c.width!==W*k){c.width=W*k;c.height=H*k}const z=mapV.z,vw=W/z,vh=H/z;mapV.cx=clamp(mapV.cx,vw/2,W-vw/2);mapV.cy=clamp(mapV.cy,vh/2,H-vh/2);const sx=mapV.cx-vw/2,sy=mapV.cy-vh/2,kk=k*z;
 const m=c.getContext('2d');m.imageSmoothingEnabled=false;m.fillStyle='#0b1d2a';m.fillRect(0,0,c.width,c.height);m.drawImage(mapCv,sx,sy,vw,vh,0,0,W*k,H*k);
 m.font=`bold ${z>1?26:20}px "Pixelify Sans",monospace`;m.textAlign='center';for(const I_ of ISL)if(flags['seen'+I_.id]||flags['map'+I_.id]){const x=(I_.cx-sx)*kk,y=(I_.cy-I_.r/I_.el-8-sy)*kk;m.lineWidth=5;m.strokeStyle='#0b1d2a';m.strokeText(I_.n,x,y);m.fillStyle='#f6f1e4';m.fillText(I_.n,x,y)}
 const gd=P&&calcGuide();if(gd){const Q=(x,y)=>[(x/TS-sx)*kk,(y/TS-sy)*kk],a=Q(P.x,P.y),b=Q(gd.x,gd.y),f=gd.fin?Q(gd.fin.x,gd.fin.y):b;m.save();m.setLineDash([10,8]);m.lineWidth=4;m.strokeStyle='rgba(255,210,63,.85)';m.beginPath();m.moveTo(a[0],a[1]);m.lineTo(b[0],b[1]);if(f!==b)m.lineTo(f[0],f[1]);m.stroke();m.setLineDash([]);
  m.fillStyle='#ffd23f';m.strokeStyle='#2a1a05';m.lineWidth=3;m.beginPath();for(let i=0;i<10;i++){const r=i%2?7:16,an=i/10*6.283-1.57;m.lineTo(f[0]+Math.cos(an)*r,f[1]+Math.sin(an)*r)}m.closePath();m.stroke();m.fill();m.restore()}
 markers(m,kk,sx,sy,true);m.font='bold 22px "Pixelify Sans",monospace';m.textAlign='right';m.lineWidth=5;m.strokeStyle='#0b1d2a';const zt=`Zoom ${z}x`;m.strokeText(zt,c.width-16,c.height-16);m.fillStyle='#f6f1e4';m.fillText(zt,c.width-16,c.height-16)}
function mapZoom(dir,fx,fy){const z0=mapV.z,z1=clamp(z0*(dir>0?2:.5),1,4);if(z1===z0)return;fx=fx===undefined?.5:fx;fy=fy===undefined?.5:fy;
 if(z0===1&&fx===.5&&P){mapV.cx=P.x/TS;mapV.cy=P.y/TS}else{const tx=mapV.cx+(fx-.5)*W/z0,ty=mapV.cy+(fy-.5)*H/z0;mapV.cx=tx-(fx-.5)*W/z1;mapV.cy=ty-(fy-.5)*H/z1}mapV.z=z1;sfx('blip');drawMapInto($('uiMapC'))}
function mapInput(dt){if(I.p.zin)mapZoom(1);if(I.p.zout)mapZoom(-1);if(I.p.alt&&P){mapV.cx=P.x/TS;mapV.cy=P.y/TS;if(mapV.z===1)mapV.z=2;sfx('blip');drawMapInto($('uiMapC'))}
 const mx=I.mx||0,my=I.my||0;if((mx||my)&&mapV.z>1){mapV.cx+=mx*dt*W/mapV.z*.7;mapV.cy+=my*dt*H/mapV.z*.7;drawMapInto($('uiMapC'))}}
{const c=$('uiMapC');let drag=null;c.addEventListener('wheel',e=>{if(!scr||!SCR[scr.id].map||!SCR[scr.id].map())return;e.preventDefault();const r=c.getBoundingClientRect();mapZoom(e.deltaY<0?1:-1,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)},{passive:false});
 c.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};c.setPointerCapture(e.pointerId)});c.addEventListener('pointerup',()=>drag=null);
 c.addEventListener('pointermove',e=>{if(!drag||mapV.z===1)return;const r=c.getBoundingClientRect();mapV.cx-=(e.clientX-drag.x)/r.width*W/mapV.z;mapV.cy-=(e.clientY-drag.y)/r.height*H/mapV.z;drag={x:e.clientX,y:e.clientY};drawMapInto(c)})}
const _bag5=SCR.bag;
SCR.bag=Object.assign({},_bag5,{rows:()=>{const r=_bag5.rows();if(scr.tab===2&&flags.bless)for(const k in flags.bless)r.push({cat:'Bênçãos',bk:k,h:`${ic('fragmento')}<span class="n">${BLESS[k][0]}</span>`});return r},
 det:r=>r&&r.bk?`<h3>${BLESS[r.bk][0]}</h3><p>${BLESS[r.bk][1]}</p><p class="mut">Ganha ao derrotar um chefe.</p>`:_bag5.det(r),act:r=>{if(r&&r.bk)return;_bag5.act(r)},
 hint:()=>scr.tab===3?`Zoom: ${lastInput==='pad'?'LT / RT':'Z / X'} ou roda do mouse · mover: ${lastInput==='pad'?'analógico':'setas ou arrastar'} · ${lastInput==='pad'?chip('Y'):'<b class="k">F</b>'} centraliza em você`:_bag5.hint()});
SCR.bless={lock:1,title:()=>'Bênção do chefe',rows(){return(flags.blessOpts||[]).map(k=>({k,h:`${ic('fragmento')}<span class="n">${BLESS[k][0]}</span>`}))},
 det:r=>r?`<h3>${BLESS[r.k][0]}</h3><p>${BLESS[r.k][1]}</p><p class="mut">Escolha uma. As outras duas somem.</p>`:'',act(r){if(!r)return;takeBless(r.k);closeScr();if(blessPending()>0)setTimeout(blessOffer,700)},
 hint:()=>'A força do chefe vencido passa para você.',foot:()=>`<span>${g('ok')} Escolher</span>`};
/* ===== importar save (texto do Exportar save) ===== */
let impTxt='';
SCR.imp={title:()=>'Importar save',noWallet:1,rows(){return[1,2,3].map(i=>{const d=readSlot(i);return{i,h:`<span class="lv">${i}</span><span class="n">Colocar no espaço ${i} <small class="mut">${d?`(substitui o Dia ${d.day})`:'(vazio)'}</small>${scr.confirm===i?' · <b style="color:var(--coral)">escolha de novo para confirmar</b>':''}</span>`}})},
 det:()=>`<p>No jogo de onde o save vem, abra a <b>Pausa → Exportar save</b>. Cole o texto aqui (Ctrl+V) e escolha o espaço ao lado.</p><textarea id="impTxt" spellcheck="false" style="width:100%;height:140px;font:11px monospace" onkeydown="event.stopPropagation()" oninput="impTxt=this.value">${impTxt.replace(/</g,'&lt;')}</textarea>`,
 act(r){if(!r)return;const el=$('impTxt');if(el)impTxt=el.value;let d=null;try{d=JSON.parse(impTxt.trim())}catch(e){}
  if(!d||!d.seed||!d.p){sfx('deny');toast('Esse texto não é um save válido. Exporte de novo e cole o texto inteiro.');return}
  if(readSlot(r.i)&&scr.confirm!==r.i){scr.confirm=r.i;sfx('blip');drawScr();return}
  try{localStorage.setItem(SKEY(r.i),JSON.stringify(d));localStorage.setItem('ilheu-v3-last',String(r.i))}catch(e){toast('Não deu para gravar o save neste navegador.');return}
  impTxt='';sfx('level');closeScr();titleNote();toast(`Save importado no espaço ${r.i} (Dia ${d.day}). Aperte <b>Continuar</b> para jogar.`)},
 foot:()=>`<span>${g('ok')} Importar no espaço</span><span>${g('back')} Voltar</span>`};
$('bImp').onclick=()=>openScr('imp');
