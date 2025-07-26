function countRecursion(num) {
    if (num >= 0) {
        console.log(num)
        countRecursion(--num)
    }
}
countRecursion(5)
