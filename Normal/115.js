let str = "aabbcc";
let totalPairs = 0

let visited = ""


for (let i = 0; i < str.length; i++) {
    if (!visited.includes(str[i])) {
        let count = 0
        for (let j = 0; j < str.length; j++) {
            if (str[i] == str[j]) {
                count++
            }
        }

        totalPairs+=Math.floor(count/2)
        visited+=str[i]
    }
}
console.log(totalPairs);

