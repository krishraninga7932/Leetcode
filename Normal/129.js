let arr = [1, 2, 3, 4];
let newarr=[]

for(let i=0;i<arr.length;i++){
    let mul=1
    for(let j=0;j<arr.length;j++){
        if(arr[i]!==arr[j]){
            mul*=arr[j]
        }
    }

    newarr.push(mul)
}

console.log(newarr);

