let str = "I love learning JavaScript programming";

let max=0
let count=0
let res=""
let word=""
for(let i=0;i<str.length;i++){
    if(str[i]!==" "){
        count++  
        word+=str[i]      
    }else{
        count=0
        word=""
    }

    if(count>max){
        max=count
        res=word
    }
        
}

console.log(res);
console.log(max);
