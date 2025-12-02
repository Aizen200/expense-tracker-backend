const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth")
const budgetController = require("../controller/budgetController")

router.post("/", auth, budgetController.addBudget)
router.get("/", auth, budgetController.getBudgets)

module.exports = router
