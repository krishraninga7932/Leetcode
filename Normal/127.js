let arr = [1, 2, 3, 4, 5, 6, 7];
let k = 3;

let newarr=[]

for(let i=k+1;i<arr.length;i++){
    newarr.push(arr[i])
}
for(let i=0;i<arr.length;i++){
    if(arr.length>newarr.length){
        newarr.push(arr[i])
    }
}
console.log(newarr);
