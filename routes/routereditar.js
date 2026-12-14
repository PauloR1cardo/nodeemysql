const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')
const fs = require('fs')

router.post("/editar", function(req, res) {

    //obter os dados
    let nome = req.body.nome;
    let valor = req.body.valor;
    let codigo = req.body.codigo;
    let nomeImagem = req.body.nomeImagem;

    //validar nome do produto e valor
    if (nome == '' || valor == '' || isNaN(valor)) {

        res.redirect('/status/falhaaoeditar')

    } else {

        // imagem --> nome do name da html
        //verificacao da imagem corrigindo bud da imagem vazia
        try {
            let newimagem = req.files.imagem.name;
            let imagem = req.files.imagem;

            //valor e numero ent n precisa de ''
            let sql = `UPDATE produtos SET nome=?, valor = ?, image = ? WHERE codigo = ?`

            //executar comando sql
            conexao.query(sql,[nome, valor, imagem.name, codigo  ], function(err, resposta) {

                //caso falhe
                if (err) throw err;

                else {
                    // /../imagens 
                    //remover imagem antiga
                    fs.unlink =
                        (__dirname + "/../imagens/" + nomeImagem,
                            () => {
                                console.log("Falha ao remover a imagem");
                            });

                    //cadastrar imagem
                    imagem.mv(__dirname + "/../imagens/" + imagem.name);
                    res.redirect('/status/sucessedicao')
                
                }
            
            });
        
        } catch (erro) {
        
        
            let sql = `UPDATE produtos SET nome= ?, valor = ? WHERE codigo = ?`;
        
            conexao.query(sql,[nome, valor, codigo ], function(err, respota) {
                if (err) {
        
                    throw err;
        
                }
        
                res.redirect("/status/sucessedicao");
        
            });
        
        }

    }

});
module.exports = router