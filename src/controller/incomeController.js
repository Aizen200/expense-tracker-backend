const prisma = require("../lib/prisma")

module.exports.addIncome = async (req, res) => {
    try {
        const userId = req.user.userId
        const { incomeSource, amount } = req.body

        if (!incomeSource || !amount) {
            return res.status(400).json({ error: "Income source and amount required" })
        }

        const income = await prisma.income.create({
            data: {
                incomeSource,
                amount: Number(amount),
                userId
            }
        })

        res.status(201).json(income)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports.getIncomes = async (req, res) => {
    try {
        const userId = req.user.userId

        const incomes = await prisma.income.findMany({
            where: { userId },
            orderBy: { id: "desc" }
        })

        res.json(incomes)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
