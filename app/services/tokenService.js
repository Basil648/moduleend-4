const jwt = require("jsonwebtoken")
require("dotenv").config()


exports.generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id, username: user.username, role: user.role
        }, process.env.secretkey,
        { expiresIn: "1d" }
    )
}