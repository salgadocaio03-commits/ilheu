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
        await b.close()
run(main)
