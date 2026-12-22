//The major use of arrow functions is to write functions in a shorter and cleaner way, especially when passing functions as callbacks.\
function add(a, b) {
    return a + b;
}
//OR
const add = (a, b) => {
    return a + b;
};
console.log(add(5,10));

//PASSING FUNCTION AS CALLBACK WITHOUT ARROW FUNCTION
function registerUser(callback) {
    console.log("Registering user...");

    callback();
}

function sendEmail() {
    console.log("Welcome email sent!");
}

registerUser(function() {
    sendEmail();
});
//output-Registering user...
    //Welcome email sent!

    //PASSING FUNCTION AS CALLBACK WITH ARROW FUNCTION
function registerUser(callback) {
    console.log("Registering user...");

    callback();
}

function sendEmail() {
    console.log("Welcome email sent!");
}

registerUser(() => {//line 1  in c++ its like add(5,10)
    sendEmail();//line 2
});//line 3


// when we write line 1,2,3 You're indirectly arranging for sendEmail() to execute through the callback.
//output-Registering user...
    //Welcome email sent!

// Understand the execution
// 1. registerUser() is called.
// 2. An anonymous function is passed as its argument.
// 3. That function is stored in the callback parameter.
// 4. callback() executes the passed function.
// 5. The passed function calls sendEmail().

// Just remember these three forms:

// No parameters:
// () => {
//     console.log("Hello");
// }


// One parameter:
// (name) => {
//     console.log(name);
// }


// Two parameters:
// (a, b) => {
//     return a + b;
// }