const express = require('express')
const router = express.Router()

const { getAllCategories, createCategory } = require('../controllers/categoryController')


// get all categories
router.get('/', getAllCategories)

// add a new category
router.post('/', createCategory)


module.exports = router
