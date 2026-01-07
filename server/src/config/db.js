const mongoose = require("mongoose");
const { CONFIG } = require("../config/config")

async function connectToDB() {
    try {
        await mongoose.connect(CONFIG.DB_URI)
        console.log("Database connection successfull...")
    } catch (error) {
        console.log("Databse connection error", error)
        process.exit(1)
    }
}


module.exports = { connectToDB }