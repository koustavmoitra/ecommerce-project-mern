const express = require('express')
const router = express.Router()

const {
    getAllProducts,
    getSingleProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController')


// get all products route
router.get('/', getAllProducts)

// get one product by its id  -> /api/products/:id
router.get('/:id', getSingleProduct)

// add a new product
router.post('/', createProduct)

// update a product by its id
router.put('/:id', updateProduct)

// delete a product by its id
router.delete('/:id', deleteProduct)


// NOTE : earlier we were exporting getAllProducts here by mistake,
// we have to export the router, not the controller function
module.exports = router
