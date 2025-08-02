const users = [
    {name: 'Yuliia', email: 'yuliia@gmail.com', age: 20},
    {name: 'Yana', email: 'yana@gmail.com', age: 30},
    {name: 'Ysia', email: 'ysia@gmail.com', age: 24}
]
for (const user of users) {
    console.log(`Name: ${user.name}, Email: ${user.email}, Age: ${user.age}`)
}

// З деструкторизацією

for (const user of users) {
    const {name, email, age} = user
    console.log(`Name: ${name}, Email: ${email}, Age: ${age}`)
}

