const { Router } = require('express')



const transactionRoutes = Router();

/**
 * - POST /api/transaction
 * - Create a new transaction
 */
transactionRoutes.post("/")


module.exports = transactionRoutes