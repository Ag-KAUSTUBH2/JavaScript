//var c = 300 //can't define scope thats why not used in JS
let a = 300
if (true) {

    let a = 10
    const b = 20

    // console.log("INNER: ", a);
}

// console.log(a);
// console.log(b);
// console.log(c);

//FUNCTION
function one(){
    const username = "mridul"

    function two(){
        const website = "youtube"
        // console.log(username); //acting as global scope inside function one
    }
    // console.log(website); //out of the scope of function two

     two()

}

one()

//IF-ELSE
if (true) {
    const username = "mridul"
    if (username === "mridul") {
        const website = " portfolio"
        console.log(username + website); //username is out of the scope.
    }
    // console.log(website); //declared inside above scope
}

// console.log(username); //out of the scope of if statement

//MORE SCOPES IN FUNCTION
// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}

addTwo(5)
const addTwo = function(num){
    return num + 2
}