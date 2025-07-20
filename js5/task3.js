function checkOrder(available, ordered){
    if(ordered === 0) {
        return 'Your order is empty'
    } else if(available < ordered) {
        return 'Your order is too large, we don’t have enough goods.'
    } else {
        return 'Your order is accepted'
    }
}
console.log(checkOrder(12, 5))
console.log(checkOrder(2, 5))
console.log(checkOrder(10, 0))



// Tried to write it in a different way:

function checkOrder(available, ordered){
    let result = "Unknown"
    if(ordered === 0) {
        result =  'Your order is empty'
    } else if(available < ordered) {
        result =  'Your order is too large, we don’t have enough goods.'
    } else {
        result =  'Your order is accepted'
    }
    return result
}
console.log(checkOrder(12, 5))
console.log(checkOrder(2, 5))
console.log(checkOrder(10, 0))
