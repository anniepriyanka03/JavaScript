function add(a,b){
    console.log(a+b);
}
add(20,10);
function calc(a,b){
    console.log(`Addition: ${a+b}`);
    console.log(`Substraction: ${a-b}`);
    console.log(`Multiplication: ${a*b}`);
    console.log(`Division: ${a/b}`);
    console.log(`power: ${a**b}`);
}
calc(30,20);
function fact(n){
    let i=1;
    let f=1
    while(i<=n){
        f=f*i;
        i++;
    }
    console.log(f);
}
fact(5);
function greet(){
    console.log("Hello");
} 
greet();
const product=(a,b)=>(a*b);
console.log(product(10,20));
