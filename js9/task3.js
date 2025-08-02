const car1 = {
brand: 'BMW',
model: 'X6',
year: 2020
}

const car2 = {
brand: 'Kia',
model: 'K5',
owner: 'Husarov'
}

car3 = {
    ...car1, 
    ...car2}
console.log(car3)