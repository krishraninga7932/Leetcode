let arr = [1, 2, 3, 7, 5];
let target = 12;

outer:
for(let i=0;i<arr.length;i++){
    let sum=0
    for(let j=i;j<arr.length;j++){
        sum+=arr[j]

        if(sum==target){
            for(let k=i;k<=j;k++){
                console.log(arr[k]);
            }
            break outer
        }
    }
}
