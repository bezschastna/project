function numbers(n) {
    if (n % 2 === 0){
        return true
    } else {return false}
}
console.log(numbers(4))
console.log(numbers(3))
console.log(numbers(-4))
console.log(numbers(-3))
console.log(numbers(4.2))
console.log(numbers(-3.6))
console.log(numbers(-4.0))

// Tried to write it in a different way:

function numbers(n) {
    if (!Number.isInteger(n)) {
        return false
    } else {return n % 2 === 0}
}
console.log(numbers(4))
console.log(numbers(3))
console.log(numbers(-4))
console.log(numbers(-3))
console.log(numbers(4.2))
console.log(numbers(-3.6))
console.log(numbers(-4.0))