const mongoose = require('mongoose')

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Server is connected to Database.")
    } catch(err) {
        console.error("Error in connecting to Database:", err.message);
        throw err;
    }
}

module.exports = connectDB