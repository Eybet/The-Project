const jwt = require("jsonwebtoken")

const verifyToken = async (req, res, next) => {
    const token = req.headers["x-auth-token"]
    if (!token) {
        return res.status(401).json("You need to Login")
    }

    try {
        const decoded = await jwt.verify(token, process.env.SECRET_TOKEN)
        req.user = decoded
        next()
    } catch (err) {
        res.status(401).json("Invalid token")
    }
}

const verifyUserAndAdmin = async (req, res, next) => {
    const token = req.headers["x-auth-token"]
    if (!token) {
        return res.status(401).json("Token does not exist")
    }

    try {
        const decoded = await jwt.verify(token, process.env.SECRET_TOKEN)
        if (decoded.role === "admin") {
            req.user = decoded
            next()
        } else {
            res.status(403).json("You are not authorized")
        }
    } catch (err) {
        res.status(401).json("Invalid token")
    }
}

module.exports = { verifyToken, verifyUserAndAdmin }