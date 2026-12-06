import asyncio,json
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'index.html').as_uri()+'#dev'
O=str(ROOT/'tests'/'out')+'/'
os.makedirs(O,exist_ok=True)
LAUNCH=dict(args=['--no-sandbox'],**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
async def tap(pg,k,hold=60,after=150):
    await pg.keyboard.down(k); await pg.wait_for_timeout(hold); await pg.keyboard.up(k); await pg.wait_for_timeout(after)
async def ev(pg,js): return await pg.evaluate(js)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        pg=await b.new_page(viewport={'width':1280,'height':720})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        await ev(pg,"localStorage.clear()")
        print('boot errs',errs[:5])
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        print('state',await ev(pg,'__dev.state'),errs[:5])
        info=await ev(pg,"""(()=>{const c={};for(let k=0;k<islT.length;k++){const i=islT[k];if(tiles[k]>=2){c[i]=(c[i]||0)+1}}const t={};for(let k=0;k<tiles.length;k++)t[tiles[k]]=(t[tiles[k]]||0)+1;
        return JSON.stringify({land:c,tiles:t,arenas:Object.keys(ARENA),trails:Object.keys(TRAILS).map(i=>[i,Math.round(TRAILS[i].len)]),totems:TOTEMS.map(n=>n.isl),groups:GROUPS.length,gtypes:[...new Set(GROUPS.flatMap(g=>g.comp))],pois:POIS.length,spots:Object.keys(VIL.spots),lot:VIL.lot,npcs:npcs.map(n=>n.id),enemies:enemies.length,bosses:enemies.filter(e=>EN[e.type].boss).map(e=>e.type)})})()""")
        print(info)
        # cidade
        await ev(pg,"__dev.tp(VIL.x,VIL.y+40)"); await pg.wait_for_timeout(800); await pg.screenshot(path=O+'01_praca.png')
        await ev(pg,"__dev.tp(VIL.x-200,VIL.y+20)"); await pg.wait_for_timeout(600); await pg.screenshot(path=O+'02_cais.png')
        await ev(pg,"__dev.tp(VIL.farol.x-60,VIL.farol.y+40)"); await pg.wait_for_timeout(600); await pg.screenshot(path=O+'03_farol.png')
        await ev(pg,"(()=>{const L=VIL.lot;__dev.tp((L.x0+L.x1)/2*16,(L.y0-2)*16)})()"); await pg.wait_for_timeout(600); await pg.screenshot(path=O+'04_lote.png')
        await ev(pg,"__dev.tp(VIL.spots.hortas.x,VIL.spots.hortas.y+20)"); await pg.wait_for_timeout(600); await pg.screenshot(path=O+'05_hortas.png')
        # ilhas novas
        for i,nm in [(5,'06_recife_cove'),(6,'08_cinzas_cove')]:
            await ev(pg,f"(()=>{{const c=TRAILS[{i}].cove;__dev.tp(c.x*16+8,c.y*16+8)}})()"); await pg.wait_for_timeout(700); await pg.screenshot(path=O+nm+'.png')
        await ev(pg,"(()=>{const A=ARENA[5];__dev.tp(A.x,A.y+100)})()"); await pg.wait_for_timeout(700); await pg.screenshot(path=O+'07_recife_arena.png')
        await ev(pg,"(()=>{const A=ARENA[6];__dev.tp(A.hx-40,A.hy)})()"); await pg.wait_for_timeout(700); await pg.screenshot(path=O+'09_cinzas_arena.png')
        print('errs',errs[:8])
        fps=await ev(pg,"new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})")
        print('fps',fps)
        await b.close()
asyncio.run(main())
