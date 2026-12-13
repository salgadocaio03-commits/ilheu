"""Chefe não pode ficar preso 'atordoado e imune': quebrar a postura durante a troca de fase travava a imunidade (v0.11.3)."""
from h7 import *
async def fight(pg,boss,isl):
    await ev(pg,f"""(()=>{{for(const id of['dialog','ui'])$(id).hidden=true;state='play';delete flags.boss{isl};enemies=enemies.filter(e=>!EN[e.type].boss);spawnBosses();
      const e=enemies.find(e=>e.type==='{boss}');window.__B=e;__dev.tp(e.hx,e.hy+50);P.boat=false;
      __dev.give('ancorapartida',1);wield('ancorapartida');flags.bless={{posturaBruta:1}};return 0}})()""")
    stuck=0;hp0=await ev(pg,'__B.hp')
    for i in range(110):
        await ev(pg,"(()=>{const e=__B;if(e.dead)return 0;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d>30){P.x+=(e.x-P.x)/d*(d-26);P.y+=(e.y-P.y)/d*(d-26)}P.fx=(e.x-P.x)/Math.max(1,d);P.fy=(e.y-P.y)/Math.max(1,d);P.hp=P.maxHp;return 0})()")
        await tap(pg,'KeyJ',hold=50,after=150)
        s=await ev(pg,"(()=>{const e=__B;return [e.hp,e.state,!!e.trans,!!e.dead,e.phase]})()")
        if s[3]: break
        if s[1]=='stun' and s[2]: stuck+=1
    return stuck,s,hp0
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        r=await ev(pg,"(()=>{const e={type:'warden',state:'phaseT',trans:true,t:1,pm:50,pos:0,hp:100,max:200,phase:2,x:0,y:0};posture(e,999);const a=[e.state,e.trans];stunEnemy(e,2);return [...a,e.state,e.trans]})()")
        check('na troca de fase a postura não quebra nem atordoa',r==['phaseT',True,'phaseT',True],r)
        r=await ev(pg,"(()=>{const e={type:'warden',state:'idle',trans:true,sub:true,t:1,hp:100,max:200,phase:2,x:0,y:0};stunEnemy(e,2);return [e.state,e.trans,e.sub]})()")
        check('atordoar sempre tira a imunidade e o mergulho',r==['stun',False,False],r)
        for boss,isl in [('warden',3),('arraia',5),('toad',2),('golem',1),('ferreiro',6)]:
            stuck,s,hp0=await fight(pg,boss,isl)
            check(f'{boss}: nunca fica atordoado e imune, e leva dano dos golpes',stuck<=10 and (s[3] or s[0]<hp0*.75),[stuck,hp0,s])
        check('sem erros no console',errs==[],errs)
        await b.close()
run(main)
