const BaseRoute = require("./baseRoute");
const UserController = require("../controllers/userController");

class UserRoute extends BaseRoute {
    constructor() {
        super("users", UserController);
    }
}

module.exports = UserRoute;
