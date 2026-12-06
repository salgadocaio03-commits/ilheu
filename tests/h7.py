"""Ajudantes dos testes da v0.7 (mochila): abre o jogo, começa um jogo novo e confere resultados."""
import asyncio,os,sys,glob
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'index.html').as_uri()+'#dev'
O=str(ROOT/'tests'/'out')+'/'
os.makedirs(O,exist_ok=True)
CH=os.environ.get('CHROME') or (glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome') or [None])[0]
LAUNCH=dict(args=['--no-sandbox'],**({'executable_path':CH} if CH else {}))
FAILS=[]
def check(name,cond,info=''):
    print(('PASS ' if cond else 'FAIL ')+name+(('  '+str(info)) if info!='' and not cond else ''))
    if not cond: FAILS.append(name)
async def tap(pg,k,hold=60,after=150):
    await pg.keyboard.down(k); await pg.wait_for_timeout(hold); await pg.keyboard.up(k); await pg.wait_for_timeout(after)
async def ev(pg,js): return await pg.evaluate(js)
async def boot(p,new=True):
    b=await p.chromium.launch(**LAUNCH)
    pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
    if new:
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
    return b,pg,errs
def run(main):
    asyncio.run(main())
    print('RESULT',('FAIL '+','.join(FAILS)) if FAILS else 'ALL PASS')
    sys.exit(1 if FAILS else 0)
