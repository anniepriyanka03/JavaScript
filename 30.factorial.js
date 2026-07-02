function fact(n){
    let i=1;
    let f=1
    while(i<=n){
        f=f*i;
        i++;
    }
    return f;
}
console.log(fact(5));