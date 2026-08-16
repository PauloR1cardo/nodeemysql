
const mysql = require("mysql2");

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

// Exporta a conexão pronta
module.exports = conexao;
