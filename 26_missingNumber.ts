function missingNumber(num: number[]) {
  const mis: number[] = [];
  const num1 = new Set(sort(num));
  const min = Math.min(...num1);
  const max = Math.max(...num1);

  for (let i = min; i < max; i++) {
    if (!num1.has(i)) {
      console.log("number is not present");
      mis.push(i);
    }
  }

  return mis;
}

function sort(num: Array<number>) {
  for (let i = 0; i < num.length; i++) {
    for (let j = i + 1; j < num.length; j++) {
      if (num[i] > num[j]) {
        let x = num[i];
        num[i] = num[j];
        num[j] = x;
      }
    }
  }
  console.log(`minimum is ${num[0]} and max is ${num[num.length - 1]}`);
  return num;
}
console.log(missingNumber([9, 4, 6, 8, 3, 1, 7]));
