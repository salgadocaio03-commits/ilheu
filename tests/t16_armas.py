"""v0.8 Armas: raridade, armas novas, efeitos, saque, lendárias, forja."""
from h7 import *
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # --- Etapa 1: dados, raridade e dano ---
        r=await ev(pg,"(()=>{const o=[];for(let i=0;i<300;i++){const w=rollWeapon(2);o.push([WP[w.id].t,rarOf(w),!!w.d.fx,!!LEG[w.id]])}return o})()")
        check('sorteio respeita o nível',all(x[0]==2 for x in r),r[:3])
        check('sorteio só dá c/i/r',set(x[1] for x in r)<={'c','i','r'} and {'c','i','r'}<=set(x[1] for x in r))
        check('rara sempre tem efeito; outras não',all(x[2]==(x[1]=='r') for x in r))
        check('sorteio nunca dá lendária',not any(x[3] for x in r))
        r=await ev(pg,"(()=>{const out=[];for(const rr of ['c','i','r']){resetBag();eq.a1={u:nextU(),id:'espadaferro',n:1,x:0,y:0,r:0,d:{r:rr}};P.ws=1;out.push(wdmg())}return out})()")
        check('Incomum +10%, Rara +20%',abs(r[1]/r[0]-1.1)<.01 and abs(r[2]/r[0]-1.2)<.01,r)
        r=await ev(pg,"(()=>{eq.a1=mkWeapon('punhoenc');P.ws=1;const a=[wtier(),rarOf(eq.a1),wdmg()];eq.a1.d.t=3;a.push(wtier(),wdmg());return a})()")
        check('lendária: nível próprio, sobe com d.t',r[0]==1 and r[1]=='l' and r[3]==3 and r[4]>r[2],r)
        r=await ev(pg,"['facao','sabre','cutelo','vidronegro','fisga','arpao','costela','tridente','porrete','remo','vertebra','basalto'].map(k=>[!!WP[k],!!IT[k],!!IMG[k],WP[k]&&WP[k].t])")
        check('12 armas novas com dados, nome e ícone',all(x[0] and x[1] and x[2] for x in r) and [x[3] for x in r]==[1,2,3,4]*3,r)
        r=await ev(pg,"Object.keys(LEG).map(k=>[k,!!IT[k],!!IMG[k],WP[k]&&WP[k].set])")
        check('7 lendárias com nome e ícone',len(r)==7 and all(x[1] and x[2] and x[3] for x in r),r)
        if STAGE>=2:
            r=await ev(pg,"(()=>{const f=s=>{eq.a1=mkWeapon(s);P.ws=1;return moveset()[0]};const base=MS.espada[0],fa=f('facao'),ar=f('arpao'),re=f('remo');return [fa.dur<base.dur,ar.range>MS.lanca[0].range,re.arc>MS.clava[0].arc]})()")
            check('jeito das armas: facão rápido, arpão longe, remo largo',r==[True,True,True],r)
        if STAGE>=3:
            r=await ev(pg,"""(()=>{enemies.length=0;const e=__dev.spawnEnemy('crab',P.x+20,P.y);e.hp=e.max=500;eq.a1=mkWeapon('espadaferro','r','pois');P.ws=1;
              applyFx(e,10);const h0=e.hp;for(let i=0;i<60;i++)v8Tick(1/30);return [!!(e.st&&e.st.pois>0),h0-e.hp]})()""")
            check('veneno marca e tira vida aos poucos',r[0] and r[1]>=4,r)
            r=await ev(pg,"(()=>{P.hp=50;eq.a1=mkWeapon('espadaferro','r','blood');const e=enemies[0];applyFx(e,100);return P.hp})()")
            check('sangue cura',r>50,r)
            r=await ev(pg,"""(()=>{const g=enemies.find(e=>e.type==='golem')||__dev.spawnEnemy('golem',P.x+60,P.y);eq.a1=mkWeapon('espadaferro','r','frz');for(let i=0;i<8;i++)applyFx(g,5);return [g.st&&g.st.frzT>0||false,g.st&&g.st.slow>0]})()""")
            check('chefe fica lento mas não congela',r[0] is False and r[1],r)
            r=await ev(pg,"""(()=>{enemies.length=0;const e=__dev.spawnEnemy('crab',P.x+20,P.y);e.hp=e.max=60;eq.a1=mkWeapon('espadaferro','r','frz');for(let i=0;i<4;i++)applyFx(e,1);return e.st.frzT>0})()""")
            check('4 golpes de gelo congelam inimigo comum',r,r)
        if STAGE>=4:
            r=await ev(pg,"""(()=>{items.length=0;enemies.length=0;const e=__dev.spawnEnemy('golem',P.x+30,P.y);killEnemy(e,true);const it=items.find(i=>LEG[i.id]);return it?[it.id,it.d.r,!!it.keep]:null})()""")
            check('chefe solta a lendária no chão, que não some',r==['punhoenc','l',True],r)
            r=await ev(pg,"""(()=>{resetBag();flags={boss1:true,boss2:true};lgCatchUp();lgCatchUp();const ids=dockPages.flatMap(g=>g.items.map(i=>i.id));return [ids.filter(i=>i==='punhoenc').length,ids.filter(i=>i==='linguabrejo').length]})()""")
            check('save antigo: lendárias vão uma vez para o Baú do cais',r==[1,1],r)
            r=await ev(pg,"""(()=>{let n=0;for(let i=0;i<400;i++){items.length=0;const e=__dev.spawnEnemy('crab',P.x,P.y);e.elite=true;killEnemy(e,true);if(items.some(i=>WP[i.id]||APC[i.id]))n++}return n})()""")
            check('elite solta arma às vezes (~25%)',60<r<150,r)
            r=await ev(pg,"""(()=>{const i={id:'espadaferro',n:1,d:{r:'r',fx:'burn',sh:1}};resetBag();give(i.id,1,true,i.d);const it=bag.items.concat([eq.a1,eq.a2]).find(x=>x&&x.id==='espadaferro');return [it.d.r,it.d.fx,it.d.sh]})()""")
            check('pegar arma do chão mantém raridade e efeito',r==['r','burn',1],r)
        if STAGE>=5:
            await ev(pg,"resetBag();eq.a1=mkWeapon('espada');eq.a2=mkWeapon('lanca');P.ws=1;give('espadaferro',1,true,{r:'r',fx:'burn'});openScr('bag');0"); await pg.wait_for_timeout(300)
            r=await ev(pg,"[!!document.querySelector('.gitem.rar-r'),$('uiDet').innerText]")
            await ev(pg,"cur={win:'bag',x:0,y:0};drawGridScr();0")
            r2=await ev(pg,"$('uiDet').innerText")
            check('célula rara tem borda e detalhe mostra raridade e comparação','rar-r' and r[0] and 'Rara' in r2 and 'dano' in r2 and '+' in r2,[r,r2])
            await pg.screenshot(path=O+'70_mochila_raras.png'); await ev(pg,"state='play';$('ui').hidden=true;0")
            for k,w in enumerate(['facao','sabre','cutelo','vidronegro','fisga','arpao','costela','tridente','porrete','remo','vertebra','basalto','punhoenc','brasaferr']):
                await ev(pg,f"eq.a1=mkWeapon('{w}');P.ws=1;P.state='atk';P.atkA=moveset()[0];P.t=P.atkA.act[0]+.02;0"); await pg.wait_for_timeout(60)
                if k in (1,5,9,13): await pg.screenshot(path=O+f'71_arma_{w}.png')
        if STAGE>=6:
            r=await ev(pg,"""(()=>{resetBag();coins=999;eq.a1=mkWeapon('punhoenc');P.ws=1;const rows=SCR.forge.rows();const lg=rows.find(r=>r.lg);const a=[!!lg,lg&&lg.dis];give('resina',1,true);const r2=SCR.forge.rows().find(r=>r.lg);SCR.forge.act(r2);a.push(wtier(),gCount(bag,'resina'));return a})()""")
            check('forja fortalece lendária com material raro',r==[True,True,2,0],r)
            r=await ev(pg,"(()=>{cityDay&&cityDay();return shopWeapons().map(x=>x.d.r)})()")
            check('Bento vende armas Incomuns',len(r)>=1 and all(x=='i' for x in r),r)
        check('t16: sem erros',not errs,errs[:3])
        await b.close()
import os
STAGE=int(os.environ.get('STAGE','9'))
run(main)
