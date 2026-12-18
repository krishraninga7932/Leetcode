let arr1 = [1, 3, 5];
let arr2 = [2, 4, 6];

let res=[]

for(let i=0;i<arr1.length;i++){
    res.push(arr1[i])
}

for(let j=0;j<arr2.length;j++){
    res.push(arr2[j])
}

res.sort((a,b)=>a-b)
// or
// for (let k = 0; k < res.length; k++) {
//   for (let m = k + 1; m < res.length; m++) {
//     if (res[k] > res[m]) {
//       let temp = res[k];
//       res[k] = res[m];
//       res[m] = temp;
//     }
//   }
// }

console.log(res);
