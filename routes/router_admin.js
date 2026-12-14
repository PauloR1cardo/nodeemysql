const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

router.get('/admin', function(req, res){
    let cookkies = req.cookies
    if(cookkies && req.cookies.Isadmin === "true"){
    let sqluser = `SELECT * FROM admin`
    conexao.query(sqluser, function(err, resposta){
        if (err) throw err;
        else{
            res.render('admin', {users: resposta})
        }
    })}
    else{
        return res.redirect('/login')
    }
    
})

module.exports = router