const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const prisma = require("../lib/prisma")

module.exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existing = await prisma.user.findUnique({ where: { email } })
        if (existing) return res.status(409).json({ error: "User exists" })

        const hashed = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: { name, email, password: hashed }
        })

        res.status(201).json({ user })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) return res.status(404).json({ error: "User not found" })

        const valid = await bcrypt.compare(password, user.password)
        if (!valid) return res.status(401).json({ error: "Wrong credentials" })

        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.json({ token })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}
