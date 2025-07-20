function rentCar (days, price = 40) {
    if (days < 3) {
        return days * price
    }   else if (days >= 3 && days < 7) {
        return days * price - 20
    } else {return days * price -50}
}
console.log(rentCar (4)) 
console.log(rentCar (1)) 
console.log(rentCar (10)) 
console.log(rentCar (3)) 