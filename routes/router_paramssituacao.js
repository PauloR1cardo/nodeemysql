const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

router.get("/status/:situacao", function(req, res) {

    let sql = "SELECT * FROM produtos;";

    //res.render('home') //o arquivo dentro do views que vai ter o conteudo do site
    //res.end(); //-> nao ficar no loop
    conexao.query(sql, function(erro, resposta) {

        res.render("home", {

            produtos: resposta,
            situacao: req.params.situacao,
        
        });
    
    });

});

module.exports = router
