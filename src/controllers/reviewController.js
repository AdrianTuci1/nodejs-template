const BaseController = require("./baseController");
const ReviewService = require("../services/reviewService");

class ReviewController extends BaseController {
    constructor() {
        super(new ReviewService());
    }

    async create(req, res, next) {
        try {
            const result = await this.service.create(req.body, req.params.productId, req.user._id);
            res.status(201).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async find(req, res, next) {
        try {
            const result = await this.service.find(req.query, req.params.productId);
            res.status(200).json({ success: true, count: result.length, data: result });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ReviewController;
