//Callback Hell
// Before understanding callback hell, remember:

// A callback function is a function passed as an argument to another function and executed inside it.

// Callback hell occurs when we have multiple nested callbacks, making the code difficult to read, understand and maintain.

function registerUser(callback) {
    setTimeout(() => {
        console.log("User registered");
        callback();
    }, 1000);
}

function sendEmail(callback) {
    setTimeout(() => {
        console.log("Email sent");
        callback();
    }, 1000);
}

function createProfile(callback) {
    setTimeout(() => {
        console.log("Profile created");
        callback();
    }, 1000);
}

registerUser(() => {
    sendEmail(() => {
        createProfile(() => {
            console.log("Process completed");
        });
    });
});

// // User registered
// Email sent
// Profile created
// Process completed

// 1. registerUser() gets called with an arrow function as its callback.
// 2. Its setTimeout is scheduled for 1 second.
// 3. After 1 second, it prints User registered and executes callback().
// 4. That callback calls sendEmail().
// 5. sendEmail() schedules its own setTimeout.
// 6. After another second, it prints Email sent and executes its callback.
// 7. That callback calls createProfile().
// 8. After another second, it prints Profile created and executes its callback.
// 9. Finally, Process completed gets printed.