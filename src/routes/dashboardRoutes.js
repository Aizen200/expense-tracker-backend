const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth")
const dashboardController = require("../controller/dashboardController")

router.get("/", auth, dashboardController.dashboard)

module.exports = router
