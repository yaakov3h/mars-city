import spaceCards from './workshop-space-cards.json';

// Frozen copy of the Space edition bank. Keep prompt, year and reveal text intact.
export const WORKSHOP_DECK=spaceCards;
export const WORKSHOP_ROUND_SIZE=5;
const years=[...new Set(WORKSHOP_DECK.map(c=>c.year))].sort((a,b)=>a-b);
function shuffled<T>(input:readonly T[],rng:()=>number):T[]{const list=[...input];for(let i=list.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[list[i],list[j]]=[list[j],list[i]];}return list;}
export function workshopChoices(year:number,rng:()=>number=Math.random){
 const nearest=years.filter(y=>y!==year).sort((a,b)=>Math.abs(a-year)-Math.abs(b-year)).slice(0,8);
 return shuffled([year,...shuffled(nearest,rng).slice(0,2)],rng);
}
export function drawWorkshopRound(rng:()=>number=Math.random){
 const seen=new Set<number>();const chosen=[];
 for(const card of shuffled(WORKSHOP_DECK,rng)){if(seen.has(card.year))continue;seen.add(card.year);chosen.push({...card,choices:workshopChoices(card.year,rng)});if(chosen.length===WORKSHOP_ROUND_SIZE)break;}
 return chosen;
}
export function mountWorkshop(d:HTMLDialogElement,lang:string,close:()=>void){
 let deck=drawWorkshopRound();
 const he=lang==='he';const t=(a:string,b:string)=>he?a:b;
 d.classList.add('workshop-dialog');d.setAttribute('aria-labelledby','workshop-title');d.dir=he?'rtl':'ltr';
 d.innerHTML=`<section class="workshop-board"><header class="workshop-head"><div><small>${t('סדנת המשחקים הפתוחה','OPEN GAME WORKSHOP')}</small><h2 id="workshop-title">${t('נחשו את השנה','Guess the Year')}</h2></div><button type="button" class="workshop-close">${t('חזרה לעיר','Back to city')}</button></header><p class="workshop-intro">${t('באיזו שנה זה קרה? חמש שאלות מגרסת החלל של חתול בזמן.','What year did it happen? Five questions from Cat in Time: Space.')}</p><div class="workshop-stage"></div><div class="workshop-template"><button type="button" aria-expanded="false" aria-controls="workshop-template-text">${t('תבנית לקלף משלכם','Template for your own card')}</button><p id="workshop-template-text" hidden>${t('צד קדמי: אירוע קצר ושלוש שנים אפשריות. צד אחורי: השנה הנכונה וקישור למקור. תשובה נכונה שווה נקודה.','Front: a short event and three possible years. Back: the correct year and a source link. Each correct answer earns a point.')}</p></div></section>`;
 const stage=d.querySelector<HTMLElement>('.workshop-stage')!;const closeButton=d.querySelector<HTMLButtonElement>('.workshop-close')!;closeButton.onclick=()=>{d.removeAttribute('dir');close();};
 const template=d.querySelector<HTMLButtonElement>('.workshop-template button')!,text=d.querySelector<HTMLElement>('#workshop-template-text')!;template.onclick=()=>{text.hidden=!text.hidden;template.setAttribute('aria-expanded',String(!text.hidden));};
 let i=0,score=0,answer:number|undefined;
 function paint(){
  if(i>=deck.length){stage.innerHTML=`<section class="workshop-round"><div class="workshop-kicker">${t('קיפלנו את החפיסה','DECK COMPLETE')}</div><h3 tabindex="-1">${t('תוצאה סופית','Final score')}</h3><strong class="workshop-total" dir="ltr">${score} / ${deck.length}</strong><button type="button" class="workshop-next">${t('שחקו שוב','Play again')}</button></section>`;stage.querySelector<HTMLButtonElement>('.workshop-next')!.onclick=()=>{deck=drawWorkshopRound();i=0;score=0;answer=undefined;paint();};stage.querySelector<HTMLElement>('h3')!.focus();return;}
  const card=deck[i],answered=answer!==undefined;
  stage.innerHTML=`<section class="workshop-round"><div class="workshop-kicker"><span>${t('קלף','CARD')} <bdi>${i+1} / ${deck.length}</bdi></span><span>${t('ניקוד','SCORE')} <bdi>${score}</bdi></span></div><h3 tabindex="-1" class="workshop-prompt"></h3><div class="workshop-choices" dir="ltr">${card.choices.map(y=>`<button type="button" data-year="${y}"${answered?' disabled':''}${answered&&y===card.year?' class="is-right"':''}${answered&&y===answer&&y!==card.year?' class="is-wrong"':''}>${y}</button>`).join('')}</div>${answered?`<div class="workshop-result" role="status">${answer===card.year?t('נכון!','Correct!'):t('השנה הנכונה:','The correct year:')} <bdi>${card.year}</bdi><p class="workshop-fact"></p></div><button type="button" class="workshop-next">${i===deck.length-1?t('לתוצאה','See score'):t('הקלף הבא','Next card')}</button>`:''}</section>`;
  stage.querySelector<HTMLElement>('.workshop-prompt')!.textContent=he?card.text_he:card.text_en;
  const fact=stage.querySelector<HTMLElement>('.workshop-fact');if(fact)fact.textContent=he?card.fact_he:card.fact_en;
  stage.querySelectorAll<HTMLButtonElement>('[data-year]').forEach(b=>b.onclick=()=>{if(answer!==undefined)return;answer=Number(b.dataset.year);score+=Number(answer===card.year);paint();});
  const next=stage.querySelector<HTMLButtonElement>('.workshop-next');if(next){next.onclick=()=>{i++;answer=undefined;paint();};next.focus();}else stage.querySelector<HTMLElement>('h3')!.focus();
 }
 paint();
}
