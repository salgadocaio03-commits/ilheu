"""v0.7 Mochila: tabela de itens, grade, mochila do jogador, peso, fabricar."""
from h7 import *
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # test_item_table
        ok=await ev(pg,"Object.keys(IT).filter(k=>k!=='concha').every(k=>{const i=itemInfo(k);return i.w>=1&&i.h>=1&&i.stack>=1&&i.kg>=0})")
        check('test_item_table: todos os itens têm tamanho',ok)
        m=await ev(pg,"JSON.stringify(itemInfo('madeira'))")
        check('test_item_table: madeira',m=='{"w":1,"h":1,"stack":20,"kg":0.5,"cat":"mat"}',m)
        r=await ev(pg,"[itemInfo('lanca').h,itemInfo('clava').w,itemInfo('jangada').w]")
        check('test_item_table: lança 4, clava 2, jangada 3',r==[4,2,3],r)
        check('test_item_table: sem erros',not errs,errs)
        # test_grid_ops
        r=await ev(pg,"""(()=>{const g=mkGrid(4,3),o={};
          o.add=gAdd(g,'madeira',45);o.cnt=gCount(g,'madeira');o.st=g.items.map(i=>i.n).sort((a,b)=>b-a).join(',');
          o.lan=gAdd(g,'lanca',1);const l=g.items.find(i=>i.id==='lanca');o.lr=l&&l.r;
          o.cla=gAdd(g,'clava',1);
          o.rem=gRemove(g,'madeira',22);o.cnt2=gCount(g,'madeira');
          const t={u:-1,id:'pedra',n:1,x:0,y:0,r:0,d:{}};
          o.over=gFits(g,t,0,1,0);o.out=gFits(g,t,4,0,0);o.ok=gFits(g,t,3,2,0);o.okin=gFits(g,l,l.x,l.y,l.r);
          const before=JSON.stringify(['madeira','lanca'].map(k=>gCount(g,k)));gArrange(g);
          o.arr=before===JSON.stringify(['madeira','lanca'].map(k=>gCount(g,k)));
          o.kg=Math.abs(gKg(g)-g.items.reduce((s,i)=>s+i.n*itemInfo(i.id).kg,0))<1e-9&&gKg(g)>0;
          return o})()""")
        check('test_grid_ops: 45 madeiras em 20,20,5',r['add']==0 and r['cnt']==45 and r['st']=='20,20,5',r)
        check('test_grid_ops: lança deitada cabe',r['lan']==0 and r['lr']==1,r)
        check('test_grid_ops: clava não cabe',r['cla']==1,r)
        check('test_grid_ops: tirar 22 madeiras',r['rem']==22 and r['cnt2']==23,r)
        check('test_grid_ops: gFits recusa sobreposição e borda',r['over']==False and r['out']==False and r['ok']==True and r['okin']==True,r)
        check('test_grid_ops: organizar mantém totais',r['arr'],r)
        check('test_grid_ops: peso',r['kg'],r)
        check('test_grid_ops: sem erros',not errs,errs)
        await b.close()
run(main)
