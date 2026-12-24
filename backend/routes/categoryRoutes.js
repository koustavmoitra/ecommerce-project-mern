const express = require('express')
const router = express.Router()

const { getAllCategories, createCategory } = require('../controllers/categoryController')
const { protect, adminOnly } = require('../middleware/authMiddleware')


// get all categories
router.get('/', getAllCategories)

// add a new category (only admin)
router.post('/', protect, adminOnly, createCategory)


module.exports = router
