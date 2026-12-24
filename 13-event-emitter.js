const  EventEmitter=require('events')
const customEmitter=new EventEmitter()

customEmitter.on('response',(name,id)=>{
    console.log(`data received user ${name} with id:${id}`)
})
customEmitter.on('response',()=>{
    console.log(`some other logic over here`)
})
customEmitter.emit('response','john',34)

// An event is simply an action or occurrence that something in a program can respond to.
// Here respond is our event
// Think of everyday examples:
// - Clicking a button.
// - A user logging in.
// Remember these three things
// Method	Purpose
// .on()	Listen for an event
// .emit()	Trigger an event
// EventEmitter	Creates an object that manages events
// Backend relevance: Event emitters are useful when different 
// parts of an application need to 
// respond to events without directly calling each other.