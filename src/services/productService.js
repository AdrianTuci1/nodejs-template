const APIFeatures = require("../utils/apiFeatures");
const ProductModel = require("../models/ProductModel");
const BaseService = require("./baseService");

class ProductService extends BaseService {
    constructor() {
        super(ProductModel);
    }
    async find(queryStr) {
        const features = new APIFeatures(this.model.find(), queryStr)
            .filter()
            .sort()
            .limitFields()
            .paginate();

        const products = await features.query;
        return products;
    }

    async create(body, userId) {
        // Add ownerId to the body
        const productData = { ...body, ownerId: userId };
        const product = await this.model.create(productData);
        return product;
    }

    async findById(id) {
        const product = await this.model.findById(id).populate("ownerId");
        if (!product) {
            throw new Error("Product not found");
        }
        return product;
    }

    async update(id, body, userId) {
        // 1. Find the product first to check ownership
        const product = await this.model.findById(id);
        if (!product) {
            throw new Error("Product not found");
        }

        // 2. Check ownership
        if (product.ownerId.toString() !== userId.toString()) {
            const error = new Error("You are not allowed to update this product");
            error.status = 403;
            throw error;
        }

        // 3. Update
        const updatedProduct = await this.model.findByIdAndUpdate(id, body, {
            new: true,
            runValidators: true
        });

        return updatedProduct;
    }

    async delete(id, userId) {
        // 1. Find product to check ownership
        const product = await this.model.findById(id);
        if (!product) {
            throw new Error("Product not found");
        }

        // 2. Check ownership
        if (product.ownerId.toString() !== userId.toString()) {
            const error = new Error("You are not allowed to delete this product");
            error.status = 403;
            throw error;
        }

        // 3. Delete
        await this.model.findByIdAndDelete(id);
        return product;
    }
}

module.exports = ProductService;