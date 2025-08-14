console.log("using var type of variable");
console.log("it has global scope!");
var x = 1;
if(x == 1){
    var x = 2;
    console.log("changed value: ",x);
}
console.log("Since it has global scope , and we have already changed the value it'll output the changed value",x);


console.log("using the let type of variable");
console.log("it has local scope of block scope");
let y = 1;
if( y == 1){
    let y = 2;
    console.log("Locally the value has been changed : ", y);
}
console.log("But globally it still has the value it was declared before : ", y);


console.log("using const");
console.log("basically its value won't change once declared");
function exampleConst() {
    if (true) {
        const z = 30;
        console.log(z); // Outputs: 30
    }
    // console.log(z); // Error: z is not defined (block scope)
}

exampleConst();

// Reassignment Example
const a = 40;