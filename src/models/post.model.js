// Define the schema and model for the 'post' collection

const mongoose = require('mongoose')

// To define the type of data to be stored in DB
const postSchema = new mongoose.Schema({
    image_url: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
})

// For doing CRUD operations:
// C - Create
// R - Read
// U - Update
// D - Delete
const postModel = mongoose.model("post", postSchema)

module.exports = postModel