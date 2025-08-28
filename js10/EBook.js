import { Book } from "./Book.js";

class EBook extends Book {
    constructor (name, author, year, format) {
    super(name, author, year);
    this.format = format;
    }
printInfo () {
    console.log (`${this.name}, ${this.author}, ${this.year}, ${this.format}`)
    }  
}
const eBook1 = new EBook ('To Kill a Mockingbird', 'Harper Lee', 1960, 'PDF')
eBook1.printInfo ()