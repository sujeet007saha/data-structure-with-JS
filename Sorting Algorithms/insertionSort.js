
function insertionSort(arr) {
    for (let i=1; i<arr.length; i++) {
        let numberToInsert = arr[i]
        let j = i-1;
        while(j>=0 && arr[j]>numberToInsert) {
            arr[j+1] = arr[j];
            j = j-1;
        }
        arr[j+1] = numberToInsert;
    }
    return arr;
}
console.log(insertionSort([5,4,3,2,1]));
console.log(insertionSort([1,2,3,4,5]));
console.log(insertionSort([3,2,1,5,4]));
console.log(insertionSort([1,3,2,5,4]));
console.log(insertionSort([1,2,3,4,5,6]));

// Big(o)n^2 complexity
// Big(o)1 space complexity

// Big(o)n time complexity for best case
// Big(o)n^2 time complexity for worst case
// Big(o)n time complexity for average case
