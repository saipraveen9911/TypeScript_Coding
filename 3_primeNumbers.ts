function primeNumber(integer: number): Array<number> {
  let prime = [];
  for (let j = 2; j < integer; j++) {
    let count = 0;
    for (let i = 1; i < j; i++) {
      if (j % i === 0) {
        count++;
      }
    }
    if (count <= 1) {
      prime.push(j);
    }
  }
  return prime;
}

console.log(primeNumber(50));
