// const tinderUser = new Object() //singelton object

const tinderUser = {}; // Non-singelton object

tinderUser.id = "123abc"
tinderUser.name = "Samay"
tinderUser.isLoggedIn = true;

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "mridul",
            lastname: "pandey"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);
// kabhi kabhi
// [regularUser.fullname?.userfullname.lastname] karke bhi syntax mil sakta hai
// yahan pr '?' ka use kiya hai mtb execute only if the term is present in it

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 }; //obj3 = { obj1: { '1': 'a', '2': 'b' },
//  obj2: { '3': 'a', '4': 'b' } }

// const obj3 = Object.assign({}, obj1, obj2, obj4);
//obj3 = { '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a', '6': 'b' }

const obj3 = {...obj1, ...obj2, ...obj4} //spread technique
// obj3 = { '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a', '6': 'b' }

// console.log(obj3);


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

// users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); //is Array
// console.log(Object.values(tinderUser));// is Array
// console.log(Object.entries(tinderUser));// Array inside arrays

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); //used to check if
// the object has this key or not..

// Object de-structure
const school = {
    name: "Kaustubh",
    designation: "Student",
    Field: "Computer Science"
}

//1st method to access: school.Field

//2nd method: 
const {designation: desgn} = school

console.log(desgn); //Student

//json - javascript object notation file..
// {
//     "name": "Mridul",
//     "Work": "Learns JS"
// }

//JSON can be obtained in array form also
//  [
//      { },
//      { },
//      { }
//  ]

//randomuser.me is a commonly used api used..