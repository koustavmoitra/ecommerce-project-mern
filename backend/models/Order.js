const mongoose  = require('mongoose')

const orderSchema = new mongoose.Schema(
    {
        userId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
        },

        products : [
            {
                productId : {
                    type : mongoose.Schema.Types.ObjectId,
                    ref : "Product",
                    required : true
                },

                name : String,

                quantity : {
                    type : Number,
                    required : true,
                    min : 0
                },

                price :{
                    type : Number,
                    required : true,
                    min : 0
                }
            }
        ],

        totalAmount : {
            type : Number,
            required : true,
            min : 0
        },

        paymentStatus : {
            type: String,
            enum : ["pending", "paid", "failed"],
            default :"pending"
        },

        orderStatus : {
            type: String,
            enum : ["placed","packageing", "shipped", "delivered", "cancelled"],
            default : "placed"
        }
    },

    { timestamps : true }


)

const Order = mongoose.model("Order", orderSchema)

module.exports = Order