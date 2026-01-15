const BaseController = require("./baseController");
const UserService = require("../services/userService");

class UserController extends BaseController {
    constructor() {
        super(new UserService());
    }

    async find(req, res, next) {
        try {
            const result = await this.service.find(req.query);
            res.status(200).json({ success: true, count: result.length, data: result });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = UserController;
