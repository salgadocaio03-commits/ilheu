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
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        # 1. Iara e lote
        await ev(pg,"earn(400);const n=npcs.find(n=>n.id==='iara');__dev.tp(n.x,n.y+14);P.fx=0;P.fy=-1"); await pg.wait_for_timeout(300)
        await ev(pg,"npcTalk(npcs.find(n=>n.id==='iara'))"); await pg.wait_for_timeout(400); await pg.screenshot(path=O+'10_iara.png')
        await ev(pg,"pickDlg(1)"); await pg.wait_for_timeout(300)
        print('lot',await ev(pg,"flags.lot+' coins '+coins+' state '+state"))
        if await ev(pg,'state')=='dialog': await ev(pg,'pickDlg(0)')
        r=await ev(pg,"(()=>{const L=lotRect();return [canPlace('parede',L.x0+1,L.y0+1),canPlace('parede',L.x0-3,L.y0+1),canPlace('armadilha',L.x0+3,L.y1+2),tiles[(L.y1+2)*W+L.x0+3]]})()"); print('canPlace in/out/trap',r)
        # 2. quarto fechado
        await ev(pg,"""(()=>{const L=lotRect(),x0=L.x0+2,y0=L.y0+1;for(let x=x0;x<=x0+5;x++){placeFurn('parede',x,y0);placeFurn(x===x0+3?'porta':'parede',x,y0+4)}for(let y=y0+1;y<=y0+3;y++){placeFurn('parede',x0,y);placeFurn('parede',x0+5,y)}placeFurn('cama',x0+2,y0+2,null);placeFurn('fogao',x0+4,y0+2,null);
          placeFurn('trofeu',x0+1,y0+2,{it:'trofeu1',v:1});placeFurn('aquario',x0+3,y0+2,{aq:['dourado','papagaio']});calcComfort(true);__dev.tp((x0+3)*16+8,(y0+7)*16)})()""")
        await pg.wait_for_timeout(700)
        print('rooms',await ev(pg,"rooms.length+' comfort '+comfort+' lv '+comfortLv+' home '+!!homeSet"))
        await pg.screenshot(path=O+'11_roof_out.png')
        await ev(pg,"(()=>{const L=lotRect();__dev.tp((L.x0+5)*16+8,(L.y0+3)*16+8)})()"); await pg.wait_for_timeout(900); await pg.screenshot(path=O+'12_roof_in.png')
        print('roomAt',await ev(pg,"roomAt(P.x,P.y-3)"))
        # 3. projetos
        await ev(pg,"equip('moch',{u:nextU(),id:'mochmerc',n:1,x:0,y:0,r:0,d:{}});give('madeira',300,true);give('pedra',200,true);give('fibra',100,true);give('ferro',40,true);give('casco',20,true);give('couro',20,true);give('osso',20,true)")
        await ev(pg,"__dev.tp(VIL.x,VIL.y+30);openScr('board',{tab:1})"); await pg.wait_for_timeout(300); await pg.screenshot(path=O+'13_projetos.png')
        for i in range(6):
            await ev(pg,f"(()=>{{if(state!=='scr')openScr('board',{{tab:1}});pjDonate(PJ[{i}]);if(state==='dialog')pickDlg(0)}})()"); await pg.wait_for_timeout(150)
        print('pjd',await ev(pg,"JSON.stringify(flags.pjd)"),'npcs',await ev(pg,"npcs.filter(n=>!n.vill).map(n=>n.id).join(',')"),'map5',await ev(pg,"flags.map5"))
        if await ev(pg,'state')!='play': await ev(pg,"closeScr&&scr&&closeScr();state='play'")
        await ev(pg,"__dev.tp(VIL.x+200,VIL.y+30)"); await pg.wait_for_timeout(500); await pg.screenshot(path=O+'14_obras_prontas.png')
        await ev(pg,"openScr('bag',{tab:3})"); await pg.wait_for_timeout(400); await pg.screenshot(path=O+'15_mapa_farol.png'); await ev(pg,"closeScr()")
        # 4. mercado
        print('mkt',await ev(pg,"JSON.stringify(mktHot())+' price '+sellPrice('cida',mktHot()[0])+' vs tiao '+sellPrice('tiao',mktHot()[0])"))
        await ev(pg,"give('tainha',3,true);give(mktHot()[0],2,true);openScr('shop',{shop:'cida',tab:1})"); await pg.wait_for_timeout(300); await pg.screenshot(path=O+'16_mercado.png'); await ev(pg,"closeScr()")
        # 5. pesca: distribuição
        d=await ev(pg,"""(()=>{const o={};for(const env of ['mar','lagoa','brejo','ossos','recife','cinzas','fundo']){const c={};for(let i=0;i<400;i++){const f=pickFish(env,2,3);c[f]=(c[f]||0)+1}o[env]=c}return JSON.stringify(o)})()"""); print('dist',d)
        await ev(pg,"for(const f of ['tainha','dourado','papagaio','peixebrasa','rainhalagoa'])catchFish(f,{bx:P.x,by:P.y});if(state==='dialog')pickDlg(0)"); await pg.wait_for_timeout(600)
        await ev(pg,"flags.rum={fenix:1};openScr('bag',{tab:4})"); await pg.wait_for_timeout(300); await pg.screenshot(path=O+'17_caderno.png')
        for i in range(8): await tap(pg,'ArrowDown',after=60)
        await pg.screenshot(path=O+'18_caderno_det.png'); await ev(pg,"closeScr()")
        # 6. pesca na jangada em mar aberto
        await ev(pg,"""(()=>{tools.vara=1;let best=null;for(let y=60;y<H-60&&!best;y+=7)for(let x=60;x<W-60;x+=7){const k=y*W+x;if(tiles[k]===0&&!landNear(x*16,y*16,8)){best=[x,y];break}}raft={x:best[0]*16+8,y:best[1]*16+8};P.x=raft.x;P.y=raft.y;board();P.fx=1;P.fy=0})()"""); await pg.wait_for_timeout(400)
        print('boat interact',await ev(pg,"JSON.stringify(findInteract())"),'env',await ev(pg,"envAt(P.x+30,P.y)"))
        await ev(pg,"startFish()"); await pg.wait_for_timeout(500); await pg.screenshot(path=O+'19_pesca_mar.png')
        await ev(pg,"P.fish.ph='bite';P.fish.t=1;P.fish.id='atum';buf.act=1"); await pg.wait_for_timeout(200)
        await pg.keyboard.down('KeyE'); await pg.wait_for_timeout(1200); await pg.screenshot(path=O+'20_briga.png'); await pg.keyboard.up('KeyE')
        print('reel',await ev(pg,"P.fish?JSON.stringify({ph:P.fish.ph,lbl:P.fish.lbl,prog:P.fish.prog.toFixed(2),ten:P.fish.ten.toFixed(2)}):'ended'"))
        await ev(pg,"endFish();disembark&&0;P.boat=false;__dev.tp(VIL.x,VIL.y+30)")
        # 7. torneio
        await ev(pg,"day=7;flags.tour=null;console.log(tourToday());tourJoin();tourCatch(flags.tour.id,99);dayT=(17-6)/24;cityHour(17)"); await pg.wait_for_timeout(300)
        print('tour',await ev(pg,"JSON.stringify(flags.tour)+' state '+state")); await pg.screenshot(path=O+'21_torneio.png')
        if await ev(pg,'state')=='dialog': await ev(pg,'pickDlg(0)')
        # 8. rotina noturna
        await ev(pg,"dayT=(20.5-6)/24;"); await pg.wait_for_timeout(9000)
        print('npc night',await ev(pg,"npcs.filter(n=>!n.vill).map(n=>n.id+':'+n.key+':'+Math.round(hyp(n.x-VIL.spots.taverna.x,n.y-VIL.spots.taverna.y))).join(' ')"))
        await ev(pg,"__dev.tp(VIL.spots.taverna.x,VIL.spots.taverna.y+30)"); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'22_taverna_noite.png')
        print('errs',errs[:10])
        await b.close()
asyncio.run(main())
