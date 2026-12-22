// Array destructuring in JavaScript is a faster way to access/unpack variables from arrays, objects )

// Instead of accessing elements using their indexes, you can directly assign them to variables.
const bob={ // bob is an object
    first:' bob',
    last:'sanders',
    city:'chicago',
    siblings:{ // object inside an object
        sister:'jane',
    },
};
    // const firstName=bob.first; //bob
    // const lastName=bob.last;//sanders
    // const sister=bob.siblings.sister;// jane
    // console.log(firstName,lastName,sister);// bob sanders jane

    //for object destructuring we use {} instead of []
    const {last:last2, first, city,zip,siblings:{sister:favsibling}} =bob; // last:last2 is like an alias so from next line we use last2 
    // instead of last

    
    // NOTE in arrays the order matter bcs we use the indices for aligning but in object it does not
    console.log(first,last2,city,zip,favsibling); // bob sanders chicago undefined jane

    function printPerson(person){
        // console.log(person.first);//bob

        const{first,last}  =person
        console.log(first,last);
    }
     function printPerson({first,last,city,siblings:{sister}}){
        // console.log(person.first);//bob

        
        console.log(first,last,sister);
    }
    
    printPerson(bob);



