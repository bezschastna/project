import { Book } from "./Book.js";
import { EBook } from "./EBook.js";
const book1 = new Book('To Kill a Mockingbird', 'Harper Lee', 1960);
const book2 = new Book('The Lord of the Rings', 'J.R.R. Tolkien', 1954);
const book3 = new Book('1984', 'George Orwell', 1949);
const book4 = new Book('', 'George Orwell', 1949);
const book5 = new Book('To Kill a Mockingbird', 342344242342, 1960);
const book6 = new Book('The Lord of the Rings', 'J.R.R. Tolkien', 'hfhd');

book1.printInfo();
book2.printInfo();
book3.printInfo();
book4.printInfo();
book5.printInfo();
book6.printInfo();
console.log(book4.name);

book1.name = 'New Book';
book1.printInfo();

const eBook1 = new EBook('To Kill a Mockingbird', 'Harper Lee', 1960, 'PDF')
const eBook2 = new EBook('To Kill a Mockingbird', 'Harper Lee', 1960, 765765)
eBook1.printInfo()
eBook2.printInfo()

eBook1.year = 2222
eBook1.printInfo()

const old = Book.showOldestBook([book1, book2, book3])
old.printInfo()

const newEbook = EBook.createEbook(book3, 'jpg')
console.log(newEbook.name)