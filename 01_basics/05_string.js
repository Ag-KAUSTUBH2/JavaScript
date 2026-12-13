// console.log("Kaustubh" + " hi!!")

const name = "Kaustubh"
let repoCount = 2

// console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// ${} this is called string interpolation, inside the brackets variable name
// comes

const gameName = new String('Kaustubh')

console.log(gameName[0]);
console.log(gameName.__proto__); //shows object


console.log(gameName.length);
console.log(gameName.toUpperCase());


const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 5)
console.log(anotherString);

const newStringOne = "   kaustubh    "
console.log(newStringOne);
console.log(newStringOne.trim()); //trimstart(), trimend() aare also there

const url = "https://mridul.com/mridul%20agr."

console.log(url.replace('%20', '-'))

console.log(url.includes('agr'))

console.log(gameName.split(''));
//converting STRING into ARRAY based on a seperator e.g " ", "-",etc

console.log(`Hey, this is it about strings, ${gameName} is my name`);
