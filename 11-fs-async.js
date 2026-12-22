//callback is like addEventListener function

// Example: Node.js

// readFile('file.txt', function(err, data) {
//     console.log(data);
// });


// Here, the callback executes when the file-reading operation finishes.

// Remember:

// An event listener is one example of using a callback function. But callbacks are also used in many other situations, not just event listeners.

// readFilesync helps to read files

console.log('start')
const {readFile,writeFile}=require('fs')//destructuring
//or const fs=require('fs')
//fs.read(readFileSync)

readFile('./content/first.txt', 'utf8',(err,result) => {
    if(err){
        console.log(err)
        return 
    }
    const first=result;
    readFile('./content/second.txt','utf8',(err,result)=>{
         if(err){
        console.log(err)
        return 
    }
    const second=result;
    writeFile('./content/result-async.txt',`Here is the result : ${first},${second}`,(err,result)=>{
         if(err){
            console.log(err);return;
         }
       console.log('done with this task')
    })
})
})
console.log('starting next task')
// Remember this:

// readFileSync() = Wait until reading finishes.

// readFile() = Continue doing other work; execute the callback when reading finishes.