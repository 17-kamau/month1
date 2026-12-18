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

let myCar={
    make:"China",
    model:"Toyota",
    color:"black",
    forSale:false
}
console.log(myCar)
let variable="color";
console.log(variable)
myCar[variable]="blue";
console.log(myCar)
console.log(myCar.make)
console.log(myCar.model)
variable="forSale";
myCar[variable]=true
console.log(myCar[variable])
console.log(myCar)

const people={
    friend:[]
}
const friendOne={
    firstName:"Zephaniah",
    secondName:"Kamau",
    ID:12345678
}
const friendTwo={
    firstName:"Patience",
    secondName:"Musimbi",
    ID:12345654
}
const friendThree={
    firstName:"Johnathan",
    secondName:"Mitobio",
    ID:12098756
}
people.friend.push(friendOne,friendTwo,friendThree)
console.log(people.friend)
/*Manipulate your array using various methods, such as pop(), push(), shift(), and 
unshift(), and transform it into the following:
["FIRST", "Svekis", "MIDDLE", "hello World", "LAST"]
You can take the following steps, or adopt your own approach:
• Remove the first item and the last item.
• Add FIRST to the start of the array.
• Assign hello World to the fourth item value.
• Assign MIDDLE to the third index value.
• Add LAST to the last position in the array.
• Output it to the console.*/
const theList = ['Laurence', 'Svekis', true, 35, null, undefined, 
{test: 'one', score: 55}, ['one', 'two']];
console.log(theList)
theList.pop();
theList.shift()
theList.unshift("FIRST")
theList[4]="hello world";
theList[3]="MIDDLE"
theList.push("LAST")
theList.splice(2,1)
theList.splice(4,1)
theList.splice(4,1)
console.log(theList)