const Product = require('../models/Product')

// get all products 
const getAllProducts = async(req, res) => {
    try{
            const products = await Product.find()
            console.log(products)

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

// create product

// update product

// delete product


module.exports = {getAllProducts}