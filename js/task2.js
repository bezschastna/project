let averageGrade = 89;
switch(true) {
      case averageGrade < 0: 
        console.log('Введіть коректне значення оцінки');
        break;
    case averageGrade < 60: 
        console.log('Рівень успішності:', 'Незадовільно');
        break;
    case averageGrade <= 70:
        console.log('Рівень успішності:', 'Задовільно');
        break;
    case averageGrade <= 80:
        console.log('Рівень успішності:', 'Добре');
        break;
    case averageGrade <= 90:
        console.log('Рівень успішності:', 'Дуже добре');
        break;
    case averageGrade <= 100:
        console.log('Рівень успішності:', 'Відмінно');
        break;
    default:
        console.log('Введіть коректне значення оцінки');
}





