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

console.log(regularUser.fullname.userfullname.firstname); // kabhi kabhi
// regularUser.fullname?.userfullname.lastname karke bhi syntax mil sakta hai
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

console.log(obj3);