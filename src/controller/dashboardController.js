const prisma = require("../lib/prisma")

module.exports.dashboard = async (req, res) => {
    try {
        const userId = req.user.userId

        const income = await prisma.income.aggregate({
            where: { userId },
            _sum: { amount: true }
        })

        const expenses = await prisma.expense.aggregate({
            where: { userId },
            _sum: { amount: true }
        })

        const budgets = await prisma.budget.findMany({
            where: { userId }
        })

        const totalIncome = income._sum.amount || 0
        const totalExpense = expenses._sum.amount || 0
        const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0)

        res.json({
            totalIncome,
            totalExpense,
            remainingBudget: totalBudget - totalExpense
        })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
