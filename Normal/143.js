let str1 = "abc";
let str2 = "ahbgdc";

let j=0
for(let i=0;i<str2.length;i++){
    if(str1[j]===str2[i]){
        j++
    }
}

if(j==str1.length){
    console.log(true);
    
}else{
    console.log(false);
    
}