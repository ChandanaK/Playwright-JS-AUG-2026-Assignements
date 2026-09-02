/*Task 1: Function Declaration
Create a function named `userProfile` that takes a `name` as a parameter and logs “Hello,
<name>!" to the console. */

function userProfile(name) {
    console.log("Hello,"+name+"!");
    
    
}userProfile("Chandana K")

//Task 2: Arrow Function
// Create an arrow function named `double` that takes a number as a parameter and returns
// double its value

const double = (number) => number * 2;

console.log("The doubled number is " + double(2));

/*Task 3: Anonymous Function
Use an anonymous function with `setTimeout` to log `"This message is delayed by 2 seconds"`
after 2 seconds */

// ...existing code...

setTimeout(function () {
    console.log("This message is delayed by 2 seconds");
}, 2000);

//Task 4: Callback Function 
// ...existing code...

// Task 4: Callback Function
function getUserData(callback) {
    setTimeout(function () {
        callback("Call Back Function");
    }, 3000);
}

getUserData(function (message) {
    console.log(message);
});
