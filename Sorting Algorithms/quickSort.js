
function quickSort(arr) {

    if (arr.length < 2) {
        return arr;
    }
    let left = [];
    let right = [];
    let pivot = arr[arr.length - 1];

    for (let i=0; i<arr.length -1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)];
}
console.log('Quick sort');
console.log(quickSort([5,4,3,2,1]));
console.log(quickSort([1,2,3,4,5]));
console.log(quickSort([3,2,1,5,4]));
console.log(quickSort([1,3,2,5,4]));
console.log(quickSort([1,2,3,4,5,6]));

// Big(o)nlog(n) complexity
// Big(o)n^2 complexity for worst case
// Big(o)nlog(n) time complexity for average case