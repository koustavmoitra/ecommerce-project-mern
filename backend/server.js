const express = require("express")
const cors = require("cors")
require("dotenv").config()
const connectDB = require("./config/db")

// setup the server
const app = express()

// app will use these 2 inbuilt middlewares
app.use(cors())
app.use(express.json())


const startServer = async () => {

    await connectDB()

    app.get('/', (req,res) => {
        res.send("this is ecommerce backend")
    })


    app.listen(process.env.PORT , () => {
        console.log("server is running......")
    })
}


startServer()