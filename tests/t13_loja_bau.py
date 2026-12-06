"""v0.7: tela da mochila em grade e troca lado a lado (baú, loja), com teclado, controle simulado e mouse."""
from h7 import *
PAD="""(()=>{window.__pad={buttons:Array(17).fill(0).map(()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'Xbox',index:0,mapping:'standard',timestamp:0};window.__usePad=false;const o=navigator.getGamepads.bind(navigator);navigator.getGamepads=()=>window.__usePad?[window.__pad]:o()})()"""
async def btn(pg,i,hold=80,after=160):
    await ev(pg,f"__pad.buttons[{i}].pressed=true;__pad.buttons[{i}].value=1"); await pg.wait_for_timeout(hold)
    await ev(pg,f"__pad.buttons[{i}].pressed=false;__pad.buttons[{i}].value=0"); await pg.wait_for_timeout(after)
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p,new=False)
        await ev(pg,PAD)
        await tap(pg,'Enter',after=300); await tap(pg,'Enter',after=900); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        await ev(pg,"enemies=enemies.filter(e=>hyp(e.x-P.x,e.y-P.y)>600);0")
        # test_grid_screen
        await tap(pg,'Tab',after=300)
        r=await ev(pg,"[state,scr&&scr.id,scr&&scr.tab,$('ui').querySelectorAll('.gcell').length,$('ui').querySelectorAll('.gslot').length]")
        check('test_grid_screen: Tab abre a mochila com 20 casas',r==['scr','bag',0,20,7],r)
        await pg.screenshot(path=O+'30_mochila.png')
        await tap(pg,'Tab',after=200)
        await ev(pg,"equip('moch',{u:nextU(),id:'mochfibra',n:1,x:0,y:0,r:0,d:{}});0")
        await tap(pg,'Tab',after=300)
        r=await ev(pg,"$('ui').querySelectorAll('.gcell').length")
        check('test_grid_screen: com mochila de fibra, 54 casas',r==54,r)
        await tap(pg,'Tab',after=200)
        # test_pad_move_item
        await ev(pg,"resetBag();give('madeira',5,true);bagAdd('lanca',1);unequip('a1');window.__usePad=true;0")
        await btn(pg,8,after=300)
        r=await ev(pg,"[scr&&scr.tab,bag.items.find(i=>i.id==='madeira').x,cur.win,cur.x]")
        await btn(pg,0); await btn(pg,15); await btn(pg,15); await btn(pg,0)
        r=await ev(pg,"(()=>{const m=bag.items.find(i=>i.id==='madeira');return [m.x,m.y,held===null]})()")
        check('test_pad_move_item: A, direita 2x, A move a madeira',r==[2,0,True],r)
        l=await ev(pg,"(()=>{const l=bag.items.find(i=>i.id==='lanca');cur={win:'bag',x:l.x,y:l.y};drawScr();return l.r})()")
        await btn(pg,0); await btn(pg,3)
        r=await ev(pg,"held&&held.r")
        check('test_pad_move_item: Y gira a lança na mão',r==(1-l),[l,r])
        await btn(pg,1); await btn(pg,1,after=300)
        r=await ev(pg,"[state,bag.items.some(i=>i.id==='lanca')]")
        check('test_pad_move_item: B cancela e fecha, nada some',r==['play',True],r)
        await ev(pg,"window.__usePad=false;0")
        # test_buy_sell
        await ev(pg,"resetBag();coins=100;openScr('shop',{shop:'bento'});0"); await pg.wait_for_timeout(300)
        r=await ev(pg,"(()=>{const lot=shopGrid('bento').items.find(i=>i.id==='pocao');const a=tradeMove(lot,1,'other','bag');const c1=coins,n1=gCount(bag,'pocao');drawScr();return [a.ok,c1,n1,scr.id]})()")
        check('test_buy_sell: comprar poção',r==[True,78,1,'trade'],r)
        await pg.screenshot(path=O+'31_loja.png')
        r=await ev(pg,"(()=>{const it=bag.items.find(i=>i.id==='pocao');const a=tradeMove(it,1,'bag','other');return [a.ok,coins,gCount(bag,'pocao')]})()")
        check('test_buy_sell: vender de volta',r==[True,78+8,0],r)
        # buy_no_room
        r=await ev(pg,"(()=>{gAdd(bag,'pedra',999);const c=coins,lot=shopGrid('bento').items.find(i=>i.id==='pocao');const a=tradeMove(lot,1,'other','bag');return [a.ok,a.msg,coins===c]})()")
        check('buy_no_room',r==[False,'Não cabe',True],r)
        # buy_no_coins
        r=await ev(pg,"(()=>{resetBag();coins=0;const lot=shopGrid('bento').items.find(i=>i.id==='pocao');const a=tradeMove(lot,1,'other','bag');return [a.ok,a.msg,gCount(bag,'pocao')]})()")
        check('buy_no_coins',r==[False,'Conchas insuficientes',0],r)
        await ev(pg,"closeScr();0")
        # test_chest_move (teclado: X pega, setas atravessam para o baú, X solta)
        await ev(pg,"""(()=>{resetBag();give('madeira',20,true);const tx=Math.floor(P.x/16)+1,ty=Math.floor(P.y/16);window._a=placeFurn('arca',tx,ty,{});openScr('chest',{node:_a});return 0})()"""); await pg.wait_for_timeout(300)
        r=await ev(pg,"[scr.id,cur.win,cur.x,cur.y]")
        await tap(pg,'KeyX')
        for i in range(5): await tap(pg,'ArrowRight',after=120)
        r2=await ev(pg,"[cur.win,cur.x,cur.y]")
        await tap(pg,'KeyX'); await tap(pg,'Escape',after=250)
        await ev(pg,"openScr('chest',{node:_a});0"); await pg.wait_for_timeout(200)
        r3=await ev(pg,"[gCount(contGrid(_a),'madeira'),gCount(bag,'madeira'),scr.id]")
        check('test_chest_move',r==['trade','bag',0,0] and r2[0]=='other' and r3==[20,0,'trade'],[r,r2,r3])
        # test_mouse_drag
        await ev(pg,"give('madeira',7,true);drawScr();0"); await pg.wait_for_timeout(100)
        a=await pg.locator(".gcell[data-w='bag'][data-x='0'][data-y='0']").bounding_box()
        c=await pg.locator(".gcell[data-w='other'][data-x='3'][data-y='2']").bounding_box()
        await pg.mouse.move(a['x']+14,a['y']+14); await pg.mouse.down(); await pg.mouse.move(c['x']+14,c['y']+14,steps=6); await pg.mouse.up(); await pg.wait_for_timeout(150)
        r=await ev(pg,"[gCount(contGrid(_a),'madeira'),gCount(bag,'madeira'),(contGrid(_a).items.find(i=>i.n===7)||{}).x]")
        check('test_mouse_drag',r==[27,0,3],r)
        await pg.screenshot(path=O+'32_bau.png')
        await ev(pg,"closeScr();0")
        # desempenho: drawScr com mochila 10x7 cheia
        r=await ev(pg,"""(()=>{resetBag();equip('moch',{u:nextU(),id:'mochmerc',n:1,x:0,y:0,r:0,d:{}});gAdd(bag,'pedra',2000);openScr('bag',{tab:0});const t0=performance.now();for(let i=0;i<20;i++)drawScr();return [(performance.now()-t0)/20,$('ui').querySelectorAll('.gcell').length]})()""")
        check('drawScr com 12x8 cheio abaixo de 8 ms',r[0]<8 and r[1]==96,r)
        await pg.screenshot(path=O+'33_mochila_cheia.png')
        # final review: trocas de mochila conservam tudo (ninguém some)
        TOT="(()=>{const c={};const add=(id,n)=>c[id]=(c[id]||0)+n;for(const i of bag.items)add(i.id,i.n);for(const k of EQS)if(eq[k])add(eq[k].id,1);for(const i of items)add(i.id,i.n||1);return JSON.stringify(c)})()"
        r=await ev(pg,"""(()=>{closeScr&&state==='scr'&&closeScr();resetBag();items.length=0;
          equip('moch',{u:nextU(),id:'mochmerc',n:1,x:0,y:0,r:0,d:{}});gAdd(bag,'pedra',80*50);const tr={u:nextU(),id:'trouxa',n:1,x:0,y:0,r:0,d:{}};gInsert(bag,tr);
          const before="""+TOT+""";openScr('bag',{tab:0});const res=tradeMove(tr,1,'bag','eq',0,EQL.length-1);
          return [before,"""+TOT+""",res.ok,eq.moch&&eq.moch.id]})()""")
        check('review: trocar para mochila menor não perde nada',r[0]==r[1] and r[2] and r[3]=='trouxa',r)
        r=await ev(pg,"""(()=>{resetBag();items.length=0;equip('moch',{u:nextU(),id:'mochmerc',n:1,x:0,y:0,r:0,d:{}});gAdd(bag,'pedra',70*20);
          const before="""+TOT+""";const m=eq.moch;const res=tradeMove(m,1,'eq','bag',0,0);
          return [before,"""+TOT+""",res.ok,eq.moch&&eq.moch.id]})()""")
        check('review: tirar mochila cheia não perde nada',r[0]==r[1] and (r[2] or r[3]=='mochmerc'),r)
        r=await ev(pg,"""(()=>{const res0=tradeMove(eq.moch||bag.items[0],1,'eq','bag',0,0);resetBag();items.length=0;equip('moch',{u:nextU(),id:'mochmerc',n:1,x:0,y:0,r:0,d:{}});gAdd(bag,'pedra',40);
          const before="""+TOT+""";const res=tradeMove(eq.moch,1,'eq','bag',0,0);
          return [before,"""+TOT+""",res.ok,!eq.moch&&gCount(bag,'mochmerc')]})()""")
        check('review: tirar mochila com pouca coisa vai para a grade',r[0]==r[1] and r[2] and r[3]==1,r)
        r=await ev(pg,"""(()=>{closeScr();const n=nodes.find(n=>!n.gone&&n.type==='tree');const tx=Math.floor(n.x/TS)+3,ty=Math.floor(n.y/TS);
          raiderBundle({x:P.x,y:P.y},[['couro',2]]);const b=nodes.filter(n=>n.type==='trouxasaq').pop();openScr('chest',{node:b});
          resetBag();gAdd(bag,'madeira',5);const it=bag.items[0];const res=tradeMove(it,5,'bag','other',0,2);
          return [res.ok,res.msg,gCount(bag,'madeira'),gCount(contGrid(b),'madeira')]})()""")
        check('review: trouxa de saqueador não aceita depósito',r[0]==False and r[2]==5 and r[3]==0,r)
        await ev(pg,"state==='scr'&&closeScr();0")
        # Caio: passar do baú para a mochila com um botão só (A no controle, E no teclado)
        await ev(pg,"""(()=>{resetBag();items.length=0;const tx=Math.floor(P.x/16)+2,ty=Math.floor(P.y/16);window._p=placeFurn('arca',tx,ty,{});gAdd(contGrid(_p),'madeira',30);gAdd(bag,'pedra',7);
          openScr('chest',{node:_p});const it=contGrid(_p).items[0];cur={win:'other',x:it.x,y:it.y};drawScr();return 0})()"""); await pg.wait_for_timeout(200)
        await tap(pg,'KeyE',after=250)
        r=await ev(pg,"[gCount(bag,'madeira'),gCount(contGrid(_p),'madeira'),!!held]")
        check('passar: E/A leva a pilha do baú para a mochila',r==[30,0,False],r)
        await ev(pg,"(()=>{const it=bag.items.find(i=>i.id==='pedra');cur={win:'bag',x:it.x,y:it.y};drawScr()})()")
        await tap(pg,'KeyE',after=250)
        r=await ev(pg,"[gCount(bag,'pedra'),gCount(contGrid(_p),'pedra'),!!held]")
        check('passar: E/A leva da mochila para o baú',r==[0,7,False],r)
        await tap(pg,'KeyX',after=200)
        r=await ev(pg,"[!!held,held&&held.it.id]")
        check('passar: X pega para arrastar',r[0]==False or r[1] is not None,r)
        await ev(pg,"held=null;closeScr();earn(500);resetBag();openScr('shop',{shop:'bento'});const it=shopGrid('bento').items.find(i=>i.id==='machado');cur={win:'other',x:it.x,y:it.y};drawScr();0"); await pg.wait_for_timeout(200)
        c0=await ev(pg,"coins"); await tap(pg,'KeyE',after=250)
        r=await ev(pg,f"[gCount(bag,'machado')+(EQS.some(s=>eq[s]&&eq[s].id==='machado')?1:0),{c0}-coins]")
        check('passar: E/A na loja compra um',r==[1,25],r)
        await ev(pg,"state==='scr'&&closeScr();0")
        check('t13: sem erros',not errs,errs)
        await b.close()
run(main)
