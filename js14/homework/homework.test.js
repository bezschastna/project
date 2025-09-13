const axios = require("axios");
const JsonplaceholderController = require("./JsonplaceholderController");
const getPostData = require("./test_data_jsplaceholders.js");

describe("Verify user data from jsonplaceholder", () => {
  test("Verify status code is 200 for Id:1", async () => {
    const response = await JsonplaceholderController.getPost("1");
    expect(response.status).toEqual(200);
  });

  test("Verify status code is not 401 for Id:2", async () => {
    const response = await JsonplaceholderController.getPost("2");
    expect(response.status).not.toBe(401);
  });

  test("Verify body for Id:3", async () => {
    const response = await JsonplaceholderController.getPost("3");
    expect(response.data.body).toBe(
      "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    );
  });

  test("Verify title for Id:4", async () => {
    const response = await JsonplaceholderController.getPost("4");
    expect(response.data.title).not.toBe(
      "et iusto sed quo iure\nvoluptatem occaecati"
    );
  });

  test("Verify Id:5 has properties: userId, id, title, body", async () => {
    const response = await JsonplaceholderController.getPost("5");
    expect(response.data).toMatchObject({
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
    });
  });

  test("Verify Id:6 has property 'title'", async () => {
    const response = await JsonplaceholderController.getPost("6");
    expect(response.data).toHaveProperty("title");
    expect(response.data.title).not.toBe("");
  });

  test("Verify Id:7 does not have property 'siteId'", async () => {
    const response = await JsonplaceholderController.getPost("7");
    expect(response.data).not.toHaveProperty("siteId");
  });

  test("Verify possibility to create new post", async () => {
    const data = getPostData(11, "My new post", "How to study testing")
    const response = await JsonplaceholderController.createPost(data);
    expect(response.status).toBe(201);
    expect(response.data).toMatchObject(data);
    expect(response.data).toHaveProperty("id");
  });

  test("Verify possibility to create new post with userId:12", async () => {
    const data = getPostData(12, "Second new post", "How to study testing")
    const response = await JsonplaceholderController.createPost(data);
    expect(response.status).toBe(201);
    expect(response.data).toMatchObject(data);
    expect(response.data.userId).toBe(12);
  });
});
