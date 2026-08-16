const conexao = require('../database/mysql')
function registrar( nome, senha, req, res){
   
    let sql = `INSERT INTO admin (nome, senha) VALUES (?, ?)`
conexao.query(sql, [nome, senha], function(err, resposta){
    if(err) throw err;
    else{
        if(resposta ){
            
            res.redirect('/login')
            return "sucess";
        }
    }
}
)

}

module.exports = registrar