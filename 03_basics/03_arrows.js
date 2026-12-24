const user = {
    username: "mridul",
    price: 999,

    welcomeMessage: function() {
        // console.log(`${this.username} , welcome to website`);
        console.log(this);
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "mridul"
//     console.log(this.username); //undefined
// }

// chai()


//ARROW Function

// const chai =  () => {
//     let username = "mridul"
//     console.log(this);
// }

// chai();

//Explicit return
// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

//Implicit Return
// const addTwo = (num1, num2) =>  num1 + num2

//Object returning in implicit return method
const addTwo = (num1, num2) => ({username: "hitesh"})
console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]
// myArray.forEach()