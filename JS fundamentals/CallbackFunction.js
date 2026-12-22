//A callback function is a function where we pass in an argument and execute it later
function makeUppercase(value){
    console.log(value.toUpperCase());// converts the string to upper case 
}
makeUppercase('peter');
// array method, setTimeout , event listeners etc

function reverseString(value){
    console.log(value.split('').reverse().join(''))
}
function handleName(name,cb){ // cb is callback
    const fullName=`${name} smith`
    cb(fullName) // fullname is passed to makeUppercase //USING CALLBACK FuNCTION
}

handleName('peter',makeUppercase);// dont do here makeUppercase() its error
handleName('peter',reverseString);

handleName('susan',function(value){ // OR handleName('susan',(value)=>console.log(value))
    console.log(value);
})

// Main 
function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Swapnil", sayBye); // Output are Hello Swapnil 
                          //              Goodbye

//Passing Arguments to a callback
function handleName(name, callback) {
    callback(name);
}

function makeUppercase(value) {
    console.log(value.toUpperCase());
}

handleName("susan", makeUppercase);