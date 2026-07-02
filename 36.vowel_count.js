let word="Annie";
let count=0;
word = word.toLowerCase();
for(let i = 0; i<=word.length-1; i++){
    if(word[i]==="a"||word[i]==="e"||word[i]==="i"||word[i]==="o"||word[i]==="u"){
        count+=1;
    }
}
console.log(count);