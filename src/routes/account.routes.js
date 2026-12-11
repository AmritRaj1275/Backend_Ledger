const express = require('express')
const authMiddleware = require('../middlewares/auth.middleware')

const router = express.Router()

/**
 * - POST /api/accounts/
 * - create a new account
 * - Protected Route
 */
router.post('/',authMiddleware.authMiddleware)


module.exports=router