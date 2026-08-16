const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

router.get('/', function(req, res){
    let sqluser = `SELECT * FROM admin`
    conexao.query(sqluser, function(err, resposta){
        if (err) throw err;
        else{
            res.render('admin', {users: resposta})
        }
    })
    
})

module.exports = router