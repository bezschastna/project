export class Book {
    constructor(name, author, year) {
        this.name = name;
        this.author = author;
        this.year = year;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        if (value.trim().length === 0) {
            console.log('Name should not be empty')
            this._name = 'No name'
        } else { this._name = value }
    }

    get author() {
        return this._author;
    }

    set author(value) {
        if (typeof value !== 'string' || value.trim().length === 0) {
            console.log('Enter correct name of author')
            this._author = 'No author'
        } else { this._author = value }
    }

    get year() {
        return this._year
    }

    set year(value) {
        if (!Number.isInteger(value) || value <= 0) {
            console.log('Enter correct year')
            this._year = 'No year'
        } else { this._year = value }
    }

    printInfo() {
        console.log(`${this.name}, ${this.author}, ${this.year}`)
    }

    static showOldestBook(array) {
        let oldest = array[0]
        for (let i = 1; i < array.length; i++) {
            if (oldest.year > array[i].year) {
                oldest = array[i];
            }
        }
        return oldest
    }

}