const prisma = require("../lib/prisma")

module.exports.addBudget = async (req, res) => {
    try {
        const userId = req.user.userId
        const { category, amount } = req.body

        if (!category || !amount)
            return res.status(400).json({ error: "Category and amount required" })

        const budget = await prisma.budget.create({
            data: {
                category,
                amount: Number(amount),
                userId
            }
        })

        res.status(201).json(budget)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports.getBudgets = async (req, res) => {
    try {
        const userId = req.user.userId

        const budgets = await prisma.budget.findMany({
            where: { userId }
        })

        res.json(budgets)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
