//1.function declaration
//2.function expression
//3.anonymous function
//4.arrow function
//5.callback function
//Declaring
function hello(){
    console.log("Hello");
}
//function with variable
function Add(a,b){
    console.log(a+b);
}
//function with return
function add(a,b){
    return a+b;
}
//anonymous function
//function(){
//  console.log("Hello");
//}
()=>{};
//function expression
const Add = function(){
    console.log("Add Function");
};

//arrow function
const Add = (a,b) => a+b;

// callback function
function greet(name){
    console.log("Name: ",name);
}
function processUser(callback){
    callback("Annie");
}