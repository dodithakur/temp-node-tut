//Spread Operator
//Allows and iterable to spread / expand individually inside receiver
//Split into single items and Copy them
const udemy='udemy';
const letters=[...udemy];
console.log(letters);
const boys=['john','peter','bob'];
const girls=['susan','anna'];

const bestFriend='arnold';
const friends=[...boys,bestFriend,...girls];//Using spread operator that is using ... before array name 

console.log(friends);
//reference 
// const newFriends=friends;
//copy
 const newFriends=[...friends];// using spread helps us  not use reference
newFriends[0]='nancy';
console.log(friends);
console.log(newFriends);

const person={name:'john',job:'developer'};
const newPerson={...person,city:'chicago',name:'peter'};
console.log(person);
console.log(newPerson);