const axios = require("axios");
const booksController = require("../controllers/booksController");
const AccountController = require("../controllers/AccountController");
const mainUser = require("../test-data/users");
const books = require("../test-data/books");


describe("bookstore tests", () => {
  const Base_url = "https://bookstore.toolsqa.com";

  test("Get all books [/BookStore/v1/Books]", async () => {
    const response = await booksController.getAllBooks();
    console.log(response.data);
  });

  test("Verify amount of book [/BookStore/v1/Books]", async () => {
    const response = await axios.get(`${Base_url}/BookStore/v1/Books`);
    expect(response.status).toBe(200);
    expect(response.data.books).toHaveLength(8);
    expect(response.data.books).not.toHaveLength(9);
  });

  test("Add book to user [/BookStore/v1/Books]", async () => {
    const isbn = books[5].isbn;
    const responseAuth = await AccountController.getAuthToken(
      mainUser.userName,
      mainUser.password
    );
    const token = responseAuth.data.token;
    console.log(token);

    const responseBook = await booksController.addBook(isbn, mainUser.userId, token);

    expect(responseBook.status).toBe(201);
    expect(responseBook.data.books[0].isbn).toBe(isbn);
  });

  afterEach(async () => {
    const responseAuth = await AccountController.getAuthToken(
      mainUser.userName,
      mainUser.password
    );
    const token = responseAuth.data.token;
    await booksController.removeAllBooks(mainUser.userId, token);
  });
});




describe("jsonplaceholder tests", () => {
  test("check user_1", async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts/1"
    );
    console.log(response.data);
  });

  test("verify status code is 200 [/posts/1]", async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts/1"
    );
    expect(response.status).toBe(200);
    expect(response.data.title).toBe(
      "sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
    );
  });
});
