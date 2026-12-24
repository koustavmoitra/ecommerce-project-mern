const express = require("express")
const cors = require("cors")
require("dotenv").config()
const connectDB = require("./config/db")

const productRoutes = require('./routes/productRoutes')
const categoryRoutes = require('./routes/categoryRoutes')
const authRoutes = require('./routes/authRoutes')

// setup the server
const app = express()

// app will use these 2 inbuilt middlewares
app.use(cors())
app.use(express.json())

  app.get('/', (req,res) => {
        res.send("this is ecommerce backend")
    })

app.use("/api/products", productRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/auth", authRoutes)

const startServer = async () => {

    await connectDB()

    app.listen(process.env.PORT , () => {
        console.log("server is running......")
    })
}


startServer()