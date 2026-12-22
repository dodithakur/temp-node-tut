// readFilesync helps to read files
const {readFileSync,writeFileSync}=require('fs')//destructuring
console.log('start')
//or const fs=require('fs')
//fs.read(readFileSync)
const  first=readFileSync('./content/first.txt','utf8')
const second=readFileSync('./content/second.txt','utf8')


//writefilesync creates a file if a file is not present 
//while passing 2 arguments one file name the other is the value
//if the file is there it will override the text/value

// to append we need pass one more argument(object that is property name flag)to use append using {flag:'a}

writeFileSync('./content/result-sync.txt',`Here is the result : ${first},${second}`, 
    {flag:'a'})
console.log('done with this task')
console.log('starting the next one')



