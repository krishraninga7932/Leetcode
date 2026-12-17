let str1 = "pale";
let str2 = "pae";

let count=0
if(Math.abs(str1.length-str2.length)===1){
    let j=0;
    for(let i=0;i<str1.length;i++){
        if(str1[i]==str2[j]){
            j++
        }else{
            count++
        }
    }
    console.log(count<=1);
    
}else if(str1.length==str2.length){
    for(let i=0;i<str1.length;i++){
        if(str1[i]!=str2[i]){
            count++
        }
    }

    console.log(count<=1);
    
}else{
    console.log(false);
    
}