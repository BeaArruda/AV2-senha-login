const express = require('express')
const router = express.Router()
const service = require('../service/userService')

router.post('/register', (req, res) => {
    const { login, senha } = req.body
    service.register(login, senha, res)
})

router.post('/login', (req, res) => {
    const { login, senha } = req.body
    service.login(login, senha, res)
})

module.exports = router