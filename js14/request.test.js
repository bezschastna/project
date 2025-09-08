const axios = require("axios");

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

describe("bookstore tests", () => {
  const Base_url = "https://bookstore.toolsqa.com";
  test("Get all books [/BookStore/v1/Books]", async () => {
    const response = await axios.get(`${Base_url}/BookStore/v1/Books`);
    console.log(response.data);
  });
  test("Verify amount of book [/BookStore/v1/Books]", async () => {
    const response = await axios.get(`${Base_url}/BookStore/v1/Books`);
    expect(response.status).toBe(200);
    expect(response.data.books).toHaveLength(8);
    expect(response.data.books).not.toHaveLength(9);
  });

  test("Add book to user [/BookStore/v1/Books]", async () => {
    const responseAuth = await axios.post(
      `${Base_url}/Account/v1/GenerateToken`,
      {
        userName: "YuliiaBez",
        password: "1088320",
      }
    );
    const token = responseAuth.data.token;
    console.log(token);

    const responseBook = await axios.post(
      `${Base_url}/BookStore/v1/Books`,
      {
        userId: "88f046d4-9555-474a-9bdd-3d2140d3306e",
        collectionOfIsbns: [
          {
            isbn: "9781491950296",
          },
        ],
      },
      {
        headers: {
          authorization: `Bearer ${token}`,
        },
      }
    );

    expect(responseBook.status).toBe(201);
    expect(response.data.books[4].inbn).toBe("9781491950296");
  });
});
