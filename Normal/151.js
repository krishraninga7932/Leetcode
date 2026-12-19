let str = "hello";
let search = "ll";

let result = -1;

for (let i = 0; i < str.length-search.length; i++) {
 let count=0
 for(let j=0;j<search.length;j++){
    if(str[i+j]==search[j]){
        count++
    }else{
        break
    }
 }

 if(count==search.length){
    result=i
    break
 }

 
}

console.log(result);
