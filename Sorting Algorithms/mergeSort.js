
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    let mid = Math.floor(arr.length/2);
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    while (left.length && right.length) {
        if(left[0] < right[0]) {
            result.push(left.shift());
        } else {
            result.push(right.shift());
        }
    }
    return [...result, ...left, ...right];
}
console.log(mergeSort([5,4,3,2,1]));
console.log(mergeSort([1,2,3,4,5]));
console.log(mergeSort([3,2,1,5,4]));
console.log(mergeSort([1,3,2,5,4]));
console.log(mergeSort([1,2,3,4,5,6]));

// Big(o)nlog(n) complexity
// Big(o)n space complexity
// Big(o)nlog(n) time complexity for worst case