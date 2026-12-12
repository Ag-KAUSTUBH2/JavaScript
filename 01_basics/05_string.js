// console.log("Kaustubh" + " hi!!")

const name = "Kaustubh"
let repoCount = 2

// console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// ${} this is called string interpolation, inside the brackets variable name
// comes

const gameName = new String('Kaustubh')

// console.log(gameName[0]);
// console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());


const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 5)
console.log(anotherString);

// const newStringOne = "   hitesh    "
// console.log(newStringOne);
// console.log(newStringOne.trim());

// const url = "https://hitesh.com/hitesh%20choudhary"

// console.log(url.replace('%20', '-'))

// console.log(url.includes('sundar'))

// console.log(gameName.split('-'));