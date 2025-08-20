function findMax(arr) {
    if (arr.length === 0)
        return null;
    return Math.max.apply(Math, arr);
}
var numbers = [1, 2, 3, 4, 5];
console.log(findMax(numbers));
