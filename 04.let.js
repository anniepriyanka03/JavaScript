// reassign
// redeclared- but not in same scope
function hello(){
    let x=10;
   // let x=20; // redeclaring gives error 
}
function hello2(){
    let x=22; //redeclaring in another scope/function allowed 
}
let name = "Annie";
let age=20;
age=21; // reassigned
console.log(`Name: ${name} \n Age: ${age}`);