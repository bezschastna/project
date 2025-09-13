const BaseController = require("./baseController");

class BooksController extends BaseController {
    async getAllBooks(){
        return await this.axiosInstance.get('/BookStore/v1/Books')
    }

    async addBook(isbn, userId, token) {
        return await this.axiosInstance.post(
            '/BookStore/v1/Books',
            {
              userId,
              collectionOfIsbns: [
                {
                  'isbn': isbn,
                },
              ],
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
    }

    async removeAllBooks(UserId, token) {
        return await this.axiosInstance.delete(`/BookStore/v1/Books?UserId=${UserId}`, {
            headers: {
              authorization: `Bearer ${token}`,
            }})
    }
}

module.exports = new BooksController