// db.js
const mysql = require('mysql2/promise');
// BUG 8: CORRIGIDO. Carrega o arquivo .env
require('dotenv').config(); 

const connectDB = async () => {
  try {
    // BUG 9: CORRIGIDO. Nomes das variáveis agora batem com o .env
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST, 
      user: process.env.DB_USER, 
      password: process.env.DB_PASSWORD, 
      database: process.env.DB_NAME
    });

    console.log('🔌 MySQL Conectado com Sucesso!');
    return connection;

  } catch (error) {
    console.error('Erro ao conectar ao MySQL:', error.message);
    process.exit(1); 
  }
};

// BUG 10: CORRIGIDO. Exporta a função diretamente.
module.exports = connectDB;