
const mysql = require("mysql2");
 //colocar as informacoes do bancoi de dados no .env e depois exporta pra aqui
const conexao = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "nodecommysql",
});


conexao.connect((err) => {
    if (err) console.error("Erro ao conectar no MySQL:", err);
    else console.log("Banco de dados conectado com sucesso!");
});

// Exportar conexão 
module.exports = conexao;
