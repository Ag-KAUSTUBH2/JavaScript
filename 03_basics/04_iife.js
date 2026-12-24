//Immediately Invoked Function Expressions (IIFE)
// it is used to protect from pollution of a particular function from the global
//scope.

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();
// ';' is important to end a iife if there is more than 1 iffe

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('mridul')