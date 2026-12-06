import asyncio
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'index.html').as_uri()+'#dev'
O=str(ROOT/'tests'/'out')+'/'
os.makedirs(O,exist_ok=True)
LAUNCH=dict(args=['--no-sandbox'],**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
async def ev(pg,js): return await pg.evaluate(js)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        pg=await b.new_page(viewport={'width':1280,'height':720})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        for k in ['Enter','Enter','Enter','Enter']:
            await pg.keyboard.press(k); await pg.wait_for_timeout(700)
        await ev(pg,"earn(77);give('madeira',33,true);day=5;save()")
        txt=await ev(pg,"localStorage.getItem(SKEY(slot))")
        # navegador "novo"
        await ev(pg,"localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(1200)
        print('botão visível',await pg.is_visible('#bImp'),'continuar oculto',await ev(pg,"$('bCont').hidden"))
        await pg.click('#bImp'); await pg.wait_for_timeout(300)
        await pg.fill('#impTxt',txt[:50]); await pg.click('#uiList .rc >> nth=1'); await pg.click('#uiList .rc >> nth=1'); await pg.wait_for_timeout(300)
        print('texto inválido recusado',await ev(pg,"!readSlot(2)"))
        await pg.fill('#impTxt',txt); await pg.keyboard.press('Backspace'); await pg.keyboard.type('}')
        await pg.click('#uiList .rc >> nth=1'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=O+'20_importar.png')
        print('importou',await ev(pg,"!!readSlot(2)&&readSlot(2).day"),'continuar visível',await ev(pg,"!$('bCont').hidden"))
        await pg.click('#bCont'); await pg.wait_for_timeout(1200)
        print('carregou',await ev(pg,"state+' dia '+day+' conchas '+coins+' madeira '+inv.madeira"),errs)
        await b.close()
asyncio.run(main())
