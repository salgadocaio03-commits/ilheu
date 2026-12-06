"""v0.10 Ilhotas, Base e Descoberta."""
import os
from h7 import *
STAGE=int(os.environ.get('STAGE','9'))
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # --- Etapa 1: ilhotas ---
        r=await ev(pg,"""(()=>{const a=ISLETS.map(I=>[I.id,I.cx,I.cy,I.land||0]);const t0=tiles.slice(),s0=seed;genWorld(s0);const b=ISLETS.map(I=>[I.id,I.cx,I.cy]);
          let same=true;for(let i=0;i<tiles.length;i++)if(tiles[i]!==t0[i]){same=false;break}return [a,b,same]})()""")
        check('10 ilhotas criadas, iguais para a mesma semente',all(x[1] is not None for x in r[0]) and [x[:3] for x in r[0]]==r[1] and r[2],r[0])
        check('ilhotas de base com 200+ casas de terra',all(x[3]>=200 for x in r[0][:4]),[x[3] for x in r[0]])
        r=await ev(pg,"""(()=>{const t1=tiles.slice(),i1=islT.slice();const g=genIslets;window.genIslets=()=>{};genWorld(seed);window.genIslets=g;let bad=0;
          for(let i=0;i<tiles.length;i++){if(i1[i]>=20)continue;if(tiles[i]!==t1[i])bad++}genWorld(seed);return bad})()""")
        check('ilhas de hoje não mudam com as ilhotas',r==0,r)
        r=await ev(pg,"(()=>{const I=ISLB[20],A=ISLB[1];return hyp(I.cx-A.cx,I.cy-A.cy)})()")
        check('ilhota de base perto do Naufrágio',r<110,r)
        r=await ev(pg,"(()=>{const I=ISLB[20];__dev.tp(I.cx*TS+8,I.cy*TS+8);P.boat=false;return 0})()"); await pg.wait_for_timeout(900)
        r=await ev(pg,"[P.isl,$('areaN').textContent,nodes.filter(n=>islAt(n.x,n.y)>=20).length]")
        check('chegar mostra o nome da ilhota',r[0]==20 and 'Enseada' in r[1] and r[2]>20,r)
        await pg.screenshot(path=O+'90_ilhota_base.png')
        r=await ev(pg,"(()=>{const I=ISLB[24];raft={x:I.cx*TS+8,y:I.cy*TS+8};genWorld(seed);return [islAt(raft.x,raft.y),tileAt(raft.x,raft.y)]})()")
        check('jangada dentro de ilhota vai para a água',r[0]<20 and r[1]==0,r)
        r=await ev(pg,"(()=>{const n=nodes.find(n=>n.type==='cristal');resetBag();give('picareta',1,true);for(let i=0;i<3;i++)NACT.cristal(n);return [n.gone,gCount(bag,'pedralua')]})()")
        check('cristal da gruta dá pedra-da-lua',r[0] and r[1]>=1,r)
        for k,i in enumerate([24,25,26,27,29]):
            await ev(pg,f"(()=>{{const I=ISLB[{i}];__dev.tp(I.cx*TS+8,(I.cy+2)*TS+8);return 0}})()"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=O+f'91_ilhota_{i}.png')
        check('t20: sem erros',not errs,errs[:3])
        await b.close()
run(main)
