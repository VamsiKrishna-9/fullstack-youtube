// console.log('hello');
// console.log('Java Script');
//window.alert('Hi Everyone');
//window.alert('This Is Vamsi');

// const res = require("express/lib/response");

//document.getElementById('h1').textContent = 'Hello';
//document.getElementById('p'). textContent = 'Vamsi';

// let x;
// x = 9;
// console.log(x);


// let str = 'Vamsi Krishna ';
// console.log(`My name is ${str}`)

// let sale = true;
// console.log(`my house is available for rent ${sale}`);


// let name = 'Vamsi Krishna Vadlamudi'
// let belong = 'Data Science'
// let sem = 8
// let studing = true

// document.getElementById('p1'). textContent = `My name is ${name}`;
// document.getElementById('p2'). textContent = `Belongs to ${belong} branch`;
// document.getElementById('p3'). textContent = `Currently studing in ${sem} semester`;
// document.getElementById('p4'). textContent = `he is a student ${studing}`


// type conversion in Java Script
// let age = window.prompt("how old are you");
// age = Number(age);
// age += 1;
// console.log(age, typeof age);

// let x = 99;
// let y = 'vamsi';
// let z = 'krishna';
// x = String('99')
// y = Number(99)
// z = Boolean('99')

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

// const in java script
// const PI = 3.14;
// let radius;
// let circumfrence;

// document.getElementById('mysubmit').onclick = function(){
//     radius = document.getElementById('mytext').value ;
//     radius = Number(radius);
//     circumfrence = 2 * PI * radius
//     document.getElementById('myh3').textContent = circumfrence;
// }

// Math module in Java Script
// let p = 5;
// let q = 10.09;
// let r=Math.floor(q);
// console.log(r)

// const mytext = document.getElementById('mytext');
// const mysubmit = document.getElementById('mysubmit');
// const resultelement = document.getElementById('resultelement');
// let age;
// mysubmit.onclick = function(){
//     age = mytext.value ;
//     age = Number(age);
//     licence = true;
//     if(age>18){
//         // console.log('eligible for voting');
//         resultelement.textContent = 'do you have licence';
//     }
//     else if(licence & age >18){
//         resultelement.textContent = 'eligible for driving';
//     }
//     else{
//         console.log('not eligible for voting');
//         resultelement.textContent = 'your not eligible for driving';
//     }
// }
// let marks = 80;
// let result;
// switch(true){
//     case marks >= 90:
//         result = "a";
//         break;
//     case marks >= 80:
//         result = 'A';
//         break;
    
// }
// console.log(result);
// let day = 1;
// let result;
// switch(day){
//     case 1:
//         console.log('monday');
//         break;
//     case 2:
//         console.log('tuesday');
//         break;
// }
// let name = window.prompt('enter user name');
// name = name.trim().charAt(0).toUpperCase()
// console.log(name);

// while loop
// let login = true;
// let username;
// let password;
// while(!login){
//     username = window.prompt(`enter username`);
//     password = window.prompt(`enter password`);

//     if (username === 'myusername' && password === 'mypassword'){
//         login = true;
//         console.log('you are login successful');
//     }
//     else{
//         console.log('your credientals are invalid');
//     }
// }
// for(i = 0; i <= 10; i++){
//     if (i == 3){
//         continue;
//     }
//     else if (i == 7){
//         break;
//     }
//     else{
//         console.log(i);
//     }
// }
// callback functions in JavaScript.
// function start(){
//     console.log('Hello!');
//     callback();
// }
// start(end());

// function end(){
//     console.log('End Task!.')
// }
// function sum(callback, x, y){
//     let result = x + y;
//     callback(result);
// }
// function displayresult(result){
//     console.log(result);
// }
// sum(webpage, 5, 4);
// function webpage(result){
//     document.getElementById('myh2').textContent = result;
// } 
// Arrow functions in JavaScript
// const numbers = [1,2,3,4,5]
// const squares = numbers.map((Element) => Math.pow(Element,2));
// const evennum = numbers.filter((ele) => ele % 2 === 0);
// console.log(evennum)
// Object sin JavaScrit
const person1 = {
    name:'vamsi krishna',
    age:23,
    employeed: false,
    sayhello : function(){console.log(`Hey I'm ${this.name}`)}
}

const person2 = {
    name:'ajay',
    age:22,
    employeed: true,
    sayhello:() => (console.log('hey I am ajay'))
}

console.log(person1.name);
console.log(person1.employeed);
console.log(person1.sayhello());

console.log(person2.name);
console.log(person2.employeed);
person2.sayhello();