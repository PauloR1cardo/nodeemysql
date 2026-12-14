const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')

router.post('/vsearch', function(req, res) {
    const textSearch = req.body.pesquisa;

    if (textSearch && textSearch.trim() !== '') {
        // Usa wildcard (%) para buscar a palavra em qualquer parte do nome do produto
        const termoBusca = `%${textSearch.trim()}%`;

        console.log('Termo da busca (LIKE):', termoBusca);

        let sql = `
            SELECT * FROM produtos 
            WHERE nome LIKE ?
        `;
        
        conexao.query(sql, [termoBusca], function(err, resposta) {
            if (err) {
                console.error(err);
                return res.status(500).send("Erro ao realizar a busca.");
            }

            console.log("Resultados encontrados:", resposta);
            
            res.render('home', {
                produtos: resposta
            });
        });

    } else {
        res.redirect('/');
    }
});

module.exports = router;