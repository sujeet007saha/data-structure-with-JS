
function cartesianProduct(arr1, arr2) {
    const result = [];
    for (let i=0; i<arr1.length; i++) {
        for (let j=0; j<arr2.length; j++) {
            result.push([arr1[i], arr2[j]])
        }
    }
    return result;
}
console.log(cartesianProduct([1,2,3], [4,5,6]));
console.log(cartesianProduct([1,2,3], [4,5]));
console.log(cartesianProduct([1,2], [3,4,5]));
console.log(cartesianProduct([1,2], [3,4]));
console.log(cartesianProduct([1], [2]));

// Big(o)n^2 complexity
// Big(o)1 space complexity