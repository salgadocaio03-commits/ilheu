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
        print('1) jogo novo, jangada conhecida:',await ev(pg,"!!known.jangada"))
        # junta material de verdade no inventário e espera a dica
        await ev(pg,"give('madeira',14,true);give('fibra',8,true)"); await pg.wait_for_timeout(600)
        print('2) dica apareceu:',await ev(pg,"!!flags.tipRaft"))
        await pg.screenshot(path=O+'r3_dica.png')
        # abre o menu pelo teclado e vai até a aba Fabricar
        await tap(pg,'Tab',after=300)
        for i in range(5):
            if await ev(pg,"scr&&scr.tab")==1: break
            await tap(pg,'KeyE' if False else 'KeyR',after=200)
        rows=await ev(pg,"scr.rows.map(r=>r.rc&&r.rc.id).filter(Boolean)")
        print('3) aba',await ev(pg,"scr.tab"),'jangada na lista:','jangada' in rows)
        idx=rows.index('jangada') if 'jangada' in rows else -1
        await tap(pg,'ArrowDown',after=200); await pg.screenshot(path=O+'r4_fabricar_jangada.png')
        await tap(pg,'KeyE',after=400)
        print('4) fabricou:',await ev(pg,"inv.jangada"))
        await tap(pg,'Escape',after=300)
        # coloca na água de frente para o mar
        r=await ev(pg,"""(()=>{for(const[dx,dy,fx,fy]of[[0,1,0,1],[1,0,1,0],[-1,0,-1,0],[0,-1,0,-1]])for(let k=1;k<60;k++){const x=P.x+dx*k*8,y=P.y+dy*k*8;if(tileAt(x,y)<=1){P.x=x-dx*20;P.y=y-dy*20;P.fx=fx;P.fy=fy;selId='jangada';const ft=frontTile();if(canPlace('jangada',ft.tx,ft.ty)){useSel();return 'ok '+!!raft}}}return 'sem lugar'})()"""); print('5) colocou na água:',r)
        print('6) objetivo agora:',await ev(pg,"(GOALS.find(g=>!g.d())||{t:()=>''}).t()"))
        # save antigo da v0.5 sem a receita: ao carregar, destrava
        await ev(pg,"save();const d=readSlot(1);d.known={espada:1};d.flags.raftPlaced=0;localStorage.setItem('ilheu-v3-slot1',JSON.stringify(d))")
        await pg.reload(); await pg.wait_for_timeout(1200)
        await ev(pg,"loadGame(readSlot(1),1)"); await pg.wait_for_timeout(600)
        print('7) save travado carregado, jangada conhecida:',await ev(pg,"!!known.jangada"))
        print('erros',errs)
        await b.close()
asyncio.run(main())
