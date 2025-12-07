
function factorial(n){
    let fact = 1;
    while (n > 0) {
        fact = fact * n;
        n--;
    }
    return fact
}

console.log(`factorial of given number is ${factorial(4)}`);
//Big(o)n complexity