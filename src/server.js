const dotenv = require("dotenv");

const App = require('./app')
const connectDB = require('./config/db')

const ProductRoute = require('./routes/productRoute')
const UserRoute = require('./routes/userRoute')
const AuthRoute = require('./routes/authRoute')

const startServer = async () => {
    console.log("Starting server initialization...");
    dotenv.config();
    console.log("Environment variables loaded.");

    console.log("Connecting to database...");
    await connectDB();
    console.log("Database connected.");

    const app = new App([
        new ProductRoute(),
        new UserRoute(),
        new AuthRoute()
    ]).instance;
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();