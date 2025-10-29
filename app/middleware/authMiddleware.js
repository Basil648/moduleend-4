const jwt = require("jsonwebtoken")
require("dotenv").config()

exports.authUser = (req, res, next) => {
    try {
        const token = req.cookies?.token || req.headers.authorization?.split(" ")[1]
        if (!token) {
            return res.status(401).json({ message: "Athentication required" })
        }

        const verified = jwt.verify(token, process.env.secretkey)
        req.user = verified
        next()

    } catch (error) {
        return res.status(401).json({ message: `${error.message}` })
    }
}