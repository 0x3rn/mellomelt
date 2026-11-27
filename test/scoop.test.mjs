import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {test} from 'node:test';
import {initialScoop,choose,isSelected,scoopSummary,scoopPrice} from '../src/scoop.js';

const toppings=['Sprinkles','Chocolate Sauce','Carmel','Marshmallows','Pistachios'];
const selected=scoop=>toppings.filter(name=>isSelected(scoop,'toppings',name));

test('choosing one topping selects only that topping',()=>{
 assert.deepEqual(selected(initialScoop()),[]);
 for(const name of toppings){
  const scoop=initialScoop();choose(scoop,'toppings',name);
  assert.deepEqual(selected(scoop),[name]);
  choose(scoop,'toppings',name);assert.deepEqual(selected(scoop),[],'a second click removes it');
 }
});

test('toppings toggle independently and are priced individually',()=>{
 const scoop=initialScoop();
 choose(scoop,'toppings','Chocolate Sauce');assert.equal(scoopPrice(scoop),'$6.40');
 assert.equal(scoopSummary(scoop),'1 scoop - Cup - 1 topping');
 choose(scoop,'toppings','Pistachios');assert.equal(scoopPrice(scoop),'$6.50');
 choose(scoop,'toppings','Chocolate Sauce');assert.deepEqual(selected(scoop),['Pistachios']);
 for(const name of toppings.slice(0,4))choose(scoop,'toppings',name);
 assert.equal(scoopPrice(scoop),'$7.50');assert.equal(scoopSummary(scoop),'1 scoop - Cup - 5 toppings');
});

test('base and scoop count are single choices that leave toppings alone',()=>{
 const scoop=initialScoop();
 choose(scoop,'base','Cone');assert.equal(scoopPrice(scoop),'$6.10');
 choose(scoop,'base','Waffle Cone');choose(scoop,'scoops',3);choose(scoop,'scoops',3);
 assert(!isSelected(scoop,'base','Cone'));assert(isSelected(scoop,'scoops',3));
 assert.equal(scoopPrice(scoop),'$10.60');assert.equal(scoopSummary(scoop),'3 scoops - Waffle Cone - 0 toppings');
 assert.deepEqual(selected(scoop),[]);
});

test('each new builder has its own toppings',()=>{
 const desktop=initialScoop(),mobile=initialScoop();
 choose(desktop,'toppings','Sprinkles');assert.deepEqual(selected(mobile),[]);
});

test('both layouts show the starting summary and price before any click',async()=>{
 const html=await fs.readFile(new URL('../dist/index.html',import.meta.url),'utf8');
 const count=text=>html.split(text).length-1;
 assert.equal(count(scoopSummary(initialScoop())),2);
 assert.equal(count(scoopPrice(initialScoop())),2);
 await fs.access(new URL('../dist/scoop.js',import.meta.url));
});
