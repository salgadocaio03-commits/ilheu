"""v0.7: save v6 (mochila, equipamento, baús em grade, baú do cais) e conversão de saves v5."""
from h7 import *
TOT="""(id)=>{let n=gCount(bag,id);for(const k of ['a1','a2','arm','moch'])if(eq[k]&&eq[k].id===id)n+=eq[k].n;
 for(const f of furn)if(f.grid)n+=gCount(f.grid,id);for(const g of dockPages)n+=gCount(g,id);return n}"""
def v5(extra):
    return f"""(()=>{{save();const d=JSON.parse(localStorage.getItem(SKEY(1)));d.v=5;delete d.bag;delete d.eq;delete d.quest;delete d.dock;delete d.cont;
      d.p.wc='espada';d.wlvl={{}};d.inv={{}};d.tools={{}};d.furn=[];{extra};loadGame(d,1);return state}})()"""
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # test_roundtrip
        r=await ev(pg,"""(()=>{equip('moch',{u:nextU(),id:'mochfibra',n:1,x:0,y:0,r:0,d:{}});give('madeira',33,true);give('pedra',12,true);give('baga',4,true);
          bagAdd('espada',1);eq.a1.d.sh=2;bagAdd('lanca',1);bagAdd('machado',1);give('fragmento',2,true);
          const ids=['madeira','pedra','baga','espada','lanca','machado','fragmento'];
          const snap=()=>JSON.stringify([ids.map(i=>inv[i]+'/'+tools[i]),['a1','a2','arm','moch'].map(k=>eq[k]&&eq[k].id),eq.a1.d.sh,Math.round(kgNow()*100)]);
          const a=snap();save();loadGame(readSlot(1),1);const b2=snap();return [a===b2,a,b2,readSlot(1).v]})()""")
        check('test_roundtrip: igual depois de salvar e carregar',r[0] and r[3]==6,r)
        # migrate_basic
        st=await ev(pg,v5("d.inv={madeira:33,pedra:12,baga:5};d.tools={espada:1,lanca:1,machado:1,vara:1,gibao:1};d.wlvl={espada:2}"))
        r=await ev(pg,"""[state,eq.a1&&eq.a1.id,eq.a1&&eq.a1.d.sh,eq.a2&&eq.a2.id,eq.arm&&eq.arm.id,eq.moch&&eq.moch.id,inv.madeira,inv.pedra,inv.baga,tools.vara,tools.machado]""")
        check('migrate_basic',r==['play','espada',2,'lanca','gibao','trouxa',33,12,5,True,True],r)
        # migrate_huge
        st=await ev(pg,v5("""d.inv={madeira:500,pedra:400,fibra:300};for(const k in IT)if(IT[k].tool)d.tools[k]=1;
           const tx=Math.floor(d.p.x/16),ty=Math.floor(d.p.y/16);d.furn=[['arca',tx+3,ty,{store:{madeira:300}}],['arca',tx+3,ty+2,{store:{madeira:300}}]]"""))
        r=await ev(pg,f"""(()=>{{const T_={TOT};const want={{madeira:1100,pedra:400,fibra:300}};for(const k in IT)if(IT[k].tool)want[k]=1;
          const bad=Object.keys(want).filter(k=>T_(k)!==want[k]).map(k=>k+':'+T_(k)+'!='+want[k]);return [bad,dockPages.length,state]}})()""")
        check('migrate_huge: nada se perde',r[0]==[] and r[1]>=2 and r[2]=='play',r)
        # baú do cais existe e abre
        r=await ev(pg,"(()=>{const n=nodes.find(n=>n.type==='baucais');if(!n)return 'sem nó';const g=contGrid(n);return [g===dockPages[0],g.w,g.h,!!ND.baucais.solid,[0,1].includes(tiles[n.ty*W+n.tx])]})()")
        check('baú do cais: nó real, página 0 é 10x8, em terra',r==[True,10,8,True,False],r)
        # salvar com cais e baús e carregar de novo mantém totais
        r=await ev(pg,f"""(()=>{{const T_={TOT};const ids=['madeira','pedra','fibra','espadanacar'];const a=ids.map(T_).join();save();loadGame(readSlot(1),1);return [a,ids.map(T_).join(),dockPages.length]}})()""")
        check('save v6 com baús e cais: totais iguais',r[0]==r[1],r)
        r=await ev(pg,"""(()=>{const n=nodes.find(n=>n.type==='bau'&&!n.open);const c0=coins;interactWith({k:'node',n});
          return [n.open,!!n.grid,n.grid?n.grid.items.length:0,coins>c0,items.filter(i=>i.id==='couro'||i.id==='ferro'||i.id==='pedralua').length]})()""")
        check('baú do tesouro guarda o saque na grade',r[0] and r[1] and r[2]>0 and r[3] and r[4]==0,r)
        await pg.wait_for_timeout(500); await ev(pg,"if(state==='scr')closeScr();0")
        r=await ev(pg,"""(()=>{const e=spawnEnemy('saq',P.x+40,P.y,{noElite:1});e.loot=['ferro'];damageEnemy(e,9999,true,P.x,P.y,{});
          const t=nodes.filter(n=>n.type==='trouxasaq');return [t.length,t.length?t[0].grid.items.map(i=>i.id).join():'' ]})()""")
        check('saqueador deixa uma trouxa com o saque',r[0]==1 and 'ferro' in r[1],r)
        r=await ev(pg,"(()=>{const n=nodes.find(n=>n.type==='trouxasaq');n.born=T-301;return 0})()")
        await pg.wait_for_timeout(300)
        r=await ev(pg,"nodes.filter(n=>n.type==='trouxasaq').length")
        check('trouxa some depois de 300 s',r==0,r)
        check('t14: sem erros',not errs,errs)
        await b.close()
run(main)
