
function climbingStaircase(n) {
    const noOfWays = [1, 2];

    for (let i=2; i<n; i++) {
        noOfWays[i] = noOfWays[i-1] + noOfWays[i-2]
    }
    return noOfWays[n-1]
}

console.log(climbingStaircase(1)); // 1
console.log(climbingStaircase(2)); // 2
console.log(climbingStaircase(3)); // 3
console.log(climbingStaircase(4)); // 5
console.log(climbingStaircase(5)); // 8
console.log(climbingStaircase(6)); // 13
console.log(climbingStaircase(7)); // 21
console.log(climbingStaircase(8)); // 34

// 1 step = 1 way
// 2 steps = 2 ways
// Big O Notation
// O(n) - Linear time complexity
// O(1) - Constant space complexity