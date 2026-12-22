const secret='SUPER SECRET';//local -> only accessible 
//inside this file
//share->put into exports
const john='john';
const peter='peter';

//export default syntax
module.exports={john,peter}// now in the app.js we can access john and peter in app.js 

//exports: {} // here exports is an object sitting in the module inside and whatever we put inside export can be 
//accessed anywhere in the application 

