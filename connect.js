const mongoose = require("mongoose");

async function connectMongoDb(url) {
    return mongoose.connect(url)
    .then(() => {
        console.log("Database Connected!")
    })
    .catch(err => {
        console.log("MongoDb Error", err)
    })
}

module.exports = {
    connectMongoDb
}