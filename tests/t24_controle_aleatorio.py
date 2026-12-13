"""Controle de Xbox simulado apertando botões e mexendo os analógicos ao acaso, em vários lugares, com inimigos perto.
Procura erros e travas: depois de cada rodada, só com B, A e Start, o jogo precisa voltar a ser jogável."""
import random,os
from h7 import *
PAD="""(()=>{window.__pad={buttons:Array(17).fill(0).map(()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'Xbox',index:0,mapping:'standard',timestamp:0};window.__usePad=false;const o=navigator.getGamepads.bind(navigator);navigator.getGamepads=()=>window.__usePad?[window.__pad]:o()})()"""
PLACES=["const I=ISLB[1];__dev.tp(I.cx*TS+8,I.cy*TS+8)","__dev.tp(VIL.x,VIL.y)","const I=ISLB[2];__dev.tp(I.cx*TS+8,I.cy*TS+8)",
 "const I=ISLB[3];__dev.tp(I.cx*TS+8,I.cy*TS+8)","const I=ISLB[5];__dev.tp(I.cx*TS+8,I.cy*TS+8)","const I=ISLB[6];__dev.tp(I.cx*TS+8,I.cy*TS+8)",
 "const I=ISLB[20];__dev.tp(I.cx*TS+8,I.cy*TS+8)","const I=ISLB[29];__dev.tp(I.cx*TS+8,I.cy*TS+8)"]
async def press(pg,i,hold):
    await ev(pg,f"__pad.buttons[{i}].pressed=true;__pad.buttons[{i}].value=1;0"); await pg.wait_for_timeout(hold)
    await ev(pg,f"__pad.buttons[{i}].pressed=false;__pad.buttons[{i}].value=0;0")
async def main():
    random.seed(int(os.environ.get('SEED','11')))
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        ctx=await b.new_context(viewport={'width':1280,'height':720}); await ctx.add_init_script(PAD); pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e: (errs.append('PAGE '+str(e)),print('STACK',e.stack[:700])));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        for k in ['Enter','Enter','Enter','Enter']:
            await pg.keyboard.press(k); await pg.wait_for_timeout(600)
        await ev(pg,"(()=>{window.__usePad=true;give('espada',1,true);give('madeira',40,true);give('fibra',20,true);give('pedra',20,true);give('peixe',3,true);give('sardinha',3,true);return 0})()")
        stuck=[]
        for rd,place in enumerate(PLACES):
            await ev(pg,f"(()=>{{if(state!=='play'&&state!=='dead')return 1;if(state==='dead')respawn();{place};P.boat=false;P.hp=P.maxHp;for(let i=0;i<4;i++)__dev.spawnEnemy(['saq','slime','crab','boar'][i],P.x+rnd(-90,90),P.y+rnd(-70,70));return 0}})()")
            for _ in range(110):
                r=random.random()
                if r<.35:
                    ax=[round(random.uniform(-1,1),2) for _ in range(4)]
                    await ev(pg,f"__pad.axes={ax};0"); await pg.wait_for_timeout(random.choice([80,200,400]))
                else:
                    await press(pg,random.choice([0,0,1,2,3,4,5,6,7,9,10,11,12,13,14,15,8]),random.choice([40,90,200,600]))
                    await pg.wait_for_timeout(random.choice([20,60,150]))
            await ev(pg,"__pad.axes=[0,0,0,0];0")
            # sair de qualquer menu ou conversa só com o controle
            ok=False
            for i in range(14):
                st=await ev(pg,"state")
                if st=='play': ok=True;break
                if st=='title':  # voltou ao título pela pausa: continua o último save
                    print('  (voltou ao título; continuando)'); await ev(pg,"$('bCont').click();0"); await pg.wait_for_timeout(1500); continue
                if st=='dead': await ev(pg,"respawn();0"); continue
                await press(pg,[1,0,1,9][i%4],90); await pg.wait_for_timeout(350)
            st=await ev(pg,"[state,scr&&scr.id||'',!$('dialog').hidden]")
            print('rodada',rd,'ok' if ok else 'PRESO',st,'erros',len(errs))
            if not ok: stuck.append((rd,st)); await ev(pg,"(()=>{if(scr)closeScr();$('dialog').hidden=true;state='play';return 0})()")
        check('controle ao acaso: nunca fica preso num menu ou conversa',not stuck,stuck)
        f=await ev(pg,"new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})")
        check('depois de tudo, 60 fps',f>=58,f)
        await pg.screenshot(path=O+'105_controle_aleatorio.png')
        check('t24: sem erros',not errs,errs[:4])
        await b.close()
run(main)
