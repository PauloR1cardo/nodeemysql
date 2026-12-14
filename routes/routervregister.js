const express = require('express')
const router = express.Router()
const conexao = require('../database/mysql')
const registrar = require('../controller/register')

router.post('/vregister', function(req, res) {
  
    const nome = req.body.nome;

    const password = req.body.passwd;
    const vregistro = registrar(nome, password, req, res)
      
  

    
});
module.exports = router