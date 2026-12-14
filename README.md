Instalar dependencias:
npm install express
npm install mysql2
npm install cookie-parser
npm install bootstrap
npm install dotenv-safe
npm install express
npm install express-fileupload
npm install express-handlebars
npm install jsonwebtoken
npm install nodemon

Rotas principais:
/
/admin
/login



Estrutura
.
├──
├──controller
    └──f_auth_admin.js
    └──functionadmin.js
    └──register.js
    └──search.js
    └──validarJWT.js //consegui nao
├──css
   └──csstyle.css
├──database
   └──mysql.js
├──imagens
├──node_modules
├──routes
   └──auth_admin.js
   └──router_adduser.js
   └──router_admin.js
   └──router_Amensagem.js
   └──router_loginmsg.js
   └──router_paineladmin.js
   └──router_paramssituacao.js
   └──router_rmessagem.js
   └──routercadastrar.js
   └──routereditar.js
   └──routerlogin.js
   └──routerprincipal.js
   └──routerregister.js
   └──routervregister.js
   └──routervsearch.js
└──views
    ├──home.handlebars
    └──layouts
        └──main.handlebars
    └── partials
        └── mensagens.handlebars
        └── admin.handlebars
        └──formregistro.handlebars
        └──formularioAltera.handlebars
        └──home.handlebars
        └──login.handlebars
├──.env    
├──.env.example
├──app.js
├──package-lock.json
├──package.json
├──README.md

# nodeemysql
# nodeemysql
