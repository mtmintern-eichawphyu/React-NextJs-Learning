let name = 'erin';
console.log(name);

name = 'sharov';  //let -> reassignable variable
console.log(name);

if (true){
    var ph = '12345'; // var give output outsite of the block
}
console.log("using var:", ph);

if (true){
    let ph='12345';
    const address='mtl';
}
//console.log(ph);   // let and const don't work outside of the block
//console.log(address);

if(true){
    let ph='12345';
    const age='23';
    console.log('inside the block:',ph);
    console.log('inside the block:',age);  // work inside the block
}

//arrow function
function add(a,b){
    return a+b;
}

const multi = (a,b) =>{
    return a*b;
}

const divi = (a,b) => a / b;

console.log("add:" , add(6,3));
console.log("multi:" , multi(6,3));
console.log("divi:" , divi(6,3));

//object destructuring
const coffee = {name:'premier' , price :23000 , quantity : 2};
const {quantity} = coffee;
console.log(`stock: ${quantity}`);


//object and array
const product=[
    {item:'tissue',price:16000,amount:10},
    {item:'coffee',price:23000,amount:2},
    {item:'washing soap',price:3300,amount:3}
]

console.log(product[2].amount);

//default parameter
const website = (page='home') =>{
    console.log(`showing ${page} page`)  //show home page as default
}

website();

//spread parameter
const updateproduct = [...product,{item:'trash bag',price:10000,amount:20}]
console.log('spread parameter:' ,updateproduct);

const[mealproduct,...restproduct] = updateproduct;
console.log(mealproduct);
console.log(restproduct);

//class
class person {
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`hello!I'm ${this.name}`);
    }
}

const erin = new person('erin',23);
erin.greet();

//promise
const fetchData = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Data fetched!'), 1000); //wait 1second
});


fetchData
  .then((data) => console.log(data))   // Output: Data fetched! if success
  .catch((error) => console.error(error));


  // အပေါ်က ဆောက်ထားတဲ့ fetchData Promise ကြီးကိုပဲ async/await နဲ့ ပြန်ခေါ်သုံးပုံ
async function startProcess() {
    try {
        console.log("data loading...");
        
        //wait
        const data = await fetchData; 
        
        console.log(data); // Output: Data fetched!
        console.log("Done!");
    } catch (error) {
        console.error("something is wrong-", error);
    }
}

startProcess();

//module
export const totalprice = (quantity,unit_price) => quantity*unit_price;