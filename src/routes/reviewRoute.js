const express = require('express');
const ReviewController = require('../controllers/reviewController');
const authMiddleware = require('../middlewares/auth.middleware');

class ReviewRoute {
    constructor() {
        this.router = express.Router({ mergeParams: true });
        this.controller = new ReviewController();
        this.initializeRoutes();
        this.initializeProtectedRoutes();
    }

    initializeRoutes() {
        this.router.get('/', (req, res, next) => this.controller.find(req, res, next));
    }

    initializeProtectedRoutes() {
        this.router.use(authMiddleware.protect);
        this.router.post('/', (req, res, next) => this.controller.create(req, res, next));
    }
}

module.exports = ReviewRoute;
