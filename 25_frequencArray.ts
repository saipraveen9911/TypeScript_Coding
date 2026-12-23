function frequencyNumber(numbers: Array<number>) {
  const myset = new Set(numbers);
  let myMap = new Map<number, number>();
  for (const element of myset) {
    let count = 0;

    for (const num of numbers) {
      if (num === element) {
        count++;
      }
    }

    myMap.set(element, count);
  }

  console.log(myMap);

  for (let [key, value] of myMap) {
    console.log(`${key}=> ${value}`);
  }

  console.log(myMap.entries());
}

frequencyNumber([1, 2, 3, 1, 2, 3, 1, 2, 3, 4, 5, 6, 7, 8, 9, 7, 8, 9]);
