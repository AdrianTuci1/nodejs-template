const mongoose = require("mongoose");

const generalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        sortKey: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
    },
    description: String,
    price: Number,
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})