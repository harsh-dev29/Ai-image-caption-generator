const userModel = require("../models/user.model")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerController(req, res) {
    const { username, password } = req.body
    const isUserExists = await userModel.findOne({
        username
    })
    if (isUserExists) {
        return res.status(409).json({
            message: "username already exists"
        })
    }
    const user = await userModel.create({
        username,
        password: await bcrypt.hash(password, 10)
    }).select('-password')

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.cookie("token", token)

    res.status(201).json({
        message: "User Registered successfully",
        user
    })
}

async function loginController(req, res) {
    const { username, password } = req.body

    const user = await userModel.findOne({
        username: username
    })
    if (!user) {
        return res.status(401).json({
            message: "User account not found [invalid username]"
        })
    }
    const isPasswordValid = bcrypt.compare(password, user.password)

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.cookie("token", token)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid Password"
        })
    }

    res.status(200).json({
        message: "User loggedIn Successfully",
        user,
    }).select('-password')
}

module.exports = {
    registerController,
    loginController
}