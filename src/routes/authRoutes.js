const express = require("express")
const router = express.Router()

const { signupMiddleware, loginMiddleware } = require("../middleware/middleware")
const authController = require("../controller/authController")

router.post("/signup", signupMiddleware, authController.signup)
router.post("/login", loginMiddleware, authController.login)

module.exports = router
