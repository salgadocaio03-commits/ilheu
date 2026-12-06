"""v0.7 Mochila: tabela de itens, grade, mochila do jogador, peso, fabricar."""
from h7 import *
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # test_item_table
        ok=await ev(pg,"Object.keys(IT).filter(k=>k!=='concha').every(k=>{const i=itemInfo(k);return i.w>=1&&i.h>=1&&i.stack>=1&&i.kg>=0})")
        check('test_item_table: todos os itens têm tamanho',ok)
        m=await ev(pg,"JSON.stringify(itemInfo('madeira'))")
        check('test_item_table: madeira',m=='{"w":1,"h":1,"stack":50,"kg":0.3,"cat":"mat"}',m)
        r=await ev(pg,"[itemInfo('lanca').h,itemInfo('clava').w,itemInfo('jangada').w]")
        check('test_item_table: lança 4, clava 2, jangada 2',r==[4,2,2],r)
        check('test_item_table: sem erros',not errs,errs)
        # test_grid_ops
        r=await ev(pg,"""(()=>{const g=mkGrid(4,3),o={};
          o.add=gAdd(g,'couro',60);o.cnt=gCount(g,'couro');o.st=g.items.map(i=>i.n).sort((a,b)=>b-a).join(',');
          o.lan=gAdd(g,'lanca',1);const l=g.items.find(i=>i.id==='lanca');o.lr=l&&l.r;
          o.cla=gAdd(g,'clava',1);
          o.rem=gRemove(g,'couro',22);o.cnt2=gCount(g,'couro');
          const t={u:-1,id:'pedra',n:1,x:0,y:0,r:0,d:{}};
          o.over=gFits(g,t,0,1,0);o.out=gFits(g,t,4,0,0);o.ok=gFits(g,t,3,2,0);o.okin=gFits(g,l,l.x,l.y,l.r);
          const before=JSON.stringify(['couro','lanca'].map(k=>gCount(g,k)));gArrange(g);
          o.arr=before===JSON.stringify(['couro','lanca'].map(k=>gCount(g,k)));
          o.kg=Math.abs(gKg(g)-g.items.reduce((s,i)=>s+i.n*itemInfo(i.id).kg,0))<1e-9&&gKg(g)>0;
          return o})()""")
        check('test_grid_ops: 60 couros em 25,25,10',r['add']==0 and r['cnt']==60 and r['st']=='25,25,10',r)
        check('test_grid_ops: lança deitada cabe',r['lan']==0 and r['lr']==1,r)
        check('test_grid_ops: clava não cabe',r['cla']==1,r)
        check('test_grid_ops: tirar 22 madeiras',r['rem']==22 and r['cnt2']==38,r)
        check('test_grid_ops: gFits recusa sobreposição e borda',r['over']==False and r['out']==False and r['ok']==True and r['okin']==True,r)
        check('test_grid_ops: organizar mantém totais',r['arr'],r)
        check('test_grid_ops: peso',r['kg'],r)
        check('test_grid_ops: sem erros',not errs,errs)
        # test_bag_proxy
        r=await ev(pg,"""(()=>{const o={};give('madeira',30,true);o.a=inv.madeira;inv.madeira-=10;o.b=gCount(bag,'madeira');
          o.k=Object.keys(inv).includes('madeira');o.t0=tools.machado;tools.machado=true;o.t1=tools.machado;o.m=gCount(bag,'machado');return o})()""")
        check('test_bag_proxy',r=={'a':30,'b':20,'k':True,'t0':False,'t1':True,'m':1},r)
        # gather_full_drops
        await ev(pg,"resetBag();items.length=0;give('pedra',1000,true);give('madeira',5,true);0")
        r=await ev(pg,"[gCount(bag,'madeira'),items.filter(i=>i.id==='madeira').reduce((s,i)=>s+(i.n||1),0)]")
        check('gather_full_drops: não entrou, caiu 5',r==[0,5],r)
        await pg.wait_for_timeout(2000)
        r=await ev(pg,"(()=>{const m=items.filter(i=>i.id==='madeira');return [m.reduce((s,i)=>s+(i.n||1),0),m.every(i=>i.full===true),gCount(bag,'madeira')]})()")
        check('gather_full_drops: continuam no chão',r==[5,True,0],r)
        # test_weight_speed
        r=await ev(pg,"""(()=>{resetBag();items.length=0;const o={};o.m0=kgMax();equip('moch',{u:nextU(),id:'mochcouro',n:1,d:{}});
          o.m1=kgMax();o.dims=bagDims();give('pedra',400,true);o.over=overKg();o.sp=wSpeed();return o})()""")
        check('test_weight_speed',r=={'m0':60,'m1':100,'dims':[10,7],'over':True,'sp':.5},r)
        await pg.wait_for_timeout(300)
        r=await ev(pg,"document.getElementById('eq').textContent")
        check('test_weight_speed: aviso de peso no HUD','202/100 kg' in r,r)
        # swap_smaller_bag
        r=await ev(pg,"""(()=>{resetBag();items.length=0;document.querySelectorAll('.toast').forEach(t=>t.remove());
          equip('moch',{u:nextU(),id:'mochcouro',n:1,d:{}});gAdd(bag,'couro',1400);
          const tot=bag.items.reduce((s,i)=>s+i.n,0),cells=bag.items.length;
          equip('moch',{u:nextU(),id:'trouxa',n:1,d:{}});
          const after=bag.items.reduce((s,i)=>s+i.n,0)+items.filter(i=>i.id==='couro').reduce((s,i)=>s+(i.n||1),0);
          return [cells,tot,after,[...document.querySelectorAll('.toast')].some(t=>t.textContent.includes('Não coube tudo')),items.some(i=>i.id==='mochcouro')||gCount(bag,'mochcouro')]})()""")
        check('swap_smaller_bag: nada some, aviso',r[0]==56 and r[1]==r[2] and r[3] and r[4],r)
        # test_weapons_equip
        r=await ev(pg,"""(()=>{resetBag();items.length=0;bagAdd('espada',1);bagAdd('lanca',1);return [curWeapon(),eq.a1&&eq.a1.id,eq.a2&&eq.a2.id]})()""")
        check('test_weapons_equip: equipa sozinho',r==['espada','espada','lanca'],r)
        await tap(pg,'KeyZ')
        r=await ev(pg,"curWeapon()")
        check('test_weapons_equip: Z troca para lança',r=='lanca',r)
        await tap(pg,'KeyZ')
        r=await ev(pg,"(()=>{const a=curWeapon();eq.a1.d.sh=0;const d0=wdmg();eq.a1.d.sh=2;const d2=wdmg();eq.a1.d.sh=0;return [a,Math.round(d2/d0*1000)/1000]})()")
        check('test_weapons_equip: afiado +24%',r==['espada',1.24],r)
        check('etapa 3: sem erros',not errs,errs)
        # test_craft_from_chest
        r=await ev(pg,"""(()=>{resetBag();items.length=0;known.jangada=1;known.bandagem=1;const tx=Math.floor(P.x/16)+2,ty=Math.floor(P.y/16);
          const a=placeFurn('arca',tx,ty,{});const g=contGrid(a);gAdd(g,'madeira',14);gAdd(g,'fibra',8);
          const o={mc:matCount('madeira')};doCraft({rc:RC.find(R=>R.id==='jangada')});o.chest=g.items.length;o.raft=gCount(bag,'jangada');
          gAdd(bag,'pedra',999);const R=RC.find(R=>R.id==='bandagem');for(const k in R.need)gAdd(g,k,R.need[k]);doCraft({rc:R});
          o.ground=items.some(i=>i.id==='bandagem');o.chest2=g.items.length;return o})()""")
        check('test_craft_from_chest',r=={'mc':14,'chest':0,'raft':1,'ground':True,'chest2':0},r)
        check('etapa 5: sem erros',not errs,errs)
        # test_start (jogo novo)
        await ev(pg,"newGame(1);0"); await pg.wait_for_timeout(500); await tap(pg,'Enter',after=400); await tap(pg,'Enter',after=300)
        r=await ev(pg,"(()=>{const a=bagDims();const n=nodes.find(n=>n.type==='wreck');interactWith({k:'node',n});return [a,eq.moch&&eq.moch.id,bagDims(),[...document.querySelectorAll('.toast')].some(t=>t.textContent.includes('trouxa velha'))]})()")
        check('test_start: trouxa nos destroços',r==[[5,4],'trouxa',[8,5],True],r)
        r=await ev(pg,"['machado','picareta','vara','jangada','mochmerc'].every(id=>SHOPS.bento.buy.some(b=>b[0]===id))")
        check('essentials_in_shop',r==True,r)
        r=await ev(pg,"['mochfibra','mochcouro'].map(id=>{const R=RC.find(r=>r.id===id);return R?JSON.stringify(R.need):null})")
        check('test_recipes',r==['{"fibra":20,"madeira":4}','{"couro":8,"fibra":10}'],r)
        check('etapa 7: sem erros',not errs,errs)
        await b.close()
run(main)
