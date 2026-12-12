/* ===== v0.10: telas da base ===== */
function studyLeft(){const s=flags.study;if(!s)return 0;return Math.max(0,s.end-gameNow())}
const hrs=sec=>{const h=sec/DAY*24;return h>=1?Math.ceil(h)+' h':'menos de 1 h'};
SCR.study={title:()=>'Mesa de estudo',
 rows(){const out=[];const s=flags.study;
  if(s){const S=STUDY.find(q=>q.id===s.id);out.push({cat:'Estudando agora',S,run:1,dis:1,h:`${ic('estudo')}<span class="n">${S.n}</span><span class="rt"><i class="ok">faltam ${hrs(studyLeft())}</i></span>`})}
  for(const S of STUDY){if(flags.studied&&flags.studied[S.id])continue;if(s&&s.id===S.id)continue;if(S.req&&!S.req())continue;const can=!s&&Object.keys(S.need).every(k=>matCount(k)>=S.need[k]);
   out.push({cat:'Estudos',S,dis:!can,h:`${ic(S.opens&&S.opens[0]&&IT[S.opens[0]]?S.opens[0]:'estudo')}<span class="n">${S.n}</span><span class="rt">${s?'<i class="no">mesa ocupada</i>':can?'<i class="ok">pronto</i>':'<i class="no">falta</i>'}</span>`})}
  for(const S of STUDY)if(flags.studied&&flags.studied[S.id])out.push({cat:'Já estudados',S,dis:1,h:`<span class="n">${S.n}</span><span class="rt"><i class="ok">feito</i></span>`});
  if(!out.length)out.push({dis:1,h:'<span class="n">Nada para estudar agora</span>'});return out},
 det(r){if(!r.S)return'<p>Ache anotações na Descoberta para estudar mais.</p>';const S=r.S;let x=`<h3>${S.n}</h3><p>${S.d}</p><p class="mut">Leva ${hrs(S.t)} de jogo. O estudo continua mesmo com você longe ou dormindo.</p>`;
  if(r.run)x+=`<p>Faltam <b>${hrs(studyLeft())}</b>.</p>`;else if(!(flags.studied&&flags.studied[S.id]))x+=`<div class="needs">${needL(S.need)}</div>`;return x},
 act(r){if(!r.S||r.dis){sfx('deny');return}if(studyStart(r.S.id)){toast(`Você começou a estudar <b>${r.S.n}</b>.`);drawScr()}else sfx('deny')},
 hint:()=>'Estudos abrem defesas e melhorias. Os materiais saem da mochila e dos baús por perto.',
 foot:()=>`<span>${g('ok')} Estudar</span><span>${g('back')} Sair</span>`};
Object.assign(CONTN,{torre:'Flechas da torre',bautr:'Baú trancado'});
