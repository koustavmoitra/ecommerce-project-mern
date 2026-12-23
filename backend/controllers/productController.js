const Product = require('../models/Product')

// get all products 
const getAllProducts = async(req, res) => {
    try{
            // populate will replace the category id with the full category details
            const products = await Product.find().populate("category")

            res.status(200).json(
                {
                    success : true,
                    data : products
                   
                }
            )
    }
    catch(error) {
        res.status(500).json(
            {
                success : false,
                message : error.message
            }
        )
    }
}


// get single product
const getSingleProduct = async (req, res) => {
    try {
        // id comes from the url  ex: /api/products/12345
        const id = req.params.id

        const product = await Product.findById(id).populate("category")

        // if no product found with this id
        if (!product) {
            return res.status(404).json({
                success : false,
                message : "Product not found"
            })
        }

        res.status(200).json({
            success : true,
            data : product
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// create product
const createProduct = async (req, res) => {
    try {
        // all the product details will come in the body (from postman / frontend)
        const { name, description, price, stock, image, category } = req.body

        // simple check so that we dont save empty products
        if (!name || !description || !price || !image || !category) {
            return res.status(400).json({
                success : false,
                message : "Please fill all the required fields"
            })
        }

        const product = await Product.create({
            name,
            description,
            price,
            stock,
            image,
            category
        })

        // 201 means something new is created
        res.status(201).json({
            success : true,
            message : "Product created successfully",
            data : product
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// update product
const updateProduct = async (req, res) => {
    try {
        const id = req.params.id

        // new : true  -> gives us the updated product back (not the old one)
        // runValidators : true -> checks the model rules again (like price min 0)
        const product = await Product.findByIdAndUpdate(id, req.body, {
            new : true,
            runValidators : true
        })

        if (!product) {
            return res.status(404).json({
                success : false,
                message : "Product not found"
            })
        }

        res.status(200).json({
            success : true,
            message : "Product updated successfully",
            data : product
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// delete product
const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id

        const product = await Product.findByIdAndDelete(id)

        if (!product) {
            return res.status(404).json({
                success : false,
                message : "Product not found"
            })
        }

        res.status(200).json({
            success : true,
            message : "Product deleted successfully"
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


module.exports = {
    getAllProducts,
    getSingleProduct,
    createProduct,
    updateProduct,
    deleteProduct
}
