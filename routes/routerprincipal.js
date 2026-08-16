const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

// rota principal
router.get("/", function(req, res) {
    let sql = "SELECT * FROM produtos;";
    //res.render('home') em ../views/home
    //res.end(); //-> Sem loop
    conexao.query(sql, function(erro, resposta) {
        res.render("home", {
            produtos: resposta,
        });
    });
});
module.exports = router
