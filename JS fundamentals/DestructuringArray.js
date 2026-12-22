// Array destructuring in JavaScript is a faster way to access/unpack variables from arrays, objects )

// Instead of accessing elements using their indexes, you can directly assign them to variables.

const fruits =['orange','banana','lemon'];
const friends=['john','peter','bob','anna','kelly'];
const fruit1=fruits[0];// orange
const fruit2= fruits[1];
const fruit3=fruits[2];

console.log(fruit1,fruit2,fruit3);// orange,banana,lemon
const[ENEMY, , ,anna,kelly,susan]=friends; // left sides are variables names(can be anything) like ENEMY ='john' ,anna='anna' susan='undefined'
 console.log(ENEMY,anna,kelly,susan); // john anna ,undefined,susan

 let first='bob';
 let second='john';

 let temp=first;
 first=second;
 second=temp;

 console.log(first,second);//john bob

//destructing array
[second,first]=[first,second]; // swapping 
 console.log(first,second);// bob john