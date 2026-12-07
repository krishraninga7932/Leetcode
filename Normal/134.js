let str = "aaaabbccc";
let maxc = 0;
let secc = 0;
for (let i = 0; i < str.length; i++) {
  let count = 0;
  for (let j = 0; j < str.length; j++) {
    if (str[i] == str[j]) {
      count++;
    }
  }
  if (count > maxc) {
    maxc = count;
  }

  if (count > secc && count < maxc) {
    secc = count;
  }
}

for (let i = 0; i < str.length; i++) {
  let count = 0;

  for (let j = 0; j < str.length; j++) {
    if (str[i] == str[j]) {
      count++;
    }
  }

  if (count == secc) {
    console.log(`${str[i]} appears ${secc} times`);
    break;
  }
}
