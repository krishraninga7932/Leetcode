let arr = [2, 3, 10, 6, 4, 8, 1];
let max=-Infinity

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
        let diff=arr[j]-arr[i]
        if(diff>max){
            max=diff
        }
    }
}


console.log(max);
