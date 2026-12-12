/* ===== v0.11 Som: instrumentos por região, tema de cada chefe, fundo contínuo e passos ===== */

/* --- instrumentos da melodia --- */
function minst(t,f,d,inst,v){
 if(inst==='pluck'){mnote(t,f,d*.7,'triangle',v*1.2,.004);mnote(t,f*2,d*.25,'square',v*.12,.002);return}
 if(inst==='flute'){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sine';o.frequency.value=f;l.frequency.value=5;lg.gain.value=f*.007;l.connect(lg).connect(o.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*1.3,t+.09);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(MUSB);o.start(t);l.start(t);o.stop(t+d+.05);l.stop(t+d+.05);return}
 if(inst==='bell'){mnote(t,f,d*1.6,'sine',v*1.1,.002);mnote(t,f*2.76,d*.7,'sine',v*.3,.002);mnote(t,f*5.4,d*.3,'sine',v*.1,.002);return}
 if(inst==='reed'){const o=AC.createOscillator(),fl=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=f*2.5;fl.Q.value=2;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.9,t+.04);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(fl).connect(g).connect(MUSB);o.start(t);o.stop(t+d+.05);return}
 mnote(t,f,d,'triangle',v,.01)}
function manvil(t){mnote(t,1180,.5,'sine',.08,.001);mnote(t,1180*2.4,.25,'sine',.04,.001);mperc(t,5000,.06,.15,'highpass')}

Object.assign(MOODS.verde,{inst:'pluck'});Object.assign(MOODS.porto,{inst:'pluck'});Object.assign(MOODS.mar,{inst:'flute'});Object.assign(MOODS.mirante,{inst:'flute'});
Object.assign(MOODS.titulo,{inst:'flute'});Object.assign(MOODS.brejo,{inst:'reed'});Object.assign(MOODS.ossos,{inst:'bell'});Object.assign(MOODS.noite,{inst:'bell'});
Object.assign(MOODS.recife,{inst:'flute'});Object.assign(MOODS.cinzas,{inst:'reed'});

/* um tema para cada chefe; acelera e ganha bateria nas fases 2 e 3 */
Object.assign(MOODS,{
 chefe_golem:{root:45,sc:[0,1,3,5,7,8,10],bpm:116,mel:.38,pad:.04,prog:[0,0,5,4],drums:1,bass:1,inst:'tri',boss:1},
 chefe_toad:{root:48,sc:[0,3,5,6,7,10],bpm:126,mel:.42,pad:.03,prog:[0,3,0,4],drums:1,bass:1,inst:'reed',boss:1},
 chefe_warden:{root:50,sc:[0,1,4,5,7,8],bpm:112,mel:.36,pad:.05,prog:[0,1,4,1],drums:1,bass:1,inst:'bell',boss:1},
 chefe_arraia:{root:52,sc:[0,2,3,7,8],bpm:130,mel:.44,pad:.035,prog:[0,4,3,1],drums:1,bass:1,inst:'flute',boss:1},
 chefe_ferreiro:{root:43,sc:[0,1,4,5,7,8,10],bpm:138,mel:.46,pad:.03,prog:[0,1,0,5],drums:2,bass:1,inst:'reed',boss:1,anvil:1}});
MOODS.chefe.boss=1;
function bossMood(e){return MOODS['chefe_'+e.type]?'chefe_'+e.type:'chefe'}

/* --- fundo contínuo (sai no volume do ambiente) --- */
const BEDS={
 surf:{f:'lowpass',hz:480,q:.5},
 wind:{f:'bandpass',hz:650,q:.8},
 leaves:{f:'highpass',hz:3200,q:.4},
 marsh:{f:'lowpass',hz:240,q:1},
 rumble:{f:'lowpass',hz:85,q:1.2},
 town:{f:'bandpass',hz:520,q:1.6}};
const SOM={zone:'',water:0,lava:0,steps:0,stepD:0,lx:0,ly:0,tw:0,lv:{}};
function bedMake(k){const B=BEDS[k],s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;s.loop=true;fl.type=B.f;fl.frequency.value=B.hz;fl.Q.value=B.q;g.gain.value=0;
 s.connect(fl).connect(g).connect(AMBG);s.start(0,Math.random()*1.5);B.g=g}
function soundZone(){if(state==='title'||!P)return 'titulo';const il=islAt(P.x,P.y);if(P.boat||!il)return 'mar';if(il===4)return 'porto';return (ISLB[il]&&ISLB[il].bio)||'verde'}
/* quanto de água e de lava há em volta (amostra em 16 pontos, 2 vezes por segundo) */
function somScan(){let w=0,l=0;const tx=P.x/TS|0,ty=P.y/TS|0;for(let i=0;i<16;i++){const a=i/16*6.283,r=i%2?3:6,t=tiles[clamp(ty+Math.round(Math.sin(a)*r),0,H-1)*W+clamp(tx+Math.round(Math.cos(a)*r),0,W-1)];if(t<=1)w++;if(t===14)l++}SOM.water=w/16;SOM.lava=l/16}
function bedTargets(z){const n=isNight(),o={surf:0,wind:0,leaves:0,marsh:0,rumble:0,town:0},sw=Math.sin(T*.42)*.5+.5;
 if(z==='titulo'){o.surf=.25+.15*sw;o.wind=.08;return o}
 if(z==='mar'){o.surf=.3+.2*sw;o.wind=.22+.1*Math.sin(T*.13);return o}
 o.surf=SOM.water*(.35+.3*sw);
 if(z==='verde'){o.wind=.1+.06*Math.sin(T*.11);o.leaves=n?.015:.05+.03*Math.sin(T*.23)}
 else if(z==='porto'){o.town=n?.05:.2;o.wind=.06}
 else if(z==='brejo'){o.marsh=.38;o.wind=.07}
 else if(z==='ossos'){o.wind=.42+.18*Math.sin(T*.17)}
 else if(z==='recife'){o.wind=.2;o.surf=Math.max(o.surf,.18)}
 else if(z==='cinzas'){o.rumble=.5+SOM.lava*1.5;o.wind=.12}
 return o}
function bedTick(dt){
 if(!BEDS.surf.g)for(const k in BEDS)bedMake(k);
 const z=soundZone();SOM.zone=z;if(state!=='title'&&P&&(SOM.tw-=dt)<=0){SOM.tw=.5;somScan()}
 const o=bedTargets(z),fight=(activeBoss&&!activeBoss.dead)||combatT>0,k=(fight?.45:1)*(1-weather.rain*.4)*(state==='dead'?.3:1),t=AC.currentTime;
 for(const b in BEDS){const v=o[b]*k;SOM.lv[b]=v;BEDS[b].g.gain.setTargetAtTime(v,t,1.2)}}

/* --- sons soltos do lugar (gaivota, fogo estalando...) também no volume do ambiente --- */
Object.assign(SFX,{
 crackle:()=>{for(let i=0;i<4;i++)noise(.02,.12,4500,'highpass',i*rnd(.04,.11))},
 rumble:()=>{tone(55,32,1.4,'sine',.18);noise(1.2,.12,140)},
 hiss:()=>noise(.7,.05,5200,'highpass'),
 drip:()=>tone(1500,700,.07,'sine',.05),
 creak:()=>tone(170,230,.35,'sawtooth',.012),
 hammer:()=>{tone(1000,800,.05,'square',.025);tone(1000,800,.05,'square',.02,.42)}});
function ambSfx(n){SOUT=AMBG;try{sfx(n)}finally{SOUT=null}}

/* --- passos: o som muda com o chão --- */
function stepSnd(t,alt){const p=alt?1.08:1;
 if(t===1)return noise(.12,.07,1000*p);
 if(t===6||t===7){tone(90*p,60,.08,'sine',.05);return noise(.08,.04,480)}
 if(t===10||(floorG&&floorG[(P.y/TS|0)*W+(P.x/TS|0)])){tone(150*p,95,.05,'triangle',.05);return noise(.03,.03,1300)}
 if(t===5||t===9||t===11||t===12||t===15){noise(.04,.05,2600*p,'highpass');return tone(320*p,280,.02,'square',.012)}
 if(t===2||t===13)return noise(.09,.045,1700*p,'bandpass');
 return noise(.07,.045,750*p)}
function stepTick(){
 if(!settings.passos||state!=='play'||!P||P.boat||P.state==='roll'||P.state==='dead'){SOM.lx=P?P.x:0;SOM.ly=P?P.y:0;return}
 const d=hyp(P.x-SOM.lx,P.y-SOM.ly);SOM.lx=P.x;SOM.ly=P.y;if(d>40)return;SOM.stepD+=d;
 if(SOM.stepD>=13){SOM.stepD=0;SOM.steps++;stepSnd(tileAt(P.x,P.y),SOM.steps%2)}}

/* chamado todo quadro, em qualquer estado */
function somTick(dt){if(!aOK())return;bedTick(dt);stepTick();
 if(activeBoss&&!activeBoss.dead)MU.ph=activeBoss.phase||1}
