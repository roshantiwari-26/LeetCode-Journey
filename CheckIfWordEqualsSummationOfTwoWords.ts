function isSumEqual(
  firstWord: string,
  secondWord: string,
  targetWord: string,
): boolean {
  let firstWordConcat: number[] = [];
  let secondWordConcat: number[] = [];
  let targetWordConcat: number[] = [];

  for (let i = 0; i < firstWord.length; i++) {
    firstWordConcat.push(firstWord.charCodeAt(i) - 97);
  }
  for (let i = 0; i < secondWord.length; i++) {
    secondWordConcat.push(secondWord.charCodeAt(i) - 97);
  }
  for (let i = 0; i < targetWord.length; i++) {
    targetWordConcat.push(targetWord.charCodeAt(i) - 97);
  }

  let i = firstWordConcat.length - 1;
  let j = secondWordConcat.length - 1;
  let k = targetWordConcat.length - 1;
  let carry = 0;

  while (i >= 0 || j >= 0 || k >= 0 || carry > 0) {
    const num1 = firstWordConcat[i] >= 0 ? firstWordConcat[i] : 0;
    const num2 = secondWordConcat[j] >= 0 ? secondWordConcat[j] : 0;
    const targetDigit = k >= 0 ? targetWordConcat[k]! : 0;
    const sum = (carry + num1 + num2) % 10;
    if (sum !== targetDigit) return false;
    carry = Math.floor((carry + num1 + num2) / 10);

    i--;
    j--;
    k--;
  }

  return true;
}
