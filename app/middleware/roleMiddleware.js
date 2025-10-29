


exports.authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "please log in" })
        } if (!roles.includes(req.user.role)) {
            return res.status(400).json({ message: "Acess denied" })
        }
        next()
    }

}