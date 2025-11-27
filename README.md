## 📄 README.md: Projeto CoffeeTech ☕ - Caça-Bugs

Este repositório contém o Backend Node.js e o Frontend estático para a startup CoffeeTech. O projeto foi desenvolvido como um exercício de "Caça-Bugs" para garantir a correta configuração do servidor Express, a conexão com o MySQL e a implementação das operações básicas de CRUD (Create, Read, Delete).

-----

## 🚀 Como Iniciar o Projeto

Siga estes passos para configurar e rodar o projeto localmente.

### 1\. Pré-requisitos

Certifique-se de ter instalado:

  * **Node.js** (versão 14 ou superior)
  * **MySQL** (com acesso de usuário `root` ou um usuário configurado)

### 2\. Configuração do Ambiente (Backend)

Crie a pasta principal `projeto-coffeetech` e adicione os seguintes arquivos:

1.  **Instale as dependências:**

    ```bash
    npm install express mysql2 dotenv
    ```

2.  **Configure o arquivo `.env`:** Crie o arquivo **`.env`** na raiz do projeto e preencha com suas credenciais do MySQL.

    ```
    # .env
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=SUA_SENHA_AQUI
    DB_NAME=coffeetech
    ```

    *(A senha `DB_PASSWORD` deve ser sua senha do MySQL. Se você usa XAMPP/MAMPP e não tem senha, deixe o campo vazio: `DB_PASSWORD=`)*

3.  **Crie a Estrutura da Tabela:** Abra seu cliente MySQL e execute o seguinte comando para criar a tabela `usuarios` no banco de dados `coffeetech`:

    ```sql
    CREATE TABLE usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    ```

### 3\. Execução do Servidor

Na pasta raiz do projeto, inicie o servidor Node.js:

```bash
node server.js
```

Você deve ver as seguintes mensagens no terminal:

```
🔌 MySQL Conectado com Sucesso!
🚀 Servidor rodando na porta 3000
```

-----

## 📋 Arquivos e Funcionalidades

### 📂 Estrutura do Projeto

```
/projeto-coffeetech
├── .env
├── db.js
├── server.js
├── package.json
└── /public
    ├── index.html
    └── admin.html (CRUD)
```

### `server.js` (Backend)

O servidor Express foi configurado para:

  * **Middleware:** Usar `express.json()` (para ler requisições JSON) e `express.static('public')` (para servir o frontend).
  * **Conexão:** Gerenciar a conexão assíncrona com o MySQL antes de iniciar o servidor (garantindo que o banco esteja ativo).
  * **Rotas CRUD:** Implementar uma API básica para a tabela `usuarios`:
      * `GET /api/subscribers`: Lista todos os usuários.
      * `POST /api/subscribers`: Cadastra um novo usuário.
      * `DELETE /api/subscribers/:id`: Remove um usuário pelo ID.

### `db.js` (Conexão MySQL)

  * Utiliza a biblioteca `mysql2/promise` para conexão assíncrona.
  * Carrega as credenciais através do `dotenv`.
  * Exporta a função `connectDB` diretamente.

### `public/index.html` (Página Inicial)

  * A página principal do site, servida em `http://localhost:3000/`.

### `public/admin.html` (Painel CRUD)

  * A interface de gerenciamento, acessível em `http://localhost:3000/admin.html`.
  * Possui formulário de **cadastro** (`POST`) e uma tabela que exibe os dados e permite a **remoção** (`DELETE`).

-----

## 🛠️ Teste de Funcionalidades

Abra seu navegador e use os seguintes links para testar as funcionalidades corrigidas:

1.  **Página Inicial:** Confirme o carregamento do frontend.
    ```
    http://localhost:3000/
    ```
2.  **Painel Admin (CRUD):** Teste as operações de CRUD.
    ```
    http://localhost:3000/admin.html
    ```
      * **Teste 1 (CREATE):** Cadastre um nome e e-mail.
      * **Teste 2 (READ):** O novo registro deve aparecer na lista.
      * **Teste 3 & 4 (DELETE):** Use o botão "Remover" para deletar um registro da tabela `usuarios`.