const express = require("express")
const cors = require("cors")
require("dotenv").config()


// setup the server
const app = express()

// app will use these 2 inbuilt middlewares
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send("e-commerce API is running")
})

app.get("/data" , ( req,res) => {
    res.send("data route")
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>{
    console.log(`server running on port ${PORT}`)
})

