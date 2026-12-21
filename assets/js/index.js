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

/*1. Create an array to hold an inventory of store items.
2. Create three items, each having the properties of name, model, cost, and 
quantity.
3. Add all three objects to the main array using an array method, and then log 
the inventory array to the console.
4. Access the quantity element of your third item, and log it to the console. 
Experiment by adding and accessing more elements within your data 
structure.*/
let items=[
]
const item1={
    name:"Oraimo",
    model:"Oraimo Noice canceller bud",
    cost:2500,
    quantity:20
}
const item2={
    name:"JBL",
    model:"classic headphone",
    cost:1000,
    quantity:10
}
const item3={
    name:"AKG",
    model:"Earphone",
    cost:2000,
    quantity:30
}
items.push(item1,item2,item3);
console.log(items);
let quantityAtItemThree=items[2].quantity;
console.log(quantityAtItemThree);

