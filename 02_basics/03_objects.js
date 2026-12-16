//Singleton
// Object.create


// object literals

const MySym = Symbol("key1");

const JSuser = {
    name: "Kaustubh",
    "full name": "Kaustubh Agrawal",
    [MySym]: "Mykey1",
    age: 20,
    location: "Ghaziabad",
    email: "kaustubh123@mail.in",
    isLoggedIn: false,
    lastLoginDay: ["Mon"]
}

// console.log(JSuser.email); //ye tareeka har jagah nhi chalta access karne ke 
//liye
//e.g
// console.log(JSuser.full name); // This is giving error and will be
// accessed by the method given below..

// console.log(JSuser["age"]); //should be accessed in string

// console.log(JSuser[MySym]); 
// console.log(JSuser); //shows all the element with the symbol key..

JSuser.isLoggedIn = true;
// Object.freeze(JSuser); //freezes JSuser and can't be edited after this statement
JSuser.isLoggedIn = false; //This value will not be changed..

// console.log(JSuser);

JSuser.greeting = function(){
    console.log(`Hello ${JSuser["full name"]}`);
}
console.log(JSuser.greeting); //[Function (anonymous)]
console.log(JSuser.greeting());//Hello Kaustubh Agrawal (undefined)