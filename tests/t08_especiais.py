import asyncio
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
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        await ev(pg,"wield('espada');enemies=enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)>500)")
        for w in ['espada','lanca','clava']:
            await ev(pg,f"(()=>{{wield('{ {"espada":"espada","lanca":"lanca","clava":"maca"}[w] }');P.fury=100;P.sta=P.maxSta;for(let i=0;i<3;i++){{const e=spawnEnemy('slime',P.x+30+i*12,P.y+(i-1)*14,{{noElite:1}});e.state='stun';e.t=9;e.hp=e.max=500}};P.fx=1;P.fy=0}})()")
            await pg.wait_for_timeout(600); await pg.keyboard.down('KeyJ'); await pg.wait_for_timeout(150); print('  apos 150ms',await ev(pg,'P.state+" "+curWeapon()+" hs "+hitstop.toFixed(2)+" slow "+slow')); await pg.wait_for_timeout(800); await pg.keyboard.up('KeyJ'); await pg.wait_for_timeout(140)
            s=await ev(pg,"JSON.stringify([eq.a1&&eq.a1.id,eq.a2&&eq.a2.id,P.ws])+P.state+' '+P.spec+' fury '+Math.round(P.fury)"); await pg.screenshot(path=O+f'07_especial_{w}.png'); await pg.wait_for_timeout(800)
            print('especial',w,s,'dano nos alvos',await ev(pg,"enemies.filter(e=>e.type==='slime'&&!e.dead).map(e=>500-e.hp).join(',')"))
            await ev(pg,"enemies=enemies.filter(e=>e.type!=='slime')")
        print('errs',errs[:8]); await b.close()
asyncio.run(main())
