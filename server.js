const express = require('express')
require("dotenv").config()
const app = require('./src/app')
const connectToDb = require("./src/db/db")


connectToDb()


app.listen(3000, (req, res) => {
    console.log("Port is running on 3000");

})