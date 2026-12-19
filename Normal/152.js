let str1 = "listen";
let str2 = "silent";

let f = true;

if (str1.length != str2.length) {
  f = false;
} else {
  for (let i = 0; i < str1.length; i++) {
    let count1 = 0;
    let count2 = 0;
    for (let j = 0; j < str1.length; j++) {
      if (str1[i] == str1[j]) count1++;
      if (str1[i] == str2[j]) count2++;
    }

    if (count1 !== count2) {
      f = false;
      break;
    }
  }
}

console.log(f);
