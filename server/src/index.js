const express = require("express");
const userRouter = require("./routes/userRoutes");
const { connectToDB } = require("./config/db");
const { CONFIG } = require("./config/config");


const app = express();

app.use(express.json());

// A simple heal;th check
app.get("/", (req, res) => {
    res.send("Hello from server");
});

app.use("/user", userRouter);



const start = async () => {
    await connectToDB();
    app.listen(CONFIG.PORT, () => {
        console.log(`Server running on port: ${CONFIG.PORT}...`)
    });
};

start();