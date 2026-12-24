const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const User = require('../models/User')


// make a token with the user id and role inside it
// the frontend will send this token back with every protected request
const createToken = (user) => {
    return jwt.sign(
        { id : user._id, role : user.role },
        process.env.JWT_SECRET,
        { expiresIn : "7d" }
    )
}


// register a new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                success : false,
                message : "Please fill all the required fields"
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                success : false,
                message : "Password must be at least 6 characters"
            })
        }

        // check if someone already registered with this email
        const alreadyExists = await User.findOne({ email : email.toLowerCase() })

        if (alreadyExists) {
            return res.status(400).json({
                success : false,
                message : "User already exists with this email"
            })
        }

        // never save the plain password, always save the hashed one
        const hashedPassword = await bcrypt.hash(password, 10)


        // role is not taken from req.body, so nobody can register themselves as admin
        const user = await User.create({
            name,
            email,
            password : hashedPassword
        })

        res.status(201).json({
            success : true,
            message : "User registered successfully",
            token : createToken(user),
            data : {
                _id : user._id,
                name : user.name,
                email : user.email,
                role : user.role
            }
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}




// login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success : false,
                message : "Email and password are required"
            })
        }

        // password has select : false in the model, so we ask for it here
        const user = await User.findOne({ email : email.toLowerCase() }).select("+password")

        // same message for wrong email and wrong password,
        // so nobody can find out which emails are registered
        if (!user) {
            return res.status(401).json({
                success : false,
                message : "Invalid email or password"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({
                success : false,
                message : "Invalid email or password"
            })
        }

        res.status(200).json({
            success : true,
            message : "Login successful",
            token : createToken(user),
            data : {
                _id : user._id,
                name : user.name,
                email : user.email,
                role : user.role
            }
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


// get logged in user's profile
// req.user is set by the protect middleware
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                success : false,
                message : "User not found"
            })
        }

        res.status(200).json({
            success : true,
            data : user
        })
    }
    catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}


module.exports = { registerUser, loginUser, getProfile }
