import { totalprice } from "./test.js";
console.log(totalprice(8,900));


//enhanced

const item = 'tissue';
const price = 15000;

const detail = {
    item,price,

    showdetail(){
        console.log(`product: ${this.item} ,price: ${this.price}`);
    }
}

detail.showdetail();

//for-of
const scores=[70,80,90];

for (let score of scores){
    score = score + 5;
    console.log(score);
}

let fruits=['apple','grape','mange'];
for(let [index,fruit] of fruits.entries()){
    console.log(`${fruit} is at index ${index}`);
}

///calculating total cost
const product = [
    {item:'tissue', price:5700,qty:3},
    {item:'coffee',price:6300,qty:2}
]
let sum = 0
for (const {price,qty} of product){
    let totalcost = price*qty;
    sum += totalcost;
}

console.log(`total cost: ${sum}`)