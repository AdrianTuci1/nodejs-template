const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const ErrorHandler = require("./middlewares/error.middleware");

class App {
    #app

    constructor(routes) {
        this.#app = express();
        this.#middlewares();
        this.#routes(routes);
        this.#errorHandler();
    }

    #middlewares() {
        this.#app.use(helmet());
        this.#app.use(express.json());
        this.#app.use(cors());
    }

    #routes(routes) {
        routes.forEach(route => {
            this.#app.use(`/api/${route.path}`, route.router);
        })
    }

    #errorHandler() {
        this.#app.use(ErrorHandler)
    }

    get instance() {
        return this.#app;
    }
}

module.exports = App;