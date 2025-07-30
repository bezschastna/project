const numbers = [1, 2, 3, 4, 5]
const newArray = numbers.map(function(num, index){ 
    return num * index})
console.log(newArray)

// const newArray = numbers.map((num, index) => num * index)