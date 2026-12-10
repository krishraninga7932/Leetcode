let str = "abcabc";
let sub=""

for(let i=0;i<str.length;i++){
    if(!sub.includes(str[i])){
        sub+=str[i]
    }
}

console.log(sub);

