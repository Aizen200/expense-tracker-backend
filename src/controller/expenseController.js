const prisma = require("../lib/prisma")

module.exports.addExpense = async (req, res) => {
    try {
        const userId = req.user.userId
        const { category, amount, date } = req.body

        if (!category || !amount)
            return res.status(400).json({ error: "Category and amount are required" })

        const expense = await prisma.expense.create({
            data: {
                category,
                amount: Number(amount),
                date: date ? new Date(date) : new Date(),
                userId
            }
        })

        res.status(201).json(expense)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports.getExpenses = async (req, res) => {
    try {
        const userId = req.user.userId

        const expenses = await prisma.expense.findMany({
            where: { userId },
            orderBy: { date: "desc" }
        })

        res.json(expenses)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
