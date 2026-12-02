let arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

let max=-Infinity

for(let i=0;i<arr.length;i++){
    for(let j=i;j<arr.length;j++){
        let sum=0
        for(let k=i;k<=j;k++){
            sum+=arr[k]
        }

        if(sum>max){
            max=sum
        }
    }
}

console.log(max);
