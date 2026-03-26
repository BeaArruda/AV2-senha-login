require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

const userRoutes = require('./controller/userController')

app.use('/', userRoutes)

const PORT = process.env.PORT || 3027

app.listen(PORT, () => {
    console.log("Servidor rodando na porta", PORT)
})