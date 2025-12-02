const express = require("express")
require("dotenv").config()

const authRoutes = require("./src/routes/authRoutes")
const budgetRoutes = require("./src/routes/budgetRoutes")
const dashboardRoutes = require("./src/routes/dashboardRoutes")
const expenseRoutes = require("./src/routes/expenseRoutes")
const incomeRoutes = require("./src/routes/incomeRoutes")

const app = express()
app.use(express.json())

app.use("/auth", authRoutes)
app.use("/budget", budgetRoutes)
app.use("/dashboard", dashboardRoutes)
app.use("/expense", expenseRoutes)
app.use("/income", incomeRoutes)

app.listen(3000, () => console.log("Server running on port 3000"))
