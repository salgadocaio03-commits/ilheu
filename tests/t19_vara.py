"""Bug do Caio: com só a vara reforçada (ou a de mestre) não aparecia a opção de pescar."""
from h7 import *
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        r=await ev(pg,"""(()=>{const out=[];for(const v of ['vara','varaforte','varamestre']){resetBag();give(v,1,true);
          __dev.tp(40*TS,40*TS);raft={x:P.x,y:P.y};P.boat=true;P.fx=1;P.fy=0;const it=findInteract();out.push([v,tileAt(P.x,P.y),it&&it.k])}return out})()""")
        check('qualquer vara deixa pescar',all(x[1]==0 and x[2]=='fish' for x in r),r)
        check('t19: sem erros',not errs,errs[:3])
        await b.close()
run(main)
