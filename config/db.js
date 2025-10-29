const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MongoDBURI, {

        });
        console.log(` MongoDB connected: ${connect.connection.name}`);
    } catch (error) {
        console.error(` MongoDB connection failed: ${error.message}`);

    }
};

module.exports = connectDB;
