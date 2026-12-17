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


let IndexCarrots=newShop.indexOf("Carrots");
if(IndexCarrots!==-1){
console.log(IndexCarrots)
let spliceCarrots=newShop.splice(IndexCarrots,1)
console.log(spliceCarrots)
}
else{
    console.log("not found")
}

let cart=["CPU","RAM","Keyboard","Monitor"]
let isfound=(cart.includes("Keyboard"))
if(isfound){
    let keyboardIndex=cart.indexOf("Keyboard")
    console.log(`Keyboard is at Index: ${keyboardIndex}`)
    let rmvKeyboard=cart.splice(keyboardIndex,1)
    console.log(`${rmvKeyboard}: Has been removed`)
}
else{
    console.log("Not found")
} 
cart.push("mouse");
console.log(cart);
for(let components of cart){
    console.log(components)
}