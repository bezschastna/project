function divide(numerator, denominator) {
    if (typeof numerator !== 'number' || typeof denominator !== 'number') {
        throw new Error('Enter the numbers')
    } 
    if (denominator === 0) {
        throw new Error('Denominator can not be zero')
    }
    return numerator / denominator
}
try {
    const result = divide(32, 8)
    console.log(result)
}
catch (error) {
    console.error(error.message)
}
finally {
    console.log('Work completed')
}
try {
    const result = divide(8, 0)
    console.log(result)
}
catch (error) {
    console.error(error.message)
}
finally {
    console.log('Work completed')
}
try {
    const result = divide(3, 'aaaaa')
    console.log(result)
}
catch (error) {
    console.error(error.message)
}
finally {
    console.log('Work completed')
}

