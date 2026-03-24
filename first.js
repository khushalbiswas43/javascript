// var let const
// declarations and initialization

// Scope (global, block, functional)
// var a = 12; // global scope  // aap firse declare kar sakte hai    or same name se error nahi aayega

// var a = 13;

// let a = 12;
// let a = 12;

// const dulha = "Lab"; // window mein add hota hai
// const dulhan = "Laby"; 

// let dulha = "Lab";
// let dulhan = "Laby"; 

// function abcd() { // functional scope wo hota hai jaha par function banaya jata hai uske andar jo bhi variable banaya jata hai wo usi function ke andar hi access hota hai or uske bahar nahi hota hai
//     if(true){
//      let a = 12;  // functional scope me let ka istmal uske perants brecal brecitas ke andar hota hai // var a = 12; // function scoped hota hai

//     }
// }

// var a = 12;
// {
//  var b = 134; // {} // block scope hota hai jaha par {} ke andar jo bhi variable banaya jata hai wo usi block ke andar or pure code me access hota hai or uske bahar bhi use ho sakta hai

// } 

// let a = 12;
// {
//  let b = 134; // {} // block scope hota hai jaha par {} ke andar jo bhi variable banaya jata hai wo usi block ke andar me access hota hai or uske bahar bhi use nahi ho sakta hai

// } 

// Reassigment and Redeclaration

// var a = 12; // reassignment
//     a= 32;  

// var a = 233; // redeclaratiion


// let b = 12; // reassignment
//     b = 32; 

// let b = 233; // redeclaratiion // error aayega kyuki let se declare kiya hua variable ko firse declare nahi kar sakte hai

// Temporal Dead Zone

// tdz - utna area jitne mein js ko pata to hai ki variable exist karta hai par wo aapko value nahi de sakta
             
// variable banne ke baad jitna space upar hai utna area temporal dead zone hai ye (let, const) me hi hota hai var me nahi hota hai kyuki var me variable banne se pehle bhi usko access kar sakte hai or usko value undefined milti hai kyuki var me hoisting hota hai or Let or Const me hoisting nahi hota hai isliye let or const me variable banne se pehle usko access karne par error aayega kyuki let or const me temporal dead zone hotaa hai.
  
// console.log(a);

// let a = 12; // ek error aayega kyuki let se declare kiya hua variable ko uske declaration se pehle access nahi kar sakte hai isse temporal dead zone kehte hai.

// Hoisting impact per type of variable
// hoisting -> ek variable ko jab js mein banaate hai to wo variable do hisso mein toot jata hai or uska declare part upar chala jata hai or uska initialization part neeche reh jata hai.

// hoisting tino me hoti hai  

// var a = 12; // is code ko jab js run karta hai to wo is tarah se run karega

// var a = undefined; // declare part upar chala jata hai

// console.log(a); // undefined aayega kyuki initialization part neeche reh jata hai

// a = 12; // initialization part

// example hai let ka 

// console.log(a);
// let a = undefined;
// a = 12;

// let a  = undefined; // ye value declaration part hai jo upar jayega.
// console.log(a); // Reference error aayega kyuki let me temporal dead zone hota hai 
// a = 12; // or ye value initialition part hai jo neeche hi reh jayega.

// Samajhne ke liye isse dekho
// var -> hoist -> undefined
// let -> hoist -> koi value nahi hoti
// const -> hoist -> koi value nahi hoti

// question - 1. what will be output this code.
// var x = 1;  // global
// {
//   var x = 2; // global
// }
// console.log(x);
// answer - 2 aayega kyuki var me block scope nahi hota hai or var me hoisting hota hai isliye var x = 2; ye code run hone ke baad var x = 1; ye code run hoga or x ki value 2 ho jayegi or console me 2 print hoga.

// question - 2. what will be output this code.
// let a = 10; // block scope // global
// {
//   let a = 20; // block scope
//   console.log("Inside block:", a); // 20
// }
// console.log("Outside block:", a); // 10

// answer - Inside block: 20 
//         Outside block: 10

// Common Problem 1
// if (true) {
//   var a = 1;
//   let b = 2;
// }
// // console.log("a:", a); // 1 aayega kyuki var me block scope nahi hota hai or usko uske block ke bahar access kar sakte hai isliye console.log("a:", a); ye code run hone par 1 aayega kyuki a variable ko uske block ke bahar access karne ki waja se a variable ki value 1 print hogi.
// // console.log("b:", b); // Reference error aayega kyuki let me block scope hota hai or usko uske block ke bahar access nahi kar sakte hai isliye console.log("b:", b); ye code run hone par error aayega kyuki b variable ko uske block ke bahar access karne ki koshish ki ja rahi hai. 

// Problem 2
// const person = {name: "Harsh"};
// person.name = "Sharma"; // ye code run hone par koi error nahi aayega kyuki const se declare kiya hua variable ko reassign nahi kar sakte hai magar const se declare kiya hua variable ke andar ke properties ko change kar sakte hai isliye person.name = "Sharma"; ye code run hone par person object ke name property ki value "Sharma" ho jayegi or console me person object print karne par {name: "Sharma"} print hoga.
// person = {}; // ye code run hone par error aayega kyuki const se declare kiya hua variable ko reassign nahi kar sakte hai isliye person = {}; ye code run hone par error aayega kyuki person variable ko reassign karne ki koshish ki ja rahi hai.

// primitive -> aisi saari values jinko copy karne par tumhe ek real copy milti hai or unko copy karne par wo alag alag memory location pe store hote hai or unki value change karne par ek dusre ko koi farak nahi padta hai. primitive data types me number, string, boolean, null, undefined, symbol aate hai.

// reference -> aisi saari values jinko copy karne par tumhe ek reference milta hai or unko copy karne par wo same memory location pe store hote hai or unki value change karne par ek dusre ko farak padta hai. reference data types me object, array, function aate hai.

// arrays, objects, function // [] {} () aise banate hai

// let a = 12;
// let b = a; // primitive data type me copy karne par ek real copy milti hai isliye b variable me a variable ki value 12 copy ho jayegi or a variable ki value change karne par b variable ki value par koi farak nahi padega.

// a = a + 2; // a variable ki value change karne par b variable ki value par koi farak nahi padega kyuki primitive data type me copy karne par ek real copy milti hai isliye a variable ki value change karne par b variable ki value 12 hi rahegi.

// let a = [1,2,3]; // ye ek array value hai or arrays kya hota ek reference value hota hai
// let b = a;

// b.pop();

// string, number, boolean, null, undefined, symbol, bigint.

// arrays, objects, function 

// Ye tin tarike hai String baanane ke
// '' - single quote // single quote string banane ke liye ye tarika hai example ke liye ye hai - let str = 'hello world';

// "" - double quote  // double quote string banane ke liye ye tarika hai example ke liye ye hai - let str = "hello world";

// `` - backticks // backtick string banane ke liye ye tarika hai example ke liye ye hai - let str = `hello world`;

// Strings Kya Hai Single Quotes, Double Quotes, Backticks Me Rapdes Ki Hua Deta To Ham Use String Kehte Hain .

// number data type kya hota hai agar ap aise likhte hai jaise ki ye - 12 - to ye ek integer value matlab ki ye number value hai to ye ek number or bhi exammple hote hai - 12.3 - ye ek number value hai to ye number hai 

// boolean data type kya hota hai agar ap aise likhte hai jaise ki ye - true and false iske example ye hai let a = true; let b = false; 
// a or b jo value hold karte hai wo boolean data type hai value hai

// null data type kya hota hai null ka matlab hai aapne jaan boojh kar koi value nahi di example ke liye ye hai let selectedStudents = null;
// jeseki ek variable hai us me aage jake koi value aayegi to mujhe nahi pata ki value kya hogi ya kya aayegi to us jaga ham null value ka istmal karte hai or null ka matlab hai aapne jaan boojh kar koi value nahi di hai to ye null data type hai iska matblab hai ye ki wah par value aane ka koina koi apation hai.

// undefined data type kya hota hai undefined ka matlab hai ki aapne ek variable banaya aur usey value nahi di to jo value mili wo value by default undefined hoti hai example ke liye ye hai let a; iska matlab hai ki undefined ham me milti hai
// bole to apko undefined javascript engine deta hai

// symbol data type kya hota hai symbol -> unique immutable primitive value hota hai
// future mein hum koi libraries use karege ab is case meinn un libraries mein kai baar kuch fields hoti hai jinse similar hum bhi banaa dete haia aur galti se humari banai hui fields us library ki original fiels ko change kar deta hai iska matlab ye hai ki humari banai hui field us library ki original field ko override kar deti hai is problem se bachne ke liye hum symbol data type ka use karte hai.
// example ke liye hai
// let u1 = Symbol("uid");
// let u2 = Symbol("uid");
// ye dono ki uid symbol alag alag hoti hai

// ikor example symbol ka object me
// let obj = {
//   uid: 1,
//   name: "harsh",
//   age: 12,
//   email: "test@test.com"
// };

// let u1 = Symbol("uid");
// obj[u1] = "001";

// bigint data type kya hota hai bigint ka istamal Number.MAX_SAFE-INTEGER isse max value nikal ti or aati hai iske madat se max ko badaya nahi ja skata hai bina bigint data type ke is liye iska istmal hota hai 
// example hai
// let a = 9007199254740991n; // future me is value add karni hoto ye karege 
// a + 3n;
// console.log(a);

// agar ap bigint value banaya raha ho to uske last me n lagao bas or jo bhi ap jodege to usme bhi last me n lagega.

// Array kya hota hai
// exmaple ye hai
// let a = [1,2,3];
// let b = a;

// b.pop(); // ye ek big-giant problem hai jo ki yah hai ki a ki value ko copy karne par uska real copy jaga referenece copy hota hai 

// Object kya hota hai 
// example ye hai
// let a = {
//   name: "harsh",
// };

// let b = a;

// b.name = "harshita"; // ye ek big-giant problem hai jo ki yah hai ki a ki value ko copy karne par uska real copy jaga referenece copy hota hai 




/*let val = prompt("give a number");

for(let i = 1; i<= val; i++) {
  if (i % 2 === 0) {
    console.log(`${i} is even`);
  } else {
    console.log(`${i} is odd`);
  }
}*/


 /*for (let i = 1; i < 21; i++) {
    
  if (i % 3 === 0) continue;
     console.log(i);
}*/

//  let count = 0;
// for(let i = 1; i<101; i++) {
//   if (i % 2 === 1) {
//     count++;
//     console.log(i);
//   }

//   if(count === 5) break;
// }

// return matlab jaha se aaye ho wahi daal denge

// function abcd(v) {
//   return 12 + v;
// }

// let val = abcd(23);
// console.log(val);

// function abcd(a,b,c,...val) {
// console.log(a,b,c,val);
// }

// abcd(1,2,3,4,5,6);

// let a = 1;
/*function dance (v1) {
  console.log(`${v1} this is answer`);
}

dance("ghoda");
dance("hiran");
dance("cheel");
dance("kutta");*/

// function add(v1,v2) {
//   console.log(v1 + v2);
// }

// add(1,2);
// add(11,22);
// add(111,222);

// function add(v1 = 0, v2 = 0) {
//   console.log(v1 + v2);
// }

// add(1, 2);

// first class function -> function ko values ki tarah treat kar sakte hai

//rough ki hai  // let abcd = function(){

// }

// function abcd(val) { 
//       val();
// } 

// abcd(function(){
//   console.log("hello brother");
// });

// high order function hota hai jo ki return kare function ya fir accept kare ek function apne parameter mein

// function abcd() {
//   return function(){
//     console.log("hey");
//   }
// }

// abcd()();

// pure vs impure functions

// aisa fnc jo ki baahar ki value ko naa badle wo hai pure fnc

// let a = 12;

// function abcd() {      // pure function hai
//   console.log("hehehe");
// }

// function hui() {      // impure function hai
//   a++;
//   console.log(a);
// }
// abcd();
// hui();
// aisa fnc jo ki baahar ki value ko badle de wo hai impure functions (side-effect ho use bhi impure fnc hota hai)

// closures -> ek function jo return kare ek aur function aur return hone waala function humesha use karega parent fnc ka koi variable 

// function abcd() {
//      let a = 12;
//     return function(){
//          console.log(a);
//     }
// }

// abcd();

// lexical scoping

// function abcd() {
//   let a = 12;
//   function defg(){
//     let b = 13;
//     function ghij() {
//       let c = 14;
//     }
//   }
// }

// IIFE (Immediately Invoked Function Expression)

// (function(){

// })();

//exmple
// (function () {
//    console.log("heyehey");
// })();

// Hosting 

// abcd();






// function abcd() {       // functon expression ye console  chalega
//   console.log("heyehey");
// }


// abcd();



// let abcd = function () {       //function statement ya  ise function declares kehte hai or ye console nahi chalega
// console.log("heyehey");
// }

// practise function

// 1. fat arrow function badlo 
// function multiply(a, b) {
//   return a * b;
// }
 // formula -  () => {}
// answer

//  let mutiply = (a, b) => {
//   return a * b;
// }

// 2. exmaple

// function sayHi(name = "Guest") {
//   console.log("Hi", name);
// }

// sayHi();

// 3.

// function abcd(a, b, c, ...val) {
//    console.log(a, b, c, val);
// }

// abcd(1,2,3,4,5,6);

// function getScore(...scores) {
//    let total = 0;
//   scores.forEach(function(val){
//     total = total + val;
// });
// return total;
// }
// console.log(getScore(10, 12, 14, 18));

// function checkAge(age) {
//   if (age < 18)  return "Too young";
//   return "Allowed";
// }

// console.log(checkAge(13));

// 4.
// function f() {
//   return;
// }

// console.log(f());

// .5 high order function

// [1, 2, 3].map(function (x) {
//   return x * 2;
// });

// .6 convert the above function into a pure function.
  
//  let total = 0;

// function addToTotal(num) {
//   let newtotal = total;
//   newtotal += num;
//   console.log(total);
// }
//  addToTotal();

 //.7

// function outer() {
//   let count = 0;
//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// const counter = outer();
// counter();
// counter();

//.8 convert this normal funtion into an IIFE
 
// (function init() {
//   console.log("Initialization");
// })();

//.9 What is the use of IIFE? Name one real-world use case.

// let shery = (function () {
//   let score = 0;
//   return { 
//     getScore: function () {
//       console.log(score);
//     },
//     setScore: function (val) {
//       score = val;
//     },
//   };
// })();
// shery.setScore(20);
// shery.getScore();

//.10  What will be the output here and why Hosting Function Expression and Function Statement 

// greet();      // Function Expression

// var greet = function () {
//     console.log("hi");
// };

// greet();      // Function Statement
// function greet() {
// console.log("Hi");
// }

// 11. Write a BMI calculator

// function bmi(weight, height) {
//    return weight / (height * height);
// }

// console.log(Math.round(bmi(79, 1.7)));
// console.log(bmi(79, 1.7).toFixed(1));
// console.log(bmi(79, 1.7).toFixed(2));

// exmaple

// function discountCalculator(discount) {
//        return function(price){
//         return price-price * (discount / 100);
//        };
// }

// //let discounter = discountCalculator(10);
// //console.log(discounter(200));

// let ten = discountCalculator(10);
// let twenty = discountCalculator(20);

// console.log(ten(1200));
// console.log(twenty(1200));

// 12. example of closure

// function counter() {
// let count = 0;
// return function () {
//   count++;
//   return count;
// };
// }

// let c = counter();
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());

// let b = counter();
// console.log(b());
// console.log(c());

// 13. example for double value karne ke liye

// function double(val) {
//   return val * 2;
// }
// console.log(double(5));

// 14. IIFE example

// (function (){
//   const password = "secret password";
//   console.log(password);
// })();

// console.log(password);

// Arrays banane ka tarik ha
// Arrays     0   1   2   3   4
// //1. let marks = [10, 41, 25, 36, 56];
// //2. let arr  = new Array();

// Update ka matlab change karna ya hatana or bhi chije hai
//    //      0 1 2              
// let arr = [1,2,3,4];
// arr[2] = 12;

// Method ka matlab shift,unshift,push,pop,splice,slice,reverse or bhi method hota ha 
//   //       0 1 2 3 4
// let arr = [1,2,3,4,5];
//   //       ()is ke andar pahle dali jati start index value or  , ke baad wale ka istmal karne ke liye usme kitni value hatani hai wo dali jati ha .
// arr.splice(2,2);
// arr.reverse();

// slice use kya hai
// slice ka istmal karte hai jitne index ko hata ne ha iskeliye .or is ek nai variable me declare,initialition karna padta ha ()is ke andar pahle dali jati start index value or  ,-coma ke baad wale ka istmal karne ke liye usme kitni  index value tak hatani hai wo dali jati ha .

// let arr = [1,2,3,4,5];
// let newarr = arr.slice(0,3);

// sort ka itsmal ki jata ha Sorting words se or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha istaraha arr.sort () ke andar function bana kar return bhi karna padta ha .
// let arr = [11,62,3,4,25];
// let sr = arr.sort(function (a, b) {
//        return a - b;
// }); // ascending order

// let arr = [11,62,3,4,25];
// let sr = arr.sort(function (a, b) {
//        return b - a;
// }); // descending order

// forEach ka istmal ki jata ha forEach() ke andar function bana kar is ke () me likha jata ha val ka matlab hota ha variable,value or ye bhi karna padta ha
// let arr = [11,62,3,4,25];
// arr.forEach(function (val) {
//      console.log(val);
// });
// example
// let arr = [11,62,3,4,25];
// arr.forEach(function (val) {
//      console.log(val + 5);
// });

// Map  Array me istmal ki jata hai or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.map () ke andar function banane ke baad () ke andar val likhna padta iska matlab hai value dena ya bol sakte ha variable bana or fir return bhi karna padta ha

// map srf tab yusa karna hai jab aapko ek naya array banana hai pichhle array ke data ke basis par .
// map dikhte hi saath man main ek blank array bana liya karo .
// let arr = [11,62,3,4,25];
// let newarr = arr.map(function (val) {
//    return 12;
// })
// example
// let arr = [11,62,3,4,25];
// let newarr = arr.map(function (val) {
//    if (val > 10) return val;
// })
// jab bhi aapko aisa koi case dikh jaaye jaha par ek array se naya array banega and wo naya array kuchh values ko rakhega tabmap lagega .

// filter  Array ka istmal ki jata hai or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.filter () ke andar function banane ke baad () ke andar val likhna padta ha iska matlab hai value dena ya bol sakte ha variable bana or fir return bhi karna padta ha magar numerical values me nahi boolean values .

// let arr = [1,2,3,4,5,6,7,8];
// let newarr = arr.filter(function(val){
//    if (val > 4) return true;
// });

// reduce  Array me istmal jata hai or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.reduce () ke andar function banane ke baad () ke andar accumulator , val  likhna padta ha iska matlab hai accumulator apni value ko yaad rakhta hai or value dena ya bol sakte ha variable bana or fir return bhi karna padta ha or return karne ki value ko accumulator save kar deta hai .

// let arr = [1,2,3,4,5,6];

// let ans = arr.reduce(function(accumulator,val){
//   return accumulator + val;
// }, 0);

// find  Array ka istmal ki jata hai same to same chijo ko dunta ha magar wo return karne par pehli chij jo same ha usi ko deta ha or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.find () ke andar function banane ke baad () ke andar val likhna padta ha iska matlab hai value dena ya bol sakte ha variable bana or fir return bhi karna padta ha

// let arr = [1, 2, 3, 1, 4, 5, 6];

// let va = arr.find(function(val) {
//   return val === 1;
// });

// example 
// let arr = [
//   {id: 1, key: 1},
//   {id: 2, key: 2},
//   {id: 3, key: 1},      
// ];

// let va = arr.find(function(val) {
//   return val.key === 1;
// });

// some Array ka istmal ki jata hai  diye ge array ki values me check karta ha ki wo chij ha ki nahi or sari ho par ek nahi ho rahi hogi to chala dega magar nahi hogi to wo true de dega magar false nahi ga retun kare par or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.some () ke andar function banane ke baad () ke andar val likhna padta ha iska matlab hai value dena ya bol sakte ha variable bana or fir return bhi karna padta ha or return numarical value karne par wo boolean value ko function ke () ki likhi gai val likh de ha matlab save kara deta ha some method ki madat se boolean values deta ha

// let arr = [10, 30, 32, 90];
// let any = arr.some(function (val) {
//   return val > 85;
// });

//every Array ka istmal ki jata hai  diye ge array ki values me check karta ha ki wo chij ha ki nahi or sari ho par ek nahi ho rahi hogi to chala dega magar nahi hogi to wo false de retun kare par  or is ek nai variable me declare,initialition karna hota ha or variable me Array ko store karne ke baad fir jo array banaya ha uska name likha jata ha. udahard- arr.some () ke andar function banane ke baad () ke andar val likhna padta ha iska matlab hai value dena ya bol sakte ha variable bana or fir return bhi karna padta ha or return numarical value karne par wo boolean value ko function ke () ki likhi gai val likh de ha matlab save kara deta ha some method ki madat se boolean values deta ha

// let arr = [10, 30, 32, 90];
// let eve = arr.every(function (val) {
//   return val > 1;
// });

// example
// let arr = [10, 30, 32, 90];
// let eve = arr.every(function (val) {
//   return val > 15;
// });

// destructuring Array me istmal hota hai pehal or dusra array alag alag variable me nikal chahte ho bar bar ap array name me array index 0 or 1 nahi likh na chahte ha to istmal hota ha .

// let arr = [1,2,3,4,5];
// let [a,b] = arr;

// example 
// let arr = [1, 2, 3, 4, 5];
// let [a, b, , c] = arr;

// spread operator Array me istmal hota hai ek array ko dusare array me copy karne par refrention copy jiski waja se ek array me ek value index hatane par dusre array me bhi hat jata ha isse bachne keliye iska istmal ki jata ha or function ke parameter () me use ki jata ki function called karne me iska matlab argument values hoti ha utni hi parameter () me utni hi values honi chahiye isse bachne ke function me roast operator hota ha isiki tarha dikta hai .

// let arr = [1,2,3,4,5,6,7,8,9]; 
// arr2 = arr;     // problem

// example spread operator
// let arr = [1,2,3,4,5,6,7,8,9];
// let arr2 = [...arr];

// practice of Arrary
// 1. Create an array with 3 fruits and print the second fruit.
// let fruit = ["apple", "guava", "banana"];
// let checkFruit = fruit[1]; // called kaho ya access dono ek hi hai isparkar hota hai.
// console.log(fruit[1]); // answer likhwa sakte ha isparkar.

// 2. Add "Mango" at the end and "Pineapple" at the beginning of this array:

// let fruits = ["Apple", "Banana"];
// fruits.push("Mango"); // last me add karane ke liye
// fruits.unshift("Pineapple"); // shurume add karne ke liye

// 3. Replace "Banana" with "Kiwi" in the array above.

// let fruits = ["Apple", "Banana",];
// fruits.pop(1);
// fruits.push("Kiwi");

// 4. // Remove the last item from this array using a method:
// let numbers = [1,2,3,4];
// numbers.pop();

// 5. Insert "Red" and "Blue" at index 1 in this array:
// let colors = ["Green", "Yellow"];
// colors.splice(1,0,"Red","Blue");

// 6. Extract only the middle 3 elements from this array
// let items = [1, 2, 3, 4, 5, 6];
// let newarr = items.slice(1,4);
// console.log(newarr);

// 7. Sort this array alphabetically and then reverse it:
// let names = ["Zara", "Arjun", "Mira", "Bhavya"];
// names.sort().reverse();

// 8. Use ,map() to square each number:
// let arr = [1,2,3,4];
// let sq = arr.map(function(val){
//   return val*val;
// });

// 9. Use .filter() to keep numbers greater than 10 
// let arr = [5,12,8,20];
// let newarr = arr.filter((val)=>{
//   return val>10
// });
// console.log(newarr);

// 10. Use .reduce() to find the sum of this array:
// let arr = [10,20,30];
// let newarr = arr.reduce((accumulator, val)=>{
//   return accumulator+ val;
// },0);

// 11. Use .find() to get the first number less than 10:
// let arr = [12,15,3,8,20];
// let ans = arr.find(val=>{
//   return val<10;
// });

// 12. Use .some() to check if any student has scroced bellow 35:
// let arr = [45, 60, 28, 90];
// let ans = arr.some(val=>{
//   return val > 35;
// })

// 13. Use .every() to check if all numbers are even:
// let arr = [2, 4, 6, 8, 10];
// let ans = arr.every(val=>{
//   return val %2 === 0;
// });

// 14. Destructure this array to get firstName and lastName:
// let fullName = ["Harsh", "Sharma" ];
// let [firstName, lastName] = fullName;

// 15. Merge two array using spread operator:
// let a = [1, 2];
// let b = [3, 4];

// let c = [...a, ...b];

// 16. Add "India" to the start of this array using spread:
// let countries = ["USA", "UK"];
// countries = ["India", ...countries];

// 17. Clone this array property (not by reference):
// let arr = [1, 2, 3];
// let arr1 =[...arr];

// Object kya hota  hai ek hi identy ho use object kehte hai or ek identy ke bareme janna .or object kab istmal kiya jata hai jab ek hi identy wali chij ho tab istmal kiya jata hai.

// let obj = {}; // blank object
// let obj = {
// name: "harsh",
// age: 26, 
// khaana: "daal chaawal",
                                 
// }; // is taraha object banaye jate hai
// let aa = "name";
// obj.aa; // . ke baad wala jo bhi likh ho to wo use apne object me dhunega wo object ke bahar jo bhi ho usko nahi lega 
// obj[aa]; // [] ke andar jo bhi likh ho to wo use dhunega or object ke bahar variable me wo likh huai us chij ko access kar lega jo  object me uski value hogi. 
//console.log(obj.age);  // access sakte aise kar ke
// console.log(obj['age']); // or aise bhi access kar sakte

// Nesting and Deep access
// const user = {
//   name: "Harsh",
//   address: {
//     city: "Bhopal",
//     pin: 462001,
//     location: {
//       lat: 23.2,
//       lng: 77.4,
//     },
//   },
// };

// console.log(user.address.location.lng); // deep access print kara ne tarik

// object destructuring ka istmal hota ha jab Nesting object bana ho usme se ek object ka key ki value ko nikal ho to iska istmal karege. or ek naya variable banayege us variable me jo object ki key ki value chahiye to hame us ko key likhe ge or = ke baad hame wo likh na ho object ka name . lagaye ge jaha se wo us object ke andar se likha gya ha wo se likhge ....lagaye ge te rahege jab tak ki uska object na ajaye
// const user = {
//   name: "Harsh",
//   address: {
//     city: "Bhopal",
//     pin: 462001,
//     location: {
//       lat: 23.2,
//       lng: 77.4,
//     },
//   },
// };

// let {lat, lng} = user.address.location;
// console.log(lng);
// console.log(lat);

// Looping: for-in, Object.keys, Object.entries
// for-in
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };

// for(let key in obj) {
//   console.log(key, obj[key]); 
// };

// Object.keys ka istmal jab ki jata ha jab object ko array banana ho.
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };
// console.log(Object.keys(obj));

// Object.entries ka istmal jab ki jata ha jab object ko array me badal kar array ke andar or arrays banana hoto ise istmal ki jata ha.  
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };
// console.log(Object.entries(obj));

// Copying objects: spread, Object.assign, deep clone
// spread ka istmal copy karne kaam aata hai
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };
//  let obj2 = {...obj};
// Object.assign ka istmal copy karne kaam aata hai

// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };

// let obj2 = Object.assign({}, obj);

// example or isme or bhi chije kar sakte hai jaise nai object pehale kya add karwan ha usko Object.assign() ke andar likh ke kar , coma ke jo sa object copy wo object naam likh na hoga.
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com"
// };

// let obj2 = Object.assign({price: Infinity}, obj);

// Deep cloneing ka istmal jabkiya jata ha jab nested object ho use bhi copy karna ho to iska istmal ki jata hai. ek nai object me agar jo object copy karna ho or us object me nested object ho fir use copy karaye spread ke duwara to object copy hoga magar ushi object me agar nested object hoga to wo apna referece copy karega or ushi ko har jaga aye isse bachne ke liye dega. isse bachne keliye JSON.stringify() ka istmal kiya jata hai () ke andar jo bhi dala jaye wo string me badal jaye asliyat me aaye har chij ko string badal deta ha or fir usme JSON.parse() ka istmal kiya jata hai () ke andar jo bhi dala jaye wo firse apni pahli foam ajaye isliye iske andar JSON.stringify()likhege or fir () iske andar fir jo object me nested object ha to uska name likhege .
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com",
//    address: {         // nested object copy nahi hota hai uska refenece copy hota ha spread ka istmal karne par
//     city: "bhopal",
//    },
// };

// let obj2 = {...obj}; // problem
// obj.address.city = "Indore"; 

// example
// let obj = {
//    name: "harsh",
//    age: 26,
//    email: "test@test.com",
//    address: {         // nested object copy nahi hota hai uska refenece copy hota ha spread ka istmal karne par
//     city: "bhopal",
//    },
// };

// let obj2 = JSON.parse(JSON.stringify(obj));
// obj.address.city = "Indore";
// console.log(obj);
// console.log(obj2);

// Optinal chaning ka istmal ki jata hai key ka naam aage jake badal ja sakte ha isliye iska istmal hota hai. iske aage object ka name likhte ha?.  error na aajaye to ye likhte jata hai or error ki jaga undefined likh aayega. 
// let obj = {
//    name: "harsh", // key ka naam age badal sakte ha
//    age: 26,
//    email: "test@test.com",  
//    addresses: {         // nested object copy nahi hota hai uska refenece copy hota ha spread ka istmal karne par
//     city: "bhopal",
//    },
// };
// console.log(obj?.address?.city);

// Computed properties ka istmal ki jata hai. agar ek variable ko object me add karana hai to iska istmal hota hai. to iska istmal kara jata hai is parkar ek variable ka value ko istmal karne ho to use object ke andar hi []ke andar jo variable likh na ha to uska naam likh jata hai or : ke baad fir value likhi jati hai. object me jo hame likhna ha wo variable initilition: likhke aata hai or : ke baad  object ke andar likh variable [] ke andar wo ek key banjata hai or console me uski value print hoti ha.
// let role = "admin";

// let obj = {
//    name: "harsh", // key ka naam age badal sakte ha
//    age: 26,
//    email: "test@test.com",  
//    addresses: {         // nested object copy nahi hota hai uska refenece copy hota ha spread ka istmal karne par
//     city: "bhopal",
//    },
//    [role]: "harsh",  // Computed properties
// };
// console.log(obj);

// practise 
// 1. Create an object for a student with name, age,  and isEnrolled.
//  let obj = {
//   name: "harsh",
//   age: 26,
//   isEnrolled: true,
//  };

// 2. Can an object key be a number or boolean? Try this
// const obj = {
//   true: "yes",
//   42: "answer",
// };
// console.log(obj[true]);

// 3. Access the value of "first-name" from this object:
// const obj = {
//   "first-name": "Harsh",
// };
// console.log(obj["first-name"]);

// 4. Given a dynamic key let key = "age", how will you access user[key]?
// let key = "age";
// const user = {
//   age: 26,
// };
// console.log(user[key]);

// 5. From the object below, print the latitude:
// const locations = {
//   city: "Bhopal",
//   coordinates: {
//     lat: 23.2,
//     lng: 77.4,
//   },
// };
// console.log(locations.coordinates.lat);

// 6. From the object below, print the latitude:
// const locations = {
//   city: "Bhopal",
//   coordinates: {
//     lat: 23.2,
//     lng: 77.4,
//   },
// };
// console.log(locations?.coordinates?.lng);

// 7. Destructure the city and lat from the location object above.
// const locations = {
//   city: "Bhopal",
//   coordinates: {
//     lat: 23.2,
//     lng: 77.4,
//   },
// };
// let {city} = locations;
// let {lat} = locations.coordinates;
// console.log(city);
// console.log(lat);

// 8. Destructure the key "first-name" as a variable called firstName.
// const user = {
//   "first-name": "Harsh",
// };

// let{"first-name": firstName} = user;
// console.log(firstName);

// 9. Use for-in to log all keys in this object:
// const course = {
//   title: "JavaScript",
//   duration: "4 weeks",
// };

// for(let key in course){
//   console.log(key);
// }

// 10. Use Object.entries() to print all key-value pairs as:
// title: JavaScript
// duration: 4 weeks 
// const course = {
//   title: "JavaScript",
//   duration: "4 weeks",
// };

// Object.entries(course).forEach(function(val) {
//     console.log(val[0] + ": " + val[1]);
// });

// 11. Copy 
// const original = {a: 1, b: 2};
// const copy = {...original};
// console.log(copy);
// console.log(original);

// 12. Deep clone the obj1 safely.
// const obj1 = {info: { score: 80}};
// let newobj = JSON.parse(JSON.stringify(obj1));
// newobj.info.score = 100;
// console.log(newobj);

// 13. Rewrite this safely using optimal chaining:
// const person = {};
// console.log(person?.profile?.name);

// 14. Use a variable to dynamically assign a property
// const key = "role";
// let obj = {
//   name: "harsh",
//   [key]: "admin",
// };
// console.log(obj);

// DOM (Document Object Model)
// dom manipulation
// html se element select karna
// text badalna
// html badalna
// css badalna
// attribute badalna
// event listeners

// document.getElementById(); is code ka istamal jab hota jab apke pass html me id select karni hoti tab istmal kiya jata hai
// let abcd = document.getElementById("abcd");
// console.dir(abcd); // purana code hai ise purne time istmal karte the

// document.getElementsByClassName(); is code ka istamal jab hota jab apke pass html me class name se select karni hoti tab istmal kiya jata hai. array jaisa structure mile ga magar wo array nahi hoga console print karane par .
// let abcd = document.getElementsByClassName("abcd");
// console.log(abcd);

// document.querySelector(); is code ka istamal jab hota jab apke pass html me body ke andar jo element ko select karna hoto iska istmal kiya jata hai. array jaisa structure mile ta hai magar wo array nahi hota ha console me print karana hai to iska istmal kiya jata hai .
// let abcd = document.querySelector("h1");
// console.dir(abcd);

// document.querySelectorAll(); is code ka istamal jab hota jab apke pass html ki body me ke andar jo element ki attribute ki chijo ko select karna hota hai to iska istmal kiya jata hai. array jaisa structure mile ta hai magar wo array nahi hota ha console me print karana hai to iska istmal kiya jata hai .
// let abcd = document.querySelectorAll("h1");
// console.dir(abcd);

// example ki text ka name change karna hai to ye kiya jata hai
// Method textContent iska istmal kar ke
// let h1 = document.querySelector("h1");
// h1.textContent = "hello harsh kaise ho";

// example ki text ka name change karna hai to ye kiya jata hai
// Method innerHTML ka iska istmal kara jata hai jab element tag ko lagane or badal ne ke liye jata hai
// let h1 = document.querySelector("h1");
// h1.innerHTML = "<i>hey</i>";
// h1.hidden = true;

// example ki text ka name change karna hai to ye kiya jata hai
// Method innerText iska istmal kara jata hai jab element tag me text likhne ke liye 
//  let h1 = document.querySelector("h1");
// h1.innerText = "hello harsh kaise ho";

// overview yehi hai rule ki a-tag change sarkate hai 
// let a = document.querySelector("a");
// a.href = "https://www.google.com";

// dusra bhi tarik hai 
// example
// let a = document.querySelector("a");
// a.setAttribute("href","https://www.google.com");

// create element
// append/prepend karo jaha bhi element chahiye waha
// create element console par jabtak nahi dikhega jab console save nahi karao ge
// let h1 = document.createElement("h1");
// h1.textContent = "ghar par jaao khana khaao";
// console.log(h1);

// create element console par save keliye ye trik use
// example append ka istamal kar ke save karana
// let h1 = document.createElement("h1");
// h1.textContent = "Hello ji";
// document.body.append(h1); // append karne par script-tag ke baad wo likh hua dikhai de ta hai save hua huaa 

// example prepend ka istamal kar ke save karana
// let h1 = document.createElement("h1");
// h1.textContent = "Hello ji";
// document.body.prepend(h1); // prepend karne par script-tag ke pehle wo likh hua dikhai de ta hai save hua huaa

// example create element bana ka pura trika saathi append ka use kar ke bana hai
// let h1 = document.createElement("h1");
// h1.textContent = "hello ji kaise ho";
// document.querySelector("body").append(h1);

// example create element bana ka pura trika saathi prepend ka use kar ke bana hai
// let h1 = document.createElement("h1");
// h1.textContent = "hello ji kaise ho";
// document.querySelector("body").prepend(h1);

// Method remove ka iska use element ko hatane ke kaam aata hai 
// let h1 = document.querySelector("h1");
// h1.remove();

// Method appendChild ka iska use element add kaane ke liye ki jata hai
// let h1 = document.createElement("h1");
// h1.textContent = "hey mai baahar se aaya hu";
// document.querySelector("div").appendChild(h1);

// Method append ka iska use ki jata hai script tag se pehale add kaane ke liye ki jata hai
// let h1 = document.createElement("h1");
// h1.textContent = "hey mai baahar se aaya hu";
// document.querySelector("div").append(h1);

// Method prepend ka iska use ki jata hai script tag ke baad element add kaane ke liye ki jata hai
// let h1 = document.createElement("h1");
// h1.textContent = "hey mai baahar se aaya hu";
// document.querySelector("div").prepend(h1);

// javascript se css badalna 
// let h1 = document.querySelector("h1");
// h1.style.color = "red";
// h1.style.backgroundColor = "yellow";
// h1.style.fontFamily = "Gilroy";
// h1.style.textTransform = "capitalize";

// dusra trika add method ke sath to ye kaam karta hai element add karne ke liye 
// let h1 = document.querySelector("h1");
// console.dir(h1);
// h1.classList.add("hulu");

// dusra trika remove method ke sath to ye kaam karta hai element hatane ke liye use hota ha
// let h1 = document.querySelector("h1");
// console.dir(h1);
// h1.classList.remove("hulu");

// dusra trika toggle method ke sath to ye kaam karta hai element lagi hai to hata do hati hai to laga do matlabh hai jo hota hai uska ulta karta hai
// let h1 = document.querySelector("h1");
// console.dir(h1);
// h1.classList.toggle("hulu");

//practise
// What is the difference between getElementById and querySelector?
// document.getElementById("apple"); // getElementById dom me ek Id selector hota hai ek elementId ko likhne ke kaam aata hai
// document.querySelector("#apple"); // querySelector ek hi chij ko selector karta hai jese ki hame Id selector karni ho to # aage hashtag laga ke likhana hota hai wese hi class selector karne ke .lagana padta hai

// What does getElementsByClassName return? is it an HTMLCollection?
// let cl = document.getElementsByClassName ("color"); // array jaise dikhta hai magar array nahi hota hai
// console.log(cl);

// Use querySelectorAll to select all buttons with class ".buy-now".
// let buynow = document.querySelectorAll(".buy-now"); // NodeList kaha jata hai. array jaise dikhta hai magar array nahi hota hai
// console.log(buynow);

// T1: Select the heading of a page by ID and change its text to "Welcome to Sheryians".
// let heading = document.querySelector("#heading");
// heading.textContent = "welcome to Sheryians";

// Select all <li> elements and print their text using a loop.
// let lis = document.querySelectorAll("li");
// lis.forEach(function(val){
//    console.log(val.textContent);
// });
// dusra example
// let lis = document.querySelectorAll("li");
// for(let i = 0; i < lis.length; i++) {
//   console.log(lis[i].textContent);
// };

// When should you use textContent instead of innerText?
// textContent latest version hai or bahut use ki jata hai or ye bahut faster hota hai. or element node ke andar likha sub element node ko display ko css me none kiya hoto waha jab uase nikal karege irrespectiy hojayega use bhar nikal dega 
// innerText ye old version hai or kam use karte hai textContent ke mukable or ye slow hota hai or element node ke andar likha sub element node ko display ko css me none kiya hoto waha jab uase nikal karege respectiy hojayega use bhar nahi nikalega

// Select a paragraph and replace its content with: 
/* <b>Updated</b> by JavaScript*/

// let p = document.querySelector("p");
// p.innerHTML = "<b>Updated</b> by JavaScript";

// How do you get the scr of an image using JavaScript?
// let img = document.querySelector("img");
// console.log(img.src);
// dusra trika likhne ka
// let img = document.querySelector("img");
// console.log(img.getAttribute("src"));

// What does setAttribute() do?
// document.querySelector("img").setAttribute("src", "pexels-ahmed-adly-1270184.jpg");

// Add a title attribute to a div dynamically.
// let div = document.querySelector("div");
// div.setAttribute("title", "some info");

// Remove the disabled attribute from a button.
// let btn = document.querySelector("button");
// btn.removeAttribute("disabled");

// Create a new image element with a placeholder source and add it at the top of a div.
// let img = document.createElement("img");
// img.setAttribute("src", "WhatsApp Image .jpg");
// img.classList.add("placeholder");
// document.querySelector("div").prepend(img);

// Select the first item in a list and delete it from the DOM.
// let ul = document.querySelector("ul");
// let li = document.querySelector("li");
// ul.removeChild(li);

// Add a highlight class to every even item in a list.
// let li = document.querySelectorAll("ul li:nth-child(2n)");
// console.log(li);
// li.forEach(function(elem){
//    elem.classList.add("highlight");
// });

// Set the font size of all <p> element to 18px using .style 
// let p = document.querySelectorAll("p");
// p.forEach(function(elem){
//     elem.style.fontSize = "8px";
// });

// EventListener
// browser ke page par koi bhi harkat karo event trace ho jayega.
// kuch screen par ho aur aapko reaction dena ho to us waqt aapko event handle karna aana chahiye.
// event matlab hota hai koi action hua
// event listener ka matlab hai aapne koi action ka reaction diya.
// element.addEventListener("event type", function(){                       
// });
// example of addEventListener() is ka use ki jata hai EventListener lagane ke liye
// let h1 = document.querySelector("h1");
// h1.addEventListener("click", function(){
//    h1.style.color = "red";
// });
// example
// let p = document.querySelector("p");
// p.addEventListener("click", function(){
//     p.style.color = "green";
// });
// example of "event type" konsa double click karne par use kaise hota hai isprakar kiya jata hai
// let p = document.querySelector("p");
// p.addEventListener("dblclick", function(){
//     p.style.color = "yellow";
// });
// example of removeEventListener() is use ki jata hai EventListener hatane ke liye
// let p = document.querySelector("p");
// function dblclick() {
//   p.style.color = "yellow";
// }
// p.addEventListener("dblclick", dblclick);
// p.removeEventListener("dblclick", dblclick);

// example of "event type" me jab likha input ho tab is matlab koi element input karana hai hota hai isprakar kiya jata hai
// let input = document.querySelector("input");
// input.addEventListener("input", function () {
//   console.log("typed");
// });
// example ki jab ham input wo console likh ke dekh de abhi kya type hua hai or kitni bar type hua hai to is program use hota hai
// let input = document.querySelector("input");
// input.addEventListener("input", function (evt) {
//   console.log(evt.data);
// });   
// example ki jab ham input wo console likh ke dekh de abhi kya type hua hai agar backspace click kar null type oh raha hai to use bach ne ke liye ham is ka use karte hai or kitni bar bhi backspace click kare to console me kuch bhi type nahi hoga to is program ka use kiya jata hai
// let input = document.querySelector("input");
// input.addEventListener("input", function (dets) {
//   if(dets.data !== null){
//   console.log(dets.data);
//   }
// });  

// change event tab chalta hai jab aapka koi input select ya textarea mein koi change hojaaye
// let sel = document.querySelector("select");
// document.querySelector("#device");
// sel.addEventListener("change", function(dets){
//   device.textContent = `${dets.target.value} Device Selected`;
// });

// keydown 
// approach
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown", function(dets) {
//   if(dets.key === " "){
//     h1.textContent = "Space";
//   } else {
//     h1.textContent = dets.key;
//   }
// });

// example img path screen par kaise late hai hamne is me ek Method ka use kar hai click method iska kaam hota hai kisi chij ko bhina permission diye use dabadena iska kaam hai
// let btn = document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp");
// btn.addEventListener("click", function(){
//    fileinp.click();
// });
// fileinp.addEventListener("change", function(dets){
//   if(dets.target.files) { 
//   const file = dets.target.files[0]; 
//   if (file) {
//      btn.textContent = file.name;
//   }}
// });

// example of EventListener submit ko kaise lagaaye form me preventDefault Method ka us jab hota hai jab hame submit ko reload band karwan hai console me input print karwane ke liye is parkar us hota hai
// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// form.addEventListener("submit", function(dets) {
// dets.preventDefault();

// console.log(
//   inputs[0].value,
//   inputs[1].value,
//   inputs[2].value,
//   inputs[3].value
// );
// });

// example of EventListener submit ko kaise lagaaye form me preventDefault Method ka us jab hota hai jab hame submit ko reload band karwan hai 
// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");
// form.addEventListener("submit", function(dets) {
// dets.preventDefault();

// let card = document.createElement("div");
// card.classList.add("card");

// let profile = document.createElement("profile");
// profile.classList.add("profile");

// let img = document.createElement("img");
// img.setAttribute("src", inputs[0].value);

// let h3 = document.createElement("h3");
// h3.textContent = inputs[1].value;
// let h5 = document.createElement("h5");
// h5.textContent = inputs[2].value;
// let p = document.createElement("p");
// p.textContent = inputs[3].value;

// profile.appendChild(img);
// card.appendChild(profile);

// card.appendChild(h3);
// card.appendChild(h5);
// card.appendChild(p);

// main.appendChild(card);

// inputs.forEach(function(inp){
//   if(inp.type !== "submit"){
//    inp.value = "";
//   }
// })
// });

// Mouse Over Method or mouse move kuch create kar rege mouse over ka matlab hai mouse par div aayega
// let abcd = document.querySelector("#abcd");

// abcd.addEventListener("mouseover", function(){
// abcd.style.backgroundColor = "yellow";
// });

// abcd.addEventListener("mouseout", function(){
// abcd.style.backgroundColor = "red";
// });

// mouseover Method ka use kar hai or Mouse move ka upyog hai
// let abcd = document.querySelector("#abcd");

// window.addEventListener("mouseover", function(dets // event object hota hai){
// abcd.style.top = dets.clientY + "px";
// abcd.style.left = dets.clientX + "px";
// });

// example Eventbubbling kya hai jaha bhi event ka pattern niche se upar taraf aayega wo event bubbling hota hai. Event bubbling ka matlab jispe event aayega agar uspar listener nahi hua to humaara event uske parent par listener dhundhega aur aisa krte krte upar ki taraf move karega
// let nav = document.querySelector("#nav").addEventListener("click", function(){
// alert("clicked");
// });

// example Eventbubbling kya hai jaha bhi event ka pattern niche se upar taraf aayega wo event bubbling hota hai . text par click kar to text upar line aajaye to iska upyog karte hai 
// let ul = document.querySelector("ul");
// ul.addEventListener("click", function (dets) {
//   dets.target.style.textDecoration = "line-through";
// })

// Event delegation ka Delegated event handler on todo list jaisa udharan hai. example Eventbubbling kya hai jaha bhi event ka pattern niche se upar taraf aayega wo event bubbling hota hai. agar css me text-decoration: line-through; diya hoto iska upyog ki jata haitext par click kar to text upar line hata aajaye to iska upyog karte hai
// let ul = document.querySelector("ul");
// ul.addEventListener("click", function (dets) {
//  dets.target.classList.add("li");
// })
// example toggle lagane ishi me dekho
// let ul = document.querySelector("ul");
// ul.addEventListener("click", function (dets) {
//  dets.target.classList.toggle("li");
// })

// Event bubblinng ka matlab ap kisi bhi Event ko chalaoge to apka listener chalega to iska kehna ki ap kisi bhi event ka listener chalaoge to uska listener jump karke apne parent ke  listener par chale jayega or fir uska bhi aagar listener hoga to wo use bhi chala  dega us ke baad bhi parent ke listener hoga to use bhi chala  dega jaha listener nahi hoga to use nahi chalega or aage ka listener chala dega jaha tak uska parent hai wo tak wo check karega or wo listener nahi hai to ruk jayega.    
// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//   console.log("button clicked");
// });

// c.addEventListener("click", function () {
//   console.log("c clicked");
// });

// b.addEventListener("click", function () {
//   console.log("b clicked");
// });

// a.addEventListener("click", function () {
//   console.log("a clicked");
// });

// Event capturing kya hai jaha bhi event ka pattern niche se upar ki jaga nahi upar se niche ki taraf aayega to use event capturing kehte hai.
// jab bhi aap click krte ho ya koi bhi event raise karte ho to aapka jo event flow do phases mein chalta hai:
 
// phase 1: event top level element se neeche ki taraf aayega.
// phase 2: event raised element se parent ki taraf jaayega.

// aur pahle phase 1 hota hai

// humesha phase 1 hi pahle hota hai par vo by default off rahti hai, agar hum usey on kar usey on kar dein to pahle phase 1 ka answer milega. 

// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//   console.log("button clicked");
// });

// c.addEventListener("click", function () {
//   console.log("c clicked");
// }, true);

// b.addEventListener("click", function () {
//   console.log("b clicked");
// });

// a.addEventListener("click", function () {
//   console.log("a clicked");
// }, true);

// Event delegation example of Live character counter
// let inp = document.querySelector("input");
// let span = document.querySelector("span");
// inp.addEventListener("input", function(){
//  let left = 20 - inp.value.length;
//  span.textContent = left;

//  if (left < 0) {
//   span.style.color = "red";
//  } else {
//   span.style.color = "black";
//  }
// });

// Inline and JS-based validation or Showing error messages conditionally
// let nm = document.querySelector("#name");
// let form = document.querySelector("form");
// form.addEventListener("submit", function(dets){
// dets.preventDefault();

// if(nm.value.length <= 2){
//   document.querySelector("#hide").style.display = "initial";
// }
// else{
//   document.querySelector("#hide").style.display = "none";
// }
// });

// Pattern attribute like this example pattern="[a-z]{3,8}" ise html ke body tag ke andar input tag me attribute me ye likho 
// let nm = document.querySelector("#name");
// let form = document.querySelector("form");
// form.addEventListener("submit", function(dets){
// dets.preventDefault();

// if(nm.value.length <= 2){
//   document.querySelector("#hide").style.display = "initial";
// }
// else{
//   document.querySelector("#hide").style.display = "none";
// }
// });

// Custom regex 
// let nm = document.querySelector("#name");
// let form = document.querySelector("form");
// form.addEventListener("submit", function(dets){
//   dets.preventDefault();

//   const regex = /^[a-zA-Z0-9_]{3,20}$/;
//   let ans = regex.test("aa_a");
//   console.log(ans);
// });

// setTimeout 5 second console me aayega
// setTimeout(function(){
//   console.log("hello");
// }, 5000)

// clearTimeout() ka us time hatane matlab 3 second baad kuch nahi aayega ke liye kiya jata hai
// let tm = setTimeout(function(){
//    console.log("hey");
//  }, 3000);

//  clearTimeout(tm);
// setInterval har 5 second console par aaye ga 
// setInterval(function(){
//   console.log("hello");
// }, 5000)

// clearInterval() jab likho ge to clear hojayega or fir console kuch nahi aayega
// let tm = setInterval(function(){
//    console.log("hey");
//  }, 3000);

//  clearInterval(tm);

// example 
// let count = 10;
// let interval = setInterval(function(){
//   if(count >= 0){
//   console.log(count);
//   count--;
//   }
//   else clearInterval(interval);
// }, 1000);

// example of downloading bar me uski jata hai 
// let count = 0;
// let seconds = 10;
// let progress = document.querySelector(".progress-bar");
// let percent = document.querySelector("#progress-bar-percent");

// setInterval(function(){
//   if(count<=99){
//   count++;
//   progress.style.width = `${count}%`;
//   percent.textContent = `${count}%`;
// }
// }, seconds * 1000 / 100); // ye bhi likh sakte hai 10000 / 100 or 10 * 1000 / 100

// local storage kya hota hai -> aapke browser band hone par bhi delete nahi hoge 

// sessions storage kya hota hai -> ye aapka data temporily store karta hai matlab ki tab band hua aur data gaya 

// cookies -> ye bhi data store karta hai and aapka data browser ke cookies naam ki property mein save hota hai and ye cookie concept kam data ya light data ke liye hota hai

// local storage istmal kya hai
// store kaise kare - setItem
// data fetch kaise kare - getItem
// data hataye kaise kare - removeItem
// data update kaise kare - 

// example setItem ke andar pahli chij kya hoti hai paheli chij me ham store karwate hai kya jo chij ham save karwa raha hai wo chij ka name kya hoga or dusri chij me ham store karwate hai kya save karwana data value use likh te hai
// localStorage.setItem("name", "khushal");

// example getItem
// let val = localStorage.getItem("name");

// example removeItem
// localStorage.removeItem("name");

// example update karne katrik setItem ka ek kaam nahi hota uske or kaam hote hai pahel kaam hai value ko add karne local storage me or dusra kaam hai local storage me store ki data ko over right karna matlab hai ki data add karne baad dusra data add karege to wo add hoga magar ushi pahle data me
// localStorage.setItem("name", "kb");
// localStorage.setItem("name", "khushalbiswas");
// example clear to ye localStorage ko clear karne me kaam ata hai localStorage ke andar jo bhi kuch pehle ka hai use hatane ke kaam ata hai or iska prayog kya jata hai
// localStorage.clear();

// sessionsStorage ka uses
// store kaise kare - setItem
// data fetch kaise kare - getItem
// data hataye kaise kare - removeItem
// data update kaise kare - 

// example setItem
// sessionStorage.setItem("name", "kb");

// example getItem
// sessionStorage.getItem("name");

// example removeItem
// let val = sessionStorage.removeItem();

// example update karne katrik setItem ka ek kaam nahi hota uske or kaam hote hai pahel kaam hai value ko add karne session storage me or dusra kaam hai session storage me store ki data ko over right karna matlab hai ki data add karne baad dusra data add karege to wo add hoga magar ushi pahle data me
// sessionStorage.setItem("name", "kb");
// sessionStorage.setItem("name", "khushalbiswas");

// example clear to ye sessionStorage ko clear karne me kaam ata hai sessionStorage ke andar jo bhi kuch pehle ka hai use hatane ke kaam ata hai or iska prayog kya jata hai
// sessionStorage.clear();

// Cookies
// browser mein chhota data store karne ke liye cookies ka istemaal hota hai
// Cookies ~4kb
// localStorage sessionStorage - ~5Mb
// cookies mein jo bhi data store karoge wo data page reload par automatically server par jaayrga
// example of cookies istmaal kya hai 
// document.cookie = "email=harsh@test.com";
// document.cookie = "age=26";
// document.cookie // cookie check karne ka trik

// problem local storage ke data me ham array value store nahi kara shakte hai 
// example
// localStorage.setItem("friends", ["akash", "sumit", "amit"]);
 
// problem local storage ke data me ham object value store nahi kara shakte hai 
// localStorage.setItem("friends", {one: "akash", two: "sumit"});

// JSON ka ham method use karege is problem me JSON.stringify() ka istmaal ki jata hai 
//  localStorage.setItem("friends", JSON.stringify(["akash", "sumit", "amit"]));
// console.log(JSON.parse(`["akash", "sumit", "amit"]`)); // console me dekh ise javascript file mat itna likh ne ke baad 

// dusra trik
// let fr = JSON.parse(localStorage.getItem("friends"));
// console.log(fr);

// Practice project Theme Preference
// function setDarkOrLight() {
//   if(window.matchMedia("(prefers-color-scheme: dark)").matches){
// document.body.classList.add("dark");
// document.body.classList.remove("light");
// }
// else {
// document.body.classList.add("light");
// document.body.classList.remove("dark");
// }
// }
// setDarkOrLight();

// if(localStorage.getItem("theme")){
//   document.body.classList.add(localStorage.getItem("theme"));
// }
// else {
//   setDarkOrLight();
// }

// window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change" ,function (){
//   if(!localStorage.getItem("theme")){
//     setDarkOrLight();
//   }
// });


// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//   if(document.body.classList.contains("dark")){
//     document.body.classList.remove("dark");
//     document.body.classList.add("light");
  
//     localStorage.setItem("theme", "light");
//   }
//   else {
//      document.body.classList.remove("light");
//     document.body.classList.add("dark");

//     localStorage.setItem("theme", "dark");

//   }
// });

// practice project of Real time search filter

// let user = [
// {
//   name: "amisha rathore",
//   pic: "pexels-ahmed-adly-1270184.jpg",
//   bio: "Lost in thoughts, found in silence."
// },
// {
//   name: "amisha singh",
//   pic: "pexels-sebastiaan-stam-1097456.jpg",
//   bio: "Quiet souls often speak the loundest."
// },
// {
//   name: "kiara mehta",
//   pic: "wallpaperflare.com_wallpaper (2).jpg",
//   bio: "Not for everyone, and that's the beauty."
// },
// {
//   name: "isha oberoi",
//   pic: "wallpaperflare.com_wallpaper (16).jpg",
//   bio: "A storm disguised as calm."
// },
// {
//   name: "Qjin Oklawa",
//   pic: "wallpaperflare.com_wallpaper (12).jpg",
//   bio: "silent chaos in a loud world, not for everyone."
// },
// ];

// function showUsers(arr){
// arr.forEach(function(user) {
//   const card = document.createElement("div");

//   const img = document.createElement("img");
//   img.src = user.pic;
//   img.classList.add("bg-img");

//   const blurredLayer = document.createElement("div");
//   //blurredLayer.style.backgroundImage = `url(${user.pic})`;
//   blurredLayer.classList.add("blurred-layer");

//   const content = document.createElement("div");
//   content.classList.add("content");

//   const heading = document.createElement("h3");
//   //heading.textContent = user.name;

//   const para = document.createElement("p");
//   //para.textContent = user.bio;

//   content.appendChild(heading);
//   content.appendChild(para);

//   card.appendChild(img);
//   card.appendChild(blurredLayer);
//   card.appendChild(content);

//   document.querySelector(".cards").appendChild(card);
// });
// };

// showUsers(user);

// let inp = document.querySelector(".inp");
// inp.addEventListener("input", function(){
// let newUsers = users.filter((user) => {
//   return user.name.startWith(inp.value);
// });

// document.querySelector(".cards").innerHTML = "";
//  showUsers(newUsers);
// });

// saare users show karaana
// filter karna har baar input karne pe
// show karna filtered users