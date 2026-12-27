import type {Locale} from './model';
import {SHELF_TOWER_ID} from './nov26-shelf-tower';
import {GRANNY_HOUSE_ID} from './nov26-granny-house';
import {TWIN_CASTLES_ID} from './dec03-twin-castles';

type Text=Readonly<Record<Locale,string>>;
type Card=Readonly<{description:Text;look:Text}>;
const cards=new Map<string,Card>([
 [SHELF_TOWER_ID,{
  description:{he:'ספרייה ומרכז מדיה בעולמם של כוכבי הסיפורים. המבנה עצמו נראה כמו ארון ספרים ענק.',en:'A library and media tower in the world of Story Stars. The building itself is a giant bookshelf.'},
  look:{he:'חפשו את שורות הספרים הצבעוניות ואת הטלוויזיה הישנה עם האנטנה שעל הגג.',en:'Look for the colourful rows of books and the old television with an aerial on the roof.'},
 }],
 [GRANNY_HOUSE_ID,{
  description:{he:'בית מלא צבע לצד מגדל המדף, עם וילונות תחרה וגג בגוני ורוד וטורקיז.',en:'A colourful house beside the Shelf Tower, with lace curtains and a pink and turquoise roof.'},
  look:{he:'חפשו את פקעת הצמר הענקית ואת החוט שמוביל ממנה לכיוון הדלת.',en:'Look for the giant ball of yarn and follow its thread towards the door.'},
 }],
 [TWIN_CASTLES_ID,{
  description:{he:'טירת בדולח וטירת טבע חולקות רחבה אחת. גשר מקושת עם פנס בצורת לב מחבר ביניהן.',en:'A crystal castle and a nature castle share one plaza. An arched bridge with a heart lantern connects them.'},
  look:{he:'בצד אחד מסתובב כתר בדולח. בצד השני דינוזאור ארוך צוואר מגיע לעלים של עץ הענק.',en:'On one side is a rotating crystal crown. On the other, a long-necked dinosaur reaches for the leaves of a giant tree.'},
 }],
]);

export function heritageCard(id:string,lang:Locale):string|undefined{
 const card=cards.get(id); if(!card)return;
 return `<div class="heritage-description"><p>${card.description[lang]}</p><p><strong>${lang==='he'?'מה לחפש':'What to look for'}:</strong> ${card.look[lang]}</p></div>`;
}
