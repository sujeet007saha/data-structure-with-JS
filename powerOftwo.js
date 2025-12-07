// function isPowerOfTwo(num) {
//     if(num < 1) {
//         return false;
//     }

//     while (num > 1) {
//         if(num % 2 !== 0){
//             return false;
//         }
//         num = num / 2;}
//     return true;
// }

function isPowerOfTwo(num) {
    if (num < 1) {
        return false;
    }
    return (num & (num - 1)) === 0;
}


console.log(isPowerOfTwo(8))
//constant time complexity