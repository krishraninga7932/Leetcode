let arr = [12, 5, 8, 2, 15, 2, 7];

let first=-Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]>first){
        first=arr[i]
    }
}


let second=-Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]<first && arr[i]>second){
        second=arr[i]
    }
}


let third=-Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]<second && arr[i]>third){
        third=arr[i]
    }
}

console.log(third);

