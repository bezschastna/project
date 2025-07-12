let numbers = [4, 1, 8, 5, 7, 6, 1]; 

if (
  numbers.length < 2 || 
  !numbers.every(item => typeof item === 'number')
) {
  console.log(0);
} else 

{let totalSum = 0;
for (let i = 0; i < numbers.length; i++)
    {totalSum += numbers[i]};
let minValue = Math.min(...numbers);
let maxValue = Math.max(...numbers);
let sum = totalSum - minValue - maxValue;


console.log(totalSum)
console.log(minValue)
console.log(maxValue)
console.log(sum)}