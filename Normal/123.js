let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

let newarr = [...arr1]
for (let i = 0; i < arr2.length; i++) {
    if (!newarr.includes(arr2[i])) {
        newarr.push(arr2[i])
    }
}

console.log(newarr);
