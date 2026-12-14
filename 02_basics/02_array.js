// more about arrays

const marvel_hero = ['IronMan','Cap America', 'Thor', 'Hulk'];
const dc_hero = ['Batman', 'SuperMan', 'AquaMan', 'Flash'];

// marvel_hero.push(dc_hero); //array inside array
// console.log(marvel_hero[4][1]); //accessing superman

const newTeam = dc_hero.concat(marvel_hero);
// console.log(newTeam);

const all_new_heros = [...marvel_hero, ...dc_hero]; //spread method 
//drop a glass = spread, mean all elements spread and returns new array
// console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5, [5, 8, 3, 7]]]];

const real_another_array = another_array.flat(Infinity); //puri array khol deti hai
console.log(real_another_array);

console.log(Array.isArray("Kaustubh"))
console.log(Array.from("Kaustubh"))
console.log(Array.from({name: "Kaustubh"})) // interesting

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); //converts a new array from
// different values..