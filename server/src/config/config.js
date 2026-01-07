const dotenv = require("dotenv")

dotenv.config()

const CONFIG = {
    PORT: process.env.PORT,
    DB_URI: process.env.DB_URI
}


module.exports = { CONFIG }