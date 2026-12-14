const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')


// /:codigo pra ler o params
router.get("/formularioAltera/:codigo", function(req, res) {
    let codigo = req.params.codigo
    let sql = `SELECT * FROM produtos WHERE codigo = ?`;

    conexao.query(sql, [codigo], function(err, resposta) {

        if (err) throw err;

        // {produtos:resposta[0]} -> RETORNA NA RESPOSTA OS VALORES DA LISTA DA CONSULTA SQL
        else {

            res.render("formularioAltera", {

                produtos: resposta[0]

            });

            console.log(codigo);

        }

    });

});

module.exports = router