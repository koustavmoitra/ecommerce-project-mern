const mongoose = require('mongoose')


const userSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required: true,
        },

        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
        },

        password : {
            type : String,
            required : true,
            // password will not come in normal queries, we have to ask for it with .select("+password")
            select : false
        },

        role :{
            type : String,
            enum : ["user", "admin"],
            default : "user"
        }
    },
   {
     timestamps: true
   }
)


const User = mongoose.model("User", userSchema)

module.exports = User;

