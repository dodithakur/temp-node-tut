//1 Basic Promise -resolve and reject
const checkAge = new Promise((resolve, reject) => {

    let age = 20;

    if (age >= 18) {
        resolve("Eligible");
    }
    else {
        reject("Not eligible");
    }

});

checkAge
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
    
// Understand- resolve() fulfils the Promise.
// - reject() rejects the Promise.
// - .then() handles success.
// - .catch() handles failure.
//2 Promise with setTimeout
const task = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Task completed!");
    }, 2000);

});

task.then((result) => {
    console.log(result);
});

console.log("Waiting...");
// OUTPUT-
// Waiting...
// Task completed!

// Why?
// 1. Promise is created.
// 2. setTimeout schedules the callback.
// 3. "Waiting..." prints immediately.
// 4. After approximately 2 seconds, resolve() executes.
// 5. .then() prints the result.

//3 Returning a Promise from a function
function checkAge() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Age verified!");
        }, 2000);
    });
}

checkAge()
    .then(result => console.log(result))
    .catch(error => console.log(error));

console.log("Checking...");

//OUTPUT-Checking...
//       Age verified!

// Execution sequence:
// 1. checkAge() is called.
// 2. A Promise is returned in the pending state.
// 3. setTimeout schedules resolve() after 2 seconds.
// 4. .then() and .catch() are attached to the Promise.
// 5. console.log("Checking...") executes immediately.
// 6. After 2 seconds, resolve("Age verified!") executes.
// 7. The Promise becomes fulfilled, so .then() executes.
// Important: .catch() doesn't execute here because the Promise was fulfilled, not rejected.

// If reject() were called instead, .catch() would execute.

// 5.ERROR HANDLING IN PROMISE CHAINING
function registerUser() {
    return Promise.resolve("User registered");
}

function sendEmail() {
    return Promise.reject("Email failed");
}

function createProfile() {
    return Promise.resolve("Profile created");
}

registerUser()
    .then((result) => {
        console.log(result);
        return sendEmail();
    })
    .then((result) => {
        console.log(result);
        return createProfile();
    })
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });

//     Output:
// User registered
// Email failed


// Why?
// 1. Registration succeeds.
// 2. Sending the email fails.
// 3. The next .then() is skipped.
// 4. .catch() handles the rejection.
// Notice that createProfile() never executes.

// 6.Promises.all()
// Suppose you need to fetch three independent things:
// - User details.
// - User orders.
// - User notifications.
// You don't need to wait for each operation sequentially.

// You can use Promise.all().
const user = Promise.resolve("User details");
const orders = Promise.resolve("User orders");
const notifications = Promise.resolve("Notifications");

Promise.all([user, orders, notifications])
    .then((results) => {
        console.log(results);
    })
    .catch((error) => {
        console.log(error);
    });


// Output:
// [
//     "User details",
//     "User orders",
//     "Notifications"
// ]


// Important:
// - All three Promises run independently.
// - Promise.all() fulfils when all fulfil.
// - If even one rejects, Promise.all() rejects.
// This is useful when multiple independent API or database operations need to complete before sending a response.

//
// 10. Actual Node.js example – Reading a file using Promises
// Important for Node.js
// Node.js provides Promise-based versions of many built-in APIs.

// For example, reading files:
const fs = require("fs/promises");

fs.readFile("data.txt", "utf8")
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });


// Here:
// - fs.readFile() returns a Promise.
// - .then() receives the file contents.
// - .catch() handles errors, such as the file not existing.
// Notice that we didn't create a Promise ourselves using new Promise().

// Node.js already provides a function that returns one!

// This is particularly important when working with databases, file systems and APIs.
