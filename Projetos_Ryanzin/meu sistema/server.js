require('dotenv').config();

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const basicAuth = require('express-basic-auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Opcional: carregue variáveis de ambiente a partir de um arquivo `.env`.
// Copie `.env.example` para `.env` e personalize.

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ====== CONFIGURAÇÃO DO BANCO DE DADOS (ALTERE AQUI) ======
// Ajuste as credenciais/host/dbname conforme seu ambiente.
// Você pode usar variáveis de ambiente em um arquivo `.env`.
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'meu_sistema',
};

// ====== CONFIGURAÇÃO DE ADMIN (ALTERE AQUI) ======
// Usuário e senha usados para acessar o painel administrativo.
// A autenticação usa Basic Auth padrão HTTP.
const adminUser = process.env.ADMIN_USER || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

const authMiddleware = basicAuth({
  users: { [adminUser]: adminPassword },
  challenge: true,
  realm: 'Admin Area',
});

async function getDbConnection() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    return connection;
  } catch (err) {
    // Mostra a causa no console e lança mensagem mais amigável.
    console.error('Erro ao conectar ao MySQL:', err);
    throw new Error(
      'Falha na conexão com o banco de dados. Verifique se o MySQL está rodando, se as credenciais estão corretas e se a base de dados existe (veja schema.sql).' +
        (err.message ? ` Detalhes: ${err.message}` : '')
    );
  }
}

app.get('/', (req, res) => {
  res.render('form');
});

app.post('/submit', async (req, res) => {
  // Leia os campos do formulário e salve no banco.
  // Comentários acima de cada campo indicam onde modificar o que deseja.

  // === CAMPOS DO FORMULÁRIO (MODIFIQUE AQUI) ===
  const nome = (req.body.nome || '').trim();
  const email = (req.body.email || '').trim();
  const telefone = (req.body.telefone || '').trim();
  const assunto = (req.body.assunto || '').trim();
  const mensagem = (req.body.mensagem || '').trim();

  // Validação básica (adicione mais regras se desejar)
  if (!nome || !email || !mensagem) {
    return res.status(400).send('Por favor preencha nome, email e mensagem.');
  }

  try {
    const conn = await getDbConnection();
    await conn.execute(
      'INSERT INTO contatos (nome, email, telefone, assunto, mensagem) VALUES (?, ?, ?, ?, ?)',
      [nome, email, telefone, assunto, mensagem]
    );
    await conn.end();

    res.render('success', { nome });
  } catch (err) {
    console.error('Erro ao salvar no banco:', err);
    res
      .status(500)
      .send(
        'Erro ao salvar os dados. Veja o console do servidor. ' +
          (err.message ? `Detalhe: ${err.message}` : '')
      );
  }
});

app.get('/admin', authMiddleware, async (req, res) => {
  try {
    const conn = await getDbConnection();
    const [rows] = await conn.execute('SELECT * FROM contatos ORDER BY criado_em DESC');
    await conn.end();
    res.render('admin', { dados: rows });
  } catch (err) {
    console.error('Erro ao buscar dados:', err);
    res
      .status(500)
      .send(
        'Erro ao buscar os dados. Veja o console do servidor. ' +
          (err.message ? `Detalhe: ${err.message}` : '')
      );
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
