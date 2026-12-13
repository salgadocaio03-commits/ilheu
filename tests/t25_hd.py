"""Visual HD, etapa 1 (pessoas): chave desligada por padrão, escala par, pessoas em meia grade, capturas antes e depois."""
from h7 import *
from PIL import Image
LINE="""(()=>{const c=document.createElement('canvas');c.width=__W;c.height=__H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 g.fillStyle='#3a5a3a';g.fillRect(0,0,c.width,c.height);const old=ctx;ctx=g;const K=__K;
 const pals=[gearPal(),...npcs.slice(0,7).map(n=>n.pal),...Object.values(SAQP).filter(Boolean).slice(0,3),ANDP,DESP];
 try{pals.forEach((pal,i)=>['d','r','u','l'].forEach((d,j)=>{g.setTransform(K,0,0,K,0,0);drawHuman(10+i*16,26+j*26,pal,d,j===1?.8:0,{torn:pal.torn})}))}finally{ctx=old}
 return c.toDataURL()})()"""
FPS="""new Promise(r=>{let n=0,t0=performance.now();function f(){n++;if(performance.now()-t0<2000)requestAnimationFrame(f);else r(+(n/2).toFixed(1))}requestAnimationFrame(f)})"""
async def save_line(pg,name):
    import base64
    js=LINE.replace('__W',str(16*15*6)).replace('__H',str(26*4*6+12)).replace('__K','6')
    d=await ev(pg,js); open(O+name,'wb').write(base64.b64decode(d.split(',')[1]))
async def shot(pg,name):
    await ev(pg,"(()=>{dayT=.45;__dev.tp(VIL.x,VIL.y+30);P.fx=0;P.fy=1;enemies.length=0;return 0})()"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=O+'_tmp.png'); im=Image.open(O+'_tmp.png'); w,h=im.size
    im.crop((w//2-160,h//2-110,w//2+160,h//2+110)).resize((960,660),Image.NEAREST).save(O+name)
async def main():
    async with async_playwright() as p:
        # 1) desligado: nada muda
        b,pg,errs=await boot(p)
        r=await ev(pg,"[HD,S,zoom]")
        check('HD desligado por padrão e escala igual à de antes',r[0]==False and r[1]==r[2],r)
        await save_line(pg,'t25_pessoas_antes.png'); await shot(pg,'t25_porto_antes.png')
        await b.close()
        # 2) ligado por #hd
        b=await p.chromium.launch(**LAUNCH); pg=await b.new_page(viewport={'width':1280,'height':720})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)));pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto(URL+'&hd'); await pg.wait_for_timeout(1200); await ev(pg,"localStorage.clear()")
        for k,a in [('Enter',300),('Enter',900),('Enter',400),('Enter',300)]: await tap(pg,k,after=a)
        r=await ev(pg,"[HD,S,S%2]")
        check('#hd liga o visual novo com escala par (pixel inteiro)',r[0]==True and r[2]==0,r)
        await save_line(pg,'t25_pessoas_hd.png'); await shot(pg,'t25_porto_hd.png')
        f=await ev(pg,FPS); check('porto com pessoas HD: 58+ fps',f>=58,f)
        # andando, de lado e de costas, com saqueadores perto
        await ev(pg,"(()=>{for(let i=0;i<6;i++)__dev.spawnEnemy(i%2?'saq':'saqa',P.x+40+i*12,P.y+20);return 0})()")
        await pg.keyboard.down('KeyD'); await pg.wait_for_timeout(700); await pg.keyboard.up('KeyD')
        await pg.keyboard.down('KeyW'); await pg.wait_for_timeout(500); await pg.keyboard.up('KeyW')
        f=await ev(pg,FPS); check('luta com 6 saqueadores HD: 58+ fps',f>=58,f)
        r=await ev(pg,"(()=>{const s=lookImg(curLook());return s.length>500})()")
        check('prévia do criador de personagem funciona em HD',r==True,r)
        check('sem erros no console',errs==[],errs)
        await b.close()
    # lado a lado
    a=Image.open(O+'t25_porto_antes.png'); h=Image.open(O+'t25_porto_hd.png')
    c=Image.new('RGB',(a.width*2+10,a.height),'#111'); c.paste(a,(0,0)); c.paste(h,(a.width+10,0)); c.save(O+'t25_porto_lado_a_lado.png')
run(main)
