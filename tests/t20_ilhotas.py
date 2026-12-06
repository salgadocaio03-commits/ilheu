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
        if STAGE>=2:
            await ev(pg,"""window.spot=(il,id)=>{for(let k=0;k<tiles.length;k++)if(islT[k]===il&&(tiles[k]===3||tiles[k]===2)){const tx=k%W,ty=(k/W)|0;if(canPlace(id,tx,ty))return [tx,ty]}return null};0""")
            r=await ev(pg,"(()=>{flags.base=0;return [!!spot(20,'bandeira'),!!spot(1,'bandeira'),!!spot(1,'cama'),!!spot(20,'cama'),!!spot(1,'fogueira'),!!spot(3,'acamp')]})()")
            check('bandeira só em ilhota de base; cama só com base; fogueira e acampamento em qualquer lugar',r==[True,False,False,False,True,True],r)
            r=await ev(pg,"(()=>{const s=spot(20,'bandeira');const n=placeFurn('bandeira',s[0],s[1],FURNX('bandeira')||{});onBuilt('bandeira',n);return [flags.base,!!spot(20,'cama'),!!spot(1,'cama'),!!spot(21,'cama'),buildMsg('cama')]})()")
            check('bandeira na Enseada vira base: cama lá sim, fora não',r[0]==20 and r[1] and not r[2] and not r[3] and 'Enseada' in r[4],r)
            r=await ev(pg,"(()=>{flags.lot=1;const r=lotRect();let ok=false;for(let y=r.y0;y<=r.y1&&!ok;y++)for(let x=r.x0;x<=r.x1&&!ok;x++)if(canPlace('cama',x,y))ok=true;return ok})()")
            check('móvel no lote do porto continua valendo',r,r)
            r=await ev(pg,"(()=>{resetBag();const s=spot(21,'bandeira');const n=placeFurn('bandeira',s[0],s[1],FURNX('bandeira')||{});onBuilt('bandeira',n);return [flags.base,furn.filter(f=>f.type==='bandeira').length,gCount(bag,'bandeira'),known.bandeira]})()")
            check('trocar a bandeira muda a base e devolve a antiga',r[0]==21 and r[1]==1 and r[2]==1 and r[3]==1,r)
            await ev(pg,"(()=>{const f=furn.find(f=>f.type==='bandeira');__dev.tp(f.tx*TS+8,(f.ty+2)*TS+8);return 0})()"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=O+'92_bandeira.png')
            r=await ev(pg,"(()=>{const f=furn.find(f=>f.type==='bandeira');P.x=f.x;P.y=f.y+14;P.fx=0;P.fy=-1;P.boat=false;grabThing();return [flags.base,furn.some(f=>f.type==='bandeira'),gCount(bag,'bandeira')]})()")
            check('recolher a bandeira desfaz a base',r[0]==0 and not r[1] and r[2]==2,r)
        check('t20: sem erros',not errs,errs[:3])
        await b.close()
run(main)
