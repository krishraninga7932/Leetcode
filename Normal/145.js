let arr = [10, 20, 4, 45, 99];

let max=-Infinity
let second=-Infinity

for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        max=arr[i]
    }
}

for(let j=0;j<arr.length;j++){
    if(arr[j]>second && arr[j]<max){
        second=arr[j]
    }
}


console.log(second);




