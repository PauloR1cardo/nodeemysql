const conexao = require("../database/mysql")
const v_users = `SELECT nome, senha FROM admin WHERE nome =? AND senha =? ` 
function authlogin(username, password, callback){
    conexao.query(v_users,[username, password], function(err, res){
        if (err) return callback(0)
        if( res && res.find(u=>res.length>0 && u.nome === username && u.senha === password)){
            return callback(1)
        }
        return callback(0)
    }
    )

}
module.exports = authlogin