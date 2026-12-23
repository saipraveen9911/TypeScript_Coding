function fibanacci(integer: number) {
  let fibanaciNumbers: Array<number> = [];
  for (let i = 0; i < integer; i++) {
    if (i === 0) {
      fibanaciNumbers.push(0);
    } else if (i == 1) {
      fibanaciNumbers.push(1);
    } else {
      fibanaciNumbers.push(fibanaciNumbers[i - 2] + fibanaciNumbers[i - 1]);
    }
  }
  
  return fibanaciNumbers;
}

console.log(fibanacci(10));
