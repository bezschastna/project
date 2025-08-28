export class Book {
    constructor(name, author, year){
    this.name = name;
    this.author = author;
    this.year = year;
    }
    printInfo () {
        console.log (`${this.name}, ${this.author}, ${this.year}`)
    }
}

const book1 = new Book ('To Kill a Mockingbird', 'Harper Lee', 1960);
const book2 = new Book ('The Lord of the Rings', 'J.R.R. Tolkien', 1954);
const book3 = new Book ('1984', 'George Orwell', 1949);

book1.printInfo ();
book2.printInfo ();
book3.printInfo ();
