const UserService = require("./userService");
const UserModel = require("../models/UserModel");

class AuthService {
    constructor() {
        this.userService = new UserService();
    }

    async signup(data) {
        // Delegate user creation to UserService
        return await this.userService.create(data);
    }

    async login(email, password) {
        if (!email || !password) {
            throw new Error('Please provide email and password!');
        }

        const user = await UserModel.findOne({ email }).select('+password');

        if (!user || !(await user.comparePassword(password, user.password))) {
            throw new Error('Incorrect email or password');
        }

        return user;
    }
}

module.exports = AuthService;
