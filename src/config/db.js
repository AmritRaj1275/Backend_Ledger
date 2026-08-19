const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Server is connected to Database.")
    })
    .catch(err => {
        console.log("Error in connecting to Database");
        process.exit(1)
    })
    
}

module.exports = connectDB