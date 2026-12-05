import asyncio,json
from playwright.async_api import async_playwright
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
URL=(ROOT/'index.html').as_uri()+'#dev'
O=str(ROOT/'tests'/'out')+'/'
os.makedirs(O,exist_ok=True)
LAUNCH=dict(args=['--no-sandbox'],**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}))
PAD="""(()=>{window.__pad={buttons:Array(17).fill(0).map(()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'Xbox',index:0,mapping:'standard',timestamp:0};window.__usePad=false;const o=navigator.getGamepads.bind(navigator);navigator.getGamepads=()=>window.__usePad?[window.__pad]:o()})()"""
async def tap(pg,k,hold=60,after=150):
    await pg.keyboard.down(k); await pg.wait_for_timeout(hold); await pg.keyboard.up(k); await pg.wait_for_timeout(after)
async def btn(pg,i,after=200):
    await pg.evaluate(f"__pad.buttons[{i}].pressed=true;__pad.buttons[{i}].value=1"); await pg.wait_for_timeout(90)
    await pg.evaluate(f"__pad.buttons[{i}].pressed=false;__pad.buttons[{i}].value=0"); await pg.wait_for_timeout(after)
async def ev(pg,js): return await pg.evaluate(js)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        ctx=await b.new_context(viewport={'width':1280,'height':720}); await ctx.add_init_script(PAD)
        pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        # save antigo da v0.4 no espaço 2
        await ev(pg,"localStorage.setItem('ilheu-v3-slot2',JSON.stringify({v:4,seed:5,day:9,dayT:.3,p:{x:100,y:100,hp:80,fome:50},inv:{},flags:{boss1:1},coins:30,pt:600}));localStorage.setItem('ilheu-v3-last','2')")
        await pg.reload(); await pg.wait_for_timeout(1200)
        print('cont hidden',await ev(pg,"$('bCont').hidden"),'slots visible',await ev(pg,"!$('bSlots').hidden"))
        await ev(pg,"openScr('slots',{mode:'load'})"); await pg.wait_for_timeout(300); await pg.screenshot(path=O+'29_slots.png')
        await ev(pg,"SCR.slots.act(scr.rows[1])"); await pg.wait_for_timeout(500)
        print('after old load',await ev(pg,"state+' '+(scr&&scr.mode)")); await pg.screenshot(path=O+'30_old_save.png')
        await ev(pg,"closeScr();newGame(1)"); await pg.wait_for_timeout(800)
        if await ev(pg,'state')=='dialog': await ev(pg,'pickDlg(0)')
        # conversas e lojas
        await ev(pg,"earn(2000);flags.lot=1;for(const p of PJ){(flags.pjd||(flags.pjd={}))[p.id]=1}addAvailNPCs();flags.metIara=1")
        for nid in ['iara','bento','rute','nena','tiao','cida','joca','clara','abel','nico']:
            await ev(pg,f"npcTalk(npcs.find(n=>n.id==='{nid}'))"); await pg.wait_for_timeout(120)
            t=await ev(pg,"$('dtitle').textContent+' | '+[...document.querySelectorAll('#dchoices .choice')].map(b=>b.textContent).join(' / ')"); print(nid,'->',t)
            if nid=='nena':
                await ev(pg,"pickDlg(2)"); await pg.wait_for_timeout(200); print('  boato:',(await ev(pg,"$('dtext').textContent"))[:80]); await ev(pg,"pickDlg(0)")
            else: await ev(pg,"pickDlg(dlg.ch.length-1)")
            await pg.wait_for_timeout(100)
        await ev(pg,"openScr('shop',{shop:'joca',tab:0})"); await pg.wait_for_timeout(200); await pg.screenshot(path=O+'31_joca.png')
        r=await ev(pg,"(()=>{const r=scr.rows.find(r=>r.id==='up:lote2');shopDo(r,1);const r3=SCR.shop.rows().find(r=>r.id==='up:lote3');return flags.lote2+' lote3 visivel '+!!r3+' rect '+JSON.stringify(lotRect())})()"); print('lote2',r); await ev(pg,"closeScr()")
        await ev(pg,"give('tainha',2,true);give('nacar',1,true);give('papagaio',1,true);openScr('museum')"); await pg.wait_for_timeout(200)
        for i in range(3): await ev(pg,"SCR.museum.act(scr.rows[0])"); await pg.wait_for_timeout(120)
        print('museu',await ev(pg,"JSON.stringify(flags.mus)+' r '+flags.musR")); await pg.wait_for_timeout(900); await pg.screenshot(path=O+'32_museu.png'); await ev(pg,"closeScr()")
        # barco do Nico
        await ev(pg,"flags.seen5=1;openScr('ferry')"); await pg.wait_for_timeout(200); print('ferry rows',await ev(pg,"scr.rows.map(r=>r.d.n).join(',')"))
        c0=await ev(pg,"coins"); await ev(pg,"SCR.ferry.act(scr.rows.find(r=>r.d.n.startsWith('Recife')))"); await pg.wait_for_timeout(1800)
        print('ferry island',await ev(pg,"islAt(P.x,P.y)"),'coins',c0,'->',await ev(pg,'coins'),'raft',await ev(pg,"!!raft"))
        # objetos novos: ninho e ostra
        r=await ev(pg,"(()=>{const n=nodes.find(n=>n.type==='ninho'&&!n.gone);if(!n)return'sem ninho';const o=inv.ovo||0;NACT.ninho(n);return (inv.ovo||0)-o})()"); print('ninho ovos',r)
        # salvar com troféu e pintura no lote, recarregar
        await ev(pg,"""(()=>{const L=lotRect();placeFurn('trofeu',L.x0+1,L.y0+1,{it:'trofeu5',v:5});placeFurn('pintura',L.x0+3,L.y0+1,{it:'pintura6',v:6});placeFurn('baugrande',L.x0+5,L.y0+1,{store:{madeira:9}});placeFurn('aquario',L.x0+7,L.y0+1,{aq:['dourado']});placeFurn('covo',L.x0+3,L.y1+2,{cat:2});flags.fc={tainha:3};save()})()""")
        await pg.reload(); await pg.wait_for_timeout(1200)
        print('cont visible',await ev(pg,"!$('bCont').hidden"))
        await ev(pg,"loadGame(readSlot(1),1)"); await pg.wait_for_timeout(800)
        print('loaded furn',await ev(pg,"furn.filter(f=>['trofeu','pintura','baugrande','aquario','covo'].includes(f.type)).map(f=>f.type+':'+(f.it||'')+':'+f.v+':'+JSON.stringify(f.store||f.aq||f.cat||'')).join(' ')"))
        print('flags kept',await ev(pg,"flags.lot+' '+flags.lote2+' '+JSON.stringify(flags.pjd)+' fc '+JSON.stringify(flags.fc)"))
        r=await ev(pg,"(()=>{const f=furn.find(f=>f.type==='trofeu');__dev.tp(f.x,f.y+20);P.fx=0;P.fy=-1;const tx=Math.floor((P.x)/16),ty=Math.floor((P.y-3-13)/16);grabThing();return inv.trofeu5})()"); print('grab trofeu ->',r)
        # controle: menu Pesca com o pad
        await ev(pg,"window.__usePad=true"); await pg.wait_for_timeout(300)
        await btn(pg,8,300); print('pad bag',await ev(pg,"scr&&scr.id+':'+scr.tab"))
        for i in range(4): await btn(pg,5,150)
        print('pad tab',await ev(pg,"scr&&scr.tab")); await pg.screenshot(path=O+'33_pad_pesca.png')
        await btn(pg,1,300); print('closed',await ev(pg,'state'))
        print('errs',errs[:10])
        await b.close()
asyncio.run(main())
