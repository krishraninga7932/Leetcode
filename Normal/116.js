let arr = [12, 5, 8, 2, 15, 2, 7];

let first=Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]<first){
        first=arr[i]
    }
}


let second=Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]>first && second>arr[i]){
        second=arr[i]
    }
}

console.log(second);

