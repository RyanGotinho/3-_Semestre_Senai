create table USUARIOS(
  id_usuario SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  senha VARCHAR(255) NOT NULL
);

CREATE TABLE DEPARTAMENTOS (
  id_departamento SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao VARCHAR(255)
);

CREATE TABLE ORDEM_SERVICOS(
  id_ordem_servico SERIAL PRIMARY KEY,
  numero_ordem INT UNIQUE,
  titulo VARCHAR(100) NOT NULL,
  descricao VARCHAR(255) NOT NULL ,
  descricao_prioridade VARCHAR (100) NOT NULL,
  status VARCHAR (100) NOT NULL,
  data DATE NOT NULL,
  id_usuario INT NOT NULL REFERENCES USUARIOS(id_usuario),
  id_departamento INT NOT NULL REFERENCES DEPARTAMENTOS(id_departamento)
);

INSERT INTO USUARIOS(nome, email, senha) VALUES('Ana Silva', 'ana.silva@gmail.com', 'senha123');

INSERT INTO USUARIOS(nome, email, senha) VALUES('João Pereira', 'joao.pereira@gmail.com', 'senha456');

INSERT INTO departamentos(nome, descricao)
VALUES 
('TI', 'Tecnologia de informacao'),
('Manutencao', 'Setor de manutencao geral');

INSERT INTO ordem_servicos(numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento )
VALUES
(1001, 'trocar cabo de rede', 'Ponto de rede da sala 203 esta sem conexão', 'media', 'aberta', '2026-02-26', '1', '1'),
(1002, 'consertar ar condicionado', 'Unidade do laboratorio parou de gelar', 'alta', 'em_andamento', '2026-02-26', '2', '2');