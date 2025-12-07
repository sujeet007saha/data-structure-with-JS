
function isPrime(num) {
    if (num < 2) {
        return 'not a prime number';
    }

    for (let i=2; i <= Math.sqrt(num); i++) {
         if(num % i === 0) {
            return `not a prime number`
         }
    }
    return `prime number`   
}

console.log(isPrime(4))
//Big(o)sqrt(n) complexity