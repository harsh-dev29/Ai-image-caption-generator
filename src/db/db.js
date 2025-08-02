const mongoose = require('mongoose')

function connectToDb() {
    mongoose.connect(process.env.MONGO_URL).then((req, res) => {
        console.log("DB connected successfully")
    }).catch(err => {
        console.log("error while connecting", err);

    })
}

module.exports = connectToDb