const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth")
const incomeController = require("../controller/incomeController")

router.post("/", auth, incomeController.addIncome)
router.get("/", auth, incomeController.getIncomes)

module.exports = router
