const db = require('../config/db')

const createUser = (login, senha, callback) => {
    const sql = "INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)"
    db.query(sql, [login, senha], callback)
}

const findUserByLogin = (login, callback) => {
    const sql = "SELECT * FROM desenvolvedor WHERE login = ?"
    db.query(sql, [login], callback)
}

module.exports = {
    createUser,
    findUserByLogin
}