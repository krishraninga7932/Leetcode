// let arr = [100, 4, 200, 1, 3, 2];
let arr = [1, 2, 3, 10, 11, 12, 13, 14];

arr.sort((a,b)=>a-b)

let count=1
let maxcount=1

for(let i=0;i<arr.length;i++){
    if(arr[i+1]-arr[i]==1){
        count++
    }else{
        count=1
    }
    if(count>maxcount){
        maxcount=count
    }
}

console.log(maxcount);
