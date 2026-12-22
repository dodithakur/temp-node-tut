// The path module in Node.js helps you work with file and directory paths.

// It provides functions to create, combine, extract and manipulate file paths correctly.

// You import it like this:
// const path = require('path');


// Common functions
// Function	What it does
// path.join()	Joins multiple path segments
// path.resolve()	Creates an absolute path
// path.basename()	Returns the filename
// path.dirname()	Returns the directory name
// path.extname()	Returns the file extension
// path.parse()	Returns path details as an object
// path.isAbsolute()	Checks whether a path is absolute
const path = require('path')
console.log(path.sep)//returns the path segment separator
//this is a property due to which it is not like 
//path.sep()


const filePath=path.join('/content/','subfolder','test.txt')
//here we don't use /. like we used to do in require

console.log(filePath)


const base=path.basename(filePath)
console.log(base)

const absolute = path.resolve(__dirname,'content','subfolder','test.txt')
console.log(absolute)