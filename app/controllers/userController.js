const bcrypt = require("bcryptjs")
const User = require("../models/userModel")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const { generateToken } = require("../services/tokenService")



//register
exports.register = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password, role } = req.body
        const hashedpassaword = await bcrypt.hash(password, 10)
        const newUser = new User({ firstname, lastname, email, username, password: hashedpassaword, role })
        await newUser.save()
        return res.status(200).json({
            message: "User registered successfully",
            userInfo: newUser
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

//login
exports.login = async (req, res) => {
    try {
        const { email, username, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "invalid password" })
        }
        const token = generateToken(user)
        res.cookie("token", token)
        return res.status(200).json({
            message: "Login successfull",
            token: token
        })
    } catch (error) {
        res.status(500).json({ message: "Login error", error })
    }
}