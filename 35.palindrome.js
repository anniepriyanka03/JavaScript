let str="Annie";
function rev(word){
    ans="";
    for(let i=word.length-1;i>=0;i--){
        ans+=word[i];
    }
    return ans;
} 
if (str==rev(str)){
    console.log("Palindrome");
}else{
    console.log("Not a Palindrome");
}