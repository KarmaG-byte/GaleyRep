// for(let num= 0; num<=100; num+=2){
//     console.log(num);
// }
//Template Literals
// let obj = {
//     name:"Car",
//     price : "$10000"
// }
// output = `The ${obj.name} costs ${obj.price}`;
// console.log(output)
// Use of $$ is called string interpolation
// Creates strings by doing substitution of placeholders which takes real time data
//Also possible maths in ${}
// let str = "       Karma Galey    "
// console.log(str.length)
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())
// console.log(str.trim())//trim the starting and end whitespace only

let name = prompt("Enter your full name without spaces: ");
let username = "@"+name+name.length
console.log(username)