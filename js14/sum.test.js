const sum = require("./sum")

describe('Test run 1', () =>{
    test('test test', () => {
        console.log('test message')
    })
    
    test('1+2=3', () => {
        expect(1 + 2).toBe(3)
    })
    
    test('Verify array length',() => {
        const array = [1, 2, 3, 4]
        expect(array.length).toBe(4)
        expect(array).toHaveLength(4)
    })
}
)

describe ('Test run 2', ()=>{
    test('Verify property', () => {
    const person = {
        name: 'John',
        age: 30
    }
    expect(person).toHaveProperty('name', 'John')
})

test('Verify test function: 1+5=6', () => {
const result = sum(1, 5) 
expect(result).toBe(6)})})
