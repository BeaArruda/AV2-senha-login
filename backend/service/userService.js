const bcrypt = require('bcryptjs')
const repo = require('../repository/userRepository')

const register = async (login, senha, res) => {

    if (!login || !senha) {
        return res.status(400).json({ msg: "Preencha os campos" })
    }

    repo.findUserByLogin(login, async (err, result) => {

        if (err) {
            console.log("ERRO NO SELECT:", err)
            return res.status(500).json({ msg: "Erro no servidor" })
        }

        if (result.length > 0) {
            return res.status(400).json({ msg: "Usuário já existe" })
        }

        try {
            const hash = await bcrypt.hash(senha, 10)

            repo.createUser(login, hash, (err) => {
                if (err) {
                    console.log("ERRO NO INSERT:", err)
                    return res.status(500).json({ msg: "Erro no servidor" })
                }

                res.json({ msg: "Usuário cadastrado" })
            })

        } catch (e) {
            console.log("ERRO BCRYPT:", e)
            return res.status(500).json({ msg: "Erro ao criptografar senha" })
        }
    })
}

const login = (login, senha, res) => {

    repo.findUserByLogin(login, async (err, result) => {

        if (err) {
            console.log("ERRO NO SELECT:", err)
            return res.status(500).json({ msg: "Erro no servidor" })
        }

        if (result.length === 0) {
            return res.status(401).json({ msg: "Usuário não encontrado" })
        }

        const user = result[0]

        const valid = await bcrypt.compare(senha, user.senha)

        if (!valid) {
            return res.status(401).json({ msg: "Senha inválida" })
        }

        res.json({ msg: "Login OK" })
    })
}

module.exports = {
    register,
    login
}