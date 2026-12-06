'use strict';
/* ===== Ilhéu · dados: itens, receitas, inimigos, ilhas, textos ===== */
const FISHL=['lambari','tainha','tilapia','traira','bagre','robalo','garoupa','peixesombra','peixeosso'];
const IT={
 madeira:{n:'Madeira',v:1},pedra:{n:'Pedra',v:1},fibra:{n:'Fibra',v:1},couro:{n:'Couro',v:4},casco:{n:'Casco',v:5},ferro:{n:'Ferro do brejo',v:6},osso:{n:'Osso antigo',v:4},pedralua:{n:'Pedra-lua',v:10},
 fragmento:{n:'Fragmento do totem'},flecha:{n:'Flechas',v:1},isca:{n:'Isca',v:1},concha:{n:'Conchas'},
 sem_milho:{n:'Sementes de milho',v:2,seed:'milho'},sem_abobora:{n:'Sementes de abóbora',v:3,seed:'abobora'},sem_mandioca:{n:'Ramas de mandioca',v:3,seed:'mandioca'},
 milho:{n:'Milho',v:3,eat:[6,1]},abobora:{n:'Abóbora',v:5},mandioca:{n:'Mandioca',v:4},ovo:{n:'Ovo',v:2},
 lambari:{n:'Lambari',v:3,fish:1},tainha:{n:'Tainha',v:5,fish:1},tilapia:{n:'Tilápia',v:4,fish:1},traira:{n:'Traíra',v:6,fish:1},bagre:{n:'Bagre',v:9,fish:1},robalo:{n:'Robalo',v:10,fish:1},garoupa:{n:'Garoupa',v:20,fish:1},peixesombra:{n:'Peixe-sombra',v:25,fish:1},peixeosso:{n:'Peixe-osso',v:30,fish:1},
 baga:{n:'Bagas',v:1,eat:[3,1]},coco:{n:'Coco',v:2,eat:[14,0]},cogumelo:{n:'Cogumelo',v:2,eat:[10,4]},carne:{n:'Carne crua',v:3,eat:[10,-6]},assada:{n:'Carne assada',v:5,eat:[32,12]},grelhado:{n:'Peixe grelhado',v:6,eat:[28,14]},
 ensopado:{n:'Ensopado',v:9,eat:[45,20]},moqueca:{n:'Moqueca',v:14,eat:[50,25,'forca']},omelete:{n:'Omelete',v:6,eat:[30,10,'folego']},cuscuz:{n:'Cuscuz de milho',v:7,eat:[35,10]},sopa:{n:'Sopa de abóbora',v:9,eat:[40,20,'regen']},bolo:{n:'Bolo de mandioca',v:12,eat:[55,15,'sabedoria']},cafe:{n:'Café forte',v:4,eat:[4,0,'folego']},pocao:{n:'Poção',v:8,eat:[0,50]},bandagem:{n:'Bandagem',v:2,eat:[0,25]},defumado:{n:'Peixe defumado',v:9,eat:[34,12,'saciado']},iscaboa:{n:'Isca boa',v:3},
 espada:{n:'Espada de madeira',tool:1},lamina:{n:'Lâmina de pedra',tool:1},espadaferro:{n:'Espada de ferro',tool:1},lanca:{n:'Lança',tool:1},lancaferro:{n:'Lança de ferro',tool:1},clava:{n:'Clava',tool:1},martelo:{n:'Martelo de osso',tool:1},maca:{n:'Maça de ferro',tool:1},espadalua:{n:'Lâmina de pedra-lua',tool:1},lancaosso:{n:'Lança de osso',tool:1},
 estilingue:{n:'Estilingue',tool:1},arco:{n:'Arco de osso',tool:1},machado:{n:'Machado',tool:1},picareta:{n:'Picareta',tool:1},vara:{n:'Vara de pesca',tool:1},
 gibao:{n:'Gibão de couro',tool:1},couraca:{n:'Couraça de casco',tool:1},cota:{n:'Cota de ferro',tool:1},manto:{n:'Manto de osso',tool:1},
 fogueira:{n:'Fogueira',place:1},cama:{n:'Cama',place:1},mesa:{n:'Mesa',place:1},cadeira:{n:'Cadeira',place:1},tapete:{n:'Tapete',place:1},vaso:{n:'Vaso',place:1},lampiao:{n:'Lampião',place:1},jangada:{n:'Jangada',place:1},
 canteiro:{n:'Canteiro',place:1},parede:{n:'Parede',place:1},porta:{n:'Porta',place:1},piso:{n:'Piso de madeira',place:1},galinha:{n:'Galinha',place:1},
 acamp:{n:'Acampamento',place:1},arca:{n:'Baú',place:1},armadilha:{n:'Armadilha de peixe',place:1},defumador:{n:'Defumador',place:1}};
const BUFF={forca:{n:'Força',d:'+15% de dano',t:180,c:'#ff8a6a'},folego:{n:'Fôlego',d:'fôlego volta 40% mais rápido',t:180,c:'#9cf08a'},regen:{n:'Regeneração',d:'+1 de vida por segundo',t:120,c:'#ff9ab0'},sabedoria:{n:'Sabedoria',d:'+20% de experiência',t:240,c:'#9fc4ff'},inspirado:{n:'Inspirado',d:'+15% de experiência',t:300,c:'#ffd23f'},saciado:{n:'Saciado',d:'a fome cai pela metade',t:360,c:'#e0b04a'},descansado:{n:'Bem descansado',d:'mais vida e fôlego',t:300,c:'#b6f59a'}};
const FISH={lambari:{env:['mar','lagoa'],w:10,s:.4,xp:1},tainha:{env:['mar','ossos'],w:7,s:.6,xp:1.5},tilapia:{env:['lagoa'],w:8,s:.55,xp:1.3},traira:{env:['brejo','lagoa'],w:7,s:.75,xp:2},bagre:{env:['brejo'],w:5,s:.8,xp:2.5},
 robalo:{env:['mar'],w:3,s:.9,xp:3,rare:1},garoupa:{env:['mar','ossos'],w:1.2,s:1.15,xp:5,rare:1},peixesombra:{env:['brejo'],w:1.2,s:1.1,xp:5,rare:1,night:1},peixeosso:{env:['ossos'],w:2,s:1,xp:5,rare:1}};
const FSZ={lambari:12,tainha:40,tilapia:30,traira:48,bagre:62,robalo:75,garoupa:105,peixesombra:68,peixeosso:85};
const CROP={milho:{n:'Milho',h:30,c:'#ffd23f'},abobora:{n:'Abóbora',h:40,c:'#e08a1e'},mandioca:{n:'Mandioca',h:46,c:'#8a5a2e'}};

/* ===== ícones 8x8 ===== */
const blade=(r,a,b)=>{r(6,0,2,1,b);r(5,1,2,1,a);r(4,2,2,1,a);r(3,3,2,1,a);r(1,4,3,1,'#6b4423');r(2,3,1,3,'#6b4423');r(0,6,2,2,'#4a2f1b')};
const spear=(r,a,b)=>{r(0,7,1,1,'#6b4423');r(1,6,1,1,'#8a5a2e');r(2,5,1,1,'#8a5a2e');r(3,4,1,1,'#8a5a2e');r(4,3,1,1,'#8a5a2e');r(5,1,2,2,a);r(7,0,1,1,b)};
const fishI=(r,a,b,c)=>{r(1,3,5,3,a);r(2,2,3,1,a);r(2,5,4,1,b);r(6,2,1,5,c);r(7,1,1,2,c);r(7,5,1,2,c);r(2,3,1,1,'#1d1410')};
const plate=r=>{r(0,6,8,1,'#d9d3c4');r(1,7,6,1,'#a9a390')};
const bowl=(r,a,b)=>{r(0,3,8,1,b);r(0,4,8,2,a);r(1,6,6,1,a);r(2,7,4,1,'#6b4423');r(1,3,2,1,'#fff3b0')};
const seedbag=(r,c)=>{r(2,2,4,5,'#c9a35a');r(3,1,2,1,'#8a6a3a');r(2,7,4,1,'#a8833a');r(3,4,1,1,c);r(4,5,1,1,c);r(4,3,1,1,c)};
const ICON={
madeira:r=>{r(1,2,6,4,'#8a5a2e');r(1,2,6,1,'#a8743f');r(6,2,2,4,'#d9b07a');r(7,3,1,2,'#a8743f');r(1,5,6,1,'#6b4423')},
pedra:r=>{r(1,3,6,4,'#7d8189');r(2,2,4,1,'#9a9ea6');r(2,3,2,1,'#c2c6cc');r(1,6,6,1,'#5c6068')},
fibra:r=>{r(2,1,1,6,'#7fb84e');r(4,2,1,5,'#9bd164');r(6,1,1,6,'#6aa140');r(1,5,6,1,'#c9a35a')},
couro:r=>{r(1,1,6,6,'#b8834f');r(2,2,4,4,'#d19a62');r(1,1,1,1,'#8f6236');r(6,6,1,1,'#8f6236');r(3,3,2,1,'#e6b882')},
fragmento:r=>{r(3,0,2,2,'#6ff3ff');r(2,2,4,3,'#3cc7d6');r(3,5,2,2,'#2a8f9e');r(3,2,1,2,'#d8ffff')},
ferro:r=>{r(1,3,6,4,'#5f5048');r(2,2,4,1,'#7d6a5c');r(2,4,2,1,'#c07a4a');r(5,5,1,1,'#d9874f');r(4,3,1,1,'#9a8a7c')},
osso:r=>{r(1,3,6,2,'#efe8d4');r(0,2,2,2,'#efe8d4');r(0,5,2,2,'#efe8d4');r(6,2,2,2,'#efe8d4');r(6,5,2,2,'#efe8d4');r(1,4,6,1,'#c9c1a8')},
pedralua:r=>{r(3,0,2,1,'#e8f4ff');r(2,1,4,5,'#9fc4ff');r(3,1,1,4,'#e8f4ff');r(1,3,1,2,'#7aa0e0');r(6,3,1,2,'#7aa0e0');r(3,6,2,2,'#5d7fc0')},
casco:r=>{r(1,2,6,5,'#c98b5a');r(2,1,4,1,'#e0a874');r(2,3,4,1,'#8f5a32');r(3,5,2,1,'#8f5a32');r(1,6,6,1,'#6b4423')},
flecha:r=>{r(0,6,1,2,'#d8345f');r(1,6,1,1,'#efe8d4');r(2,5,1,1,'#8a5a2e');r(3,4,1,1,'#8a5a2e');r(4,3,1,1,'#8a5a2e');r(5,2,2,1,'#a9b1b8');r(6,1,1,2,'#d9e0e5')},
isca:r=>{r(1,5,2,1,'#d98a8a');r(2,4,2,1,'#e0a0a0');r(4,3,2,1,'#d98a8a');r(5,2,2,1,'#e0a0a0');r(6,5,1,2,'#a9b1b8');r(5,6,1,1,'#a9b1b8')},
concha:r=>{r(1,3,6,4,'#f0d8c0');r(2,2,4,1,'#f0d8c0');r(3,1,2,1,'#f6e6d4');r(2,3,1,4,'#c9a890');r(4,3,1,4,'#c9a890');r(6,4,1,2,'#c9a890');r(3,7,2,1,'#c9a890')},
sem_milho:r=>seedbag(r,'#ffd23f'),sem_abobora:r=>seedbag(r,'#efe8d4'),sem_mandioca:r=>{r(1,5,6,2,'#6b4423');r(2,1,1,5,'#7fb84e');r(4,0,1,6,'#6aa140');r(6,2,1,4,'#7fb84e')},
milho:r=>{r(3,1,2,6,'#ffd23f');r(3,1,1,6,'#ffe680');r(2,2,1,5,'#7fb84e');r(5,3,1,4,'#7fb84e');r(4,7,1,1,'#6aa140')},
abobora:r=>{r(1,2,6,5,'#e08a1e');r(2,1,4,1,'#f0a040');r(3,0,2,1,'#4a9a3e');r(3,2,1,5,'#c06a10');r(5,2,1,5,'#c06a10');r(2,7,4,1,'#a85a10')},
mandioca:r=>{r(1,3,5,3,'#8a5a2e');r(0,4,1,1,'#8a5a2e');r(6,4,2,1,'#6b4423');r(2,3,3,1,'#a8743f');r(1,5,2,1,'#efe8d4')},
ovo:r=>{r(2,2,4,5,'#f4efe2');r(3,1,2,1,'#f4efe2');r(5,4,1,3,'#d9d3c4');r(3,7,2,1,'#d9d3c4');r(3,3,1,1,'#fff')},
lambari:r=>fishI(r,'#b9c4cc','#e6eef2','#8f98a3'),tainha:r=>fishI(r,'#7d8f9a','#cfd6dd','#5d6f7a'),tilapia:r=>fishI(r,'#8fa07a','#cfd9b8','#6f805a'),traira:r=>fishI(r,'#6b5a3a','#a8946a','#4a3f2a'),bagre:r=>fishI(r,'#5a5a50','#9a9a8a','#3a3a30'),
robalo:r=>fishI(r,'#a0b8c8','#eef4f7','#3d6f8a'),garoupa:r=>fishI(r,'#c0603a','#e0a074','#8f3a1f'),peixesombra:r=>fishI(r,'#3a2459','#7b56b0','#ff9de2'),peixeosso:r=>fishI(r,'#d8d2bc','#efe8d4','#9fc4ff'),
baga:r=>{r(3,0,2,1,'#4a9a3e');r(1,2,3,3,'#d8345f');r(4,4,3,3,'#b8264c');r(2,2,1,1,'#ff8aa8');r(5,4,1,1,'#ff8aa8')},
coco:r=>{r(1,2,6,5,'#6b4423');r(2,1,4,1,'#6b4423');r(2,2,2,1,'#8c5d34');r(3,4,1,1,'#2c1a0d');r(5,4,1,1,'#2c1a0d')},
cogumelo:r=>{r(1,1,6,3,'#c0392b');r(2,1,1,1,'#fff');r(5,2,1,1,'#fff');r(3,4,2,3,'#efe8d4');r(1,7,6,1,'#5d5a3c')},
carne:r=>{r(1,2,5,4,'#d9534f');r(2,3,2,2,'#f08a7e');r(5,5,3,1,'#f4efe2');r(7,4,1,3,'#f4efe2')},
assada:r=>{r(1,2,5,4,'#8c4a24');r(2,3,2,1,'#b8683a');r(5,5,3,1,'#f4efe2');r(7,4,1,3,'#f4efe2')},
grelhado:r=>{plate(r);r(1,3,5,3,'#a8683a');r(2,3,3,1,'#c88a5a');r(6,2,1,4,'#8a4a24');r(2,4,1,1,'#3a2a1a')},
ensopado:r=>bowl(r,'#8a5a2e','#c2773e'),moqueca:r=>{bowl(r,'#8a5a2e','#e0602a');r(3,3,1,1,'#7fb84e');r(5,3,1,1,'#f4efe2')},sopa:r=>bowl(r,'#8a5a2e','#e08a1e'),
omelete:r=>{plate(r);r(1,3,6,3,'#ffd23f');r(2,3,3,1,'#ffe680');r(5,4,1,1,'#e0a020')},cuscuz:r=>{plate(r);r(2,2,4,4,'#f0c040');r(3,1,2,1,'#f0c040');r(2,2,2,1,'#ffe080')},
bolo:r=>{plate(r);r(1,2,6,4,'#c88a4a');r(1,2,6,1,'#e8b878');r(1,4,6,1,'#a8683a')},cafe:r=>{r(1,3,5,4,'#efe8d4');r(2,3,3,1,'#5a3a1c');r(6,4,1,2,'#efe8d4');r(2,0,1,2,'#cfe8f0');r(4,1,1,2,'#cfe8f0');r(1,7,5,1,'#c9c1a8')},
pocao:r=>{r(3,0,2,2,'#c9a35a');r(2,2,4,1,'#cfe8f0');r(1,3,6,4,'#e5484d');r(2,3,2,1,'#ff9a9a');r(1,7,6,1,'#8f1f22')},
espada:r=>blade(r,'#c79a5a','#e0c08a'),lamina:r=>blade(r,'#b9c4cc','#e6eef2'),espadaferro:r=>blade(r,'#8f98a3','#dfe7ee'),lanca:r=>spear(r,'#a9b1b8','#d9e0e5'),lancaferro:r=>spear(r,'#7d868f','#eef4f7'),
clava:r=>{r(1,6,1,2,'#6b4423');r(2,5,1,1,'#6b4423');r(3,1,4,4,'#8a5a2e');r(3,1,4,1,'#a8743f');r(4,2,1,1,'#7d8189');r(6,3,1,1,'#7d8189')},
martelo:r=>{r(1,6,1,2,'#c9c1a8');r(2,5,1,1,'#c9c1a8');r(3,4,1,1,'#c9c1a8');r(3,0,5,3,'#efe8d4');r(4,1,3,1,'#9fc4ff')},
estilingue:r=>{r(3,4,2,4,'#8a5a2e');r(1,1,2,4,'#8a5a2e');r(5,1,2,4,'#8a5a2e');r(2,1,4,1,'#c8553d')},
arco:r=>{r(1,0,1,8,'#b9c4cc');r(2,0,2,1,'#efe8d4');r(4,1,1,2,'#efe8d4');r(5,3,1,2,'#efe8d4');r(4,5,1,2,'#efe8d4');r(2,7,2,1,'#efe8d4')},
machado:r=>{r(3,1,1,7,'#8a5a2e');r(4,1,3,3,'#a9b1b8');r(6,1,1,3,'#d9e0e5')},picareta:r=>{r(3,2,1,6,'#8a5a2e');r(1,1,6,1,'#a9b1b8');r(0,2,1,1,'#a9b1b8');r(7,2,1,1,'#a9b1b8')},
vara:r=>{r(0,7,1,1,'#6b4423');r(1,6,1,1,'#8a5a2e');r(2,5,1,1,'#8a5a2e');r(3,4,1,1,'#8a5a2e');r(4,3,1,1,'#a8743f');r(5,2,1,1,'#a8743f');r(6,1,1,1,'#a8743f');r(7,1,1,5,'#cfd6dd');r(7,6,1,1,'#e5484d')},
gibao:r=>{r(1,1,6,6,'#9a6a3a');r(3,1,2,2,'#6b4423');r(1,1,1,6,'#b8834f');r(2,4,4,1,'#6b4423')},couraca:r=>{r(1,1,6,6,'#c98b5a');r(1,3,6,1,'#8f5a32');r(1,5,6,1,'#8f5a32');r(3,1,2,1,'#6b4423')},
cota:r=>{r(1,1,6,6,'#7d848c');[[2,2],[4,2],[6,2],[3,4],[5,4],[2,6],[4,6]].forEach(([a,b])=>r(a,b,1,1,'#b9c4cc'));r(3,1,2,1,'#4a4f55')},manto:r=>{r(1,0,6,8,'#d8d2bc');r(1,0,6,1,'#efe8d4');r(3,0,2,2,'#3a3550');r(1,7,6,1,'#9a9480');r(2,3,1,1,'#9fc4ff')},
cama:r=>{r(1,0,6,8,'#7a4a2a');r(2,1,4,2,'#f4efe2');r(2,3,4,4,'#c8553d')},mesa:r=>{r(0,2,8,3,'#a0703c');r(0,2,8,1,'#c08a50');r(1,5,1,3,'#6b4423');r(6,5,1,3,'#6b4423')},
cadeira:r=>{r(2,0,1,5,'#8a5a2e');r(2,4,5,1,'#a0703c');r(2,5,1,3,'#6b4423');r(6,5,1,3,'#6b4423')},tapete:r=>{r(0,2,8,5,'#e0b04a');r(1,3,6,3,'#b8483a');r(3,4,2,1,'#e0b04a')},
vaso:r=>{r(3,0,1,2,'#58a84e');r(2,1,1,1,'#58a84e');r(5,1,1,1,'#58a84e');r(2,2,4,5,'#c2773e');r(2,4,4,1,'#8f4f22');r(3,7,2,1,'#8f4f22')},
fogueira:r=>{r(3,1,2,3,'#ffb340');r(2,3,4,2,'#ff6b2a');r(1,5,6,1,'#7a4a2a');r(0,6,8,2,'#7d8189')},lampiao:r=>{r(3,4,2,4,'#5a3a1c');r(2,0,4,4,'#3a2a1a');r(3,1,2,2,'#ffd27a')},
jangada:r=>{r(0,4,8,3,'#8a5a2e');r(0,4,8,1,'#a8743f');r(2,4,1,3,'#6b4423');r(5,4,1,3,'#6b4423');r(3,0,1,4,'#6b4423');r(4,0,3,3,'#e9e2cf')},
canteiro:r=>{r(0,3,8,5,'#5a3a1c');r(0,4,8,1,'#4a2f17');r(0,6,8,1,'#4a2f17');r(3,1,1,2,'#7fb84e');r(5,2,1,1,'#7fb84e')},
parede:r=>{r(0,1,8,7,'#8a5a2e');r(0,1,8,1,'#a8743f');r(0,3,8,1,'#6b4423');r(0,6,8,1,'#6b4423')},porta:r=>{r(1,0,6,8,'#6e4325');r(0,0,1,8,'#8a5a2e');r(7,0,1,8,'#8a5a2e');r(2,2,4,1,'#5a3418');r(5,4,1,1,'#ffd23f')},
piso:r=>{r(0,1,8,6,'#a0703c');r(0,3,8,1,'#8a5a2e');r(0,5,8,1,'#8a5a2e');r(3,1,1,2,'#8a5a2e');r(6,4,1,1,'#8a5a2e')},
galinha:r=>{r(1,3,5,3,'#f4efe2');r(5,1,2,3,'#f4efe2');r(5,0,2,1,'#e5484d');r(7,2,1,1,'#ffd23f');r(2,6,1,2,'#e0a040');r(4,6,1,2,'#e0a040');r(1,4,2,1,'#d9d3c4')},
punho:r=>{r(2,2,4,4,'#e8b48a');r(2,2,4,1,'#f5cba5');r(5,3,1,3,'#c9946a')},
bandagem:r=>{r(1,2,6,4,'#efe8d4');r(1,3,6,1,'#d9d3c4');r(3,2,2,4,'#e5484d');r(2,3,4,2,'#e5484d')},
maca:r=>{r(1,6,1,2,'#6b4423');r(2,5,1,1,'#6b4423');r(3,1,4,4,'#7d848c');r(3,1,4,1,'#b9c4cc');r(2,2,1,1,'#b9c4cc');r(7,2,1,1,'#b9c4cc');r(4,0,1,1,'#b9c4cc')},
espadalua:r=>blade(r,'#7aa0e0','#e8f4ff'),lancaosso:r=>spear(r,'#efe8d4','#9fc4ff'),
acamp:r=>{r(1,1,6,5,'#c8a06a');r(3,0,2,1,'#c8a06a');r(3,3,2,3,'#4a3020');r(0,6,8,1,'#8a6a3a');r(6,5,2,2,'#ff6b2a')},
arca:r=>{r(0,2,8,6,'#8a5a2e');r(0,2,8,2,'#a8743f');r(0,4,8,1,'#5a3418');r(3,4,2,2,'#ffd23f')},
armadilha:r=>{r(1,1,6,6,'#a8743f');r(2,2,4,4,'#3d9fc2');r(1,3,6,1,'#8a5a2e');r(3,1,1,6,'#8a5a2e');r(4,4,2,1,'#cfd6dd')},
defumador:r=>{r(2,2,4,6,'#6b6a64');r(2,2,4,1,'#8a8a86');r(3,4,2,2,'#ff6b2a');r(3,0,1,2,'#cfd6dd');r(5,0,1,1,'#cfd6dd')},
defumado:r=>{plate(r);r(1,2,6,3,'#a0582a');r(2,1,4,1,'#c2773e');r(2,3,4,1,'#6b3a1a')},
iscaboa:r=>{r(2,2,4,4,'#c9a35a');r(3,3,2,2,'#e5484d');r(3,1,2,1,'#ffd23f')},
projeto:r=>{r(1,1,6,6,'#efe2c0');r(1,1,6,1,'#c9a35a');r(1,6,6,1,'#c9a35a');r(2,3,4,1,'#3d6fb3');r(2,4,3,1,'#3d6fb3')},
vela:r=>{r(3,0,1,8,'#6b4423');r(4,0,3,5,'#efe8d4');r(4,4,3,1,'#c8553d')}};

/* ===== combate ===== */
const WP={punho:{set:'espada',dmg:3,t:1},espada:{set:'espada',dmg:6,t:1},lamina:{set:'espada',dmg:9,t:1},lanca:{set:'lanca',dmg:8,t:1},clava:{set:'clava',dmg:11,t:1},
 espadaferro:{set:'espada',dmg:13,t:2},lancaferro:{set:'lanca',dmg:12,t:2},maca:{set:'clava',dmg:17,t:2},espadalua:{set:'espada',dmg:20,t:3},lancaosso:{set:'lanca',dmg:18,t:3},martelo:{set:'clava',dmg:25,t:3}};
const RT={estilingue:1,arco:3},TIERN=['','madeira e pedra','ferro','osso e pedra-lua'];
const CLS={espada:['espadalua','espadaferro','lamina','espada'],lanca:['lancaosso','lancaferro','lanca'],clava:['martelo','maca','clava']};
const MS={espada:[{dur:.3,act:[.07,.15],arc:2,range:22,mul:1,kb:140,cost:9,lunge:75,stop:.05,shake:2,side:1},{dur:.3,act:[.07,.15],arc:2,range:22,mul:1.1,kb:150,cost:9,lunge:75,stop:.05,shake:2,side:-1},{dur:.46,act:[.15,.25],arc:2.9,range:27,mul:1.9,kb:300,cost:16,lunge:135,stop:.11,shake:5,side:1,big:1}],
lanca:[{dur:.32,act:[.09,.17],arc:.6,range:34,mul:1,kb:120,cost:8,lunge:60,stop:.05,shake:2,thrust:1},{dur:.32,act:[.09,.17],arc:.6,range:34,mul:1.05,kb:120,cost:8,lunge:60,stop:.05,shake:2,thrust:1},{dur:.5,act:[.16,.3],arc:.7,range:40,mul:2,kb:260,cost:15,lunge:250,stop:.1,shake:4,thrust:1,big:1}],
clava:[{dur:.55,act:[.22,.32],arc:2.6,range:26,mul:1,kb:320,cost:16,lunge:50,stop:.12,shake:5,side:1,heavy:1},{dur:.7,act:[.3,.42],arc:3.2,range:30,mul:1.6,kb:420,cost:22,lunge:80,stop:.16,shake:7,side:-1,heavy:1,big:1}]};
const MS4={dur:.5,act:[.16,.27],arc:3.3,range:30,mul:2.5,kb:360,cost:14,lunge:120,stop:.13,shake:6,side:-1,big:1};
const ARM={manto:.4,cota:.35,couraca:.25,gibao:.15},ARMC={manto:['#d8d2bc','#9a9480'],cota:['#7d848c','#b9c4cc'],couraca:['#c98b5a','#8f5a32'],gibao:['#9a6a3a','#6b4423']};

/* ===== nós do mundo ===== */
const ND={tree:{hp:5,solid:1,r:4,tool:'axe',drop:[['madeira',3,4]],regrow:120,sh:7,mc:'#2f6b3a'},palm:{hp:4,solid:1,r:3,tool:'axe',drop:[['madeira',2,3],['coco',1,2]],regrow:120,sh:6,mc:'#3f8a43'},
deadtree:{hp:4,solid:1,r:4,tool:'axe',drop:[['madeira',2,3]],regrow:140,sh:6,mc:'#43362a'},pine:{hp:5,solid:1,r:4,tool:'axe',drop:[['madeira',3,4]],regrow:140,sh:6,mc:'#1f3a33'},
rock:{hp:6,solid:1,r:6,tool:'pick',drop:[['pedra',3,4]],regrow:150,sh:8,mc:'#7d8189'},ironvein:{hp:6,solid:1,r:6,tool:'pick',drop:[['ferro',2,3]],regrow:200,sh:8,mc:'#b5653a'},moonrock:{hp:6,solid:1,r:5,tool:'pick',drop:[['pedralua',1,2]],regrow:220,sh:6,mc:'#9fc4ff'},
bush:{solid:1,r:4,act:'Colher bagas',regrow:150,sh:6},fiber:{hp:1,tool:'any',drop:[['fibra',1,2]],regrow:60},reed:{hp:1,tool:'any',drop:[['fibra',1,2]],regrow:60},bones:{hp:2,tool:'any',drop:[['osso',1,2]],regrow:120},
mushroom:{act:'Colher cogumelo',regrow:90},pebble:{act:'Pegar pedra',regrow:90},tomb:{solid:1,r:5,sh:6,mc:'#8a8a86'},pillar:{solid:1,r:6,sh:7,mc:'#9a9a92'},totem:{solid:1,r:6,act:'Examinar o totem',sh:7,mc:'#3cc7d6'},wreck:{solid:1,r:12,act:'Examinar os destroços',sh:18},
descanso:{solid:1,r:6,act:'Descansar',sh:8,mc:'#ff9a40'},mirante:{solid:1,r:5,act:'Contemplar',sh:9,mc:'#9fe0ff'},bilhete:{solid:1,r:3,act:'Ler',sh:3},bau:{solid:1,r:5,act:'Abrir',sh:7},placa:{solid:1,r:3,act:'Ler placa',sh:3},
tenda:{solid:1,r:11,sh:14,mc:'#7a6a50'},fogacamp:{solid:1,r:5,sh:7},casa:{solid:1,r:19,sh:24,mc:'#a0703c'},poste:{solid:1,r:2,sh:3},barril:{solid:1,r:4,sh:5},caixas:{solid:1,r:6,sh:7},panela:{solid:1,r:5,sh:6},
quadro:{solid:1,r:5,act:'Ver contratos',sh:8},rede:{solid:1,r:7,act:'Dormir na rede',sh:10},
cama:{solid:1,r:6,act:'Dormir',fur:3,sh:7},mesa:{solid:1,r:6,fur:2,sh:8},cadeira:{solid:1,r:4,fur:1,sh:5},tapete:{fur:2,flat:1},vaso:{solid:1,r:3,fur:1,sh:4},lampiao:{solid:1,r:2,fur:1,sh:3,light:1},fogueira:{solid:1,r:5,act:'Cozinhar',fur:2,sh:7,light:1},
canteiro:{build:1,flatish:1},parede:{solid:1,r:8,build:1,sh:0},porta:{door:1,r:8,build:1},
acamp:{solid:1,r:8,build:1,sh:12,mc:'#c08a50',light:1},arca:{solid:1,r:5,build:1,sh:7,mc:'#8a5a2e'},armadilha:{build:1,flatish:1,mc:'#a8743f'},defumador:{solid:1,r:5,build:1,sh:7,light:1}};

/* ===== inimigos ===== */
const EN={slime:{n:'Gosma',hp:14,r:6,spd:0,dmg:9,no:60,drop:[['fibra',0,1],['baga',0,1]],coin:[0,1],gore:'#5fc95a',pm:10},crab:{n:'Caranguejo',hp:18,r:6,spd:38,dmg:11,no:60,drop:[['carne',1,1]],coin:[0,1],gore:'#d9533b',pm:18},
boar:{n:'Javali',hp:34,r:8,spd:30,dmg:17,no:80,drop:[['carne',1,2],['couro',1,1]],coin:[0,2],gore:'#7b5236',pm:30},shade:{n:'Sombra',hp:16,r:6,spd:44,dmg:12,no:140,drop:[['fibra',0,1]],coin:[0,1],gore:'#7b56b0',pm:14},
hermit:{n:'Ermitão',hp:30,r:7,spd:22,dmg:13,no:60,drop:[['casco',1,2],['carne',0,1]],coin:[0,2],gore:'#c98b5a',pm:30},frog:{n:'Sapo-cuspe',hp:16,r:6,spd:30,dmg:10,no:90,drop:[['couro',0,1],['carne',1,1]],coin:[0,1],gore:'#6f8f3a',pm:14},
fly:{n:'Mutuca',hp:5,r:4,spd:70,dmg:5,no:70,drop:[['fibra',0,1]],coin:[0,0],gore:'#3a3a2a',pm:4},skel:{n:'Ossudo',hp:26,r:6,spd:34,dmg:14,no:80,drop:[['osso',1,2]],coin:[0,2],gore:'#e8e2cc',pm:24},
saq:{n:'Saqueador',hp:40,r:6,spd:42,dmg:14,no:95,drop:[['couro',0,1]],coin:[2,4],gore:'#a02a20',h:22,pm:34},saqa:{n:'Atiradora',hp:28,r:6,spd:40,dmg:9,no:120,drop:[['flecha',0,3]],coin:[1,3],gore:'#a02a20',h:22,pm:22},
saql:{n:'Chefe saqueador',hp:95,r:7,spd:44,dmg:18,no:110,drop:[['ferro',1,2],['couro',1,2]],coin:[10,15],gore:'#a02a20',h:26,pm:70},
golem:{n:'Guardião de Pedra',hp:340,pm:150,arm:0,r:13,boss:1,h:44,drop:[['fragmento',1,1],['pedra',4,6]],coin:[30,40],gore:'#9a9ca3'},toad:{n:'Bocarra',hp:560,pm:190,arm:1,r:15,boss:2,h:30,drop:[['fragmento',1,1],['couro',3,4],['ferro',2,3]],coin:[40,50],gore:'#6f8f3a'},
warden:{n:'Vigia Sem Nome',hp:500,pm:170,arm:2,r:8,boss:3,h:38,drop:[['fragmento',1,1],['osso',5,7],['pedralua',2,3]],coin:[50,60],gore:'#d8d2bc'},
dummy:{n:'Boneco de treino',hp:9999,r:6,spd:0,dmg:0,no:0,drop:[],coin:[0,0],gore:'#c9a35a',h:24,pm:40}};
const BOSST={1:'golem',2:'toad',3:'warden'};

/* ===== receitas ===== */
const TABS=[['armas','Armas'],['prot','Proteção'],['ferr','Ferramentas'],['casa','Casa'],['constr','Construção'],['prod','Produção'],['cons','Consumo']];
const RC=[{id:'espada',tab:'armas',need:{madeira:5},d:'Combo rápido de 3 golpes.'},
{id:'lanca',tab:'armas',need:{madeira:6,pedra:2,fibra:2},d:'Estocadas de longo alcance.'},
{id:'clava',tab:'armas',need:{madeira:6,pedra:4},d:'Lenta e pesada: quebra guardas, derruba e enche a postura rápido.'},
{id:'espadaferro',tab:'armas',need:{ferro:5,madeira:2,couro:1},d:'Corta o que vive no Brejo.'},
{id:'lancaferro',tab:'armas',need:{ferro:4,madeira:4},d:'Alcance longo, ponta de ferro.'},
{id:'maca',tab:'armas',need:{ferro:6,madeira:3},d:'Esmaga cascos e guardas.'},
{id:'espadalua',tab:'armas',need:{pedralua:3,osso:4,couro:1},d:'Feita para enfrentar os mortos da Ilha dos Ossos.'},
{id:'lancaosso',tab:'armas',need:{osso:8,pedralua:1,fibra:3},d:'Leve e longa, com ponta de pedra-lua.'},
{id:'martelo',tab:'armas',need:{osso:8,pedralua:2,couro:1},d:'O golpe mais pesado das ilhas.'},
{id:'estilingue',tab:'armas',need:{madeira:3,fibra:3,couro:1},d:'À distância, usa pedras. Derruba mutucas e incomoda atiradores.'},
{id:'arco',tab:'armas',need:{osso:5,fibra:4,madeira:3},d:'À distância, usa flechas. Mais forte e mais longe que o estilingue.'},
{id:'flecha',tab:'armas',need:{madeira:2,pedra:1},d:'Faz 6 flechas para o arco.',qty:6},
{id:'gibao',tab:'prot',need:{couro:4,fibra:4},d:'Reduz 15% do dano recebido.'},{id:'couraca',tab:'prot',need:{casco:3,couro:2},d:'Reduz 25% do dano recebido.'},
{id:'cota',tab:'prot',need:{ferro:6,couro:2},d:'Reduz 35% do dano recebido.'},{id:'manto',tab:'prot',need:{osso:8,pedralua:2,couro:2},d:'Reduz 40% do dano recebido.'},
{id:'machado',tab:'ferr',need:{madeira:3,pedra:2},d:'Corta árvores duas vezes mais rápido.'},{id:'picareta',tab:'ferr',need:{madeira:3,pedra:3},d:'Quebra rochas, veios de ferro e pedra-lua.'},
{id:'vara',tab:'ferr',need:{madeira:3,fibra:4},d:'Fique de frente para a água e aperte interagir.'},{id:'jangada',tab:'ferr',need:{madeira:14,fibra:8},d:'Navegue entre as ilhas.'},
{id:'fogueira',tab:'casa',need:{madeira:4,pedra:3},d:'Cozinhar e luz à noite. Conforto 2.'},{id:'cama',tab:'casa',need:{madeira:6,fibra:4},d:'Dormir, renascer e viajar. Dormir em casa deixa você bem descansado. Conforto 3.'},
{id:'mesa',tab:'casa',need:{madeira:5},d:'Conforto 2.'},{id:'cadeira',tab:'casa',need:{madeira:3},d:'Conforto 1.'},{id:'tapete',tab:'casa',need:{fibra:6},d:'Conforto 2.'},{id:'vaso',tab:'casa',need:{pedra:3,fibra:1},d:'Conforto 1.'},
{id:'lampiao',tab:'casa',need:{madeira:2,pedra:2,coco:1},d:'Luz à noite. Conforto 1.'},
{id:'parede',tab:'constr',need:{madeira:2},d:'Casa fechada por paredes dá +4 de conforto, e as criaturas não entram.'},{id:'porta',tab:'constr',need:{madeira:4,fibra:1},d:'Você passa, criaturas não.'},
{id:'piso',tab:'constr',need:{madeira:1},d:'Assoalho decorativo.'},{id:'canteiro',tab:'constr',need:{madeira:3,fibra:2},d:'Plante sementes e regue uma vez por dia. A chuva rega sozinha.'},
{id:'acamp',tab:'prod',need:{madeira:10,fibra:6,couro:2},d:'Tenda com fogueira. Vira ponto de descanso, renascimento e viagem rápida.'},
{id:'arca',tab:'prod',need:{madeira:8,pedra:2},d:'Guarde o que não precisa carregar.'},
{id:'armadilha',tab:'prod',need:{madeira:4,fibra:6},d:'Coloque na água rasa. Pesca sozinha ao longo do dia (até 3 peixes).'},
{id:'defumador',tab:'prod',need:{pedra:6,madeira:4},d:'Defuma peixes crus. Peixe defumado deixa você saciado.'},
{id:'bandagem',tab:'cons',need:{fibra:3},d:'Cura 25 de vida.'},{id:'pocao',tab:'cons',need:{baga:4,fibra:2},d:'Cura 50 de vida.'},{id:'isca',tab:'cons',need:{baga:1,fibra:1},d:'Faz 3 iscas. Peixe morde mais rápido.',qty:3}];
const START_KNOWN=['espada','fogueira','bandagem','jangada'],START_COOK=['assada','grelhado'];
/* como cada receita é aprendida (mostrado no Diário e nos avisos) */
const LEARN={item:{pedra:['machado','picareta'],couro:['gibao','estilingue'],casco:['couraca'],sem_milho:['canteiro'],sem_abobora:['canteiro'],sem_mandioca:['canteiro']},
 ev:{cooked:['cama','mesa','cadeira'],wreck:['jangada'],tiao:['vara','isca'],tiao2:['armadilha'],nena:['defumador'],iara:['parede','porta','piso'],iara2:['acamp','arca'],
  ruteT2:['espadaferro','lancaferro','maca','cota'],ruteT3:['espadalua','lancaosso','martelo','manto','arco','flecha'],coleta3:['pocao']},
 proj:{1:['lanca','clava','vaso','lampiao','tapete'],2:['tapete','lampiao','vaso','arca','armadilha'],3:['arca','armadilha','defumador']}};
const COOK=[{id:'assada',need:{carne:1},d:'+32 fome, +12 vida'},{id:'grelhado',need:{peixe:1},d:'+28 fome, +14 vida'},{id:'ensopado',need:{cogumelo:2,assada:1},d:'+45 fome, +20 vida'},{id:'moqueca',need:{peixe:2,coco:1},d:'+50 fome, +25 vida · Força: +15% de dano'},
{id:'omelete',need:{ovo:2},d:'+30 fome · Fôlego: recupera 40% mais rápido'},{id:'cuscuz',need:{milho:2},d:'+35 fome, +10 vida'},{id:'sopa',need:{abobora:1,cogumelo:1},d:'+40 fome · Regeneração: +1 de vida por segundo'},{id:'bolo',need:{mandioca:2,ovo:1},d:'+55 fome · Sabedoria: +20% de experiência'}];
const HOT=['bandagem','baga','coco','cogumelo','milho','assada','grelhado','defumado','ensopado','moqueca','omelete','cuscuz','sopa','bolo','cafe','carne','pocao','fogueira','cama','mesa','cadeira','tapete','vaso','lampiao','canteiro','parede','porta','piso','acamp','arca','armadilha','defumador','galinha','jangada'];
const BUILDH=['fogueira','cama','mesa','cadeira','tapete','vaso','lampiao','canteiro','parede','porta','piso','acamp','arca','armadilha','defumador','galinha'];

/* ===== vila ===== */
const SHOPS={bento:{n:'Venda do Bento',buy:[['sem_milho',5],['sem_abobora',8],['sem_mandioca',7],['galinha',35],['pocao',22],['madeira',4],['pedra',4],['fibra',3],['couro',14],['proj:vaso',20],['proj:tapete',25],['proj:lampiao',35],['proj:arca',45]],sell:'all'},
 nena:{n:'Cozinha da Dona Nena',buy:[['cafe',10],['sopa',18],['moqueca',28],['bolo',30],['proj:defumador',40]],sell:'food'},
 tiao:{n:'Rancho do Seu Tião',buy:[['vara',20],['isca',6,5],['iscaboa',18,3],['up:vela',90],['proj:armadilha',50]],sell:'fish'},
 rute:{n:'Forja da Rute',buy:[['ferro',15],['osso',10],['flecha',12,6]]}};
const UPG={vela:{n:'Vela para a jangada',d:'A jangada navega 40% mais rápido.'}};
const FORGE=[[30,0],[70,2],[140,4]];
const NPCS={iara:{n:'Capitã Iara',r:'líder do porto',pal:{skin:'#b97a4a',hair:'#2a1a12',top:'#2d5d8a',top2:'#ffd23f',pants:'#3a3a40',hat:'#1d2a3a'}},bento:{n:'Bento',r:'mercador',pal:{skin:'#e0b08a',hair:'#8a8a86',top:'#a0703c',top2:'#efe8d4',pants:'#5a4a3a'}},
 rute:{n:'Rute',r:'ferreira',pal:{skin:'#8a5a3a',hair:'#1d1410',top:'#5a4a3a',top2:'#3a2a1a',pants:'#3a3a40'}},nena:{n:'Dona Nena',r:'cozinheira',pal:{skin:'#a8724a',hair:'#efe8d4',top:'#c8553d',top2:'#efe8d4',pants:'#6b4423'}},
 tiao:{n:'Seu Tião',r:'pescador',pal:{skin:'#c98a5a',hair:'#d8d2bc',top:'#6f8f3a',top2:'#4f6a2a',pants:'#35506e',hat:'#c9a35a'}}};
const VILLAGERS=[{n:'Lia',pal:{skin:'#d9a27a',hair:'#6b3a1a',top:'#e0b04a',top2:'#fff3b0',pants:'#4a6a8a'}},{n:'Davi',pal:{skin:'#7a4a2a',hair:'#1d1410',top:'#3f8a6a',top2:'#2a5a46',pants:'#3a3a40'}},{n:'Marta',pal:{skin:'#e8c0a0',hair:'#a03a2a',top:'#8a5aa0',top2:'#c8a0e0',pants:'#4a3a2a'}}];
const VLINES=['Dizem que o mar devolve tudo. Até gente.','Comprei uma galinha do Bento. O nome dela é Dona Bica.','Quando chove, a horta agradece.','Do outro lado do Brejo tem luz à noite. Ninguém vai lá.','Meu avô chegou num barco a vela. Eu, agarrada numa porta.','A moqueca da Nena cura até saudade.','Os lampiões acendem sozinhos quando escurece. Ninguém sabe quem acende.','Já pescou na lagoa da sua ilha? Dá tilápia boa.'];
const LORE={a1:['Diário de um marujo','"Terceiro dia na ilha. Achei pedras com desenhos de gente cantando para o mar. À noite, coisas escuras andam entre as árvores, mas não chegam perto do fogo."'],
 b1:['Bilhete dobrado','"Se alguém achar isto: existe um porto a leste, feito de restos de navio. Gente de outros naufrágios. Façam uma jangada e sigam o sol nascente." Assinado, T.'],
 a2:['Bilhete molhado','"Os sapos cospem veneno, mas o pior do brejo é o silêncio. A água não reflete o céu. Acho que ela lembra de outra coisa."'],
 b2:['Anotação de minerador','"Ferro! As pedras do brejo têm veios vermelhos. A Rute vai gostar. Cuidado com o acampamento dos saqueadores, eles não negociam."'],
 a3:['Pedra gravada','"Aqui descansam os do Povo da Maré que cantaram até o fim. Quem perturbar o sono deles responderá ao Vigia."'],
 b3:['Carta rasgada','"...vimos luzes muito além das ilhas. Uma costa enorme. Terra Firme, o velho chamava. Ele dizia que de lá veio a sombra..."']};
const MIRANTE={1:'O mar se estende até onde a vista alcança. Pela primeira vez desde o naufrágio, tudo fica em silêncio.',2:'A névoa cobre o brejo como um lençol. Lá embaixo, algo coaxa uma canção antiga.',3:'As lápides olham para o leste, para um horizonte que você ainda não conhece.'};
const TL={1:{t:'Totem das Ruínas',b:'+20 de vida máxima',l:'O fragmento se encaixa e os símbolos acendem. Eles mostram uma tempestade, um pássaro de metal caindo e alguém erguendo um lar nesta ilha, esculpidos séculos antes de você chegar.<br><br>Embaixo, uma fileira de símbolos aponta para leste: existem outras pedras como esta.'},
2:{t:'Totem do Brejo',b:'+25 de fôlego máximo',l:'Os símbolos mostram o Povo da Maré cantando para o mar, e o mar devolvendo terra. Depois, uma mancha escura sobe do fundo e o brejo apodrece.<br><br>A Bocarra não era só um monstro: era a guardiã que bebeu a podridão para que ela não se espalhasse.'},
3:{t:'Totem dos Ossos',b:'+15% de dano',l:'O último totem mostra um continente enorme além do horizonte: cidades acesas, estradas e uma sombra que avança sobre elas. O Vigia guardava os mortos do Povo da Maré para que a sombra não os levasse.<br><br>Alguém ainda espera do outro lado do mar.<br><br>Fim da v0.3. Obrigado por jogar!'}};

/* ===== habilidades ===== */
const SKL=['espada','lanca','clava','pontaria','defesa','esquiva','lenhador','mineracao','coleta','pesca','culinaria','agricultura'];
const SK={espada:{n:'Espada',d:'+3% de dano com espadas por nível',u:{5:'golpes gastam 15% menos fôlego',10:'combo ganha um 4º golpe'}},lanca:{n:'Lança',d:'+3% de dano com lanças por nível',u:{5:'estocadas gastam 15% menos fôlego',10:'estocada final alcança mais longe'}},
 clava:{n:'Clava',d:'+3% de dano com clavas por nível',u:{5:'golpes gastam 15% menos fôlego',10:'golpe final solta uma onda de choque'}},pontaria:{n:'Pontaria',d:'+3% de dano à distância por nível',u:{5:'recarga 25% mais rápida',10:'dispara dois projéteis'}},
 defesa:{n:'Defesa',d:'janela de aparo um pouco maior por nível',u:{5:'bloquear gasta 25% menos fôlego',10:'contra-ataque depois do aparo'}},esquiva:{n:'Esquiva',d:'esquiva perfeita devolve mais fôlego por nível',u:{5:'rolar gasta menos fôlego',10:'invencibilidade da rolagem dura mais'}},
 lenhador:{n:'Lenhador',d:'+4% de chance de madeira extra por nível',u:{5:'golpes em árvore valem mais',10:'árvores caem num golpe a menos'}},mineracao:{n:'Mineração',d:'+4% de chance de minério extra por nível',u:{5:'golpes em rocha valem mais',10:'rochas quebram num golpe a menos'}},
 coleta:{n:'Coleta',d:'+5% de chance de colheita extra por nível',u:{5:'sementes aparecem mais nos arbustos',10:'bagas em dobro'}},pesca:{n:'Pesca',d:'peixes mordem mais rápido e cansam antes',u:{5:'a linha aguenta mais',10:'peixes raros aparecem mais'}},
 culinaria:{n:'Culinária',d:'+4% de fome e vida das comidas por nível',u:{5:'efeitos duram 50% mais',10:'cada receita rende dois pratos'}},agricultura:{n:'Agricultura',d:'plantas crescem 3% mais rápido por nível',u:{5:'colheita +1',10:'regar vale por dois dias'}}};

/* ===== ilhas ===== */
const ISL=[{id:1,n:'Ilha do Naufrágio',s:'onde tudo começou',cx:92,cy:168,r:50,el:1.18,ang:-1.57,bio:'verde'},{id:4,n:'Porto Remendo',s:'quem naufraga, fica',cx:205,cy:150,r:20,el:1,ang:0,bio:'porto'},
 {id:2,n:'Brejo das Lamúrias',s:'a água aqui não reflete nada',cx:312,cy:84,r:50,el:1.3,ang:-.55,bio:'brejo'},{id:3,n:'Ilha dos Ossos',s:'os mortos do Povo da Maré',cx:302,cy:228,r:47,el:1.3,ang:.66,bio:'ossos'}];
const ISLB={};for(const I of ISL)ISLB[I.id]=I;
const PATHT={verde:9,brejo:10,ossos:11,porto:9};
const MAPCOL=['#1f5f8b','#3d9fc2','#e6cd8c','#6db554','#549e47','#8f8f86','#5d5a3c','#3f5b4a','#8a8a6a','#b89a64','#8a5a2e','#c8c2b0'];

/* ===== objetivos ===== */
const GOALS=[
 {t:()=>'Bata nas árvores para pegar madeira e junte seixos do chão',d:()=>flags.boss1||!!(eq.a1||eq.a2)||((inv.madeira||0)>=5&&(inv.pedra||0)>=2)},
 {t:()=>`Abra o menu ${g('bag')} e fabrique a espada de madeira`,d:()=>flags.boss1||!!(eq.a1||eq.a2)},
 {t:()=>'Monte uma fogueira e cozinhe algo nela',d:()=>flags.cooked||flags.boss1||flags.raftPlaced},
 {t:()=>'Examine os destroços do avião: talvez dê pra aproveitar algo',d:()=>flags.boss1||!!known.jangada},
 {t:()=>`Fabrique a jangada (menu ${g('bag')}, aba Fabricar) e coloque-a na água com ${g('use')}`,d:()=>flags.raftPlaced||flags.boss1},
 {t:()=>'Opcional: leve a jangada até uma ilhota, finque uma Bandeira de base e faça uma cama lá',d:()=>flags.metIara||flags.boss1||(flags.base&&furn.some(f=>f.type==='cama'&&islT[f.ty*W+f.tx]===flags.base))},
 {t:()=>'Navegue a leste até Porto Remendo e fale com a Capitã Iara',d:()=>flags.metIara||flags.boss1,a:'porto'},
 {t:()=>'Siga a trilha ao norte da sua ilha e derrote o Guardião de Pedra',d:()=>flags.boss1,a:1},
 {t:()=>'Leve o fragmento até o totem das ruínas',d:()=>flags.totem1,a:1},
 {t:()=>'Volte a Porto Remendo e conte à Iara o que aconteceu',d:()=>flags.iara2||flags.boss2,a:'porto'},
 {t:()=>'Monte um acampamento no Brejo das Lamúrias, a nordeste do porto',d:()=>flags.boss2||furn.some(f=>f.type==='acamp'&&islAt(f.x,f.y)===2),a:'cove2'},
 {t:()=>'Junte ferro no Brejo e leve até a Rute, no porto, para forjar armas de nível 2',d:()=>flags.ruteT2||flags.boss2,a:'porto'},
 {t:()=>'Derrote a Bocarra, no fundo do Brejo',d:()=>flags.boss2,a:2},
 {t:()=>'Ative o totem do Brejo com o fragmento',d:()=>flags.totem2,a:2},
 {t:()=>'Leve osso ou pedra-lua da Ilha dos Ossos até a Rute',d:()=>flags.ruteT3||flags.boss3,a:'porto'},
 {t:()=>'Atravesse a Ilha dos Ossos, a sudeste do porto, e derrote o Vigia Sem Nome',d:()=>flags.boss3,a:3},
 {t:()=>'Ative o último totem',d:()=>flags.totem3,a:3}];
