// Selection and pricing rules for "Build Your Perfect Scoop".
// Toppings start empty because no topping button is highlighted on load.
const basePrices={Cup:0,Cone:.5,'Waffle Cone':1};
const toppingPrices={Sprinkles:.4,'Chocolate Sauce':.8,Carmel:.2,Marshmallows:.4,Pistachios:.1};

export const initialScoop=()=>({flavor:'Strawberry',base:'Cup',scoops:1,toppings:new Set()});

// Toppings toggle independently; every other group holds exactly one choice.
export function choose(scoop,group,value){
 if(group!=='toppings')scoop[group]=value;
 else if(!scoop.toppings.delete(value))scoop.toppings.add(value);
}

export const isSelected=(scoop,group,value)=>group==='toppings'?scoop.toppings.has(value):scoop[group]===value;

const plural=(count,word)=>`${count} ${word}${count===1?'':'s'}`;
export const scoopSummary=({scoops,base,toppings})=>`${plural(scoops,'scoop')} - ${base} - ${plural(toppings.size,'topping')}`;

export function scoopPrice({scoops,base,toppings}){
 const total=[...toppings].reduce((sum,name)=>sum+toppingPrices[name],5.6+(scoops-1)*2+basePrices[base]);
 return '$'+total.toFixed(2);
}
