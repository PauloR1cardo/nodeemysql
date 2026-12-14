const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql') 
const fs = require("fs");
const fileupload = require("express-fileupload");


router.post("/cadastrar", function(req, res) {
    try {
        /*console.log(req.body)
        console.log(req.files.imagem.name) */
        let nome = req.body.nome;
        let valor = req.body.valor;
        let imagem = req.files.imagem.name; //pega o name da image

        //validar o nome do produto e o valor
        if (nome == '' || valor == '' || isNaN(valor)) {
            res.redirect('/status/falhacadastro')
        } else {
           
            //sql
            let sql = `insert into produtos (nome, valor, image) values (?,?,?);`;

            //executar comando sql
            conexao.query(sql,[nome, valor, imagem], function(erro, respota) {
                if (erro) throw erro;
                
                //se nao der erro
                req.files.imagem.mv(__dirname + "/../imagens/" + req.files.imagem.name); //move a imagem pra pasta
               
                console.log(respota);
            
            });

            res.redirect("/status/sucesscadastro");
        }

    } catch (err) {
        
        res.redirect("/status/falhacadastro");
    
    }
});

module.exports = router