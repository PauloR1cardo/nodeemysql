const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

router.post('/add/user', function(req, res){
    let nome = req.body.nome1
    let senha = req.body.senha1 
    let sql = `INSERT INTO admin (nome, senha) VALUES (?, ?)`
    conexao.query(sql,[nome, senha], function(err, resposta){
        if (err) throw err;
        else{
            console.log(`Novo user ${nome} adicionado`)
            res.redirect('/admin')
        }

    })
    console.log(nome, senha)
})
module.exports = router