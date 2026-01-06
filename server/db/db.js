const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log("db connected")
    } catch (error) {
        console.log(error)
        throw new Error("db not cnnected");
    }
}

module.exports = { connectDb }