function findMax(arr: number[]): number | null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}
const numbers: number[] = [1, 2, 3, 4, 5];
console.log(findMax(numbers));