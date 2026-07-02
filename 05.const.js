// can't reassign and redeclare
const pi=3.14;
//pi=3.15 // gives error
const name="Active User";
function hello(){
    const name="User1";
    console.log(name); // overwrites the const
    //const name="User2": // gives error
}
function hello2(){
    console.log(name);
}
hello();
hello2();