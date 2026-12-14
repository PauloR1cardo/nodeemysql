const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')
const fs = require('fs')

router.get("/remover/:codigo/:image", function(req, res) {
    try {
        let codigo = req.params.codigo
        //Comando sql armazena na variavel sql
        let sql = `DELETE FROM produtos WHERE codigo = ?`;
       
        //executando o comando
        conexao.query(sql, [codigo], function(err, resposta) {
       
            //caso retorne erro
            if (err) throw err;
            // /../imagens
            fs.unlink(__dirname + "/../imagens/" + req.params.image, (err_imagem) => {
                if (err_imagem) {
                    
                    console.log("falha ao remover a imagem");
                
                } else {

                    console.log("Imagem removida");
                
                }
            
            });
        
        });
        
        res.redirect("/status/sucessremov");
    
    } catch (err) {
      
        res.redirect('/status/falhaoaremover')
    
    }

});

module.exports = router