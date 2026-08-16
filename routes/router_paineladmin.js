const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

//deletar user no painel admin
router.get('/delete/user/:nome/:senha/:id', function(req, res){
    let nome = req.params.nome
    let senha = req.params.senha
    let id = req.params.id
    let sql = `DELETE FROM admin WHERE id = ?`
    conexao.query(sql,[id], function(err, resposta){
        if (err) throw err;
        else{
            console.log(`User ${nome} removido`)
            res.redirect('/admin')
        }
    })

        
    
   
})
module.exports = router