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
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        # seta: objetivo no porto, ainda na ilha inicial
        await ev(pg,"wield('espada');flags.cooked=1;flags.wreck=1;placeFurn('cama',Math.floor(P.x/16)+3,Math.floor(P.y/16));flags.raftPlaced=0;known.jangada=1")
        await ev(pg,"settings.guia=true;0")
        await pg.wait_for_timeout(600); print('guia sem jangada',await ev(pg,"JSON.stringify(calcGuide()&&{lab:calcGuide().lab,fin:calcGuide().fin.lab})"),'goal',await ev(pg,"GOALS[goalIdx].t().slice(0,40)"))
        await ev(pg,"(()=>{for(let r=20;r<400;r+=8)for(let a=0;a<6.28;a+=.3){const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(tileAt(x,y)===1){raft={x,y};flags.raftPlaced=1;return}}})()"); await pg.wait_for_timeout(700)
        print('guia com jangada',await ev(pg,"JSON.stringify({lab:calcGuide().lab,goal:GOALS[goalIdx].t().slice(0,30)})")); await pg.screenshot(path=O+'01_seta_jangada.png')
        await ev(pg,"P.x=raft.x;P.y=raft.y;board()"); await pg.wait_for_timeout(500); print('no mar',await ev(pg,"calcGuide().lab")); await pg.screenshot(path=O+'02_seta_mar.png')
        await ev(pg,"P.boat=false;flags.metIara=1;flags.iara2=1;flags.lot=1;flags.boss1=0;GOALS.forEach(g=>0);const c=TRAILS[1].cove;__dev.tp(c.x*16+8,c.y*16-30)"); await pg.wait_for_timeout(700)
        print('na trilha',await ev(pg,"JSON.stringify({g:GOALS[goalIdx].t().slice(0,30),lab:calcGuide().lab,fin:calcGuide().fin.lab})")); await pg.screenshot(path=O+'03_seta_trilha.png')
        # mapa com zoom
        await tap(pg,'KeyM',after=400); print('map tab',await ev(pg,"scr&&scr.tab"))
        await pg.screenshot(path=O+'04_mapa_1x.png'); await tap(pg,'KeyX',after=300); await tap(pg,'KeyX',after=300); print('zoom',await ev(pg,"mapV.z"))
        await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(400); await pg.keyboard.up('ArrowRight'); await pg.screenshot(path=O+'05_mapa_4x.png')
        box=await pg.locator('#uiMapC').bounding_box(); await pg.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2); await pg.mouse.wheel(0,300); await pg.wait_for_timeout(200)
        print('wheel out',await ev(pg,"mapV.z")); await tap(pg,'KeyF',after=200); print('centro',await ev(pg,"[Math.round(mapV.cx),Math.round(mapV.cy),Math.round(P.x/16),Math.round(P.y/16)]"))
        await tap(pg,'Escape',after=300)
        # fogueiras
        r=await ev(pg,"""(()=>{const o={};for(const t of ['fogacamp','panela','brasa','descanso']){const n=nodes.find(n=>n.type===t);if(!n){o[t]='?';continue}if(t==='fogacamp')enemies.filter(e=>hyp(e.x-n.x,e.y-n.y)<170).forEach(e=>e.dead=true);o[t]=nodeLabel(n);NACT[t](n);if(state==='dialog'){o[t]+=' |'+$('dchoices').textContent;pickDlg(1)}o[t]+=' -> '+(scr&&scr.id);if(scr)closeScr()}return JSON.stringify(o)})()"""); print('fogueiras',r)
        # Fúria e investida
        await ev(pg,"__dev.tp(VIL.spots.rute.x+20,VIL.spots.rute.y+10)"); await pg.wait_for_timeout(300)
        await ev(pg,"(()=>{const e=spawnEnemy('boar',P.x+40,P.y,{noElite:1});e.hp=e.max=999;e.state='chase';P.fx=1;P.fy=0})()")
        await tap(pg,'KeyK',hold=40,after=60); await tap(pg,'KeyJ',after=300); print('investida',await ev(pg,"JSON.stringify({dash:!!(P.atkA&&P.atkA.dash),fury:Math.round(P.fury||0)})"))
        await ev(pg,"P.fury=100;hudDirty=true"); await pg.wait_for_timeout(200); await pg.screenshot(path=O+'06_furia_cheia.png')
        for w in ['espada','lanca','clava']:
            await ev(pg,f"wield('{ 'lanca' if w=='lanca' else 'maca' if w=='clava' else 'espada'}');P.fury=100;P.sta=P.maxSta")
            await pg.keyboard.down('KeyJ'); await pg.wait_for_timeout(500); await pg.keyboard.up('KeyJ'); await pg.wait_for_timeout(120)
            s=await ev(pg,"P.state+' '+P.spec+' fury '+Math.round(P.fury)"); await pg.screenshot(path=O+f'07_especial_{w}.png'); await pg.wait_for_timeout(700); print('especial',w,s)
        print('errs',errs[:8]); await b.close()
asyncio.run(main())
