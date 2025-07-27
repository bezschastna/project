function handleNum(number, onEvenCb, onOddCb) {
    if (number % 2 === 0) {
        return onEvenCb()
    } else {
        return onOddCb()
    }
}
function handleEven() {
    console.log('number is even')
}
function handleOdd() {
    console.log('number is odd')
}
handleNum(8, handleEven, handleOdd)
handleNum(7, handleEven, handleOdd)