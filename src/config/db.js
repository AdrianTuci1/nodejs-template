const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }
        console.log(`Attempting to connect to MongoDB with URI: ${process.env.MONGO_URI.substring(0, 15)}...`);
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.error("Database connection error:", error.message)
        process.exit(1)
    }
}

module.exports = connectDB

