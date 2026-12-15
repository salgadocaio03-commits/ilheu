"""v0.12.5 Visual 3 "Clareira": sombras do sol, árvores grandes que ficam transparentes, capim que balança e se corta,
pegadas, vida no ar, cor da hora e opções. Salva capturas em tests/out/t29_*.png."""
from h7 import *
FPS="""new Promise(r=>{let n=0,t0=performance.now();function f(){n++;if(performance.now()-t0<2500)requestAnimationFrame(f);else r(+(n/2.5).toFixed(1))}requestAnimationFrame(f)})"""
GO="""(()=>{const I=ISLB[1];let best=null,bd=1e9;for(let y=I.cy-40;y<I.cy+40;y++)for(let x=I.cx-50;x<I.cx+50;x++){const k=y*W+x;if(islT[k]!==1||tiles[k]!==3||nodeGrid[k])continue;
 let n=0;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const nn=nodeGrid[(y+b)*W+x+a];if(nn&&nn.type==='tree')n++}const d=Math.hypot(x-I.cx,y-I.cy)-n*4;if(d<bd){bd=d;best=[x*16+8,y*16+8]}}
 __dev.tp(best[0],best[1]);enemies.length=0;weather.rain=0;weather.from=-1;return best})()"""
async def shot(pg,name,hold=900):
    await pg.wait_for_timeout(hold); await pg.screenshot(path=O+name)
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        await ev(pg,GO); await ev(pg,"(()=>{dayT=.3;return 0})()")
        await shot(pg,'t29_meio_dia.png',1400)
        # 1. sol: sombra de dia, nenhuma de noite, gira com a hora
        r=await ev(pg,"(()=>{const o=[];for(const d of[.04,.3,.48,.9]){dayT=d;o.push(sunNow())}dayT=.3;return o.map(s=>[+s.a.toFixed(2),+s.dx.toFixed(2)])})()")
        check('sol: sombra forte de dia e nenhuma de noite',r[1][0]>.25 and r[3][0]==0,r)
        check('sol: a sombra vira para o outro lado de manhã e à tarde',r[0][1]<r[2][1],r)
        r=await ev(pg,"(()=>{const n=[];for(const nn of nodes)if(nn.type==='tree'&&Math.abs(nn.x-P.x)<200&&Math.abs(nn.y-P.y)<120)n.push(nn);return [n.length,SP.tree[0].c.width,SP.tree[0].c.height]})()")
        check('árvores maiores (46×56) perto do jogador',r[0]>0 and r[1]==46 and r[2]==56,r)
        # 2. copa transparente quando você passa por trás
        r=await ev(pg,"""(async()=>{const n=nodes.find(nn=>nn.type==='tree'&&Math.abs(nn.x-P.x)<240&&Math.abs(nn.y-P.y)<160);__dev.tp(n.x,n.y-16);await new Promise(r=>setTimeout(r,700));const a=n._fa;
          __dev.tp(n.x,n.y+30);await new Promise(r=>setTimeout(r,700));return [+a.toFixed(2),+(n._fa||1).toFixed(2)]})()""")
        check('árvore fica transparente com você atrás e volta depois',r[0]<.6 and r[1]>.9,r)
        await ev(pg,GO)
        # 3. capim: existe, balança, abre quando você passa e é cortado pela arma
        await pg.wait_for_timeout(500)
        r=await ev(pg,"CL.gN"); check('capim alto desenhado na tela',r>60,r)
        await ev(pg,"(()=>{for(let i=0;i<12;i++){const g=grassKind(Math.floor(P.x/TS),Math.floor(P.y/TS));if(g)break;P.x+=16}cam.x=P.x;return 0})()")
        await pg.keyboard.down('KeyD'); r=0
        for _ in range(8): await pg.wait_for_timeout(70); r=max(r,await ev(pg,"GBEND.size"))
        await pg.keyboard.up('KeyD')
        check('capim se curva quando você passa',r>0,r)
        r=await ev(pg,"(()=>{wield('espada');return GCUT.size})()")
        for _ in range(4): await tap(pg,'KeyJ',after=350)
        r2=await ev(pg,"[GCUT.size,CL.cut]")
        check('golpe da arma corta o capim',r2[0]>r,[r,r2])
        await shot(pg,'t29_capim_cortado.png',200)
        # 4. pegadas na areia
        r=await ev(pg,"""(async()=>{const I=ISLB[1];let s=null;for(let y=I.cy-50;y<I.cy+50&&!s;y++)for(let x=I.cx-60;x<I.cx+60;x++){let ok=true;for(let a=0;a<5;a++){const k=y*W+x+a;if(tiles[k]!==2||nodeGrid[k])ok=false}if(ok){s=[x*16+8,y*16+8];break}}
          __dev.tp(s[0],s[1]);FP.length=0;return s})()""")
        await pg.keyboard.down('KeyD'); await pg.wait_for_timeout(700); await pg.keyboard.up('KeyD')
        r=await ev(pg,"FP.length"); check('pegadas ficam na areia',r>=3,r)
        await shot(pg,'t29_pegadas.png',100)
        # 5. entardecer (cor dourada) e noite
        await ev(pg,GO); await ev(pg,"(()=>{dayT=.48;return 0})()"); await shot(pg,'t29_entardecer.png',1200)
        await ev(pg,"(()=>{dayT=.03;return 0})()"); await shot(pg,'t29_amanhecer.png',1200)
        # 6. desempenho
        await ev(pg,GO); await ev(pg,"(()=>{dayT=.3;return 0})()")
        f=await ev(pg,FPS); check('floresta do Naufrágio de dia: 58+ fps',f>=58,f)
        await ev(pg,"(()=>{__dev.tp(VIL.x,VIL.y+30);return 0})()"); await pg.wait_for_timeout(800)
        f=await ev(pg,FPS); check('Porto Remendo: 58+ fps',f>=58,f)
        await shot(pg,'t29_porto.png',100)
        await ev(pg,"(()=>{const I=ISLB[2];__dev.tp(I.cx*TS+8,I.cy*TS+8);P.boat=false;return 0})()"); await pg.wait_for_timeout(800)
        f=await ev(pg,FPS); check('Brejo: 58+ fps',f>=58,f)
        await shot(pg,'t29_brejo.png',100)
        # 7. opções desligam
        await ev(pg,GO)
        r=await ev(pg,"(async()=>{settings.efx=false;settings.vin=false;await new Promise(r=>setTimeout(r,300));const a=CL.gN;settings.efx=true;settings.vin=true;await new Promise(r=>setTimeout(r,300));return [a,CL.gN]})()")
        check('opção "Vida no mundo" desliga o capim e volta',r[0]==0 and r[1]>0,r)
        r=await ev(pg,"OPT.some(o=>o[0]==='efx')&&OPT.some(o=>o[0]==='vin')"); check('opções novas no menu',r,r)
        check('sem erros no console',not errs,errs[:3])
        await b.close()
run(main)
