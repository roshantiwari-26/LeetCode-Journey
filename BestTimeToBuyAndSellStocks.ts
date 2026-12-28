function maxProfit(prices: number[]): number {
  let maxPos: number = 0;
  let minPos: number = 0;
  let maxProfit: number = 0;

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < prices[minPos]) {
      minPos = i;
      maxPos = i;
    } else if (prices[i] > prices[maxPos]) {
      maxPos = i;
    }
    maxProfit = Math.max(maxProfit, prices[maxPos] - prices[minPos]);
  }

  return maxProfit;
}
