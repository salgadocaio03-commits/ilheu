"""v0.12.6 Visual 3 "Clareira", etapa 2: pessoas 16x24. Monta uma folha com o jogador nas 4 direções e no passo,
os moradores, os saqueadores e as 31 peças de armadura, e tira capturas no porto, na luta e no criador.
Salva tests/out/t30_*.png."""
from h7 import *
import base64
FPS="""new Promise(r=>{let n=0,t0=performance.now();function f(){n++;if(performance.now()-t0<2500)requestAnimationFrame(f);else r(+(n/2.5).toFixed(1))}requestAnimationFrame(f)})"""
SHEET="""(()=>{const MI=id=>({u:nextU(),id,n:1,x:0,y:0,r:0,d:{}});const Z=4,CW=24,CH=34,rows=[];const L=curLook();
 const saveEq=Object.assign({},eq);
 const base=()=>{for(const k in eq)if(k!=='moch')eq[k]=null};
 /* 1: jogador nas direções e passo */
 base();eq.moch=MI('mochcouro');const pp=gearPal();const r1=[];for(const d of['d','r','l','u'])for(const ph of[0,.9,0,-.9])r1.push([pp,d,ph,packOf()]);rows.push(r1);
 /* 2: moradores */
 const r2=[];for(const n of npcs)r2.push([n.pal,'d',0,null]);rows.push(r2.slice(0,16));if(r2.length>16)rows.push(r2.slice(16,32));
 /* 3: saqueadores e andarilho */
 rows.push([[SAQP.saq,'d',0],[SAQP.saq,'r',.9],[SAQP.saqa,'d',0],[SAQP.saqa,'r',-.9],[SAQP.saql,'d',0],[SAQP.saql,'u',0],[ANDP,'d',0],[DESP,'d',0]].map(a=>[a[0],a[1],a[2],null]));
 /* 4+: cada peça de armadura sozinha, de frente e de lado */
 let r=[];eq.moch=null;for(const k in APC){base();eq[APC[k].s]=MI(k);const g=gearPal();r.push([g,'d',0,null]);r.push([g,'r',0,null]);if(r.length>=16){rows.push(r);r=[]}}if(r.length)rows.push(r);
 Object.assign(eq,saveEq);
 const cols=Math.max(...rows.map(r=>r.length)),c=document.createElement('canvas');c.width=cols*CW*Z;c.height=rows.length*CH*Z;const g=c.getContext('2d');g.fillStyle='#5f7a4a';g.fillRect(0,0,c.width,c.height);
 const old=ctx;ctx=g;g.imageSmoothingEnabled=false;
 try{rows.forEach((row,j)=>row.forEach((f,i)=>{g.setTransform(Z,0,0,Z,0,0);g.fillStyle=(i+j)%2?'#56704300':'rgba(0,0,0,.08)';g.fillRect(i*CW,j*CH,CW,CH);drawHuman(i*CW+12,j*CH+31,f[0],f[1],f[2],{pack:f[3],torn:f[0].torn})}))}finally{ctx=old}
 return c.toDataURL()})()"""
async def save(pg,js,name):
    d=await ev(pg,js); open(O+name,'wb').write(base64.b64decode(d.split(',')[1]))
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        r=await ev(pg,"typeof drawHuman24==='function'&&typeof drawHumanHD==='undefined'&&typeof HD==='undefined'")
        check('pessoa nova ligada e Visual HD apagado',r,r)
        await save(pg,SHEET,'t30_folha.png')
        # tamanho da pessoa desenhada: mede os pontos pintados
        r=await ev(pg,"""(()=>{const c=document.createElement('canvas');c.width=40;c.height=40;const g=c.getContext('2d'),old=ctx;ctx=g;try{drawHuman(20,34,gearPal(),'d',0,{})}finally{ctx=old}
          const d=g.getImageData(0,0,40,40).data;let x0=99,x1=-1,y0=99,y1=-1;for(let y=0;y<40;y++)for(let x=0;x<40;x++)if(d[(y*40+x)*4+3]>0){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return [x1-x0+1,y1-y0+1]})()""")
        check('pessoa tem uns 16 de largura e 24 de altura',13<=r[0]<=16 and 23<=r[1]<=25,r)
        # mochila nas costas aparece quando equipada
        r=await ev(pg,"(()=>{eq.moch={u:nextU(),id:'mochcouro',n:1,x:0,y:0,r:0,d:{}};return !!packOf()})()")
        check('mochila equipada aparece nas costas',r,r)
        # porto com moradores
        await ev(pg,"(()=>{const s=VIL.spots.praca;__dev.tp(s.x,s.y+20);dayT=.32;weather.rain=0;weather.from=-1;enemies.length=0;return 0})()")
        await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'t30_porto.png')
        f=await ev(pg,FPS); check('porto a 58+ fps',f>=58,f)
        # andando de costas com a mochila
        await pg.keyboard.down('KeyW'); await pg.wait_for_timeout(450); await pg.screenshot(path=O+'t30_costas.png'); await pg.keyboard.up('KeyW')
        # luta com saqueadores
        await ev(pg,"(()=>{const I=ISLB[1];__dev.tp(I.cx*16,I.cy*16);enemies.length=0;__dev.spawnEnemy('saq',P.x+40,P.y);__dev.spawnEnemy('saql',P.x-40,P.y+10);wield('espada');return 0})()")
        await pg.wait_for_timeout(300); await tap(pg,'KeyJ',after=120); await pg.screenshot(path=O+'t30_luta.png')
        f=await ev(pg,FPS); check('luta a 58+ fps',f>=58,f)
        # pose caída (derrota), desenhada à parte
        await save(pg,"""(()=>{const c=document.createElement('canvas');c.width=40*4;c.height=16*4;const g=c.getContext('2d'),old=ctx;g.fillStyle='#5f7a4a';g.fillRect(0,0,c.width,c.height);g.setTransform(4,0,0,4,0,0);ctx=g;try{drawFallen(20,12,gearPal())}finally{ctx=old}return c.toDataURL()})()""",'t30_caido.png')
        # criador de personagem
        await ev(pg,"(()=>{openLook('barber');return 0})()"); await pg.wait_for_timeout(500); await pg.screenshot(path=O+'t30_criador.png')
        check('sem erros no console',not errs,errs[:5])
        await b.close()
run(main)
