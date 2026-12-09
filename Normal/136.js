let arr = ["flower", "flow", "flight"];
let res = "";

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr[i].length; j++) {
    if (arr[0][j] === arr[1][j] && arr[1][j] === arr[2][j]) {
      res += arr[0][j];
    } else {
      break;
    }
  }
  break;
}


console.log(res);
