"""v0.9 Armaduras e Personagem: peças por parte, defesa, estilos, conjuntos, origem, desenho, criador e barbeiro."""
import os
from h7 import *
STAGE=int(os.environ.get('STAGE','9'))
PCS=['bandana','chapeupalha','capuzcouro','elmocasco','chapeucap','elmoosso','mascoral','elmobasalto',
     'camisa','gibao','coletepesc','couraca','manto','cota','casacocap','jaquetaarraia','peitobasalto',
     'bermuda','calcalona','calcacouro','grevasferro','calcaescamas','grevasosso','calcaexpl',
     'sandalia','botacouro','botasferro','botascano','botasosso','sapatilha','botasbasalto']
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # --- Etapa 1: peças, espaços e defesa ---
        r=await ev(pg,f"{PCS}.map(k=>[k,APC[k]&&APC[k].s,!!IT[k],!!IMG[k],ARM[k]!==undefined])")
        check('31 peças com parte, nome, ícone e defesa',len(r)==31 and all(x[1] and x[2] and x[3] and x[4] for x in r),[x for x in r if not (x[1] and x[2] and x[3])])
        r=await ev(pg,"[slotOk('cab','chapeupalha'),slotOk('arm','chapeupalha'),slotOk('pes','botasferro'),slotOk('per','botasferro'),EQS.join()]")
        check('cada peça só no espaço dela',r[:4]==[True,False,True,False] and r[4]=='a1,a2,cab,arm,per,pes,moch',r)
        r=await ev(pg,"""(()=>{resetBag();eq.cab=mkWeapon('elmobasalto');eq.arm=mkWeapon('peitobasalto');eq.per=mkWeapon('grevasosso');eq.pes=mkWeapon('botasbasalto');const a=armor({arm:3});
          eq.cab=null;eq.per=null;eq.pes=null;eq.arm=mkWeapon('gibao');const lo=armor({arm:0}),hi=armor({arm:2});return [a,lo,hi]})()""")
        check('defesa: conjunto pesado forte chega perto de 60% sem passar',.45<r[0]<=.6,r)
        check('peça de nível baixo protege metade numa ilha difícil',abs(r[2]-r[1]/2)<.001 and r[1]>0,r)
        r=await ev(pg,"(()=>{resetBag();give('chapeupalha',1,true);give('botacouro',1,true,{r:'r'});return [eq.cab&&eq.cab.id,eq.pes&&eq.pes.id,eq.pes&&eq.pes.d.r]})()")
        check('pegar peça com espaço vazio veste e mantém raridade',r==['chapeupalha','botacouro','r'],r)
        r=await ev(pg,"""(()=>{const d=JSON.parse(JSON.stringify(saveData()));d.eq={a1:0,a2:0,arm:['cota',1,0,0,0,0],moch:0};delete d.flags.look;loadBag(d);return [eq.arm&&eq.arm.id,eq.cab||null,eq.pes||null]})()""")
        check('save antigo: armadura vai para o Tronco, resto vazio',r==['cota',None,None],r)
        if STAGE>=2:
            r=await ev(pg,"""(()=>{resetBag();const s0=wSpeed(),k0=kgMax();for(const[s,k]of[['cab','elmobasalto'],['arm','peitobasalto'],['per','grevasferro'],['pes','botasbasalto']])eq[s]=mkWeapon(k);
              const sp=wSpeed();resetBag();for(const[s,k]of[['cab','chapeucap'],['arm','casacocap'],['per','calcaescamas'],['pes','botascano']])eq[s]=mkWeapon(k);return [s0,sp,kgMax()-k0,setOn('cap'),wSpeed()>s0]})()""")
            check('estilo pesado deixa mais lento',r[1]<r[0]*.9,r)
            check('estilo explorador: mais peso e mais rápido, conjunto Capitão ativo',r[2]>=20 and r[3] and r[4],r)
            r=await ev(pg,"""(()=>{resetBag();applyStats();const h0=P.maxHp;for(const[s,k]of[['cab','elmoosso'],['arm','cota'],['per','grevasosso'],['pes','botasosso']])eq[s]=mkWeapon(k);applyStats();return [h0,P.maxHp,setOn('oss')]})()""")
            check('conjunto Ossos dá +20 de vida',r[1]==r[0]+20 and r[2],r)
            r=await ev(pg,"""(()=>{resetBag();for(const[s,k]of[['cab','bandana'],['arm','gibao'],['per','calcalona'],['pes','botacouro']])eq[s]=mkWeapon(k);const e={fa:0,x:P.x+10,y:P.y};P.x=e.x-20;P.y=e.y;const back=gBackMul(e);P.x=e.x+20;const front=gBackMul(e);return [back,front]})()""")
            check('conjunto Saqueador: golpe pelas costas +25%',r==[1.25,1],r)
        if STAGE>=3:
            r=await ev(pg,"[!!known.bandana,!!known.chapeupalha,RC.filter(r=>APC[r.id]).length,SHOPS.bento.buy.some(b=>b[0]==='chapeucap')]")
            check('receitas básicas desde o começo e Bento vende peça de capitão',r[0] and r[1] and r[2]>=20 and r[3],r)
            r=await ev(pg,"""(()=>{let a=0,w=0;for(let i=0;i<600;i++){items.length=0;const e=__dev.spawnEnemy('crab',P.x,P.y);e.elite=true;killEnemy(e,true);for(const it of items){if(APC[it.id])a++;else if(WP[it.id])w++}}return [a,w]})()""")
            check('saque às vezes dá peça de armadura',r[0]>30 and r[1]>30,r)
        if STAGE>=4:
            for k,(name,gear) in enumerate([('leve',['capuzcouro','manto','calcacouro','sapatilha']),('pesado',['elmobasalto','peitobasalto','grevasferro','botasbasalto']),
                                        ('capitao',['chapeucap','casacocap','calcaescamas','botascano']),('coral',['mascoral','jaquetaarraia','calcaexpl','botasosso'])]):
                await ev(pg,f"resetBag();[['cab','{gear[0]}'],['arm','{gear[1]}'],['per','{gear[2]}'],['pes','{gear[3]}']].forEach(([s,i])=>eq[s]=mkWeapon(i));P.state='idle';items.length=0;parts.length=0;enemies.length=0;0")
                for d,(fx,fy) in enumerate([(0,1),(1,0),(0,-1)]):
                    await ev(pg,f"P.fx={fx};P.fy={fy};0"); await pg.wait_for_timeout(80)
                    await pg.screenshot(path=O+f'80_visual_{name}_{d}.png',clip={'x':560,'y':280,'width':160,'height':160})
            r=await ev(pg,"[gearPal().hatS,gearPal().top]")
            check('visual vem do equipamento',r[0] and r[1],r)
        if STAGE>=5:
            r=await ev(pg,"[!!SCR.look,typeof openLook]")
            check('criador de personagem existe',r==[True,'function'],r)
            await ev(pg,"openLook('new');0"); await pg.wait_for_timeout(200)
            h0=await ev(pg,"flags.look?flags.look.hs:look0().hs")
            await tap(pg,'ArrowDown'); await tap(pg,'ArrowRight')
            await pg.screenshot(path=O+'81_criador.png')
            for _ in range(8): await tap(pg,'ArrowDown',after=60)
            await tap(pg,'Enter',after=300)
            r=await ev(pg,"[state,flags.look&&flags.look.hs]")
            check('criador: direcional troca cabelo e Enter confirma',r[0] in ('play','dialog') and r[1] and r[1]!=h0,[r,h0])
            r=await ev(pg,"(()=>{coins=50;const n=nodes.find(n=>n.type==='barbeiro');if(!n)return null;NACT.barbeiro(n);return [state,coins]})()")
            check('barbeiro no porto abre o criador e cobra 10',r==['scr',40],r)
            await ev(pg,"state='play';$('ui').hidden=true;0")
        check('t18: sem erros',not errs,errs[:3])
        await b.close()
run(main)
