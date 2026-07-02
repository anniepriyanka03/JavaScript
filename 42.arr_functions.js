function large(arr){
    large=arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]>large){
            large=arr[i];
        }
    }
    return large;
}
console.log(large([1,2,3]));
function small(arr){
    small=arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]<small){
            small=arr[i];
        }
    }
    return small;
}
console.log(small([3,6,1]));
