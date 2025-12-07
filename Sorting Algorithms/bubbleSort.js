
function bubbleSort(arr) {
    let swapped;

    do {
        swapped = false;
        for (let i=0; i<arr.length-1; i++) {
            if(arr[i] > arr[i+1]) {
                let temp = arr[i];
                arr[i] = arr[i+1];
                arr[i+1] = temp;
                swapped = true;
            }
        }
    } while (swapped);
    return arr;
}
console.log(bubbleSort([5,4,3,2,1]));
console.log(bubbleSort([1,2,3,4,5]));
console.log(bubbleSort([3,2,1,5,4]));
console.log(bubbleSort([1,3,2,5,4]));
console.log(bubbleSort([1,2,3,4,5,6]));
console.log(bubbleSort([6,5,4,3,2,1]));

// Big(o)n^2 complexity
// Big(o)1 space complexity
// Big(o)n time complexity for best case
// Big(o)n^2 time complexity for worst case
// Big(o)n time complexity for average case