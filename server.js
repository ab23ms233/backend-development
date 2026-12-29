// server.js is used to start the server

// To access the .env file parameters
require("dotenv").config()

const app = require('./src/app')
const connectDB = require('./src/db/db')

// Connecting to DB
connectDB()

// Starting the server
app.listen(3000, () => {
    console.log("Server is runnning on port 3000")
    // console.log(Boolean(process.env.MONGODB_URI))
})

