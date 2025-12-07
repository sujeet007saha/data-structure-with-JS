function fibonacci(n) {

    if(n<2) {
        return n;
    }

    return fibonacci(n-1) + fibonacci(n-2)
}

console.log(fibonacci(5))
console.log(fibonacci(6))
console.log(fibonacci(8))
console.log(fibonacci(1))

//Big(o)2^n complexity