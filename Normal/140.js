let str = "success";
let max=0
let res=""
for(let i=0;i<str.length;i++){
    let count=0
    for(let j=0;j<str.length;j++){
        if(str[i]==str[j]){
            count++
        }
    }

    if(count>max){
        max=count
        res+=str[i]
    }
}


console.log(`${res} appears ${max} times`);