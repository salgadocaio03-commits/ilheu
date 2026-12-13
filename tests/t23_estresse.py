"""Estresse e desempenho: travadas (quadros longos), custo de cada parte, sessão longa com botões aleatórios,
salvar/carregar repetido, menus abrindo e fechando. Imprime um relatório e falha se algo passar do limite."""
import os,random,json
from h7 import *
TOUR=[('Naufrágio dia',"const I=ISLB[1];__dev.tp(I.cx*TS+8,I.cy*TS+8);dayT=.5"),('Naufrágio noite',"dayT=.95"),
 ('Porto dia',"__dev.tp(VIL.x,VIL.y);dayT=.5"),('Porto noite',"dayT=.95"),('Brejo',"const I=ISLB[2];__dev.tp(I.cx*TS+8,I.cy*TS+8);dayT=.5"),
 ('Ossos',"const I=ISLB[3];__dev.tp(I.cx*TS+8,I.cy*TS+8)"),('Recife',"const I=ISLB[5];__dev.tp(I.cx*TS+8,I.cy*TS+8)"),
 ('Cinzas noite',"const I=ISLB[6];__dev.tp(I.cx*TS+8,I.cy*TS+8);dayT=.95"),('Ilhota base',"const I=ISLB[20];__dev.tp(I.cx*TS+8,I.cy*TS+8);dayT=.5"),
 ('Chuva no porto',"__dev.tp(VIL.x,VIL.y);weather.rain=1;weather.from=0;weather.to=24")]
PROF="""(()=>{window.__pf={u:0,r:0,h:0,n:0};for(const k of['update','render','hud']){const f=window[k];if(f.__w)continue;const w=function(){const t=performance.now();const v=f.apply(this,arguments);__pf[k[0]]+=performance.now()-t;return v};w.__w=1;window[k]=w}return 0})()"""
MEAS="""new Promise(r=>{const ft=[];let last=performance.now();const t0=last;__pf.u=__pf.r=__pf.h=0;function f(now){ft.push(now-last);last=now;if(now-t0<2500)requestAnimationFrame(f);else{ft.shift();ft.sort((a,b)=>a-b);const n=ft.length;
 r({fps:+(n/2.5).toFixed(1),p95:+ft[Math.floor(n*.95)].toFixed(1),max:+ft[n-1].toFixed(1),long:ft.filter(x=>x>34).length,u:+(__pf.u/n).toFixed(2),r:+(__pf.r/n).toFixed(2),h:+(__pf.h/n).toFixed(2)})}}requestAnimationFrame(f)})"""
SIZES="({parts:parts.length,texts:texts.length,projs:projs.length,enemies:enemies.length,nodes:nodes.length,hfx:(typeof hfx!=='undefined'?hfx.length:0),fires:(typeof fires!=='undefined'?fires.length:0),lobs:(typeof lobs!=='undefined'?lobs.length:0),chunks:chunks.size,heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):0})"
async def main():
    random.seed(7)
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        await pg.wait_for_timeout(800); await ev(pg,PROF)
        # 1. passeio por todos os lugares
        print('--- passeio (fps, quadro p95 ms, pior quadro, quadros longos, ms por quadro: lógica/desenho/hud)')
        worst=[]
        for nm,js in TOUR:
            await ev(pg,f"(()=>{{{js};P.boat=false;P.inv=999;$('dialog').hidden=true;if(state==='dialog')state='play';return 0}})()"); await pg.wait_for_timeout(2200)
            m=await ev(pg,MEAS); print(nm.ljust(16),m); worst.append((nm,m))
        await ev(pg,"(()=>{weather.rain=0;weather.from=-1;return 0})()")
        # parado num lugar, com o estoque de pedaços do mapa cheio, nenhum pedaço deve ser refeito
        r=await ev(pg,"(()=>{const I=ISLB[6];__dev.tp(I.cx*TS+8,I.cy*TS+8);return 0})()"); await pg.wait_for_timeout(2500)
        r=await ev(pg,"new Promise(res=>{const f=renderChunk;let n=0;window.renderChunk=function(){n++;return f.apply(this,arguments)};setTimeout(()=>{window.renderChunk=f;res([n,chunks.size])},2000)})")
        check('estoque do mapa cheio: parado não refaz pedaços',r[0]==0 and r[1]>=60,r)
        check('passeio: 58+ fps em todo lugar',all(m['fps']>=58 for _,m in worst),[(n,m['fps']) for n,m in worst if m['fps']<58])
        check('passeio: no máximo 3 quadros longos por lugar',all(m['long']<=3 for _,m in worst),[(n,m['long']) for n,m in worst if m['long']>3])
        # 2. luta pesada: 20 inimigos + chefe
        await ev(pg,"(()=>{const I=ISLB[1];__dev.tp(I.cx*TS+8,I.cy*TS+8);dayT=.5;P.inv=999;for(let i=0;i<20;i++)__dev.spawnEnemy(['saq','slime','crab','boar'][i%4],P.x+rnd(-120,120),P.y+rnd(-90,90));return 0})()")
        await pg.wait_for_timeout(1500)
        m=await ev(pg,MEAS); print('20 inimigos'.ljust(16),m)
        check('20 inimigos atacando: 58+ fps',m['fps']>=58,m)
        await ev(pg,"(()=>{enemies.length=0;return 0})()")
        # 3. sessão longa com botões aleatórios (teclado), em vários lugares
        s0=await ev(pg,SIZES); print('--- antes da sessão',s0)
        KEYS=['KeyW','KeyA','KeyS','KeyD','KeyJ','KeyK','KeyL','Space','KeyE','KeyF','KeyQ','KeyR','Tab','Escape','KeyM','Digit1','Digit2','ShiftLeft','Enter','KeyI']
        stops=[js for _,js in TOUR[:9]]
        for rnd_ in range(9):
            await ev(pg,f"(()=>{{if(state!=='play'){{closeScr&&scr&&closeScr();$('dialog').hidden=true;$('ui').hidden=true;if(state!=='dead')state='play'}}if(state==='dead')respawn();{stops[rnd_]};P.inv=999;return 0}})()")
            for _ in range(70):
                k=random.choice(KEYS)
                await pg.keyboard.down(k); await pg.wait_for_timeout(random.choice([30,60,120,250])); await pg.keyboard.up(k)
            st=await ev(pg,"state"); print('  rodada',rnd_,'estado',st,'erros',len(errs))
        await ev(pg,"(()=>{if(scr)closeScr();$('dialog').hidden=true;if(state!=='play'&&state!=='dead')state='play';return 0})()")
        await pg.wait_for_timeout(1500)
        s1=await ev(pg,SIZES); print('--- depois da sessão',s1)
        check('sessão longa com botões aleatórios: sem erros',not errs,errs[:3])
        check('partículas, textos e efeitos não acumulam',s1['parts']<400 and s1['texts']<60 and s1['projs']<60 and s1['hfx']<60,s1)
        check('pedaços do mapa guardados não passam de 400',s1['chunks']<=400,s1['chunks'])
        # 4. salvar e carregar 15 vezes
        r=await ev(pg,"""(()=>{const t=[];let sz=0;for(let i=0;i<15;i++){const a=performance.now();save();t.push(performance.now()-a)}sz=(localStorage.getItem('ilheu-v3-slot'+slot)||'').length;
          const c0=coins,d0=day,b0=JSON.stringify(serGrid(bag));const l=[];const raw=JSON.parse(localStorage.getItem('ilheu-v3-slot'+slot));for(let i=0;i<5;i++){const a=performance.now();loadGame(JSON.parse(JSON.stringify(raw)),slot);l.push(performance.now()-a)}
          return {save_ms:+(Math.max(...t)).toFixed(1),load_ms:+(Math.max(...l)).toFixed(1),kb:Math.round(sz/1024),same:coins===c0&&day===d0&&JSON.stringify(serGrid(bag))===b0,state}})()""")
        print('--- salvar/carregar',r)
        check('salvar leva menos de 25 ms e carregar volta igual',r['save_ms']<25 and r['same'],r)
        await pg.wait_for_timeout(1200)
        # 5. menus abrindo e fechando
        r=await ev(pg,"""(()=>{const ids=['bag','map','pause','opts','study'].filter(k=>SCR[k]);const a=performance.now();let n=0;for(let i=0;i<30;i++)for(const id of ids){try{openScr(id);for(let t=0;t<(SCR[id].tabs?SCR[id].tabs().length:1);t++){scr.tab=t;if(SCR[id].rows)SCR[id].rows()}closeScr();n++}catch(e){return 'erro '+id+': '+e}}return {n,ms:+((performance.now()-a)/n).toFixed(2)}})()""")
        print('--- menus',r)
        check('menus abrem e fecham sem erro',isinstance(r,dict),r)
        check('t23: sem erros',not errs,errs[:3])
        await b.close()
run(main)
