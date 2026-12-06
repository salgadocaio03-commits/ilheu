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
        await ev(pg,"wield('espadanacar')")
        for bt,i in [('golem',1),('toad',2),('warden',3),('arraia',5),('ferreiro',6)]:
            await ev(pg,f"(()=>{{const A=ARENA[{i}];enemies=enemies.filter(e=>EN[e.type].boss||hyp(e.x-A.x,e.y-A.y)>350);__dev.tp(A.x-40,A.y+30);P.hp=P.maxHp=99999}})()"); await pg.wait_for_timeout(2200)
            print(bt,'hp',await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');return e.hp+'/'+e.max+' '+e.state}})()"))
            for ph,frac in [(2,.6),(3,.3)]:
                await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');e.hp=e.max*{frac}}})()")
                seen=set()
                for k in range(16):
                    await pg.wait_for_timeout(400)
                    s=await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');return e.state+'|'+e.phase+'|'+hz.map(h=>h.k).join('+')+'|'+enemies.filter(s=>s.type==='wshade'&&!s.dead).length+'|'+(P.grab?'grab':'')}})()")
                    seen.add(s.split('|')[0]); 
                    if k==4: await pg.screenshot(path=O+f'10_{bt}_f{ph}.png')
                    if k==0: print('  fase',ph,s)
                print('  estados f%d:'%ph,sorted(seen),'| fim:',s)
        # golem: escudo quebra com aparo
        await ev(pg,"(()=>{const A=ARENA[1];__dev.tp(A.x-40,A.y+30)})()"); await pg.wait_for_timeout(500)
        r=await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='golem');e.shield=5;e.fa=Math.atan2(P.y-e.y,P.x-e.x);const g0=guarded(e);P.state='block';P.blockT=.05;P.inv=0;P.rollIF=0;e.state='punch';const r=hurtPlayer(18,e.x,e.y,e);return g0+' '+r+' shield '+e.shield+' st '+e.state+' fury '+Math.round(P.fury)})()"); print('golem escudo',r)
        # sapo: puxão e fuga
        await ev(pg,"(()=>{const A=ARENA[2];__dev.tp(A.x-40,A.y+30)})()"); await pg.wait_for_timeout(500)
        r=await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='toad');e.phase=3;toadGrab(e);return !!P.grab})()"); await pg.wait_for_timeout(200)
        await tap(pg,'KeyK',after=200); print('sapo puxão/fuga',r,await ev(pg,"(!P.grab)+' '+P.state"))
        r=await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='toad');toadGrab(e);return P.hp})()"); await pg.wait_for_timeout(1500); print('sapo mordida hp',r,'->',await ev(pg,'P.hp'))
        # matar chefe -> bênção
        await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='toad');e.state='idle';e.trans=false;e.hp=1;damageEnemy(e,99,false,P.x,P.y,null)})()"); await pg.wait_for_timeout(7000)
        print('bless',await ev(pg,"state+' '+(scr&&scr.id)+' opts '+JSON.stringify(flags.blessOpts)+' pend '+blessPending()")); await pg.screenshot(path=O+'11_bencao.png')
        await tap(pg,'Escape',after=200); print('esc bloqueado',await ev(pg,"scr&&scr.id"))
        await tap(pg,'KeyE',after=400); print('pegou',await ev(pg,"JSON.stringify(flags.bless)+' state '+state"))
        await ev(pg,"save()"); await pg.reload(); await pg.wait_for_timeout(1200); await ev(pg,"loadGame(readSlot(1),1)"); await pg.wait_for_timeout(5000)
        print('após carregar',await ev(pg,"JSON.stringify(flags.bless)+' pend '+blessPending()+' scr '+(scr&&scr.id)"))
        print('errs',errs[:8]); await b.close()
asyncio.run(main())
