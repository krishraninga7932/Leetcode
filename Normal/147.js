let arr = [1, 2, 3, 4, 5];
let k = 2;

let res=[]

for(let i=arr.length-k;i<arr.length;i++){
    res.push(arr[i])
}

for(let i=0;i<arr.length;i++){
    if(arr.length>res.length){
        res.push(arr[i])
    }
}

console.log(res);
