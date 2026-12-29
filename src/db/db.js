// Establish connection to DB
const mongoose = require('mongoose')

// Connection to DB
async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URI)

    console.log("Connected to DB")
}

module.exports = connectDB