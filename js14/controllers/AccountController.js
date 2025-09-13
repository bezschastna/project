const BaseController = require("./baseController");

class AccountController extends BaseController {
   
    async getAuthToken(userName, password) {
        return await this.axiosInstance.post(
            '/Account/v1/GenerateToken',
            {
              userName: userName,
              password: password,
            }
          );
    }
}

module.exports = new AccountController()