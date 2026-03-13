-- Cria uma tabela simples para armazenar as informações do formulário

CREATE DATABASE IF NOT EXISTS meu_sistema;
USE meu_sistema;

CREATE TABLE IF NOT EXISTS contatos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefone VARCHAR(50),
  assunto VARCHAR(150),
  mensagem TEXT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Se você já tiver a tabela criada, execute esta instrução para adicionar campos extras:
-- ALTER TABLE contatos ADD COLUMN telefone VARCHAR(50);
-- ALTER TABLE contatos ADD COLUMN assunto VARCHAR(150);
