let str = "araaci";
let k = 2;

let res=""

for(let i=0;i<str.length;i++){
    let sub=""
    let unq=""

    for(let j=i;j<str.length;j++){
        if(!unq.includes(str[j])){
            unq+=str[j]
        }
        if(unq.length>k){
            break
        }

        sub+=str[j]
        if(sub.length>res.length){
            res=sub
        }
    }
}
console.log(res);
console.log(res.length);
