const express = require('express')
const router = express.Router()

const {getAllProducts} = require('../controllers/productController')


// get all products route
router.get('/', getAllProducts)


module.exports = getAllProducts