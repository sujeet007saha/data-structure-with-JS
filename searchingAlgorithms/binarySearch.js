
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length -1;

    while(left <= right) {
        let middle = Math.floor((left + right) / 2);

        if (target === arr[middle]) {
            return middle;
        }
        if (target > arr[middle]) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }
    return -1;
}
console.log(binarySearch([1,2,3,4,5], 3));
console.log(binarySearch([1,2,3,4,5], 6));
console.log(binarySearch([1,2,3,4,5], 1));
console.log(binarySearch([1,2,3,4,5], 5));
// Big(o)log(n) complexity