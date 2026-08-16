const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')


router.post('/', function(req, res) {
    const textSearch = req.body.pesquisa;
    const termos = textSearch.trim( /*remove espacos do inicio e fim */ ).split(/\s+/ /*quebra as linha onde tiver um ou mais espacos*/ ).map( /*funcao js pra 
        percorrer cada elemento */ palavra => `${palavra}*`).join(' ')
    
        console.log(textSearch)
    
        let sql = `SELECT *, MATCH(nome) AGAINST(? IN BOOLEAN MODE) AS revelancia FROM produtos WHERE MATCH(nome) AGAINST(? IN BOOLEAN MODE) ORDER BY revelancia DESC`;
   
        if (textSearch) {
   
            conexao.query(sql,[termos, termos] ,function(err, resposta) {
   
                if (err) throw err;
   
                console.log(resposta)
   
                res.render('home', {
   
                    produtos: resposta
   
                });
   
            });
   
        } else {
   
            res.redirect('/')
   
        }

    });
module.exports = router