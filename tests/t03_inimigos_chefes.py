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
        print('lot water',await ev(pg,"(()=>{flags.lot=1;const L=lotRect();return [canPlace('armadilha',L.x0+3,L.y1+2),canPlace('covo',L.x0+5,L.y1+3)]})()"))
        # inimigos do recife: perto da enseada
        await ev(pg,"wield('espadanacar');P.maxHp=P.hp=9999")
        await ev(pg,"(()=>{const c=TRAILS[5].cove;__dev.tp(c.x*16+8,c.y*16+8)})()"); await pg.wait_for_timeout(500)
        await ev(pg,"""(()=>{enemies=enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)>400);const s=(t,dx,dy)=>{const e=spawnEnemy(t,P.x+dx,P.y+dy,{noElite:1});e.state='chase';return e};s('reicrab',40,0);s('gull',-40,-20);s('gull',-50,10)})()""")
        await pg.wait_for_timeout(2500); await pg.screenshot(path=O+'23_recife_luta.png')
        st=await ev(pg,"enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)<200).map(e=>e.type+':'+e.state+(e.loot?':loot':'')).join(' ')"); print('recife foes',st)
        # caranguejo-rei: golpe de frente é bloqueado
        r=await ev(pg,"""(()=>{const e=enemies.find(e=>e.type==='reicrab');e.x=P.x+18;e.y=P.y;e.fa=Math.PI;e.state='chase';P.fx=1;P.fy=0;const h0=e.hp;startAttack(0,{x:1,y:0});return [h0,guarded(e)]})()"""); await pg.wait_for_timeout(500)
        print('front hit',r,await ev(pg,"enemies.find(e=>e.type==='reicrab').hp"))
        # aparo abre a guarda
        r=await ev(pg,"""(()=>{const e=enemies.find(e=>e.type==='reicrab');P.state='block';P.blockT=0.05;P.inv=0;P.rollIF=0;const res=hurtPlayer(18,e.x,e.y,e);return res+' '+e.state+' guard:'+guarded(e)})()"""); print('parry',r)
        await pg.wait_for_timeout(100); r=await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='reicrab');P.state='idle';const h0=e.hp;startAttack(0,{x:1,y:0});return h0})()"); await pg.wait_for_timeout(450)
        print('after parry hit',r,'->',await ev(pg,"(enemies.find(e=>e.type==='reicrab')||{hp:'dead'}).hp"))
        # enguias
        await ev(pg,"""(()=>{const g=GROUPS.find(g=>g.comp[0]==='eel');__dev.tp(g.x+30,g.y);enemies.filter(e=>e.type==='eel'&&e.grp===g).forEach(e=>{e.x=g.x;e.y=g.y})})()"""); await pg.wait_for_timeout(300)
        await ev(pg,"(()=>{const g=GROUPS.find(g=>g.comp[0]==='eel');if(tileAt(g.x+30,g.y)<2){__dev.tp(g.x,g.y-34)}})()"); await pg.wait_for_timeout(3000)
        print('eel',await ev(pg,"enemies.filter(e=>e.type==='eel'&&hyp(e.x-P.x,e.y-P.y)<150).map(e=>e.state+':'+(e.sub?'sub':'up')).join(' ')")); await pg.screenshot(path=O+'24_enguia.png')
        # cinzas
        await ev(pg,"(()=>{const c=TRAILS[6].cove;__dev.tp(c.x*16+8,c.y*16+8)})()"); await pg.wait_for_timeout(400)
        await ev(pg,"""(()=>{enemies=enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)>400);const s=(t,dx,dy)=>{const e=spawnEnemy(t,P.x+dx,P.y+dy,{noElite:1});e.state='chase';return e};s('salam',60,0);s('bat',-30,-30);s('bat',-40,10);s('saqf',90,30)})()""")
        await pg.wait_for_timeout(3500); await pg.screenshot(path=O+'25_cinzas_luta.png')
        print('cinzas foes',await ev(pg,"enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)<250).map(e=>e.type+':'+e.state).join(' ')"),'fires',await ev(pg,'fires.length'),'lobs',await ev(pg,'lobs.length'),'hp',await ev(pg,'P.hp'))
        # lava
        r=await ev(pg,"(()=>{for(let k=0;k<tiles.length;k++)if(tiles[k]===14&&islT[k]===6){const x=k%W,y=(k/W)|0;enemies=enemies.filter(e=>hyp(e.x-x*16,e.y-y*16)>300);__dev.tp(x*16+8,y*16+8);return P.hp}})()"); await pg.wait_for_timeout(1500)
        print('lava hp',r,'->',await ev(pg,'P.hp'))
        # chefes
        for bt,i in [('arraia',5),('ferreiro',6)]:
            await ev(pg,f"(()=>{{const A=ARENA[{i}];enemies=enemies.filter(e=>!(hyp(e.x-A.x,e.y-A.y)<300&&!EN[e.type].boss));__dev.tp(A.x-50,A.y+30);P.hp=9999}})()"); await pg.wait_for_timeout(300)
            seen=set()
            for k in range(14):
                await pg.wait_for_timeout(500)
                s=await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');return e?e.state+'|'+e.hp:'none'}})()"); seen.add(s.split('|')[0])
                if k==5: await pg.screenshot(path=O+f'26_{bt}_a.png')
                if k==6: await ev(pg,f"(()=>{{const e=enemies.find(e=>e.type==='{bt}');e.hp=e.max*.45}})()")
                if k==11: await pg.screenshot(path=O+f'27_{bt}_b.png')
            print(bt,'states',sorted(seen))
        # matar chefe -> troféu
        await ev(pg,"(()=>{const e=enemies.find(e=>e.type==='ferreiro');e.hp=1;damageEnemy(e,50,false,P.x,P.y,null)})()"); await pg.wait_for_timeout(3000)
        print('boss6',await ev(pg,"flags.boss6+' trofeu '+inv.trofeu6+' frag '+inv.fragmento"))
        # desafio do boneco
        await ev(pg,"__dev.tp(VIL.spots.rute.x,VIL.spots.rute.y+10);flags.desafio=1;flags.dch=0"); await pg.wait_for_timeout(300)
        r=await ev(pg,"(()=>{const d=enemies.find(e=>e.type==='dummy');const out=[];for(let i=0;i<3;i++){P.state='block';P.blockT=.05;P.inv=0;out.push(hurtPlayer(0,d.x,d.y,d,{train:1}))}return out.join(',')+' ok:'+flags.desafioOk+' coins '+coins})()"); print('desafio',r)
        await pg.wait_for_timeout(800)
        if await ev(pg,'state')=='dialog': await pg.screenshot(path=O+'28_desafio.png'); await ev(pg,'pickDlg(0)')
        print('errs',errs[:10])
        await b.close()
asyncio.run(main())
