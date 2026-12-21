//Let var const
//TDZ
//Hoisting
//Execution Context
//var is function scoped
//let is block scoped

//Const is also block
// function main(){
//     {
//         const name = "TS";
//         console.log(name);
//     }
//     {
//         // console.log(name);
//     }
// }

// main();

let name = "JS"

function greet(){
    var name = "AJ"
    console.log("Hello " + name);
}

console.log(name);
greet()
console.log(name);
