// The os module in Node.js provides information about the computer's operating system and hardware.

// It helps Node.js interact with and retrieve details about the machine on which the application is running.

// You import it like this:
// const os = require('os');


// Common functions
// Function	What it returns
// os.freemem()	Available/free RAM
// os.totalmem()	Total RAM
// os.platform()	Operating system platform
// os.arch()	CPU architecture
// os.hostname()	Computer's hostname
// os.cpus()	Information about CPU cores
// os.uptime()	System uptime in seconds
// os.homedir()	User's home directory


const os=require('os') 
//info about current user
const user=os.userInfo()
console.log(user)
4//method returns the system uptime in seconds
console.log(`The System Uptime is ${os.uptime()} seconds`)

const currentOs={
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem(),
}
console.log(currentOs)

