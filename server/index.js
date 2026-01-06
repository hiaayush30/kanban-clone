const express = require("express");
const dotenv = require("dotenv");
const { connectDb } = require("./db/db");
dotenv.config();

const app = express();

app.get("/", (req, res) => {
    res.send("Hello from server");
})

const start = async () => {
    await connectDb();
    app.listen(3000, () => {
        console.log("server running on " + 3000);
    })
}

start();