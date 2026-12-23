require("dotenv").config()


const mongoose = require("mongoose")

const Category = require('./models/Category')
const Product = require('./models/Product')


const addSampleData = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongodb connected")

        // create a category
      const category = await Category.findOneAndUpdate(
        {name : "Electronics"},
        {name : "Electronics", description : "Electronic Product"},
        {upsert : true, new : true}
      )

        // create a product
        await Product.findOneAndUpdate(
            {name : "laptop"},
            {
                name : "laptop",
                description : "Gaming laptop",
                price : 45000,
                stock : 10,
                image : "https://placehold.co/400x300?text=Laptop",
                category : category._id
            },
            { upsert : true, new : true}
        )

        await Product.findOneAndUpdate(
            {name : "headphones"},
            {
                name : "headphones",
                description : "wireless headphones",
                price : 2500,
                stock : 10,
                image : "https://placehold.co/400x300?text=Headphones",
                category : category._id
            },
            { upsert : true , new : true}
        )

        console.log("dummy data added....")


        // get all files

        const Products = await Product.find()
        console.log(Products)
    }

    catch(error){
        console.log(error.message)
    }
    finally{
        await mongoose.disconnect()
    }
}

addSampleData()