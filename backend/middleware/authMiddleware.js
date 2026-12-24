const jwt = require('jsonwebtoken')


// checks if the user is logged in
// frontend / postman must send the header ->  Authorization : Bearer <token>
const protect = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success : false,
            message : "Not logged in, token missing"
        })
    }

    // "Bearer abc123"  ->  "abc123"
    const token = authHeader.split(" ")[1]

    try {
        // if the token is fake or expired, verify will throw an error
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // now every route after this can use req.user.id and req.user.role
        req.user = { id : decoded.id, role : decoded.role }

        next()
    }
    catch (error) {
        return res.status(401).json({
            success : false,
            message : "Invalid or expired token"
        })
    }
}


// only admin can go ahead
// always use this AFTER protect, because it needs req.user
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        return next()
    }

    res.status(403).json({
        success : false,
        message : "Only admin can do this"
    })
}


module.exports = { protect, adminOnly }
