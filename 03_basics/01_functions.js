function sayMyName(){
    console.log("M");
    console.log("R");
    console.log("I");
    console.log("D");
    console.log("U");
    console.log("L");
}

// sayMyName()

// function addTwoNumbers(num1, num2){

//     console.log(num1 + num2);
// }

function addTwoNumbers(num1, num2){

    // let result = num1 + num2
    // return result
    return num1 + num2
}

const result = addTwoNumbers(3, 5)

// console.log("Result: ", result);

function loginUserMessage(username = "sam"){ //if no parameter then sam executes
    if(!username){
        console.log("PLease enter a username");
        return
    }
    return `${username} just logged in`
}

//REST and SPREAD operator (...)
function CalculateCartPrice(...num1){ //used REST operator here not spread
    return num1;
}

console.log(CalculateCartPrice(200,400,500,600,800));
// binds the values in an array => [ 200, 400, 500, 600, 800 ]

//passing object in function
const user = {
    username: "aviral",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

// handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

//Passing Array in function
const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000]));