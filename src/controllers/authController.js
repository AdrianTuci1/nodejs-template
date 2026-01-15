const AuthService = require('../services/authService');
const { signToken } = require('../utils/jwt');

class AuthController {
    constructor() {
        this.authService = new AuthService();
    }

    createSendToken(user, statusCode, res) {
        const token = signToken(user._id);

        user.password = undefined; // Hide password from output

        res.status(statusCode).json({
            success: true,
            token,
            data: {
                user
            }
        });
    }

    async signup(req, res, next) {
        try {
            const newUser = await this.authService.signup({
                email: req.body.email,
                password: req.body.password,
                role: req.body.role
            });

            this.createSendToken(newUser, 201, res);
        } catch (err) {
            next(err);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            const user = await this.authService.login(email, password);

            this.createSendToken(user, 200, res);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = AuthController;
