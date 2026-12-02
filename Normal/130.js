let arr = [2, 4, 3, 5, 7, 8, 1];
let target = 9;

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]+arr[j]==target){
            console.log(arr[i],arr[j]);
            
        }
    }
}