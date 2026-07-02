let sentence= "Hi there,how are you";
let count=0;
let target="i";
for(let i=0;i<sentence.length;i++){
    if(sentence[i]==target){
        count++;
    }
}
console.log(count);
