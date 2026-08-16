const express = require('express')
const router = express.Router()
const validar = require('../controller/logincontroller')

router.post("/", function(req, res) {
    let adminname = req.body.nomeadmin;
    let senhaadmin = req.body.senhaadmin;
    let codigo = req.body.codigo
    validar(adminname, senhaadmin,codigo, req, res)
  


});

module.exports = router

