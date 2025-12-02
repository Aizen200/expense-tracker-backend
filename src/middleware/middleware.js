module.exports.signupMiddleware = (req, res, next) => {
    const { name, email, password } = req.body
    if (!name || !email || !password)
        return res.status(400).json({ message: "All fields required" })
    if (!email.includes("@"))
        return res.status(400).json({ message: "Invalid email" })
    next()
}

module.exports.loginMiddleware = (req, res, next) => {
    const { email, password } = req.body
    if (!email || !password)
        return res.status(400).json({ message: "Email & password required" })
    next()
}
