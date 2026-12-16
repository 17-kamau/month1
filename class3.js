function greetUser(name="Guest"){
    console.log(`Hello ${name}`)
}
greetUser()
greetUser("James")
greetUser("Mary")
function calculateTax(productPrice, taxRate=16){
let taxAmount=productPrice*(taxRate/100);
console.log(taxAmount)
}
calculateTax(5000)
calculateTax(5000,10)
calculateTax(5000,0)
function calculateOrder(productPrice,quantity,deliveryFee=200,discount=0){
    let totals=(productPrice*quantity)+deliveryFee-discount;
    console.log(totals)
}
calculateOrder(5000,2)
calculateOrder(10000,1,300,500)
calculateOrder(2000,3,0,200)
