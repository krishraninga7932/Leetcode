let arr = [4, 2, 7, 2, 8, 4, 9, 2, 7];

for(let i=0;i<arr.length;i++){
    let count=0
    for(let j=0;j<arr.length;j++){
        if(arr[i]==arr[j]){
            count++
        }
    }
    if(count==1){
        console.log(arr[i]);
        
    }
}