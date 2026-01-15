
const AuthController = require('../controllers/authController');

class AuthRoute {
    constructor() {
        this.router = require('express').Router();
        this.path = 'auth';
        this.controller = new AuthController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        this.router.post('/signup', (req, res, next) => this.controller.signup(req, res, next));
        this.router.post('/login', (req, res, next) => this.controller.login(req, res, next));
    }
}

module.exports = AuthRoute;
