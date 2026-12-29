function maxArea(height: number[]): number {
  let left: number = 0;
  let right: number = height.length - 1;
  let maxArea: number = 0;

  while (left < right) {
    const length: number = right - left;
    const width: number = Math.min(height[left], height[right]);
    maxArea = Math.max(maxArea, length * width);

    if (height[left] >= height[right]) right--;
    else left++;
  }

  return maxArea;
}
