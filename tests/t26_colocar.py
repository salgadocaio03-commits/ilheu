"""Fincar a bandeira e colocar estações e defesas pela barra de atalhos, como o jogador faz (tecla F)."""
from h7 import *
PLACE="""(id=>{let spot=null;for(let k=0;k<tiles.length&&!spot;k++){if(islT[k]!==20||tiles[k]<2||tiles[k]===7)continue;const tx=k%W,ty=k/W|0;if(tiles[k+1]<2||tiles[k+2]<2||nodeGrid[k+1]||nodeGrid[k+2])continue;spot=[tx,ty]}
 __dev.tp(spot[0]*TS+8,spot[1]*TS+12);P.fx=1;P.fy=0;P.boat=false;state='play';selId=id;return [curList().includes(id),spot]})"""
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        r=await ev(pg,"(()=>{const miss=Object.keys(IT).filter(i=>IT[i].place&&!HOT.includes(i));return miss})()")
        check('todo item de colocar está na barra de atalhos',r==[],r)
        await ev(pg,"__dev.give('bandeira',1);__dev.give('forjab',1);__dev.give('murom',1);0")
        r=await ev(pg,PLACE+"('bandeira')"); check('bandeira aparece na barra',r[0],r)
        await tap(pg,'KeyF',after=400)
        r=await ev(pg,"[flags.base,inv.bandeira||0,furn.some(f=>f.type==='bandeira')]")
        check('F finca a bandeira na ilhota de base',r==[20,0,True],r)
        for it in ['forjab','murom']:
            await ev(pg,"(()=>{P.y+=40;return 0})()")
            r=await ev(pg,PLACE.replace("islT[k]!==20","islT[k]!==20||Math.abs(k%W-P.x/TS)<3")+f"('{it}')")
            await tap(pg,'KeyF',after=400)
            r=await ev(pg,f"[inv['{it}']||0,furn.some(f=>f.type==='{it}')]")
            check(f'F coloca {it} na base',r==[0,True],r)
        r=await ev(pg,"(()=>{__dev.give('bandeira',1);__dev.tp(startPt.x,startPt.y);P.fx=1;P.fy=0;selId='bandeira';return 0})()")
        await tap(pg,'KeyF',after=400)
        r=await ev(pg,"[inv.bandeira,flags.base]")
        check('fora de uma ilhota de base a bandeira não finca',r==[1,20],r)
        r=await ev(pg,"buildMsg('bandeira')")
        check('o aviso diz qual ilhota de base fica mais perto',r.startswith('A bandeira vai numa ilhota de base (a mais perto: Ilhota'),r)
        r=await ev(pg,"(()=>{flags.lot=1;const L=lotRect();const tx=(L.x0+L.x1)>>1,ty=(L.y0+L.y1)>>1;return [canPlace('bandeira',tx,ty),canPlace('mesa',tx,ty)||canPlace('mesa',tx+1,ty)]})()")
        check('no lote do porto a bandeira não finca (os móveis continuam podendo)',r==[False,True],r)
        r=await ev(pg,"(()=>{__dev.give('bandeira',1);__dev.tp(startPt.x,startPt.y);P.fx=1;P.fy=0;selId='bandeira';useSel();return document.body.innerText.includes('a mais perto')})()")
        check('o aviso da bandeira aparece grande na tela',r==True,r)
        check('sem erros no console',errs==[],errs)
        await b.close()
run(main)
