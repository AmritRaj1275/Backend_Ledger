require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/config/db')

async function startServer() {
    try {
        await connectDB();
        app.listen(3000, () => {
            console.log("Server is running at Port 3000")
        })
    } catch(err) {
        console.error("Failed to start server:", err.message)
        process.exit(1)
    }
}

startServer()
