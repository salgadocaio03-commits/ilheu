'use strict';
/* ===== Ilhéu · core: utilidades, configurações, áudio, música, entrada ===== */
const $=id=>document.getElementById(id);
const cv=$('cv'),dark=document.createElement('canvas'),dctx=dark.getContext('2d');
let ctx=cv.getContext('2d');/* v0.6.6: let, para o contorno poder desenhar num quadro à parte */
const TS=16,W=600,H=440,DAY=720,CS=32,VERSION='v0.12.5';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot,rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
function angDiff(a,b){let d=b-a;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d}
function mulberry(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function noiseFn(R){const p=new Float32Array(65536);for(let i=0;i<65536;i++)p[i]=R();return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),g=(a,b)=>p[((b&255)<<8)|(a&255)];return lerp(lerp(g(xi,yi),g(xi+1,yi),u),lerp(g(xi,yi+1),g(xi+1,yi+1),u),v)}}
function fbm(n,x,y){let a=0,f=1,m=.5;for(let i=0;i<4;i++){a+=n(x*f,y*f)*m;f*=2;m*=.5}return a/.9375}

/* pixel helpers */
function rr(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
function pe(c,cx,cy,rx,ry,col){c.fillStyle=col;cx=Math.round(cx);cy=Math.round(cy);rx=Math.round(rx);ry=Math.max(1,Math.round(ry));for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-dy*dy/(ry*ry))));c.fillRect(cx-w,cy+dy,w*2+1,1)}}
let HD=false;try{HD=localStorage.getItem('ilheu-hd')==='1'||/(^#|&)hd\b/.test(location.hash)}catch(e){}
const px=(x,y,w,h,col)=>rr(ctx,x,y,w,h,col),pel=(x,y,a,b,col)=>pe(ctx,x,y,a,b,col);
function mk(w,h,ax,ay,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn((a,b,cc,d,e)=>rr(x,a,b,cc,d,e),(a,b,cc,d,e)=>pe(x,a,b,cc,d,e),x);return{c,ax,ay}}
function tri(r,cx,top,h,w,col){for(let y=0;y<=h;y++){const hw=Math.round(w/2*y/h);r(cx-hw,top+y,hw*2+1,1,col)}}

/* ===== configurações ===== */
const DEFPAD={atk:2,shoot:7,block:4,roll:1,act:0,use:3,wswap:5,lock:11,grab:6,bag:8};
let settings={mus:.5,sfx:.8,amb:.7,passos:true,vib:true,raids:true,guia:false,morte:false,vin:true,efx:true,pad:Object.assign({},DEFPAD)};
try{const s=JSON.parse(localStorage.getItem('ilheu-settings')||'null');if(s){settings=Object.assign(settings,s);settings.pad=Object.assign({},DEFPAD,s.pad||{});delete settings.pad.map}}catch(e){}
function saveSettings(){try{localStorage.setItem('ilheu-settings',JSON.stringify(settings))}catch(e){}}

/* ===== áudio ===== */
let AC=null,MG=null,MUSG=null,MUSB=null,AMBG=null,SOUT=null,NB=null,rainG=null;
function unlock(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MUSG=AC.createGain();MUSB=AC.createGain();AMBG=AC.createGain();MG.connect(AC.destination);MUSG.connect(AC.destination);MUSB.connect(MUSG);AMBG.connect(AC.destination);applyVol();
  NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  const rs=AC.createBufferSource();rs.buffer=NB;rs.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;rainG=AC.createGain();rainG.gain.value=0;rs.connect(lp).connect(rainG).connect(AMBG);rs.start()}
 if(AC.state==='suspended')AC.resume().catch(()=>{})}catch(e){}}
function applyVol(){if(MG){MG.gain.value=settings.sfx*.5;MUSG.gain.value=settings.mus*.5;AMBG.gain.value=(settings.amb??.7)*.5}}
const aOK=()=>AC&&AC.state==='running';
function tone(f0,f1,d,type,v,delay){if(!aOK())return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn).connect(SOUT||MG);o.start(t);o.stop(t+d+.02)}
function noise(d,v,f,ft,delay,dest){if(!aOK())return;const t=AC.currentTime+(delay||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=NB;fl.type=ft||'lowpass';fl.frequency.value=f;gn.gain.setValueAtTime(.0001,t);gn.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));gn.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl).connect(gn).connect(dest||SOUT||MG);s.start(t,Math.random()*1.5);s.stop(t+d+.02)}
const SFX={swing:i=>noise(i?.2:.12,.22,i?1500:2600,'bandpass'),hit:c=>{tone(c?280:180,50,.13,'sine',.5);noise(.08,.3,1300)},chop:()=>{tone(220,120,.06,'square',.1);noise(.07,.25,900)},
clank:()=>{tone(900,700,.08,'square',.08);noise(.05,.2,4000,'highpass')},block:()=>{tone(520,380,.1,'square',.1);noise(.06,.3,2500,'highpass')},pick:()=>tone(880,1320,.07,'square',.05),hurt:()=>{tone(220,70,.25,'sawtooth',.22);noise(.15,.3,600)},roll:()=>noise(.18,.14,700),
die:()=>{tone(300,60,.3,'triangle',.3);noise(.25,.3,500)},craft:()=>{tone(523,523,.08,'square',.08);tone(784,784,.12,'square',.08,.08)},eat:()=>{noise(.06,.2,1500,'bandpass');noise(.06,.2,1500,'bandpass',.1)},
boom:()=>{tone(90,30,.6,'sine',.7);noise(.5,.5,300)},parry:()=>{tone(1200,1800,.1,'square',.1);tone(600,600,.15,'triangle',.15)},perfect:()=>tone(700,1400,.2,'sine',.2),place:()=>{tone(300,200,.08,'square',.1);noise(.05,.2,800)},deny:()=>tone(160,120,.12,'square',.07),blip:()=>tone(660,660,.04,'square',.04),
shoot:()=>{tone(500,900,.06,'triangle',.12);noise(.05,.15,3000,'highpass')},splash:()=>noise(.35,.25,900),croak:()=>{tone(120,80,.35,'sawtooth',.2);tone(90,60,.3,'square',.1,.15)},charge:()=>tone(400,800,.25,'sine',.1),spin:()=>{noise(.3,.3,1200,'bandpass');tone(300,600,.2,'triangle',.1)},
coin:()=>{tone(1300,1500,.05,'square',.04);tone(1700,2000,.08,'square',.04,.05)},level:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,f,.14,'triangle',.12,i*.08))},cast:()=>{noise(.25,.15,1800,'bandpass');tone(500,250,.2,'triangle',.05)},
bite:()=>{tone(900,500,.12,'square',.1);noise(.1,.2,1200)},plop:()=>tone(500,180,.12,'sine',.15),chest:()=>{tone(300,450,.1,'square',.08);tone(600,900,.15,'triangle',.08,.1)},page:()=>noise(.2,.12,3500,'highpass'),door:()=>tone(220,150,.1,'square',.05),
heart:()=>{tone(880,1100,.1,'sine',.06);tone(1100,1320,.12,'sine',.06,.1)},hen:()=>{tone(700,950,.07,'square',.03);tone(800,600,.07,'square',.03,.08)},
chirp:()=>{const f=rnd(2200,3200);tone(f,f*1.3,.06,'sine',.025);tone(f*1.1,f*1.4,.05,'sine',.025,.09)},frogA:()=>{tone(130,100,.16,'sawtooth',.025);tone(125,95,.14,'sawtooth',.02,.22)},cricket:()=>{for(let i=0;i<3;i++)tone(4300,4300,.025,'square',.008,i*.06)},
wave:()=>noise(1.6,.05,380),wind:()=>noise(2.2,.035,500,'bandpass'),gull:()=>{tone(1400,900,.25,'triangle',.02);tone(1300,800,.2,'triangle',.02,.3)},bell:()=>{tone(880,880,1.2,'sine',.05);tone(1320,1320,.9,'sine',.025)}};
function sfx(n,a){try{SFX[n]&&SFX[n](a)}catch(e){}}
addEventListener('pointerdown',unlock);

/* ===== música procedural ===== */
const MOODS={verde:{root:62,sc:[0,2,4,7,9],bpm:76,mel:.32,pad:.05,prog:[0,3,4,2]},porto:{root:57,sc:[0,2,4,7,9],bpm:88,mel:.42,pad:.045,prog:[0,4,3,1],bass:1,soft:1},
brejo:{root:50,sc:[0,3,5,7,10],bpm:60,mel:.18,pad:.06,prog:[0,2,3,0]},ossos:{root:57,sc:[0,1,5,7,8],bpm:56,mel:.16,pad:.06,prog:[0,1,3,4]},noite:{root:50,sc:[0,2,3,7,8],bpm:54,mel:.15,pad:.05,prog:[0,3,2,4]},
mar:{root:60,sc:[0,2,4,7,9],bpm:66,mel:.22,pad:.055,prog:[0,4,2,3]},combate:{root:52,sc:[0,3,5,7,10],bpm:124,mel:.42,pad:.025,prog:[0,0,2,3],drums:1,bass:1},chefe:{root:50,sc:[0,1,3,7,8],bpm:136,mel:.5,pad:.03,prog:[0,1,0,4],drums:2,bass:1},
mirante:{root:60,sc:[0,2,4,7,9,11],bpm:58,mel:.3,pad:.075,prog:[0,4,5,3]},titulo:{root:62,sc:[0,2,4,7,9],bpm:64,mel:.28,pad:.06,prog:[0,4,5,3]}};
const MU={mood:'titulo',want:'titulo',next:0,step:0,prev:3};
const mf=m=>440*Math.pow(2,(m-69)/12);
function mnote(t,f,d,type,v,att){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(MUSB);o.start(t);o.stop(t+d+.05)}
function mkick(t){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(40,t+.18);g.gain.setValueAtTime(.45,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g).connect(MUSB);o.start(t);o.stop(t+.25)}
function mperc(t,f,d,v,ft){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;fl.type=ft;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl).connect(g).connect(MUSB);s.start(t,Math.random());s.stop(t+d+.02)}
/* troca de música com fade, pausas na exploração e fase do chefe; instrumentos em som.js (minst) */
const MCALM=new Set(['verde','porto','brejo','ossos','noite','mar','recife','cinzas']);
function musFade(v,d){const t=AC.currentTime;MUSB.gain.cancelScheduledValues(t);MUSB.gain.setValueAtTime(MUSB.gain.value,t);MUSB.gain.linearRampToValueAtTime(v,t+d)}
function musicTick(){
 if(!aOK()||settings.mus<=0)return;const now=AC.currentTime;if(MU.next<now)MU.next=now+.05;
 const calm=MCALM.has(MU.want);
 if(MU.want!==MU.mood&&!MU.sw){const hot=!MCALM.has(MU.want)&&MU.want!=='titulo';MU.sw=now+(hot?.25:1.4);musFade(0,hot?.25:1.4)}
 if(MU.sw&&now>=MU.sw){MU.sw=0;MU.mood=MU.want;MU.step=0;MU.next=now+.05;MU.rest=0;MU.on=now+rnd(100,160);musFade(1,MCALM.has(MU.mood)?2:.4)}
 if(!MU.sw){if(!calm){if(MU.rest){MU.rest=0;MU.step=0;musFade(1,.4)}}
  else if(!MU.rest&&MU.on&&now>MU.on){MU.rest=now+rnd(35,75);musFade(0,4)}
  else if(MU.rest&&now>MU.rest){MU.rest=0;MU.on=now+rnd(100,160);MU.step=0;MU.next=now+.05;musFade(1,3)}}
 if(MU.rest&&MUSB.gain.value<.01){MU.next=now+.3;return}
 while(MU.next<now+.3){
  const m=MOODS[MU.mood]||MOODS.verde,ph=m.boss?(MU.ph||1):1,t=MU.next,st=MU.step,dur=60/(m.bpm*(1+.07*(ph-1)))/2,sc=m.sc,n=sc.length,deg=i=>m.root+sc[((i%n)+n)%n]+12*Math.floor(i/n),ch=m.prog[Math.floor(st/16)%m.prog.length],inst=m.inst||'tri';
  if(st%16===0){for(const k of[0,2,4])mnote(t,mf(deg(ch+k)-12),dur*16,'triangle',m.pad*.55,.9);mnote(t,mf(deg(ch)-24),dur*16,'sine',m.pad,.7)}
  const fast=m.bpm>100,mel=Math.min(.8,m.mel+.08*(ph-1));if(Math.random()<mel&&(st%2===0||fast)){MU.prev=clamp(MU.prev+ri(-2,2),0,9);if(Math.random()<.3)MU.prev=ch+[0,2,4][ri(0,2)];minst(t,mf(deg(MU.prev)),dur*(fast?1.1:m.soft?2:3),inst,m.soft?.06:.07)}
  if(m.bass&&st%2===0)mnote(t,mf(deg(ch)-24),dur*1.6,'triangle',.09,.005);
  const dr=m.drums?Math.min(2,m.drums+(ph>=3?1:0)):0;
  if(dr){if(st%4===0)mkick(t);if(st%8===4)mperc(t,1800,.12,.22,'bandpass');if(dr>1||st%2===0)mperc(t,7000,.04,.06,'highpass');if(m.anvil&&st%16===8)manvil(t)}
  MU.next+=dur;MU.step++}
}

/* ===== entrada ===== */
const keys={},kp=new Set();let prevB={},B={},I={mx:0,my:0,rx:0,ry:0,rm:0,p:{}},buf={},padPrev=[],padNew=-1,lastInput='kb',hudDirty=true;
addEventListener('keydown',e=>{if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Backspace'].includes(e.code))e.preventDefault();keys[e.code]=true;if(!e.repeat)kp.add(e.code);if(lastInput!=='kb'){lastInput='kb';hudDirty=true}unlock()});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
function getPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps)if(p&&p.connected)return p;return null}
function rumble(d,s,w){if(!settings.vib)return;const p=getPad();if(p&&p.vibrationActuator&&p.vibrationActuator.playEffect)p.vibrationActuator.playEffect('dual-rumble',{duration:d*1000,strongMagnitude:s,weakMagnitude:w}).catch(()=>{})}
function readInput(){
 const pad=getPad(),bi=i=>!!(pad&&pad.buttons[i]&&pad.buttons[i].pressed),pm=settings.pad,b=a=>bi(pm[a]),K=c=>!!(keys[c]||kp.has(c));let mx=0,my=0,rx=0,ry=0;
 padNew=-1;if(pad){for(let i=0;i<pad.buttons.length;i++){const p=bi(i);if(p&&!padPrev[i]&&padNew<0)padNew=i;padPrev[i]=p}}
 if(pad){const ax=pad.axes[0]||0,ay=pad.axes[1]||0,m=Math.hypot(ax,ay);if(m>.22){const k=Math.min(1,(m-.22)/.68)/m;mx=ax*k;my=ay*k;if(lastInput!=='pad'){lastInput='pad';hudDirty=true}}rx=pad.axes[2]||0;ry=pad.axes[3]||0;if(Math.hypot(rx,ry)<.25){rx=0;ry=0}}
 if(K('KeyA')||K('ArrowLeft'))mx-=1;if(K('KeyD')||K('ArrowRight'))mx+=1;if(K('KeyW')||K('ArrowUp'))my-=1;if(K('KeyS')||K('ArrowDown'))my+=1;
 const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
 B={atk:b('atk')||K('KeyJ'),shoot:b('shoot')||K('KeyI'),block:b('block')||K('KeyL'),roll:b('roll')||K('KeyK')||K('Space'),act:b('act')||K('KeyE')||K('Enter'),use:b('use')||K('KeyF'),wswap:b('wswap')||K('KeyZ'),lock:b('lock')||K('KeyU'),grab:b('grab')||K('KeyG'),bag:b('bag')||K('Tab')||K('KeyC'),map:K('KeyM'),pause:bi(9)||K('Escape')||K('KeyP'),build:bi(13)||K('KeyB'),
  prev:bi(14)||K('KeyQ'),next:bi(15)||K('KeyR'),help:K('KeyH'),
  ok:bi(0)||K('KeyE')||K('Enter')||K('Space'),back:bi(1)||K('Escape')||K('Backspace'),alt:bi(3)||K('KeyF'),tabL:bi(4)||K('KeyQ'),tabR:bi(5)||K('KeyR'),up:bi(12)||K('ArrowUp')||K('KeyW'),down:bi(13)||K('ArrowDown')||K('KeyS'),
  left:bi(14)||K('ArrowLeft')||K('KeyA'),right:bi(15)||K('ArrowRight')||K('KeyD'),start:bi(9)||K('KeyP'),take:bi(2),sel:bi(8)||K('Tab')||K('KeyC')||K('KeyM'),esc:K('Escape'),zin:bi(7)||K('KeyX')||K('Equal')||K('NumpadAdd'),zout:bi(6)||K('KeyZ')||K('Minus')||K('NumpadSubtract')};
 const p={};for(const k in B){p[k]=B[k]&&!prevB[k];if(p[k])buf[k]=true}
 if(pad&&padNew>=0&&lastInput!=='pad'){lastInput='pad';hudDirty=true}
 prevB=B;I={mx,my,rx,ry,rm:Math.hypot(rx,ry),p};kp.clear();
}
const BTN=['A','B','X','Y','LB','RB','LT','RT','Select','Start','L3','R3','▲','▼','◀','▶','Home'];
const KBN={atk:'J',shoot:'I',block:'L',roll:'Espaço',act:'E',use:'F',wswap:'Z',lock:'U',grab:'G',bag:'Tab',map:'M',pause:'Esc',build:'B',prev:'Q',next:'R',help:'H',ok:'E',back:'Esc',alt:'F',tabL:'Q',tabR:'R',left:'←',right:'→',move:'WASD',updown:'W/S'};
const PADF={prev:'◀',next:'▶',pause:'Start',build:'▼',map:'Select',ok:'A',back:'B',alt:'Y',tabL:'LB',tabR:'RB',left:'◀',right:'▶',move:'Analógico',help:'Y',updown:'▲▼'};
const chip=p=>`<b class="k ${['A','B','X','Y'].includes(p)?'p'+p:'pp'}">${p}</b>`;
function padName(a){return settings.pad[a]!==undefined?BTN[settings.pad[a]]:PADF[a]}
function g(a){return lastInput==='pad'?chip(padName(a)):`<b class="k">${KBN[a]}</b>`}
