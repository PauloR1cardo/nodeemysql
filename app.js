//Importar express
const express = require("express");

//App

//  chamar express() com app.
const app = express();

//Importar modulo express-handlebars tem no site cado de duvida
const { engine } = require("express-handlebars");

//importa o express do fileupload
const fileupload = require("express-fileupload");

//Importar file system pra manipular arquivos --> nativo do node, n precisa de npm
const fs = require("fs");

//Importar modulo mysql

const mysql = require("mysql2");
const {
    table
} = require("console");

//Configurar conexao Com mysql
const conexao = require('./database/mysql')

//importar registro
const registrar = require('./controller/register')

//chamar funcao de validacao de login
const validar = require('./controller/logincontroller');
const { text} = require("stream/consumers");

//rota pesquisar
const search = require('./controller/search')

//funcao da rota principal
const rota_principal = require('./routes/routerprincipal.js') 

//funcao da rota regiter (mostra o form de registrar)
const rota_register = require('./routes/routerregister.js')

//Verificacao do registro
const rota_vregister = require('./routes/routervregister.js')

//rota de registro de proutos
const rota_cadastro = require('./routes/routercadastrar.js')

//Rota login
const rota_login = require('./routes/routerlogin.js')

//rota vadmin
const rota_admin = require('./routes/routervadmin.js')

//rota remover produtos
const rota_rprodutos = require('./routes/router_rprodutos.js')

//rota da pesquisa
const rota_vsearch = require('./routes/routervsearch.js')

//rota de editar os produtos
const rota_editar = require('./routes/routereditar.js')

// Rota da mensagem de remover
const rota_rmensagem = require('./routes/router_rmessagem.js')

//Rota da mensagem de alterar
const rota_Amensagem = require('./routes/router_Amensagem.js')

//rota de criar o parametro das situacoes
const rota_psituacao = require('./routes/router_paramssituacao.js')
//rota do admin get
const rota_Admin = require('./routes/router_admin.js')

//Rota excluir user pelo painel admin
const rota_deletusers = require('./routes/router_paineladmin.js');
const { userInfo } = require("os");

//config apdrao, tem no site tbm do express-handlebars

// Configuração do express-handlebars
app.engine('handlebars', engine({
    helpers: {
       
        // Função auxiliar para verificar igualdade
        //cria a funcao codicionalIgualdade
        condicionalIgualdade: function(parametro1, parametro2, options) {
    
            return parametro1 === parametro2 ? options.fn(this) : options.inverse(this);
    
        }
    
    }

}));

app.set('view engine', 'handlebars');
app.set('views', './views');

// usar o json e manipualr dados via rota
app.use(express.json());
app.use(
    express.urlencoded({
        extended: false,
    })
); //tem que usar para tratar os dados dentro do formualrio como json, ja que tamo usando um from no html

app.use(express.static('./controller/functionadmin'))

//habilitar upload de arquivos do fileupload
app.use(fileupload());
app.use(express.static('./controller'))

//adicionar bootstrap
app.use("/bootstrap", express.static("./node_modules/bootstrap/dist")); //conectando na pasta pra fonte e etc

// Adicionar css
app.use("/css", express.static("./css")); //depois faz a chamada do css no main.handlebars

//adicionar a pasta da imgem
app.use("/imagens", express.static("./imagens"));



// Teste de conexao
conexao.connect(function(erro) {
    if (erro) throw erro;
    console.log("conexao efetuada e pronta");
});

//Rota principal
app.use('/', rota_principal)


//Rota do form de registro
app.use('/register', rota_register)

//Rota verificacao ou e autenticacao de registro
app.use('/vregister', rota_vregister)
// rota de cadastrar produto
app.use("/cadastrar", rota_cadastro)
   

//Rota de login
app.use("/login", rota_login)


//validacao admin
app.use('/admin', rota_admin)

//rota de remocao do produto
app.use("/remover", rota_rmensagem )
//mensagem alterar
app.use("/formularioAltera", rota_Amensagem)
//editar
app.use("/editar", rota_editar)


//pesquisa
app.use('/vsearch', rota_vsearch)

app.use('/admin', rota_Admin)
//deletar user pelo paine admin
app.use('/', rota_deletusers)
//adicionar users pelo painela admin
app.post('/add/user', function(req, res){
    let nome = req.body.nome1
    let senha = req.body.senha1 
    let sql = `INSERT INTO admin (nome, senha) VALUES (?, ?)`
    conexao.query(sql,[nome, senha], function(err, resposta){
        if (err) throw err;
        else{
            console.log(`Novo user ${nome} adicionado`)
            res.redirect('/admin')
        }

    })
    console.log(nome, senha)
})


    //Rota principal contendo situacao
app.use("/status", rota_psituacao)

//servidor
app.listen(8080, function() {
    console.log("localhost:8080");
});