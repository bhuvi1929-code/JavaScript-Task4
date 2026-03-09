// 1. Functions

// 1 Create a function greetUser(name) that prints 'Welcome to Stackly, {name}'.

function greetUser(name){
    console.log("Welcome to Stackly, " + name);
}
greetUser("Bhuvanesh");


// 2 Create a function calculateSalary(basic, bonus) and return the total salary.

function calculateSalary(basic, bonus){
    let total = basic + bonus;
    return total;
}
console.log("Total Salary:",calculateSalary(20000, 5000));


// 3 Create a function checkEvenOdd(num) that returns 'Even' or 'Odd'.

function checkEvenOdd(num){
    if(num % 2 === 0) {
        return "Even";
    }
    else {
        return "Odd";
    }
}
console.log(checkEvenOdd(7));


// 4 Create a function findMax(a,b,c) that returns the largest number.

function findMax(a,b,c){
    return Math.max(a,b,c);
}
console.log("Largest Number:",findMax(5,9,2));


// 5 Create a function calculateGST(price) that returns price + 18% GST.

function calculateGST(price){
    let gst = price * 0.18;
    return price + gst;
}
console.log("Price with GST:",calculateGST(100));


// 6 Create a function login(username,password) that checks if username = 'admin' and password =
// '1234'.

function login(username,password){
    if(username === "admin" && password === "1234"){
        console.log("Login Successful");
    }
    else {
        console.log("Invalid Login");
    }
}
login("admin","1234");


// ****************************************************************


// 2. Default Parameters 

// 1 Create a function createEmployee(name, role='Trainee') and print employee details.

function createEmployee(name, role="Trainee"){
    console.log("Name:",name,"Role:",role);
}
createEmployee("Bhuvi");


// 2 Create a function calculateDiscount(price, discount=10).

function calculateDiscount(price, discount=10){
    let finalPrice = price - (price * discount / 100);
    return finalPrice;
}
console.log(calculateDiscount(1000));


// 3 Create a function orderFood(item, quantity=1).

function orderFood(item, quantity=1){
    console.log("Item:",item,"Quantity:",quantity);
}
orderFood("Pizza");


// ****************************************************************


// 3. Scope 

// // 1 Create a variable company = 'Stackly' outside a function and access it inside a function.

var company = "Stackly";
function showCompany(){
    console.log(company);
}
showCompany();


// 2 Create a block using if(true) and test var, let, const scope behavior.

if(true){
    var a = 10;
    let b = 20;
    const c = 30;
}
console.log(a); // works
// console.log(b); // error
// console.log(c); // error


// 3 Create a function where a variable inside the function cannot be accessed outside.

function testScope(){
    let message = "Hello";
}
testScope();
// console.log(message); // error

// *****************************************************************


// 4. Hoisting

// 1 Print a variable before declaring using var and observe output.

console.log(x);
var x = 5;


// 2 Try printing let variable before declaration and check error.

// console.log(y); // error
let y = 10;


// 3 Create a function call before function declaration and observe behavior.

sayHello();
function sayHello(){
    console.log("Hello Bhuvi");
}

// ***************************************************************


// 5. Function Types

// 1 Write a named function that prints 'Named Function Example'.

function example(){
    console.log("Named Function Example");
}
example();


// 2 Write an anonymous function stored in a variable to multiply two numbers.

let multiply = function(a,b){
    return a * b;
}
console.log(multiply(4,5));


// 3 Write an arrow function that returns square of a number.

const square = num => num * num;
console.log(square(6));


// ***************************************************************


// 6. Callback & Higher Order Functions

// 1 Create a function processData(callback) and call the callback.

function processData(callback){
    callback();
}
processData(()=>console.log("Processing Done"));


// 2 Create a function calculate(a,b,operation) where operation is callback for add/sub.

function calculate(a,b,operation){
    return operation(a,b);
}
function add(x,y) {
    return x + y;
}
function sub(x,y) {
    return x - y;
}
console.log(calculate(5,3,add));
console.log(calculate(5,3,sub));


// 3 Create a callback function that prints 'Task Completed' after a calculation.

function taskComplete(){
    console.log("Task Completed");
}
function calculateTask(callback){
    console.log(10 + 5);
    callback();
}
calculateTask(taskComplete);


// 4 Create a function that accepts a callback and prints user data.

function showUser(callback){
    let user = {name:"Bhuvanesh", role:"Developer"};
    callback(user);
}
showUser(data => console.log(data));


// ***************************************************************


// 7. Currying

// 1 Create a curried function add(a)(b)(c) that returns sum.

function add(a){
    return function(b){
        return function(c){
            return a + b + c;
        }
    }
}
console.log(add(1)(2)(3));


// 2 Create a curried function multiply(a)(b)(c).

function multiply1(a){
    return function(b){
        return function(c){
            return a * b * c;
        }
    }
}
console.log(multiply1(2)(3)(4));


// ***************************************************************


// 8. IIFE

// 1 Write an IIFE that prints 'Website Loaded'.

(function(){
    console.log("Website Loaded");
})();


// 2 Create an IIFE that calculates discount price of a product.

(function(price){
    let discount = price * 0.10;
    console.log("Final Price:", price - discount);
})(1000);


// ****************************************************************


// 9. Generator Functions

// 1 Create a generator that yields 3 random discount coupons.

function* coupons(){
    yield "DISC10";
    yield "DISC20";
    yield "DISC30";
}
let f = coupons();
console.log(f.next().value);
console.log(f.next().value);
console.log(f.next().value);


// 2 Create a generator that yields 3 motivational messages for developers.

function* motivation(){
    yield "Keep Coding!";
    yield "Never Give Up!";
    yield "Debug and Learn!";
}
let m = motivation();
console.log(m.next().value);
console.log(m.next().value);
console.log(m.next().value);


// ***************************************************************


// 10. Spread Operator

// 1 Merge two arrays [1,2,3] and [4,5,6] using spread.

let arr1 = [1,2,3];
let arr2 = [4,5,6];
let merged = [...arr1,...arr2];
console.log(merged);


// 2 Clone an array [10,20,30] using spread operator.

let original = [10,20,30];
let clone = [...original];
console.log(clone);


// 3 Merge two objects: {name:'John'} and {role:'Developer'}.

let obj1 = {name:"John"};
let obj2 = {role:"Developer"};
let mergedObj = {...obj1,...obj2};
console.log(mergedObj);


// ***************************************************************


// 11. Rest Operator

// 1 Create a function sumAll(...numbers) that returns total sum.

function sumAll(...numbers){
    let sum = 0;
    for(let num of numbers) {
        sum += num;
    }
    return sum;
}
console.log(sumAll(1,2,3,4));


// 2 Create a function that prints first argument and rest arguments separately.

function showArgs(first,...rest){
    console.log("First:",first);
    console.log("Rest:",rest);
}
showArgs(1,2,3,4);


// 3 Create a function that accepts multiple product prices and returns total bill.

function totalBill(...prices) {
    let total = 0;
    for(let price of prices) {
        total += price;
    }
    return total;
}
console.log(totalBill(100,200,300));


// *****************************************************************


// 12. Destructuring

// 1 Destructure array [10,20,30,40] into variables.

let numbers = [10,20,30,40];
let [n1,n2,n3,n4] = numbers;
console.log(n1,n2,n3,n4);


// 2 Destructure object {name:'Naveen', role:'Developer', salary:40000}.

let emp = {name:"Naveen", role:"Developer", salary:40000};
let {name,role,salary} = emp;
console.log(name,role,salary);


// 3 Extract first and last element from array using destructuring.

let arr = [1,2,3,4,5];
let [first,,,,last] = arr;
console.log(first,last);


// 4 Destructure nested array [1,2,[3,4]].

let nested = [1,2,[3,4]];
let [r,v,[z,w]] = nested;
console.log(r,v,z,w);


// ***************************************************************


// 13. Array Manipulation

// 1 Create an array [1,2,3,4,5] and perform push, pop, shift, unshift.

let array = [1,2,3,4,5];

array.push(6);
array.pop();
array.shift();
array.unshift(0);

console.log(array);


// 2 Use splice() to replace 40,50 with 4,5 in [1,2,3,40,50,6].

let nums = [1,2,3,40,50,6];
nums.splice(3,2,4,5);
console.log(nums);



// *****_/\_*****_/\_*****_/\_*****_/\_*****_/\_*****_/\_*****_/\_*****