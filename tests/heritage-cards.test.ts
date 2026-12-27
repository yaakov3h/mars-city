import {it,expect} from 'vitest';
import {heritageCard} from '../src/heritage-cards';
import {SHELF_TOWER_ID} from '../src/nov26-shelf-tower';
import {GRANNY_HOUSE_ID} from '../src/nov26-granny-house';
import {TWIN_CASTLES_ID} from '../src/dec03-twin-castles';

it('gives each existing heritage stop specific display copy in both locales',()=>{
 for(const [id,he,en] of [[SHELF_TOWER_ID,'ספרים','books'],[GRANNY_HOUSE_ID,'הצמר','yarn'],[TWIN_CASTLES_ID,'דינוזאור','dinosaur']]){
  expect(heritageCard(id,'he')).toContain(he);
  expect(heritageCard(id,'en')).toContain(en);
 }
 expect(heritageCard('unrelated','en')).toBeUndefined();
});
