const BaseService = require("./baseService");
const UserModel = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const APIFeatures = require("../utils/apiFeatures");

class UserService extends BaseService {
    constructor() {
        super(UserModel);
    }

    async create(data) {
        const salt = await bcrypt.genSalt(10);
        data.password = await bcrypt.hash(data.password, salt);

        return await this.model.create(data);
    }

    async find(queryStr) {
        const features = new APIFeatures(this.model.find(), queryStr)
            .filter()
            .sort()
            .limitFields()
            .paginate();

        return await features.query;
    }
}

module.exports = UserService;
