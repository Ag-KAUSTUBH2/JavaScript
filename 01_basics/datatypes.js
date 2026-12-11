//JS is a dynamical programming language as we don't specify about
// datatypes when declaring something e.g. const score = true;

//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123') //usage of symbols
const anotherId = Symbol('123')

console.log(id === anotherId); //false as symbol are unique, including
// return type

// const bigNumber = 3456543576654356754n
// n in the last converts the integer into BigInt


// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];

// object are always in curly braces
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// console.log(typeof null); // 'object' can see in this given link

// https://262.ecma-international.org/5.1/#sec-11.4.3