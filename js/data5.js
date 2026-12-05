'use strict';
/* ===== Ilhéu v0.5 · dados novos: mapa maior, cidade, pesca, ilhas do sul e do leste ===== */
Object.assign(ISLB[1],{cx:105,cy:250});Object.assign(ISLB[4],{cx:262,cy:222,r:35,el:1.25});Object.assign(ISLB[2],{cx:415,cy:100});Object.assign(ISLB[3],{cx:405,cy:345});
ISL.push({id:5,n:'Recife das Gaivotas',s:'onde a maré conta os dias',cx:205,cy:385,r:36,el:1.55,ang:.25,bio:'recife'},{id:6,n:'Ilha das Cinzas',s:'o fogo que não se apaga',cx:540,cy:215,r:40,el:1.1,ang:0,bio:'cinzas'});
for(const I of ISL)ISLB[I.id]=I;
const JOURNEY=[1,2,3,5,6],CHT={1:1,2:2,3:3,5:4,6:5},IARM={1:0,2:1,3:2,5:3,6:3};
Object.assign(PATHT,{recife:9,cinzas:15});MAPCOL.push('#e8b8a6','#544c50','#ff6a2a','#2a2628');
const natL=t=>t>=2&&t!==7&&(t<9||t===12||t===13);
TIERN.push('nácar e obsidiana');

/* ----- itens ----- */
Object.assign(IT,{nacar:{n:'Nácar',v:12},obsidiana:{n:'Obsidiana',v:12},camarao:{n:'Camarão',v:2},minhoca:{n:'Minhoca',v:1},siri:{n:'Siri',v:4,eat:[8,-4]},
 siriada:{n:'Siri na panela',v:12,eat:[40,18,'forca']},caldeirada:{n:'Caldeirada',v:16,eat:[60,30,'saciado']},
 espadanacar:{n:'Lâmina de nácar',tool:1},lancaobs:{n:'Lança de obsidiana',tool:1},marteloobs:{n:'Martelo de obsidiana',tool:1},escamas:{n:'Armadura de escamas',tool:1},
 varaforte:{n:'Vara reforçada',tool:1},varamestre:{n:'Vara de mestre',tool:1},
 fogao:{n:'Fogão a lenha',place:1},estante:{n:'Estante',place:1},baugrande:{n:'Baú grande',place:1},aquario:{n:'Aquário',place:1},covo:{n:'Covo',place:1}});
const TROF={1:'Guardião de Pedra',2:'Bocarra',3:'Vigia Sem Nome',5:'Arraia-Mãe',6:'Ferreiro Sem Nome'},TCOL={1:'#9a9ca3',2:'#8fb04f',3:'#d8d2bc',5:'#3fbfa0',6:'#c8553d'};
for(const i of JOURNEY){IT['trofeu'+i]={n:'Troféu: '+TROF[i],place:1,node:'trofeu',nv:i};IT['pintura'+i]={n:'Quadro: '+ISLB[i].n,place:1,node:'pintura',nv:i}}
Object.assign(WP,{espadanacar:{set:'espada',dmg:28,t:4},lancaobs:{set:'lanca',dmg:25,t:4},marteloobs:{set:'clava',dmg:34,t:4}});
CLS.espada.unshift('espadanacar');CLS.lanca.unshift('lancaobs');CLS.clava.unshift('marteloobs');ARM.escamas=.48;ARMC.escamas=['#3fbfa0','#d8f4ec'];
const ROD={vara:1,varaforte:2,varamestre:3};

/* ----- peixes: 9 antigos + 17 novos + 5 lendários ----- */
Object.assign(FISH.lambari,{b:'dart'});Object.assign(FISH.tainha,{b:'calm'});Object.assign(FISH.tilapia,{b:'calm'});Object.assign(FISH.traira,{b:'jerk'});Object.assign(FISH.bagre,{b:'heavy'});
Object.assign(FISH.robalo,{b:'dart',env:['mar','recife']});Object.assign(FISH.garoupa,{b:'heavy'});Object.assign(FISH.peixesombra,{b:'jerk'});Object.assign(FISH.peixeosso,{b:'heavy'});
const NF={
 sardinha:{n:'Sardinha',v:2,sz:15,env:['mar','fundo'],w:10,s:.35,xp:1,b:'dart',ic:['#8fa8c0','#dde8f0','#5d7890']},
 pampo:{n:'Pampo',v:6,sz:35,env:['mar','recife'],w:6,s:.6,xp:1.6,b:'dart',ic:['#c9c1a8','#efe8d4','#a09878']},
 pescada:{n:'Pescada',v:8,sz:45,env:['mar','ossos','cinzas'],w:6,s:.6,xp:1.7,b:'calm',ic:['#b0b8c0','#e8eef2','#808890']},
 linguado:{n:'Linguado',v:11,sz:50,env:['mar','recife'],w:4,s:.85,xp:2.6,b:'heavy',ic:['#a08a6a','#d8c8a8','#6a5a3a']},
 jundia:{n:'Jundiá',v:7,sz:40,env:['lagoa','brejo'],w:6,s:.65,xp:1.8,rain:1,b:'calm',ic:['#7a6a5a','#b0a090','#4a3a2a']},
 tucunare:{n:'Tucunaré',v:22,sz:70,env:['lagoa'],w:1.4,s:1.1,xp:4.5,rare:1,b:'jerk',ic:['#b0b040','#f0e080','#e05a2a']},
 mucum:{n:'Muçum',v:9,sz:60,env:['brejo'],w:4,s:.75,xp:2.4,night:1,b:'jerk',ic:['#4a4a3a','#8a8a6a','#2a2a1a']},
 baiacu:{n:'Baiacu',v:7,sz:25,env:['recife','mar'],w:5,s:.55,xp:1.8,b:'jerk',ic:['#c9a35a','#efe0b0','#8a6a3a']},
 papagaio:{n:'Peixe-papagaio',v:12,sz:45,env:['recife'],w:5,s:.7,xp:2.4,b:'dart',ic:['#3fbfa0','#a0f0d8','#e05a8a']},
 moreia:{n:'Moreia',v:16,sz:120,env:['recife'],w:2.5,s:1.05,xp:3.5,night:1,b:'heavy',ic:['#6a7a3a','#b0c070','#3a4a1a']},
 cavala:{n:'Cavala',v:8,sz:55,env:['fundo'],w:6,s:.7,xp:2,b:'dart',ic:['#4a6a8a','#a8c0d8','#2d4a6a']},
 badejo:{n:'Badejo',v:14,sz:80,env:['fundo','recife'],w:3,s:1,xp:3.5,b:'heavy',ic:['#7a6a50','#b8a88a','#5a4a30']},
 dourado:{n:'Dourado',v:24,sz:110,env:['fundo'],w:1.2,s:1.2,xp:5,rare:1,day:1,b:'jerk',ic:['#e0b04a','#fff3b0','#6db554']},
 atum:{n:'Atum',v:30,sz:140,env:['fundo'],w:.9,s:1.35,xp:6,rare:1,b:'heavy',ic:['#2d4a6a','#c0d0e0','#1d2a3a']},
 agulhao:{n:'Agulhão',v:36,sz:180,env:['fundo'],w:.6,s:1.45,xp:7,rare:1,day:1,b:'dart',ic:['#3a5a9a','#a0c0f0','#1d2a5a']},
 lanterna:{n:'Peixe-lanterna',v:26,sz:35,env:['fundo','ossos'],w:1.3,s:.9,xp:5,rare:1,night:1,b:'dart',ic:['#2a2a4a','#4a4a7a','#ffe08a']},
 peixebrasa:{n:'Peixe-brasa',v:13,sz:40,env:['cinzas'],w:8,s:.8,xp:2.8,b:'jerk',ic:['#c8553d','#ffb060','#7a2a1a']},
 peixevidro:{n:'Peixe-vidro',v:32,sz:65,env:['cinzas'],w:1.6,s:1.2,xp:6,rare:1,b:'dart',ic:['#2a2630','#8a7aa0','#e0e0f0']},
 rainhalagoa:{n:'Rainha-da-Lagoa',v:120,sz:95,env:['lagoa'],leg:1,hr:[5,8],w:.3,s:1.5,xp:20,b:'jerk',ic:['#e0c060','#fff3b0','#d8345f']},
 bagreanciao:{n:'Bagre Ancião',v:130,sz:190,env:['brejo'],leg:2,night:1,rain:1,w:.3,s:1.6,xp:22,b:'heavy',ic:['#3a3a30','#6a6a58','#9fd164']},
 fantasma:{n:'Peixe-Fantasma',v:140,sz:120,env:['ossos'],leg:3,night:1,w:.3,s:1.55,xp:22,b:'dart',ic:['#d8e8f0','#ffffff','#9fc4ff']},
 reimare:{n:'Rei-da-Maré',v:150,sz:150,env:['recife'],leg:5,hr:[17,19.5],w:.3,s:1.65,xp:25,b:'heavy',ic:['#3fbfa0','#ffd23f','#2a6a8a']},
 fenix:{n:'Peixe-Fênix',v:160,sz:110,env:['cinzas'],leg:6,hr:[11,14],w:.3,s:1.7,xp:26,b:'jerk',ic:['#ff6a2a','#ffd23f','#c8553d']}};
for(const id in NF){const f=NF[id];IT[id]={n:f.n,v:f.v,fish:1};FSZ[id]=f.sz;FISH[id]=f;FISHL.push(id);ICON[id]=r=>fishI(r,f.ic[0],f.ic[1],f.ic[2])}
const ENVN={mar:'Mar perto da costa',lagoa:'Lagoas',brejo:'Brejo',ossos:'Mar da Ilha dos Ossos',recife:'Recife e poças de maré',cinzas:'Águas quentes das Cinzas',fundo:'Mar aberto (da jangada)'};
const BEHN={calm:'briga pouco',dart:'dá arrancadas curtas',heavy:'pesado, puxa por muito tempo',jerk:'dá trancos de surpresa'};
const BAIT={minhoca:['lagoa','brejo'],camarao:['mar','recife','fundo','ossos','cinzas']};

/* ----- comida ----- */
COOK.push({id:'siriada',need:{siri:2,coco:1},d:'+40 fome, +18 vida e Força'},{id:'caldeirada',need:{peixe:3,mandioca:1},d:'+60 fome, +30 vida e Saciado'});

/* ----- inimigos e chefes ----- */
Object.assign(EN,{eel:{n:'Enguia',hp:22,r:6,spd:60,dmg:14,no:70,drop:[['carne',0,1]],coin:[1,2],gore:'#5a7a4a',pm:18},
 reicrab:{n:'Caranguejo-rei',hp:64,r:9,spd:26,dmg:18,no:80,drop:[['nacar',1,2],['carne',1,1]],coin:[3,5],gore:'#d9533b',h:24,pm:56},
 gull:{n:'Gaivota ladra',hp:9,r:4,spd:90,dmg:4,no:120,drop:[['fibra',0,1]],coin:[0,1],gore:'#efe8d4',pm:6},
 salam:{n:'Salamandra de brasa',hp:34,r:7,spd:40,dmg:14,no:90,drop:[['obsidiana',0,1],['couro',0,1]],coin:[2,3],gore:'#ff6a2a',pm:28},
 bat:{n:'Morcego',hp:8,r:4,spd:85,dmg:7,no:110,drop:[['couro',0,1]],coin:[0,1],gore:'#3a2a3a',pm:5},
 saqf:{n:'Saqueador do fogo',hp:52,r:6,spd:42,dmg:16,no:110,drop:[['obsidiana',0,1],['ferro',0,1]],coin:[3,6],gore:'#a02a20',h:22,pm:40},
 arraia:{n:'Arraia-Mãe',hp:640,pm:210,arm:3,r:16,boss:5,h:20,drop:[['fragmento',1,1],['nacar',4,6]],coin:[60,70],gore:'#3fbfa0'},
 ferreiro:{n:'Ferreiro Sem Nome',hp:760,pm:240,arm:3,r:10,boss:6,h:48,drop:[['fragmento',1,1],['obsidiana',4,6],['ferro',3,4]],coin:[70,90],gore:'#c8553d'}});
Object.assign(BOSST,{5:'arraia',6:'ferreiro'});EN.golem.hp=380;EN.toad.hp=620;EN.warden.hp=560;

/* ----- receitas ----- */
RC.push({id:'espadanacar',tab:'armas',need:{nacar:6,pedralua:2,osso:3},d:'Corta escama e casca como se fosse papel.'},
 {id:'lancaobs',tab:'armas',need:{obsidiana:5,ferro:3,madeira:4},d:'Ponta de vidro vulcânico: alcance e perfuração.'},
 {id:'marteloobs',tab:'armas',need:{obsidiana:6,ferro:4,osso:3},d:'Pesado como um sino. Estremece qualquer guarda.'},
 {id:'escamas',tab:'prot',need:{nacar:5,couro:6,ferro:3},d:'Placas de nácar costuradas em couro.'},
 {id:'varaforte',tab:'ferr',need:{madeira:6,ferro:2,fibra:4},d:'Linha grossa: a tensão sobe 20% mais devagar e o peixe vem mais rápido.'},
 {id:'varamestre',tab:'ferr',need:{osso:4,nacar:2,ferro:3,fibra:6},d:'A vara de quem vive do mar: tensão 35% menor, puxada 30% mais forte.'},
 {id:'covo',tab:'prod',need:{madeira:6,fibra:8},d:'Armadilha de fundo para água rasa: pega camarão e siri ao longo do dia.'},
 {id:'fogao',tab:'casa',need:{pedra:12,ferro:2,madeira:4},d:'Cozinhe em casa sem fogueira. Conta como conforto.'},
 {id:'estante',tab:'casa',need:{madeira:12},d:'Guarda os bilhetes que você já leu, para reler quando quiser.'},
 {id:'baugrande',tab:'casa',need:{madeira:14,ferro:2},d:'Baú com um botão para guardar todos os materiais de uma vez.'},
 {id:'aquario',tab:'casa',need:{madeira:6,pedra:6,nacar:1},d:'Coloque até 3 peixes para nadarem em casa.'});
Object.assign(LEARN.ev,{ruteT4:['espadanacar','lancaobs','marteloobs','escamas'],tiao3:['varaforte','covo'],tiao4:['varamestre']});
HOT.push('siriada','caldeirada','siri','fogao','estante','baugrande','aquario','covo');BUILDH.push('fogao','estante','baugrande','aquario','covo');
for(const i of JOURNEY){HOT.push('trofeu'+i,'pintura'+i);BUILDH.push('trofeu'+i,'pintura'+i)}

/* ----- cidade: lojas, moradores, projetos ----- */
SHOPS.bento.buy.push(['minhoca',3,4,'horta'],['sem_abobora',6,2,'horta'],['sem_mandioca',5,2,'horta']);
SHOPS.tiao.buy.push(['camarao',5,3]);
Object.assign(SHOPS,{joca:{n:'Carpintaria do Seu Joca',buy:[['proj:fogao',40],['proj:estante',30],['proj:baugrande',45],['proj:aquario',60],['up:lote2',180],['up:lote3',360],['madeira',3],['parede',5],['porta',8]]},
 cida:{n:'Mercado de Peixe da Cida',buy:[['camarao',4,3],['minhoca',3,4],['iscaboa',16,3]],sell:'market'}});
Object.assign(UPG,{lote2:{n:'Ampliar o lote',d:'Seu lote cresce 4 tiles para os lados e 2 para o fundo.',req:'lot'},lote3:{n:'Ampliar o lote de novo',d:'Seu lote fica do tamanho de um sítio.',req:'lote2'}});
Object.assign(NPCS.iara,{sch:[[6,'iara'],[12,'praca'],[14,'iara'],[20,'taverna'],[23,'iara']]});Object.assign(NPCS.bento,{sch:[[7,'bento'],[19,'taverna'],[22,'bento']]});
Object.assign(NPCS.rute,{sch:[[6,'rute'],[20,'taverna'],[22,'rute']]});Object.assign(NPCS.nena,{sch:[[0,'nena']]});Object.assign(NPCS.tiao,{sch:[[4,'cais'],[11,'tiao'],[16,'cais'],[20,'taverna'],[23,'tiao']]});
Object.assign(NPCS,{cida:{n:'Cida',r:'peixeira',pj:'cais',sch:[[5,'cida'],[18,'taverna'],[21,'cida']],pal:{skin:'#c98a5a',hair:'#3a2414',top:'#2d8a8a',top2:'#efe8d4',pants:'#4a3a2a'}},
 joca:{n:'Seu Joca',r:'carpinteiro',pj:'carpintaria',sch:[[7,'joca'],[19,'taverna'],[22,'joca']],pal:{skin:'#e0b08a',hair:'#c8c2b0',top:'#8a5a2e',top2:'#c9a35a',pants:'#3a3a40',hat:'#6b4423'}},
 clara:{n:'Dona Clara',r:'curadora',pj:'museu',sch:[[8,'clara'],[19,'clara']],pal:{skin:'#8a5a3a',hair:'#d8d2bc',top:'#7a5aa0',top2:'#efe8d4',pants:'#2a2a3a'}},
 abel:{n:'Seu Abel',r:'faroleiro',sch:[[6,'farol'],[12,'praca'],[14,'farol']],pal:{skin:'#d9a27a',hair:'#efe8d4',top:'#1d2a3a',top2:'#c8553d',pants:'#3a3a40',hat:'#1d2a3a'}},
 nico:{n:'Nico',r:'barqueiro',pj:'barco',sch:[[0,'nico']],pal:{skin:'#7a4a2a',hair:'#1d1410',top:'#efe8d4',top2:'#2d5d8a',pants:'#35506e'}}});
VILLAGERS.push({n:'Zé',pal:{skin:'#b97a4a',hair:'#1d1410',top:'#c8553d',top2:'#efe8d4',pants:'#3a3a40'}},{n:'Bia',pal:{skin:'#e8c0a0',hair:'#e0b04a',top:'#6db554',top2:'#efe8d4',pants:'#5a4a3a'}});
VLINES.push('O farol está apagado desde a última tempestade. O Seu Abel ainda sobe lá todo dia.','De noite a taverna da Nena enche. Tem cantoria até tarde.','Minha horta é pequena, mas o milho sai doce.','Quem tem lote no bairro vira vizinho de verdade.');
const PJ=[{id:'cais',n:'Consertar o cais',d:'Tábuas novas no cais. A Cida abre o mercado de peixe, e o porto volta a ter torneio de pesca.',need:{madeira:25,fibra:15,pedra:10}},
 {id:'carpintaria',n:'Reabrir a carpintaria',d:'O Seu Joca volta ao trabalho: móveis novos e ampliação do seu lote.',need:{madeira:40,pedra:15,ferro:4}},
 {id:'horta',n:'Hortas comunitárias',d:'Mais sementes na venda do Bento, e minhoca para isca.',need:{madeira:15,fibra:20,pedra:10}},
 {id:'farol',n:'Acender o farol',d:'O farol volta a brilhar e mostra no mapa as ilhas mais distantes.',need:{pedra:30,madeira:20,ferro:6,casco:4}},
 {id:'museu',n:'Montar o museu-aquário',d:'A Dona Clara cuida do acervo: doe peixes e achados e ganhe recompensas.',need:{madeira:30,pedra:25,couro:4,osso:6}},
 {id:'barco',n:'Barco do barqueiro',d:'O Nico leva você de barco até as ilhas que você já visitou.',need:{madeira:50,ferro:6,couro:6,fibra:20}}];
const MUSM=['casco','ferro','osso','pedralua','nacar','obsidiana'],MUSR=[[3,'40 conchas'],[8,'5 iscas boas'],[14,'Projeto do aquário'],[20,'Vara de mestre'],[28,'200 conchas'],[37,'Placa de honra do museu']];
const RUM=[{f:'rainhalagoa',t:'Meu avô jurava que na lagoa da Ilha do Naufrágio mora uma rainha. Só sobe quando o sol nasce, entre as cinco e as oito.'},
 {f:'bagreanciao',t:'No Brejo tem um bagre mais velho que o porto. Sai de noite, e só quando chove.'},
 {f:'fantasma',t:'Quem passa pela Ilha dos Ossos de noite fala de um peixe branco feito osso, que some quando a gente olha.'},
 {f:'reimare',t:'No Recife das Gaivotas, quando o sol se põe, a maré traz um peixe de coroa dourada: o Rei-da-Maré.'},
 {f:'fenix',t:'Nas águas quentes da Ilha das Cinzas, ao meio-dia, um peixe de fogo pula fora d\'água. Peixe-Fênix, chamam.'},
 {t:'Em mar aberto, longe da terra, dá pra pescar da jangada. Lá moram o dourado, o atum e o agulhão.'},{t:'Isca de camarão funciona no mar; minhoca, na lagoa e no brejo.'},
 {t:'A Cida paga o dobro pelos peixes do dia. Vale passar no mercado antes de vender.'},{t:'O dourado e o agulhão só aparecem de dia. O peixe-lanterna, só de noite.'},
 {t:'A Rute diz que o caranguejo-rei só abre a guarda depois de um aparo bem dado. Bater de frente é perder tempo.'},
 {t:'Quem pisa na Ilha das Cinzas sem arma de nível 4 volta chamuscado. E cuidado com a lava: queima até a bota.'},{t:'Gaivota ladra rouba comida da bolsa. Derrube antes que ela fuja e você recupera.'}];

/* ----- história ----- */
Object.assign(LORE,{a5:['Caderno de uma pescadora','"A maré aqui sobe duas vezes e desce três. Os velhos dizem que o Povo da Maré ensinou o mar a contar, e que a Arraia guarda essa conta no fundo da lagoa."'],
 b5:['Bilhete molhado','"Achei nácar nas ostras do recife. Brilha como a lua debaixo d\'água. Os caranguejos-rei só abrem a guarda quando a gente devolve o golpe na hora certa."'],
 a6:['Placa de ferro','"Aqui o Povo da Maré forjava as pedras que cantam. O ferreiro nunca saiu da cratera. Dizem que ainda bate o martelo, sem lembrar para quem."'],
 b6:['Diário queimado','"A obsidiana corta melhor que qualquer ferro, por isso os saqueadores do fogo vieram. As salamandras deixam o chão em brasa: não fique parado em cima."']});
Object.assign(MIRANTE,{5:'O recife se abre em poças que espelham o céu. Lá longe, a fumaça da Ilha das Cinzas sobe devagar.',6:'Do alto das cinzas dá pra ver o porto inteiro, pequeno como um brinquedo. Ao leste, só névoa. E algo além dela.'});
TL[3].l=TL[3].l.replace('<br><br>Fim da v0.3. Obrigado por jogar!','<br><br>Duas ilhas ainda guardam totens: o Recife das Gaivotas, ao sul do porto, e a Ilha das Cinzas, longe a leste.');
Object.assign(TL,{5:{t:'Totem do Recife',b:'+20 de vida máxima',l:'Os símbolos mostram o Povo da Maré ensinando o mar a contar o tempo. A Arraia guardava a conta: enquanto ela vivesse, a maré não esquecia o caminho de volta.<br><br>No fim, uma seta aponta para o leste, para a fumaça.'},
 6:{t:'Totem das Cinzas',b:'+10% de dano',l:'O último símbolo mostra o ferreiro forjando um barco de pedra que canta, capaz de atravessar a névoa até a Terra Firme. O barco nunca ficou pronto.<br><br>Mas as plantas dele estão aqui, gravadas na pedra.<br><br>Fim da v0.5. Obrigado por jogar!'}});
const _gi=GOALS.findIndex(g=>String(g.d).includes('iara2'));
GOALS.splice(_gi+1,0,{t:()=>'Compre um lote em Porto Remendo com a Capitã Iara (150 conchas)',d:()=>flags.lot||flags.boss2,a:'lot'});
const _g2=GOALS.findIndex(g=>String(g.d).includes('totem2'));
GOALS.splice(_g2+1,0,{t:()=>'Doe materiais a um projeto da vila no quadro da praça',d:()=>flags.pjAny||flags.boss3,a:'porto'});
GOALS.push({t:()=>'Ajude a acender o farol de Porto Remendo (projeto da vila)',d:()=>pjDone('farol')||flags.seen5,a:'porto'},
 {t:()=>'Navegue ao Recife das Gaivotas, ao sul do porto',d:()=>flags.seen5,a:'cove5'},
 {t:()=>'Leve nácar do Recife até a Rute para armas de nível 4',d:()=>flags.ruteT4||flags.boss5,a:'porto'},
 {t:()=>'Derrote a Arraia-Mãe na lagoa do Recife',d:()=>flags.boss5,a:5},{t:()=>'Ative o totem do Recife',d:()=>flags.totem5,a:5},
 {t:()=>'Atravesse o mar a leste até a Ilha das Cinzas',d:()=>flags.seen6,a:'cove6'},
 {t:()=>'Derrote o Ferreiro Sem Nome na cratera',d:()=>flags.boss6,a:6},{t:()=>'Ative o totem das Cinzas',d:()=>flags.totem6,a:6});

/* ----- ícones ----- */
Object.assign(ICON,{nacar:r=>{r(1,2,6,4,'#d8f4ec');r(2,1,4,1,'#f4fffb');r(2,3,2,2,'#a0e0f0');r(5,3,1,2,'#f0c0e0');r(1,6,6,1,'#8ab8b0')},
 obsidiana:r=>{r(3,0,2,2,'#5a4a6a');r(2,2,4,4,'#2a2630');r(3,2,1,3,'#8a7aa0');r(1,5,6,2,'#1a1620');r(5,3,1,1,'#c0b0d8')},
 camarao:r=>{r(2,2,4,2,'#ff9a7a');r(5,3,2,3,'#ff8a6a');r(1,1,2,1,'#e0603a');r(3,4,2,1,'#e0603a');r(1,4,1,2,'#ffc0a0')},
 minhoca:r=>{r(1,5,2,1,'#d88a8a');r(2,4,2,1,'#d88a8a');r(3,3,2,1,'#e09a9a');r(4,4,2,1,'#d88a8a');r(5,5,2,1,'#c07a7a')},
 siri:r=>{r(2,3,4,3,'#4a8ac0');r(1,2,1,2,'#3a6a9a');r(6,2,1,2,'#3a6a9a');r(2,6,1,1,'#3a6a9a');r(5,6,1,1,'#3a6a9a');r(3,3,1,1,'#fff');r(4,3,1,1,'#fff')},
 siriada:r=>{r(1,4,6,3,'#8a5a2e');r(1,3,6,1,'#ff8a5a');r(2,2,2,1,'#4a8ac0');r(5,2,1,1,'#ffd23f');r(2,7,4,1,'#6b4423')},
 caldeirada:r=>{r(1,4,6,3,'#5a5a60');r(1,3,6,1,'#e0b04a');r(2,2,1,1,'#b9c4cc');r(5,2,1,1,'#c8553d');r(0,4,1,1,'#3a3a40');r(7,4,1,1,'#3a3a40')},
 espadanacar:r=>{r(6,0,2,1,'#f4fffb');r(5,1,2,1,'#d8f4ec');r(4,2,2,1,'#d8f4ec');r(3,3,2,1,'#a0e0f0');r(2,4,2,1,'#a0e0f0');r(1,5,1,2,'#6b4423');r(2,5,1,1,'#ffd23f');r(0,7,1,1,'#6b4423')},
 lancaobs:r=>{r(6,0,2,2,'#2a2630');r(7,0,1,1,'#8a7aa0');for(let i=0;i<6;i++)r(5-i,2+i,1,1,'#a8743f')},
 marteloobs:r=>{r(1,0,6,3,'#2a2630');r(2,0,3,1,'#8a7aa0');r(6,1,1,1,'#c8553d');r(3,3,2,5,'#6b4423')},
 escamas:r=>{r(1,1,6,6,'#3fbfa0');r(2,2,4,4,'#d8f4ec');r(2,3,1,1,'#3fbfa0');r(4,4,1,1,'#3fbfa0');r(3,2,1,1,'#3fbfa0');r(1,0,2,1,'#2a8f7a');r(5,0,2,1,'#2a8f7a')},
 varaforte:r=>{for(let i=0;i<7;i++)r(1+i,6-i,1,1,'#7d848c');r(7,1,1,5,'#e6eef2');r(7,6,1,1,'#ff6b4a');r(0,6,2,2,'#5a3a1c')},
 varamestre:r=>{for(let i=0;i<7;i++)r(1+i,6-i,1,1,'#efe8d4');r(7,1,1,5,'#d8f4ec');r(7,6,1,1,'#ffd23f');r(0,6,2,2,'#3fbfa0')},
 fogao:r=>{r(1,2,6,5,'#6a6a64');r(1,2,6,1,'#8a8a86');r(2,4,4,2,'#2a1a10');r(3,5,2,1,'#ff8a3a');r(5,0,1,2,'#5a5954');r(1,7,6,1,'#4a4944')},
 estante:r=>{r(1,0,6,8,'#6e4325');r(2,1,4,2,'#c8553d');r(2,4,4,2,'#2d5d8a');r(2,1,1,2,'#e0b04a');r(4,4,1,2,'#6db554');r(1,3,6,1,'#4a2f17')},
 baugrande:r=>{r(0,2,8,5,'#6e4325');r(0,2,8,2,'#8a5a2e');r(2,2,1,5,'#9a9ea6');r(5,2,1,5,'#9a9ea6');r(3,4,2,2,'#ffd23f')},
 aquario:r=>{r(1,1,6,6,'#9fd3e6');r(1,1,6,1,'#e6f6fb');r(2,4,2,1,'#ff8a3a');r(4,3,2,1,'#ffd23f');r(1,7,6,1,'#6e4325')},
 covo:r=>{r(1,2,6,5,'#a8743f');for(let i=1;i<7;i+=2)r(i,2,1,5,'#6b4423');r(2,1,4,1,'#c9a35a')}});
for(const i of JOURNEY){const c=TCOL[i];ICON['trofeu'+i]=r=>{r(2,0,4,3,c);r(1,1,1,2,c);r(6,1,1,2,c);r(3,3,2,2,'#c9a35a');r(2,5,4,2,'#6b4423');r(3,1,1,1,'#fff')};
 ICON['pintura'+i]=r=>{r(0,1,8,6,'#8a5a2e');r(1,2,6,4,'#9fd3e6');r(1,4,6,2,c);r(5,2,1,1,'#ffd23f')}}
ICON.lote2=ICON.lote3=r=>{tri(r,4,0,3,8,'#c8553d');r(1,4,6,4,'#c9a35a');r(3,5,2,3,'#6b4423');r(0,7,8,1,'#6db554')};
Object.assign(MOODS,{recife:{root:59,sc:[0,2,4,7,9],bpm:72,mel:.3,pad:.05,prog:[0,5,3,4]},cinzas:{root:48,sc:[0,1,4,5,7,8],bpm:64,mel:.2,pad:.065,prog:[0,1,4,0],bass:1}});
