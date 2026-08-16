const express = require("express");
const mysql = require("mysql2");

const conexao = require('../database/mysql')
function validar(nome, senha,codigo, req, res) {
    let sqlname = `SELECT * FROM admin WHERE nome = ?`;
    let sqlpasswd = `SELECT * FROM admin WHERE senha = ?`;


    conexao.query(sqlname,[nome], function(err, resposta) {

        if (err) throw err;

        else {
          if(resposta && resposta.length>0)
          {
            conexao.query(sqlpasswd,[senha], function(err,resposta){
                if(err) throw err;
                else{
                    if(resposta && resposta.length>0){
                       let sqlusers = `SELECT * FROM admin`
                       conexao.query(sqlusers, function(err, resposta){
                         if (err) throw err;
                         else{
                          console.log(resposta)
                        res.render('admin', {users: resposta})
                         }
                       })
                        
                      }
                      else{res.redirect('/')}
                    }
            })
          }
          else{
            res.redirect('/')
          }
            
        }
    });
}

module.exports = validar;