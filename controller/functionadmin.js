const express = require('express')
const app = express()
const conexao = require('conexao')
function userlist(req, res){
    let sqlusers = `SELECT * FROM admin`
    conexao.query(sqlusers, function(err, resposta){
        if(err) throw err;
        else{
            
            res.redirect('/admin')
            console.log(resposta)
        }
    })
}