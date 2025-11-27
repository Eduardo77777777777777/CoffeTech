// server.js
const express = require('express');
// BUG 1: CORRIGIDO. Importa a conexão com o banco
const connectDB = require('./db'); 

// BUG 2: CORRIGIDO. Cria a "loja" (instância do app)
const app = express(); 
const PORT = 3000;

// Variável para armazenar a conexão do MySQL
let dbConnection;

// BUG 3: CORRIGIDO. Middleware para entender JSON
app.use(express.json());

// BUG 4: CORRIGIDO. Middleware para servir a pasta pública
app.use(express.static('public')); 
// BUG 5: CORRIGIDO. Rota roubadora '/' foi removida.

// ----------------------------------------------------
// ROTAS DE API (CRUD) - USANDO TABELA 'usuarios'
// ----------------------------------------------------

// Rota 1: LISTAR Usuários (READ)
app.get('/api/subscribers', async (req, res) => {
    try {
        // ATUALIZADO: Usando a tabela 'usuarios'
        const [rows] = await dbConnection.query('SELECT id, name, email FROM usuarios ORDER BY id DESC');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao listar:', error);
        res.status(500).json({ message: 'Erro ao listar usuários.' });
    }
});

// Rota 2: CADASTRAR Usuário (CREATE)
app.post('/api/subscribers', async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Nome e email são obrigatórios.' });
    }
    try {
        // ATUALIZADO: Usando a tabela 'usuarios'
        const [result] = await dbConnection.query('INSERT INTO usuarios (name, email) VALUES (?, ?)', [name, email]);
        res.status(201).json({ id: result.insertId, name, email });
    } catch (error) {
        console.error('Erro ao cadastrar:', error);
        res.status(500).json({ message: 'Erro ao cadastrar usuário.' });
    }
});

// Rota 3: REMOVER Usuário (DELETE)
app.delete('/api/subscribers/:id', async (req, res) => {
    const { id } = req.params;
    try {
        // ATUALIZADO: Usando a tabela 'usuarios'
        const [result] = await dbConnection.query('DELETE FROM usuarios WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }
        res.status(200).json({ message: 'Usuário removido com sucesso.' });
    } catch (error) {
        console.error('Erro ao remover:', error);
        res.status(500).json({ message: 'Erro ao remover usuário.' });
    }
});

// ----------------------------------------------------

const startServer = async () => {
  try {
    // BUG 6: CORRIGIDO. Primeiro conecta no banco...
    dbConnection = await connectDB();

    // ... DEPOIS abre a porta
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
    
  } catch (error) {
    console.error('Falha ao iniciar:', error);
    process.exit(1);
  }
};

// BUG 7: CORRIGIDO. Manda a função rodar.
startServer();