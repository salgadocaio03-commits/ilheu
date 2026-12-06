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
FPS="new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        pg=await b.new_page(viewport={'width':1280,'height':720})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        # andar de verdade até a Iara com teclado e falar com E
        await ev(pg,"(()=>{const n=npcs.find(n=>n.id==='iara');n.route=[];__dev.tp(n.x,n.y+40)})()"); await pg.wait_for_timeout(300)
        await pg.keyboard.down('KeyW'); await pg.wait_for_timeout(450); await pg.keyboard.up('KeyW'); await pg.wait_for_timeout(200)
        print('interact',await ev(pg,"JSON.stringify((findInteract()||{}).l)"))
        await tap(pg,'KeyE',after=400); print('dialog',await ev(pg,"state+' '+$('dtitle').textContent"))
        await pg.screenshot(path=O+'34_iara_e.png'); await tap(pg,'Escape',after=200)
        if await ev(pg,'state')=='dialog': await ev(pg,"pickDlg(dlg.ch.length-1)")
        # boneco perto da Rute
        await ev(pg,"__dev.tp(VIL.spots.rute.x,VIL.spots.rute.y+20)"); await pg.wait_for_timeout(500); await pg.screenshot(path=O+'35_rute_boneco.png')
        print('dummy dist',await ev(pg,"(()=>{const d=enemies.find(e=>e.type==='dummy');return Math.round(hyp(d.x-VIL.spots.rute.x,d.y-VIL.spots.rute.y))})()"))
        # pegar troféu de volta
        await ev(pg,"flags.lot=1;give('trofeu1',1,true)")
        r=await ev(pg,"(()=>{const L=lotRect(),tx=L.x0+3,ty=L.y0+3;P.x=tx*16+8;P.y=(ty+1)*16+6;P.fx=0;P.fy=-1;selId='trofeu1';const ft=frontTile();useSel();const n=nodeGrid[ft.ty*W+ft.tx];const placed=n&&n.type+':'+n.it+':'+n.v;grabThing();return placed+' back:'+inv.trofeu1})()"); print('trofeu place/grab',r)
        # totem 5
        r=await ev(pg,"(()=>{give('fragmento',1,true);const t=TOTEMS.find(n=>n.isl===5);const hp=P.maxHp;interactWith({k:'node',n:t});return hp+'->'+P.maxHp+' '+flags.totem5})()"); print('totem5',r)
        if await ev(pg,'state')=='dialog': await pg.screenshot(path=O+'36_totem5.png'); await ev(pg,'pickDlg(0)')
        # objetivo com seta: lote
        r=await ev(pg,"(()=>{const i=GOALS.findIndex(g=>g.a==='lot');return i+' '+JSON.stringify(goalTarget('lot'))+' '+GOALS.length})()"); print('goal lot',r)
        # noite na cidade, 15 s de rotina
        await ev(pg,"dayT=(21-6)/24;__dev.tp(VIL.x,VIL.y+40)"); await pg.wait_for_timeout(15000)
        print('fps city night',await ev(pg,FPS)); await pg.screenshot(path=O+'37_cidade_noite.png')
        # noite nas Cinzas
        await ev(pg,"(()=>{const A=ARENA[6];__dev.tp(A.x-160,A.y)})()"); await pg.wait_for_timeout(1500)
        print('fps cinzas night',await ev(pg,FPS)); await pg.screenshot(path=O+'38_cinzas_noite.png')
        # farol aceso de noite
        await ev(pg,"(flags.pjd||(flags.pjd={})).farol=1;__dev.tp(VIL.farol.x-120,VIL.farol.y+30)"); await pg.wait_for_timeout(1200); await pg.screenshot(path=O+'39_farol_noite.png')
        print('errs',errs[:10])
        await b.close()
asyncio.run(main())
