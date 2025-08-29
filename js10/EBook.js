import { Book } from "./Book.js";
export
class EBook extends Book {
    constructor (name, author, year, format) {
    super(name, author, year);
    this.format = format;
    }

get format() {
    return this._format
}

set format(value) {
    if(typeof value !== 'string' || value.trim().length === 0) {
        console.log('Wrong format')
        this._format = 'No format'
    } else {this._format = value}
}

printInfo () {
    console.log (`${this.name}, ${this.author}, ${this.year}, ${this.format}`)
    }  
}
