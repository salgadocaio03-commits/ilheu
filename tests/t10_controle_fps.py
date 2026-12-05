import asyncio
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'index.html').as_uri()+'#dev'
O=str(ROOT/'tests'/'out')+'/'
os.makedirs(O,exist_ok=True)
LAUNCH=dict(args=['--no-sandbox'],**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
PAD="""(()=>{window.__pad={buttons:Array(17).fill(0).map(()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'Xbox',index:0,mapping:'standard',timestamp:0};window.__usePad=false;const o=navigator.getGamepads.bind(navigator);navigator.getGamepads=()=>window.__usePad?[window.__pad]:o()})()"""
FPS="new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})"
async def ev(pg,js): return await pg.evaluate(js)
async def btn(pg,i,hold=90,after=200):
    await ev(pg,f"__pad.buttons[{i}].pressed=true;__pad.buttons[{i}].value=1"); await pg.wait_for_timeout(hold)
    await ev(pg,f"__pad.buttons[{i}].pressed=false;__pad.buttons[{i}].value=0"); await pg.wait_for_timeout(after)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        ctx=await b.new_context(viewport={'width':1280,'height':720}); await ctx.add_init_script(PAD); pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        for k in ['Enter','Enter','Enter']:
            await pg.keyboard.press(k); await pg.wait_for_timeout(700)
        await ev(pg,"window.__usePad=true;tools.espada=1;P.wc='espada';enemies=enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)>400)"); await pg.wait_for_timeout(300)
        # mapa pelo controle: Select abre, Mapa via RB, RT zoom
        await btn(pg,8,after=300)
        for i in range(6):
            if await ev(pg,"scr&&scr.tab")==3: break
            await btn(pg,5,after=150)
        await btn(pg,7,after=250); await btn(pg,7,after=250); print('pad zoom',await ev(pg,"mapV.z"))
        await ev(pg,"__pad.axes[0]=.9"); await pg.wait_for_timeout(400); await ev(pg,"__pad.axes[0]=0"); await btn(pg,6,after=200); print('pad zoom out',await ev(pg,"mapV.z"))
        await pg.screenshot(path=O+'12_mapa_pad.png'); await btn(pg,1,after=300); print('fechou',await ev(pg,'state'))
        # investida e especial no controle
        await ev(pg,"(()=>{const e=spawnEnemy('slime',P.x+50,P.y,{noElite:1});e.state='stun';e.t=20;e.hp=e.max=500;P.fx=1;P.fy=0})()")
        await btn(pg,1,hold=60,after=40); await btn(pg,2,hold=60,after=120); print('pad investida',await ev(pg,"!!(P.atkA&&P.atkA.dash)"))
        await pg.wait_for_timeout(500); await ev(pg,"P.fury=100;P.sta=P.maxSta;__pad.buttons[2].pressed=true;__pad.buttons[2].value=1")
        for i in range(12):
            await pg.wait_for_timeout(100); print('   ',i,await ev(pg,"P.state+' ct '+(P.ct||0).toFixed(2)+' fury '+Math.round(P.fury)+' B.atk '+B.atk"))
        await ev(pg,"__pad.buttons[2].pressed=false;__pad.buttons[2].value=0"); await pg.wait_for_timeout(120); print('pad especial',await ev(pg,"P.state+' '+P.spec"))
        # desempenho nas fases 3
        for bt,i in [('warden',3),('ferreiro',6),('golem',1)]:
            await ev(pg,f"(()=>{{const A=ARENA[{i}];__dev.tp(A.x-40,A.y+30);P.hp=P.maxHp=99999}})()"); await pg.wait_for_timeout(1500)
            await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');e.hp=e.max*.3}})()"); await pg.wait_for_timeout(4000)
            print(bt,'fase3 fps',await ev(pg,FPS))
        print('errs',errs[:8]); await b.close()
asyncio.run(main())
