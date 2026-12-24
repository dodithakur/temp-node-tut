// started operating system process
console.log('first')
setTimeout(() => {
  console.log('second')
}, 0)
console.log('third')
// completed and exited operating system process

//set timeout is asynchronous so the code inside it 
// is offloaded and only when we are done with our 
//immediate code(no matter even for 0 second)we invoke the callback

//first
//third
//second