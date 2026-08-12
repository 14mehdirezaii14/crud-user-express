const auth = (req, res, next) => {
    console.log('auth')
    const token = req.headers.token;
    if (token === "12345") {
        next()
    } else {
        res.status(401).send("token invalid")
    }
}

module.exports = auth