//arrays 

const numbers = [1, 2, 3, 4, 5]

// console.log(numbers);
// console.log(numbers[3]);


//array methods

// numbers.push(6);
// numbers.push(7);
// numbers.pop(); //pops only the last element like stack
// console.log(numbers);

numbers.unshift(0); //adds the argument in the start of the array
// console.log(numbers);
// console.log(numbers.length);

numbers.shift(); // Removes the first element and returns it
// returns undefined when empty
// console.log(numbers);

// console.log(numbers.includes(9)); //boolean type output
// console.log(numbers.indexOf(5));

const num = numbers.join(); //changes the array into string
// console.log(typeof num);

//slice and splice

console.log("A ", numbers);

const num1 = numbers.slice(1,3); //Doesn't changes the original array
console.log("B ", numbers); //[1,2,3,4,5]
console.log(num1); //[2,3]

const num2 = numbers.splice(1,3); // changes the original array
console.log("C ", numbers); //[1,5]
console.log(num2); //[2,3,4]