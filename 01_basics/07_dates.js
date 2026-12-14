//Date is a object
let todayDate = new Date()

console.log(todayDate.toString()); //Mon Dec 14 2026 04:31:34 GMT+0000 (Coordinated Universal Time)

console.log(todayDate.toISOString()); //2026-12-14T04:31:34.961Z
console.log(todayDate.toDateString()); //Mon Dec 14 2026
console.log(todayDate.toLocaleString()); //12/14/2026, 4:31:34 AM

let myCurrentDate = Date.now()

console.log(myCurrentDate);
console.log(todayDate.getTime());

// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time ` // mainly used interpolation

newDate.toLocaleString('default', {
    weekday: "long",
    
})
//ToLocaleString ko apne hisaab se customise bhi kiya ja sakta hai
