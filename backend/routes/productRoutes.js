const express = require('express')
const router = express.Router()

const {
    getAllProducts,
    getSingleProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController')
const { protect, adminOnly } = require('../middleware/authMiddleware')


// get all products route
router.get('/', getAllProducts)

// get one product by its id  -> /api/products/:id
router.get('/:id', getSingleProduct)

// add a new product (only admin)
router.post('/', protect, adminOnly, createProduct)

// update a product by its id (only admin)
router.put('/:id', protect, adminOnly, updateProduct)

// delete a product by its id (only admin)
router.delete('/:id', protect, adminOnly, deleteProduct)


// NOTE : earlier we were exporting getAllProducts here by mistake,
// we have to export the router, not the controller function
module.exports = router
