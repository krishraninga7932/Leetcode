let arr = [10, 5, 3, 4, 3, 5, 6];
let res=-1

for(let i=0;i<arr.length;i++){
    let count=0
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]==arr[j]){
            count++
        }
    }
    if(count>0){
       res=arr[i]
    }
}

console.log(res);
