const BaseService = require("./baseService");
const ReviewModel = require("../models/ReviewModel");
const ProductModel = require("../models/ProductModel");
const APIFeatures = require("../utils/apiFeatures");

class ReviewService extends BaseService {
    constructor() {
        super(ReviewModel);
        this.productModel = ProductModel;
    }

    async create(body, productId, userId) {
        // 1. Get the product to check owner
        const product = await this.productModel.findById(productId);
        if (!product) {
            throw new Error("Product not found");
        }

        // 2. Prevent owner from reviewing their own product
        if (product.ownerId.toString() === userId.toString()) {
            const error = new Error("You cannot review your own product");
            error.status = 403;
            throw error;
        }

        // 3. Create review
        const reviewData = {
            ...body,
            product: productId,
            user: userId
        };
        const review = await this.model.create(reviewData);
        return review;
    }

    async find(queryStr, productId) {
        let filter = {};
        if (productId) {
            filter = { productId };
        }
        // If there's already a filter in queryStr (from APIFeatures context), we generally merge it inside APIFeatures or here.
        // APIFeatures expects 'query' (mongoose query) and 'queryString'.
        // We can inject the filter directly into the initial find() call.

        const features = new APIFeatures(this.model.find(filter), queryStr)
            .filter()
            .sort()
            .limitFields()
            .paginate();

        return await features.query;
    }
}

module.exports = ReviewService;
