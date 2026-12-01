let arr1 = [1, 2, 3, 4, 5, 3];
let arr2 = [3, 4, 5, 6, 7, 3];

let newarr=[]

for(let i=0;i<arr1.length;i++){
    if(arr2.includes(arr1[i]) && !newarr.includes(arr1[i])){
        newarr.push(arr1[i])
    }
}
console.log(newarr);
