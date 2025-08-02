const express = require('express')
const authRoutes = require('./routes/auth.routes')
const postRoutes = require('./routes/post.routes')
const copkieParser = require('cookie-parser')
const cookieParser = require('cookie-parser')


const app = express()
app.use(express.json())
app.use(cookieParser())


app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)

module.exports = app