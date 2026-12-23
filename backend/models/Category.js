const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema(
    {
        // fixed : earlier we wrote "type" inside "type" by mistake
        name: {
            type: String,
            required: true,
            unique: true
        },

        description : {
            type : String
        }
    },
    {timestamps : true }
)



const Category = mongoose.model("Category", categorySchema)

module.exports = Category
