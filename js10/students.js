class Student {
    constructor(name, lastName, averageScore) {
        this.name = name;
        this.lastName = lastName;
        this.averageScore = averageScore;
    }
    static getStudentsAverageScore(studentsList) {
        if (studentsList.length === 0) return 0;
            let sum = 0
            for (let i = 0; i < studentsList.length; i++) { sum = sum + studentsList[i].averageScore }
            let aver = (sum / studentsList.length).toFixed(2)
            return parseFloat(aver)
        }
    }

const students1 = [{ name: 'John', lastName: 'Doe', averageScore: 10 }, { name: 'Jane', lastName: 'Doe', averageScore: 20 }]
const av = Student.getStudentsAverageScore(students1)
console.log(av)

const students2 = [{ name: 'John', lastName: 'Doe', averageScore: 12 }, { name: 'Jane', lastName: 'Doe', averageScore: 21 }]
const av2 = Student.getStudentsAverageScore(students2)
console.log(av2)

const student3 = []
const av3 = Student.getStudentsAverageScore(student3)
console.log(av3)

export default Student;