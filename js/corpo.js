/* v0.12 Corpo e treino: ferimentos por parte do corpo, atributos que sobem com o uso e derrota sem morte.
   Tudo fica em flags (inj, injTr, attr, cage), então o save continua v6. */

/* ===== ferimentos ===== */
const INJP={ca:'Cabeça',tr:'Tronco',br:'Braço',pe:'Perna'},INJN={ca:'Cabeça ferida',tr:'Tronco ferido',br:'Braço ferido',pe:'Perna ferida'};
const INJ_L=150,INJ_G=420,INJW=[['tr',35],['br',25],['pe',25],['ca',15]],INJSL={ca:['cab'],tr:['arm'],br:['arm'],pe:['per','pes']};
function injMap(){if(!flags.inj)flags.inj={};if(!flags.injTr)flags.injTr={};return flags.inj}
/* gravidade da parte: 0 sã, .5 leve, 1 grave */
function injS(p){const t=(typeof flags==='object'&&flags&&flags.inj&&flags.inj[p])||0;return t<=0?0:t>INJ_L?1:.5}
function injure(p,grave,quiet){const m=injMap(),was=m[p]||0;m[p]=grave||was>0?Math.min(INJ_G*1.5,Math.max(INJ_G,was+INJ_L)):INJ_L;delete flags.injTr[p];hudDirty=true;
 if(!quiet&&P){ftext(P.x,P.y-34,INJN[p]+'!','#ff8a6a',10);sfx('hurt')}
 const tip=p==='br'||p==='pe'?'Faça uma tala (madeira e fibra) para tratar.':'Uma bandagem trata.';
 const nw=learn(['tala'],'Ferido, você lembra como imobilizar um osso.',true);
 if(!quiet)toast(`<b style="color:#ff8a6a">${INJN[p]}${m[p]>INJ_L?' (grave)':''}</b>: ${INJEF[p]}. ${tip}${nw?'<br><span style="color:var(--gold)">Nova receita: Tala</span>':''}`)}
const INJEF={br:'bate mais fraco e defende pior',pe:'anda mais devagar e a esquiva cansa mais',tr:'o fôlego volta mais devagar',ca:'a vista escurece nas bordas'};
/* chamado por hurtPlayer num golpe que não foi bloqueado */
function injOnHit(dmg,src){if(!src||!EN[src.type]||src.type==='dummy')return;const boss=!!EN[src.type].boss;if(dmg<10&&!boss)return;
 let c=Math.min(.5,Math.max(0,(dmg-6)/40))+(boss?.15:0);let r=Math.random()*100,p='tr';for(const[k,w]of INJW){if(r<w){p=k;break}r-=w}
 let a=1;for(const s of INJSL[p]){const it=eq[s],A=it&&APC[it.id];if(A){a=Math.min(a,A.sty==='p'?.5:.6)}}c*=a;
 if(Math.random()>=c)return;injure(p,dmg>=22||(boss&&Math.random()<.5))}
const injDmgMul=()=>1-.25*injS('br'),injBlockMul=()=>1+.25*injS('br'),injSpd=()=>1-.2*injS('pe'),injRoll=()=>1+.3*injS('pe'),injRegen=()=>1-.3*injS('tr');
/* bandagem, tala e poção tratam ferimentos; devolve true se já cuidou de tudo (gastou o item) */
function injUse(id){const m=injMap();
 if(id==='tala'){const ps=['pe','br'].filter(p=>m[p]>0&&!flags.injTr[p]);if(!ps.length){toast('Nenhum braço ou perna ferido sem tratar');sfx('deny');return true}
  for(const p of ps)flags.injTr[p]=1;inv.tala--;sfx('craft');ftext(P.x,P.y-36,ps.map(p=>INJP[p]).join(' e ')+' na tala','#b6f59a',8);toast(`Tala no lugar: ${ps.map(p=>INJP[p].toLowerCase()).join(' e ')} sara mais rápido.`);hudDirty=true;return true}
 if(id==='bandagem'){const ps=['tr','ca'].filter(p=>m[p]>0&&!flags.injTr[p]);if(!ps.length)return false;for(const p of ps)flags.injTr[p]=1;
  if(P.hp>=P.maxHp){inv.bandagem--;sfx('eat');ftext(P.x,P.y-36,'Ferida enfaixada','#b6f59a',8);hudDirty=true;return true}toast('Ferida enfaixada: sara mais rápido.');return false}
 if(id==='pocao'){let w=null;for(const p in m)if(m[p]>0&&(!w||m[p]>m[w]))w=p;if(w){delete m[w];delete flags.injTr[w];toast(`A poção curou: ${INJN[w].toLowerCase()}.`);hudDirty=true;
  if(P.hp>=P.maxHp){inv.pocao--;sfx('eat');return true}}return false}
 return false}
function injSleep(){const m=injMap();for(const p in m){m[p]-=300;if(m[p]<=0){delete m[p];delete flags.injTr[p]}}hudDirty=true}
function injHud(){const m=flags&&flags.inj;if(!m)return'';let s='';for(const p of['ca','tr','br','pe']){const v=injS(p);if(!v)continue;const c=v>=1?'#ff6b4a':'#ffcf6e',tr=flags.injTr&&flags.injTr[p];
 s+=`<span class="bf" style="border-color:${tr?'transparent':c};color:${c}">${INJN[p]}${tr?' ✚':''}</span>`}return s}

/* ===== atributos ===== */
const ATTR={for:{n:'Força',d:'Sobe andando carregado (perto do limite de peso).',e:l=>`+${(1.5*l).toFixed(1).replace('.0','')} kg de limite · +${l}% de dano com clava`},
 agi:{n:'Agilidade',d:'Sobe esquivando (esquiva perfeita vale mais).',e:l=>`+${(.5*l).toFixed(1).replace('.0','')}% de velocidade · esquiva gasta ${l}% menos fôlego`},
 res:{n:'Resistência',d:'Sobe levando golpes e bloqueando.',e:l=>`+${2*l} de vida máxima · +${Math.round(1.5*l)} de fôlego máximo`}};
const ATTR_MAX=30,attrNeed=l=>30+20*l;
function attrs(){if(!flags.attr)flags.attr={};for(const k in ATTR)if(!flags.attr[k])flags.attr[k]={l:1,x:0};return flags.attr}
function attrL(k){const a=typeof flags==='object'&&flags&&flags.attr&&flags.attr[k];return a?a.l-1:0}
function attrGain(k,a){if(!(a>0))return;const s=attrs()[k];if(s.l>=ATTR_MAX)return;s.x+=a;while(s.l<ATTR_MAX&&s.x>=attrNeed(s.l)){s.x-=attrNeed(s.l);s.l++;attrUp(k,s.l)}if(s.l>=ATTR_MAX)s.x=0}
function attrUp(k,l){applyStats();hudDirty=true;if(state!=='play'&&state!=='scr')return;toast(`<b>${ATTR[k].n}</b> subiu para ${l}<br><span style="color:var(--gold)">${ATTR[k].e(l-1)}</span>`);sfx('level');if(P)burst(P.x,P.y-12,'#9ad0ff',12,60)}
const attrKg=()=>1.5*attrL('for'),attrClava=s=>s==='clava'?1+.01*attrL('for'):1,attrSpd=()=>1+.005*attrL('agi'),attrRoll=()=>1-.01*attrL('agi'),attrHp=()=>2*attrL('res'),attrSta=()=>Math.round(1.5*attrL('res'));

/* ===== derrota sem morte ===== */
const DEADMSG={jaula:'Os saqueadores te arrastaram para o acampamento. Você vai acordar preso numa jaula.',chefe:'O golpe te jogou longe. Você vai acordar na enseada, machucado.',
 caido:'Você apagou ali mesmo. Vai acordar ferido, e parte da mochila ficou espalhada no chão.',classica:'Você acorda no último lugar onde descansou. Nada foi perdido.'};
function defeatKind(){const s=P.lastSrcE;if(settings.morte||P.boat||!s||s.type==='dummy'||!EN[s.type]||P.lastSrc!==s.type||T-P.lastHurt>3)return null;
 if(EN[s.type].boss)return{k:'chefe',isl:islAt(P.x,P.y)};
 if(s.type.startsWith('saq')){const il=islAt(P.x,P.y),G=GROUPS.find(g=>g.camp&&g.isl===il);if(G)return{k:'jaula',G}}
 return{k:'caido',x:P.x,y:P.y}}
function deadText(dk){const p=$('dead').querySelector('p');if(p)p.textContent=DEADMSG[dk?dk.k:'classica']}
const landT=t=>t>=2&&t!==14&&t!==7;
function landNear(tx,ty,r0,r1){for(let r=r0||0;r<=(r1||12);r++)for(let a=0;a<Math.max(1,r*8);a++){const x=tx+Math.round(Math.cos(a/(r*8||1)*6.283)*r),y=ty+Math.round(Math.sin(a/(r*8||1)*6.283)*r);if(x<1||y<1||x>=W-1||y>=H-1)continue;const k=y*W+x;if(!landT(tiles[k])||nodeGrid[k])continue;return{tx:x,ty:y}}return null}
function gPutIt(g,it){const f=gFree(g,it);if(!f)return false;it.x=f.x;it.y=f.y;it.r=f.r;g.items.push(it);return true}
function stashNear(tx,ty,list,r0){const s=landNear(tx,ty,r0||1,8);if(!s||!list.length)return null;const n=placeFurn('pertences',s.tx,s.ty,{});const g=contGrid(n);
 for(const it of list)if(!gPutIt(g,it))dockAdd(it.id,it.n,Object.keys(it.d||{}).length?it.d:null);return n}
/* chamado no fim de respawn(): põe o jogador onde a derrota manda */
function defeatWake(dk){const put=(x,y)=>{P.x=x;P.y=y;cam.x=x;cam.y=y};
 if(dk.k==='chefe'){const tr=TRAILS[dk.isl],c=tr&&tr.cove,s=c&&landNear(c.x,c.y,0,10);if(s)put(s.tx*TS+8,s.ty*TS+10);P.hp=Math.round(P.maxHp*.5);injure('tr',true,true);
  toast('Você acorda na enseada, com o tronco ferido. O chefe voltou para o covil.');return}
 if(dk.k==='caido'){const tx=Math.floor(dk.x/TS),ty=Math.floor(dk.y/TS),s=landNear(tx,ty,0,4);if(s)put(s.tx*TS+8,s.ty*TS+10);P.hp=Math.round(P.maxHp*.35);P.inv=3;
  const p=pick(['tr','br','pe','ca']);injure(p,true,true);
  for(const e of enemies)if(!e.dead&&!EN[e.type].boss&&!e.grp&&hyp(e.x-P.x,e.y-P.y)<240)e.dead=true;
  const pool=bag.items.filter(it=>!isQuest(it.id)&&!LEG[it.id]);let lost=pool.filter(()=>Math.random()<.3);if(!lost.length&&pool.length)lost=[pick(pool)];
  for(const it of lost)gTake(bag,it);const n=stashNear(Math.floor(P.x/TS),Math.floor(P.y/TS),lost,1);hudDirty=true;
  toast(`Você acorda ferido (${INJN[p].toLowerCase()}).${n?' Parte da mochila caiu numa trouxa aqui perto.':''}`);return}
 if(dk.k==='jaula'){const G=dk.G,s=landNear(G.tx,G.ty,5,9);if(!s)return;const n=addNode('jaula',s.tx,s.ty,0);flags.cage={tx:s.tx,ty:s.ty,x:n.x,y:n.y-3,n:0};put(n.x,n.y-3);
  P.hp=Math.round(P.maxHp*.4);const ws=[eq.a1,eq.a2].filter(Boolean);eq.a1=null;eq.a2=null;P.ws=1;stashNear(G.tx,G.ty,ws,1);
  if(!enemies.some(e=>!e.dead&&e.grp===G))spawnGroup(G);hudDirty=true;
  toast(`Você acordou numa jaula! Aperte ${g('act')} várias vezes para arrombar.${ws.length?' Suas armas estão numa trouxa perto da fogueira.':''}`)}}
function cageClear(){const c=flags.cage;if(!c)return;const n=nodeGrid[c.ty*W+c.tx];if(n&&n.type==='jaula')removeNode(n);flags.cage=null}
function cageHit(){const c=flags.cage;if(!c)return;c.n++;sfx('clank');shake=Math.max(shake,2);rumble(.08,.4,.4);burst(P.x,P.y-10,'#c9a35a',4,40,1);
 if(c.n>=10){const n=nodeGrid[c.ty*W+c.tx];if(n&&n.type==='jaula')removeNode(n);flags.cage=null;sfx('boom');burst(P.x,P.y-10,'#8a6a3a',14,90,1);toast('Você arrombou a jaula! Pegue suas coisas e saia daqui.');save()}
 else ftext(P.x,P.y-30,c.n+'/10','#ffcf6e',8)}
Object.assign(ND,{jaula:{solid:0,r:7,act:'Arrombar',sh:0,mc:'#5a4630'},pertences:{solid:0,r:4,act:'Pegar',sh:4,mc:'#8a6a3a'}});CONT.pertences=[8,6];
NLAB.jaula=()=>`Arrombar a jaula (${flags.cage?flags.cage.n:0}/10)`;NACT.jaula=()=>cageHit();
NLAB.pertences=()=>'Pegar suas coisas';NACT.pertences=n=>openScr('chest',{node:n});
DN.jaula=n=>{const x=Math.round(n.x),y=Math.round(n.y);pel(x,y,10,3,'rgba(0,0,0,.25)');px(x-10,y-2,21,3,'#4a3622');px(x-10,y-33,21,3,'#4a3622');px(x-10,y-32,21,1,'#6b4f30');
 for(let i=-9;i<=9;i+=3)px(x+i,y-30,1,28,i===-9||i===9?'#3a2a18':'#6b5a44');px(x-10,y-17,21,1,'#3a2a18');return true};
DN.pertences=n=>{const x=Math.round(n.x),y=Math.round(n.y);shadow(x,y,7,2);pel(x,y-5,7,5,'#7a5a32');pel(x-1,y-6,5,3,'#9a7a48');px(x-1,y-11,3,2,'#5b3a1d');px(x+3,y-8,2,2,'#3d6b8a');return true};
LEARN.ev=LEARN.ev||{};
Object.assign(IT,{tala:{n:'Tala',v:4,eat:[0,0]}});
ICON.tala=r=>{r(1,1,2,6,'#a8834a');r(5,1,2,6,'#a8834a');r(1,2,6,1,'#efe8d4');r(1,5,6,1,'#efe8d4')};
{const s=mk(8,8,0,0,r=>ICON.tala(r));ICV.tala=s.c;IMG.tala=s.c.toDataURL()}
RC.push({id:'tala',tab:'cons',need:{madeira:2,fibra:2},d:'Imobiliza braço ou perna ferido: sara bem mais rápido.'});
{const i=HOT.indexOf('bandagem');if(!HOT.includes('tala'))HOT.splice(i+1,0,'tala')}

/* ===== todo quadro ===== */
function corpoTick(dt){const m=flags.inj;
 if(m)for(const p in m){if(!(m[p]>0)){delete m[p];continue}const was=injS(p);m[p]-=dt*(flags.injTr&&flags.injTr[p]?1:.35);
  if(m[p]<=0){delete m[p];if(flags.injTr)delete flags.injTr[p];toast(`${INJP[p]} sarou.`);hudDirty=true}else if(injS(p)!==was)hudDirty=true}
 if(P.state==='move'&&!P.boat){const r=kgNow()/kgMax();if(r>.7)attrGain('for',dt*.6*Math.min(1.5,r))}
 const c=flags.cage;if(c){if(!nodeGrid[c.ty*W+c.tx])addNode('jaula',c.tx,c.ty,0);P.boat=false;P.lock=null;const dx=P.x-c.x,dy=P.y-c.y,d=hyp(dx,dy);if(d>4){P.x=c.x+dx/d*4;P.y=c.y+dy/d*4}}
 if((tick.pert=(tick.pert||0)-dt)<=0){tick.pert=1;for(const f of furn.slice())if(f.type==='pertences'&&f.grid&&!f.grid.items.length&&!(state==='scr'&&scr.other&&scr.other.node===f)){removeNode(f);furn.splice(furn.indexOf(f),1)}}}
