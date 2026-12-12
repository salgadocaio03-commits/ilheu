"""v0.7.2: bugs que o Caio achou jogando (colocar quadro, troféu e jangada; itens grandes demais na mochila)."""
from h7 import *
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # colocar quadro e troféu no chão não pode travar (o HUD procurava o nome com o tipo do nó)
        # v0.10: móveis só na ilhota da base; aqui a ilha inicial faz o papel da base
        await ev(pg,"flags.base=islAt(startPt.x,startPt.y);0")
        for k,id in enumerate(['pintura1','trofeu1','fogueira']):
            await ev(pg,f"give('{id}',1,true);0")
            for tries in range(16):  # o terreno em volta do início muda a cada jogo: tenta outro lugar se não couber
                await ev(pg,f"(()=>{{selId='{id}';__dev.tp(startPt.x+{k}*48+{tries}*20,startPt.y+(({tries}%4)-1.5)*32);P.fx=1;P.fy=0}})()")
                await pg.wait_for_timeout(150); await tap(pg,'KeyF',after=500)
                if await ev(pg,f"gCount(bag,'{id}')")==0: break
        r=await ev(pg,"[state,nodes.filter(n=>['pintura','trofeu','fogueira'].includes(n.type)&&!n.gone).length]")
        check('colocar quadro, troféu e fogueira não trava',r[1]==3 and not errs,[r,errs[:2]])
        await pg.screenshot(path=O+'60_quadro_trofeu.png')
        # jangada recolhida com mochila cheia: fica no chão e dá para pegar depois, sem travar
        await ev(pg,"resetBag();items.length=0;give('pedra',20*50,true);raft={x:P.x+10,y:P.y,ang:0};grabThing();0"); await pg.wait_for_timeout(800)
        r=await ev(pg,"[state,items.some(i=>i.id==='jangada'),raft]")
        check('jangada sem espaço fica no chão sem travar',r[0]=='play' and r[1] and r[2] is None and not errs,[r,errs[:2]])
        await pg.screenshot(path=O+'61_jangada_chao.png')
        # tamanhos: troféu, quadro, fogueira e mochilas ocupam 1 casa
        r=await ev(pg,"['trofeu1','pintura1','fogueira','trouxa','mochfibra','mochcouro','mochmerc'].map(k=>{const i=itemInfo(k);return i.w+'x'+i.h})")
        check('troféu, quadro, fogueira e mochilas ocupam 1x1',all(x=='1x1' for x in r),r)
        r=await ev(pg,"(()=>{resetBag();return [bag.w,bag.h]})()")
        check('bolsos começam 5x4',r==[5,4],r)
        # fabricar a jangada com a mochila cheia: cai no chão, e depois dá para pegar
        r=await ev(pg,"""(()=>{resetBag();items.length=0;give('pedra',850,true);give('madeira',14,true);give('fibra',8,true);
          doCraft({rc:RC.find(r=>r.id==='jangada')});return [gCount(bag,'jangada'),items.filter(i=>i.id==='jangada').length]})()""")
        check('jangada fabricada sem espaço cai no chão',r==[0,1],r)
        await ev(pg,"const it=items.find(i=>i.id==='jangada');__dev.tp(it.x,it.y-4);gRemove(bag,'pedra',400);0"); await pg.wait_for_timeout(1500)
        r=await ev(pg,"[gCount(bag,'jangada'),items.some(i=>i.id==='jangada'),state]")
        check('depois de abrir espaço, pega a jangada do chão',r==[1,False,'play'],r)
        r=await ev(pg,"[settings.guia,OPT.some(o=>o[0]==='guia')]")
        check('seta-guia desligada, com opção para ligar',r==[False,True],r)
        r=await ev(pg,"[IT.baga.eat[0],ND.bush.regrow,getComputedStyle(document.body).fontFamily.startsWith('Nunito')]")
        check('bagas matam menos fome, arbustos demoram mais, letra legível',r[0]<=3 and r[1]>=150 and r[2],r)
        check('t15: sem erros',not errs,errs)
        await b.close()
run(main)
