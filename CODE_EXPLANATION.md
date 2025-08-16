# Explicação Detalhada do Código do Projeto

Este documento fornece uma explicação linha a linha (ou por bloco lógico) de todos os arquivos relevantes do projeto, servindo como material de apoio para compreensão e elaboração de avaliações.

## 1. Arquivo: `.env`

Este arquivo é usado para armazenar variáveis de ambiente, que são configurações que podem mudar dependendo do ambiente (desenvolvimento, produção, etc.) sem a necessidade de alterar o código-fonte.

```
PORT=5000
```

*   **`PORT=5000`**: Define a variável de ambiente `PORT` com o valor `5000`. Isso significa que o servidor Node.js, ao ser iniciado, tentará escutar na porta 5000, a menos que outra porta seja especificada de forma diferente no código ou no ambiente de execução.

## 2. Arquivo: `package.json`

Este arquivo é o coração de qualquer projeto Node.js. Ele contém metadados sobre o projeto e gerencia suas dependências e scripts.

```json
{
  "name": "sistema-de-login-e-cadastro",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": "",
  "dependencies": {
    "bcryptjs": "^3.0.2",
    "cors": "^2.8.5",
    "dotenv": "^17.2.1",
    "express": "^5.1.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.17.1"
  }
}
```

*   **`"name": "sistema-de-login-e-cadastro"`**: Define o nome do projeto.
*   **`"version": "1.0.0"`**: Indica a versão atual do projeto.
*   **`"main": "server.js"`**: Especifica o ponto de entrada principal do aplicativo. Quando você executa `node .` ou `npm start` (se houver um script `start`), o Node.js procurará por `server.js`.
*   **`"scripts"`**: Um objeto que contém comandos de script que podem ser executados usando `npm run <script-name>`.
    *   **`"test": "echo \"Error: no test specified\" && exit 1"`**: Um script de teste padrão que simplesmente exibe uma mensagem de erro e sai. Indica que não há testes configurados para o projeto.
*   **`"keywords": []`**: Uma lista de palavras-chave que descrevem o projeto. Atualmente vazia.
*   **`"author": ""`**: O nome do autor do projeto. Atualmente vazio.
*   **`"license": "ISC"`**: A licença sob a qual o projeto é distribuído.
*   **`"description": ""`**: Uma breve descrição do projeto. Atualmente vazia.
*   **`"dependencies"`**: Um objeto que lista todas as bibliotecas de terceiros que o projeto precisa para funcionar em produção.
    *   **`"bcryptjs": "^3.0.2"`**: Uma biblioteca para hash de senhas. Essencial para segurança em sistemas de autenticação.
    *   **`"cors": "^2.8.5"`**: Middleware para Express.js que permite o Cross-Origin Resource Sharing (CORS), controlando quais domínios podem fazer requisições ao seu servidor.
    *   **`"dotenv": "^17.2.1"`**: Biblioteca para carregar variáveis de ambiente de um arquivo `.env` para `process.env`.
    *   **`"express": "^5.1.0"`**: O framework web para Node.js usado para construir a API e servir arquivos estáticos.
    *   **`"jsonwebtoken": "^9.0.2"`**: Uma implementação de JSON Web Tokens (JWT) para Node.js. Usado para criar e verificar tokens de autenticação.
    *   **`"mongoose": "^8.17.1"`**: Uma biblioteca de modelagem de objetos (ODM) para Node.js e MongoDB. Simplifica a interação com o banco de dados MongoDB.

## 3. Arquivo: `server.js`

Este é o arquivo principal do servidor backend. Ele configura o servidor web usando Express.js e serve os arquivos estáticos do frontend.

```javascript
const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 6000
app.listen(PORT,() => console.log(`Servidor Rodando na Porta http://localhost:${PORT}`));
```

*   **`const express = require('express');`**: Importa o módulo `express`, que é o framework web usado para construir o servidor.
*   **`const path = require('path');`**: Importa o módulo `path` nativo do Node.js, que fornece utilitários para trabalhar com caminhos de arquivos e diretórios.
*   **`require('dotenv').config();`**: Carrega as variáveis de ambiente do arquivo `.env` para `process.env`. Isso permite que o aplicativo acesse configurações como a porta do servidor.
*   **`const app = express();`**: Cria uma instância do aplicativo Express. Esta instância será usada para configurar rotas, middleware e iniciar o servidor.
*   **`app.use(express.static(path.join(__dirname, 'public')));`**: Configura um middleware para servir arquivos estáticos.
    *   `express.static()`: É uma função middleware embutida no Express para servir arquivos estáticos.
    *   `path.join(__dirname, 'public')`: Constrói o caminho absoluto para o diretório `public`. `__dirname` é uma variável global do Node.js que contém o caminho do diretório do arquivo atual (`server.js`). Isso garante que os arquivos estáticos sejam encontrados corretamente, independentemente de onde o script é executado.
    *   Qualquer arquivo dentro do diretório `public` (como `index.html`, `style.css`, `script.js`) será acessível diretamente pelo navegador.
*   **`app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});`**: Define uma rota para requisições HTTP GET para o caminho raiz (`/`).
    *   `req`: Objeto de requisição, contém informações sobre a requisição HTTP recebida.
    *   `res`: Objeto de resposta, usado para enviar uma resposta HTTP de volta ao cliente.
    *   **`res.sendFile(path.join(__dirname, 'public', 'index.html'));`**: Envia o arquivo `index.html` localizado no diretório `public` como resposta à requisição. Isso faz com que a página HTML seja exibida no navegador quando o usuário acessa a URL base do servidor.
*   **`const PORT = process.env.PORT || 6000`**: Define a porta em que o servidor irá escutar.
    *   `process.env.PORT`: Tenta obter o valor da variável de ambiente `PORT` (definida no `.env` ou no ambiente de execução).
    *   `|| 6000`: Se `process.env.PORT` não estiver definido (ou for falso/nulo), a porta padrão será `6000`.
*   **`app.listen(PORT,() => console.log(`Servidor Rodando na Porta http://localhost:${PORT}`));`**: Inicia o servidor Express para escutar na porta definida.
    *   `app.listen(PORT, ...)`: Faz com que o aplicativo Express comece a aceitar conexões na porta especificada.
    *   `() => console.log(...)`: Uma função de callback que é executada assim que o servidor começa a escutar. Ela imprime uma mensagem no console indicando que o servidor está rodando e em qual URL.

## 4. Arquivo: `public/index.html`

Este é o arquivo HTML principal que define a estrutura da página web para o sistema de login e cadastro.

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <title>sistema de login</title>
    <meta charset="UTF=8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css" >
</head>

<body>
<div class="container">
<h1>Autenticação</h1>
<div class="form-selector">

    <button id="show-login-btn" class="active">Entrar</button>
    <button id="show-register-btn">Cadastrar</button>
    
    </div>
    <div id="login-container" class="form-container">
    <form id="login-form">
    <input type="text" id="login-username" placeholder="Usuário" required>
    <input type="text" id="login-password" placeholder="Senha" required>
    <button type="submit">Entrar</button>




    </form>
</div>
     <div id="register-container" class="form-container hidden">
    <form id="register-form">
    <input type="text" id="register-username" placeholder="Novo Usuário" required>
    <input type="text" id="register-password" placeholder="Nova Senha" required>
     <button type="submit">Cadastrar</button>
    </form>


</div>
<div id="message"></div>


<script src="script.js"></script>


</body>

</html>
```

*   **`<!DOCTYPE html>`**: Declaração do tipo de documento, informando ao navegador que é um documento HTML5.
*   **`<html lang="pt-BR">`**: A tag raiz do documento HTML, especificando que o idioma do conteúdo é português do Brasil.
*   **`<head>`**: Contém metadados sobre o documento, como título, codificação de caracteres e links para folhas de estilo.
    *   **`<title>sistema de login</title>`**: Define o título da página que aparece na aba do navegador.
    *   **`<meta charset="UTF=8">`**: Especifica a codificação de caracteres para o documento, garantindo que caracteres especiais sejam exibidos corretamente.
    *   **`<meta name="viewport" content="width=device-width, initial-scale=1.0">`**: Configura a viewport para dispositivos móveis, garantindo que a página seja responsiva.
    *   **`<link rel="stylesheet" href="style.css" >`**: Linka a folha de estilo externa `style.css` ao documento HTML, aplicando os estilos definidos nela.
*   **`<body>`**: Contém todo o conteúdo visível da página web.
    *   **`<div class="container">`**: Um contêiner principal para centralizar e estilizar o conteúdo da autenticação.
    *   **`<h1>Autenticação</h1>`**: Um cabeçalho de nível 1 para o título da seção.
    *   **`<div class="form-selector">`**: Um contêiner para os botões que alternam entre os formulários de login e cadastro.
        *   **`<button id="show-login-btn" class="active">Entrar</button>`**: Botão para exibir o formulário de login. Possui um `id` para ser manipulado via JavaScript e a classe `active` para indicar que está selecionado por padrão.
        *   **`<button id="show-register-btn">Cadastrar</button>`**: Botão para exibir o formulário de cadastro. Possui um `id` para ser manipulado via JavaScript.
    *   **`<div id="login-container" class="form-container">`**: Contêiner para o formulário de login. Possui um `id` e a classe `form-container` para estilização.
        *   **`<form id="login-form">`**: O formulário de login.
            *   **`<input type="text" id="login-username" placeholder="Usuário" required>`**: Campo de entrada para o nome de usuário. `required` indica que o campo não pode ser vazio.
            *   **`<input type="text" id="login-password" placeholder="Senha" required>`**: Campo de entrada para a senha. `required` indica que o campo não pode ser vazio.
            *   **`<button type="submit">Entrar</button>`**: Botão para enviar o formulário de login.
    *   **`<div id="register-container" class="form-container hidden">`**: Contêiner para o formulário de cadastro. Possui um `id`, a classe `form-container` e a classe `hidden` para que esteja oculto por padrão.
        *   **`<form id="register-form">`**: O formulário de cadastro.
            *   **`<input type="text" id="register-username" placeholder="Novo Usuário" required>`**: Campo de entrada para o novo nome de usuário.
            *   **`<input type="text" id="register-password" placeholder="Nova Senha" required>`**: Campo de entrada para a nova senha.
            *   **`<button type="submit">Cadastrar</button>`**: Botão para enviar o formulário de cadastro.
    *   **`<div id="message"></div>`**: Um elemento `div` vazio com o `id` `message`, provavelmente para exibir mensagens ao usuário (ex: erros, sucesso).
    *   **`<script src="script.js"></script>`**: Inclui o arquivo JavaScript `script.js` no final do `<body>`. Isso garante que o HTML seja carregado antes que o JavaScript tente manipulá-lo.

## 5. Arquivo: `public/script.js`

Este arquivo JavaScript lida com a lógica de interação do usuário no frontend, especificamente a alternância entre os formulários de login e cadastro.

```javascript
const loginContainer = document.getElementById('login-container');
const registerContainer = document.getElementById('register-container');
const showLoginBtn = document.getElementById('show-login-btn');
const showRegisterBtn = document.getElementById('show-register-btn');
        function toggleForms(formToShow, buttonToActivate){
            loginContainer.classList.add('hidden');
            registerContainer.classList.add('hidden');
            formToShow.classList.remove('hidden');
            showLoginBtn.classList.remove('active');
            showRegisterBtn.classList.remove('active');
            buttonToActivate.classList.add('active');
            document.getElementById('message').textContent = '';
        }

        showLoginBtn.addEventListener('click', () =>
        toggleForms(loginContainer,showLoginBtn));
        showRegisterBtn.addEventListener('click', () => toggleForms(registerContainer, showRegisterBtn));
```

*   **`const loginContainer = document.getElementById('login-container');`**: Obtém uma referência ao elemento HTML com o `id` `login-container` (o contêiner do formulário de login) e a armazena na constante `loginContainer`.
*   **`const registerContainer = document.getElementById('register-container');`**: Obtém uma referência ao elemento HTML com o `id` `register-container` (o contêiner do formulário de cadastro) e a armazena na constante `registerContainer`.
*   **`const showLoginBtn = document.getElementById('show-login-btn');`**: Obtém uma referência ao botão "Entrar" e a armazena na constante `showLoginBtn`.
*   **`const showRegisterBtn = document.getElementById('show-register-btn');`**: Obtém uma referência ao botão "Cadastrar" e a armazena na constante `showRegisterBtn`.
*   **`function toggleForms(formToShow, buttonToActivate){ ... }`**: Define uma função chamada `toggleForms` que recebe dois argumentos: `formToShow` (o contêiner do formulário a ser exibido) e `buttonToActivate` (o botão que deve ser marcado como ativo).
    *   **`loginContainer.classList.add('hidden');`**: Adiciona a classe `hidden` ao contêiner de login, ocultando-o.
    *   **`registerContainer.classList.add('hidden');`**: Adiciona a classe `hidden` ao contêiner de cadastro, ocultando-o.
    *   **`formToShow.classList.remove('hidden');`**: Remove a classe `hidden` do contêiner do formulário que deve ser exibido, tornando-o visível.
    *   **`showLoginBtn.classList.remove('active');`**: Remove a classe `active` do botão "Entrar".
    *   **`showRegisterBtn.classList.remove('active');`**: Remove a classe `active` do botão "Cadastrar".
    *   **`buttonToActivate.classList.add('active');`**: Adiciona a classe `active` ao botão que foi clicado, marcando-o como selecionado.
    *   **`document.getElementById('message').textContent = '';`**: Limpa qualquer texto que possa estar presente no elemento com o `id` `message`.
*   **`showLoginBtn.addEventListener('click', () =>
        toggleForms(loginContainer,showLoginBtn));`**: Adiciona um "ouvinte de evento" ao botão "Entrar". Quando o botão é clicado, a função de callback é executada, chamando `toggleForms` para exibir o formulário de login e ativar o botão "Entrar".
*   **`showRegisterBtn.addEventListener('click', () => toggleForms(registerContainer, showRegisterBtn));`**: Adiciona um "ouvinte de evento" ao botão "Cadastrar". Quando o botão é clicado, a função de callback é executada, chamando `toggleForms` para exibir o formulário de cadastro e ativar o botão "Cadastrar".

## 6. Arquivo: `public/style.css`

Este arquivo CSS define a aparência visual dos elementos HTML na página de login e cadastro.

```css
body {
  font-family: "Segoe UI", Tahona, Verdana, sans-serif;
  background-color: #121212;
  color: #e0e0e0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0px;
  line-height: 1.6;
}

.container {
  background-color: #1e1e1e;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.5);
  max-width: 400px;
}

h1 {
  font-size: 2.2em;
  color: #4a90e2;
  margin-bottom: 20px;
}

.form-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.form-selector button {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  cursor: pointer;
  background-color: #333333;
  color: #e0e0e0;
  transition: background-color 0.3s, transform 0.2s;
}

.form-selector button.active {
  background-color: #4a90e2;
  color: #ffffff;
  font-weight: bold;
}

.form-selector button:hover {
  background-color: #444444;
  transform: translateY(-2px);
}

.form-selector button.active:hover {
  background-color: #4a90e2;
}

.form-container {
  display: flex;
  flex-direction: column;
}

.form-container.hidden {
  display: none;
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input {
  padding: 12px;
  background-color: #2a2a2a;
  border: 1px solid #444444;
  border-radius: 8px;
  font-size: 1em;
  transition: border-color 0.3s;
  color: #e0e0e0;
}

input:focus {
  outline: none;
  border-color: #4a90e2;
}
button[type="submit"] {
  padding: 12px;
  background-color: #4a90e2;
  color: #ffffff;
  boder: none;
  border-radius: 8px;
  font-size: 1.1em;
  cursor: pointer;
  transition: background-color 0.3s transform 0.2s;
  font-weight: bold;
}

button[type"submit"]:hover {
  background-color: #3b7ad1;
  transform: translateY(-2px);
}

.hidden {
  display: none;
}
#message {
  margin-top: 20px;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
}