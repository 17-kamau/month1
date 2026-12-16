let shop=[];
shop.push("Milk","Bread","Apples");
console.log(shop);
shop.splice(1,1,"Bananas","Eggs")
console.log(shop)
let applesRemoved=shop.pop()
console.log(`${applesRemoved}: has been removed`);
shop.sort();
console.log(shop)
let milkIndex=shop.indexOf("Milk")
console.log(`${milkIndex}: Is the index of milk`);
shop.splice(1,0,"Carrots","Lettuce");
console.log(shop);
let newlist=["Juice","Pop"];
let newShop=shop.concat(newlist).concat(newlist);
console.log(newShop);
let indexLast=newShop.lastIndexOf("Pop")
console.log(`${indexLast}: Is the last index of Pop`)