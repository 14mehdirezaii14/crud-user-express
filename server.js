const express = require('express')

const app = express();

const userRoutes = require('./routes/users')
const auth = require('./middleware/auth')
const errorHandler = require("./middleware/errorHandler")

app.use(express.json())
app.use('/users', userRoutes)
app.use(errorHandler)

app.listen(3000, () => {
    console.log('app running')
})