const express = require('express')
const router = express.Router()

const { registerUser, loginUser, getProfile } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')


// create a new account
router.post('/register', registerUser)

// login and get a token
router.post('/login', loginUser)

// logged in user's details (token needed)
router.get('/profile', protect, getProfile)


module.exports = router
