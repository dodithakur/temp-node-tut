//Promises - usually used with async await .
//Promises provide a cleaner way to manage  asynchronous operations.
//async await
//consume/use promises
//Pending , Rejected, Fulfilled
//Syntax
const myPromise = new Promise((resolve, reject) => {

    // Perform an operation here

});

//SETTING UP A PROMISE BASED ON A  CONDITION
const value=2;

const promise=new Promise((resolve,reject)=>{
    const random=Math.floor(Math.random()*3);
    if(random==value){
        resolve('you guessed correctly');
    }
    else {
        reject('wrong number');
    }

})
console.log(promise.value);

promise.then((data)=>console.log(data)).catch((err) =>  console.log(err))