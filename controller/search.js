const express = require('express')
const app = express()
const conexao = require('../database/mysql')

function search(value, req, res){
    
if(value){
    let sql = `SELECT * FROM produtos WHERE MATCH(nome) AGAINST('${value}' IN NATURAL LANGUAGE MODE)`

    conexao.query(sql, function(err, resposta){
        if (err) throw err;
        else{
            console.log(resposta)
            return res.json(resposta)
            console.log("Pesquisa realizada com sucesso")
            
        }
    })

}
}

module.exports = search

