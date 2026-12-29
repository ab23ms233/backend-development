// app.js is used to program the server

const express = require('express')
const cookieParser = require('cookie-parser')

const app = express()

// Middleware to understand the type of data sent over the server
app.use(express.json())
app.use(cookieParser())

const postRoutes = require('./routes/post.route')
const authRoutes = require('./routes/auth.route')

app.use(postRoutes)
app.use(authRoutes)

module.exports = app