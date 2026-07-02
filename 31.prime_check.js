function prime(n){
    isprime=true;
    if(n<1){
        isprime=false;
    }else{
        for(let i=2;i<n;i++){
            if(n%i==0){
                isprime=false;
                break;
            }
        }  
      }
      if(isprime){
        console.log("Prime")
      }else{
        console.log("not a Prime");
      }
      }


    

prime(8)