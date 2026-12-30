
const jwt = require('jsonwebtoken')
require('dotenv').config()
const { error } = require('./util')

const authenticate = (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
        return res.json(error("Invalid token"))
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET)

        console.log("new req:", req.url, "by user", req.user)

        next()
    }
    catch (err) {
        return res.status(401).json(error("Invalid token"))
    }
}

module.exports = { authenticate }
