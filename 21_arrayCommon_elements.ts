function commonElements(elementArray: Array<number>) {
  let CommonElement = [];
  const myset = new Set(elementArray);
  for (const element of myset) {
    let count = 0;

    for (const AElement of elementArray) {
      if (element === AElement) {
        count++;
      }
    }

    if (count > 1) {
      CommonElement.push(element);
    }
  }
  return CommonElement;
}

console.log(commonElements([111, 1111, 1111, 111, 22, 33, 44, 55]));
