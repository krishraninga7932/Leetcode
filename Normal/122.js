let arr = [3, -1, 5, -7, 2, -4, 8];
let newarr = []

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        newarr.push(arr[i])
    }
}
for (let i = 0; i < arr.length; i++) {
    if (arr[i]>0) {
        newarr.push(arr[i])
    }
}

console.log(newarr);
