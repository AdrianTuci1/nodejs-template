const ReviewRoute = require("./reviewRoute");
const authMiddleware = require("../middlewares/auth.middleware");
const BaseRoute = require("./baseRoute");
const ProductController = require("../controllers/productController");

class ProductRoute extends BaseRoute {
    constructor() {
        super("products", ProductController);
        this.router.use('/:productId/reviews', new ReviewRoute().router);
    }
    initializeRoutes() {
        this.router.get('/', (req, res, next) => this.controller.find(req, res, next));
        this.router.get('/:id', (req, res, next) => this.controller.findById(req, res, next));
    }

    initializeProtectedRoutes() {
        this.router.use(authMiddleware.protect);

        this.router.post('/', (req, res, next) => this.controller.create(req, res, next));
        this.router.put('/:id', (req, res, next) => this.controller.update(req, res, next));
        this.router.delete('/:id', (req, res, next) => this.controller.delete(req, res, next));
    }
}

module.exports = ProductRoute;
