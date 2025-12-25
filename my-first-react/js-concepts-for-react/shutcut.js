// 'almas', 5, true, {},[]
// '',0,false,null, undefined
// check truthy
let myVar= 5;
// check any truthy
if(myVar){
    myVar=myVar*100;    
}
else {
    myVar = 0;
}

let myMoney=50
// you check negative or falsy anything
if(!myMoney){

}

const money=890;
let food;
if(money>100){
    food='biryani';
}
else{
    food='chanasta';
}
//tarnary
let food1 = money>100? 'biryani' : 'chanasta';
// console.log(food1);

let drink=(money>100 && myVar>100)?'coke': 'filter water';
// console.log(drink);
// number to string conversion
const num = 50;
// console.log(num);
const numStr=num + '';
// console.log(numStr);

// string to Number
const input= '670';
const inputNum = +input;
// console.log(inputNum);
const isActive = false; 
const showUser=()=>console.log('display user');
const hideUser=()=>console.log('hide user');
// isActive ? showUser() : hideUser();
// use && if the left side is true then right side will be executed
isActive && showUser();
// use || if the left side is false then right side will be executed
isActive || hideUser();

// only for this example toggle boolean we need 
// let isActive=ture;``
isActive =!isActive
 