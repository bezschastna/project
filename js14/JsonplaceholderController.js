const BaseController = require("./BaseController");

class JsonplaceholderController extends BaseController {
  async getPost(id) {
    return await this.axiosInstance.get(`/posts/${id}`);
  }

  async createPost(postData) {
    return await this.axiosInstance.post("/posts", postData);
  }
}

module.exports = new JsonplaceholderController();
