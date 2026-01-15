const BaseController = require("./baseController");
const ProductService = require("../services/productService");

class ProductController extends BaseController {
    constructor() {
        super(new ProductService());
    }

    async create(req, res, next) {
        try {
            const result = await this.service.create(req.body, req.user._id);
            res.status(201).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async find(req, res, next) {
        try {
            const result = await this.service.find(req.query);
            res.status(200).json({ success: true, count: result.length, data: result });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const result = await this.service.update(req.params.id, req.body, req.user._id);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const result = await this.service.delete(req.params.id, req.user._id);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ProductController;