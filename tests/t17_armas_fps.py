"""v0.8: luta de verdade com arma de efeito, 12 inimigos com veneno e fogo, fps e compra no Bento."""
from h7 import *
FPS="new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})"
async def main():
    async with async_playwright() as p:
        b,pg,errs=await boot(p)
        # golpe de verdade pelo teclado com arma de fogo: o inimigo pega fogo
        await ev(pg,"enemies.length=0;eq.a1=mkWeapon('sabre','r','burn');P.ws=1;P.fx=1;P.fy=0;window._e=__dev.spawnEnemy('crab',P.x+16,P.y);_e.hp=_e.max=400;0")
        for _ in range(3): await tap(pg,'KeyJ',after=250)
        r=await ev(pg,"[_e.hp<400,!!(_e.st&&_e.st.burn>0||_e.st&&_e.st.acc>=0)]")
        check('golpe com a arma de fogo acerta e queima',r==[True,True],r)
        await ev(pg,"""(()=>{enemies.length=0;for(let i=0;i<12;i++){const e=__dev.spawnEnemy(i%2?'crab':'slime',P.x+rnd(-90,90),P.y+rnd(-70,70));e.hp=e.max=9999;e.state='idle';addPois(e,3,60);addBurn(e,4,60);stOf(e).slow=60}eq.a1=mkWeapon('brasaferr');P.ws=1})();0""")
        await pg.wait_for_timeout(500)
        f=await ev(pg,FPS)
        await pg.screenshot(path=O+'72_efeitos_fps.png')
        check('12 inimigos com efeito a ~60 fps',f>=55,f)
        print('fps',f)
        r=await ev(pg,"[enemies.filter(e=>e.hp<9999).length]")
        check('efeitos tiram vida com o tempo',r[0]>=10,r)
        # compra no Bento: a arma vem Incomum e sai da loja
        r=await ev(pg,"""(()=>{coins=999;resetBag();eq.a1=mkWeapon('espada');eq.a2=mkWeapon('lanca');openScr('shop',{shop:'bento'});const g=otherGrid(),it=g.items.find(i=>i.one);if(!it)return null;const n0=shopWeapons().length;
          const res=tradeMove(it,1,'other','bag');const got=bag.items.find(i=>i.id===it.id);return [res.ok,got&&got.d.r,shopWeapons().length,n0]})()""")
        check('comprar arma do Bento: vem Incomum e sai da loja',r and r[0] and r[1]=='i' and r[2]==r[3]-1,r)
        await ev(pg,"state='play';$('ui').hidden=true;0")
        # salvar e carregar mantém lendária e nível
        r=await ev(pg,"""(()=>{resetBag();const w=mkWeapon('punhoenc');w.d.t=3;w.d.sh=1;eq.a1=w;P.ws=1;save();const s=JSON.parse(localStorage.getItem(SKEY(1)));return s&&JSON.stringify(s.eq)})()""")
        check('save guarda nível e afiação da lendária','"t":3' in (r or '') and '"sh":1' in (r or ''),r)
        check('t17: sem erros',not errs,errs[:3])
        await b.close()
run(main)
