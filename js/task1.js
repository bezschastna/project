let averageGrade = 98;
if (averageGrade < 0 || averageGrade > 100) {
    console.log('Введіть коректне значення оцінки');
} else if (averageGrade < 60) {
    console.log('Рівень успішності:', 'Незадовільно');
} else if (averageGrade <= 70) {
    console.log('Рівень успішності:', 'Задовільно');
} else if (averageGrade <= 80) {
    console.log('Рівень успішності:', 'Добре');
} else if (averageGrade <= 90) {
    console.log('Рівень успішності:', 'Дуже добре');
} else if (averageGrade <= 100) {
    console.log('Рівень успішності:', 'Відмінно');
}
 