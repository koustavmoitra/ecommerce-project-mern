const Category = require('../models/Category')

// get all categories
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find()

        res.status(200).json({
            success : true,
            data : categories
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// create a new category
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body

        if (!name) {
            return res.status(400).json({
                success : false,
                message : "Category name is required"
            })
        }

        // check if this category is already there
        const alreadyExists = await Category.findOne({ name })

        if (alreadyExists) {
            return res.status(400).json({
                success : false,
                message : "Category already exists"
            })
        }

        const category = await Category.create({ name, description })

        res.status(201).json({
            success : true,
            message : "Category created successfully",
            data : category
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


module.exports = { getAllCategories, createCategory }
