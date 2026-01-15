const express = require('express');

class BaseRoute {
    constructor(path, controller) {
        this.router = express.Router();
        this.path = path;
        this.controller = new controller();
        this.initializeRoutes();
        this.initializeProtectedRoutes();
    }

    initializeRoutes() {
        this.router.post('/', (req, res, next) => this.controller.create(req, res, next));
        this.router.get('/', (req, res, next) => this.controller.find(req, res, next));
        this.router.get('/:id', (req, res, next) => this.controller.findById(req, res, next));
        this.router.put('/:id', (req, res, next) => this.controller.update(req, res, next));
        this.router.delete('/:id', (req, res, next) => this.controller.delete(req, res, next));
    }

    initializeProtectedRoutes() {
        // To be implemented by subclasses
    }
}

module.exports = BaseRoute;