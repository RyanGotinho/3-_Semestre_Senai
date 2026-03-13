# Meu Sistema

Sistema simples de coleta de dados com painel administrativo (Node.js + Express + MySQL).

## Como usar

1. Instale dependências:

```bash
npm install
```

2. Configure o banco de dados MySQL (veja `schema.sql`).

3. Ajuste credenciais em `server.js` (DB e admin).

4. Crie o banco de dados e a tabela:

- Conecte no MySQL e execute `schema.sql`:

```sql
SOURCE schema.sql;
```

(ou execute o conteúdo do arquivo no seu client preferido)

5. Inicie:

```bash
npm start
```

6. Acesse o formulário em: http://localhost:3000
7. Acesse o painel administrativo em: http://localhost:3000/admin

---

> 🔐 O painel admin está protegido por autenticação básica.
> Só você deve conhecer as credenciais (veja os comentários em `server.js`).

### ⚠️ Se você ver “Erro ao salvar os dados”

Isso geralmente significa que o servidor não conseguiu conectar ao MySQL:

- Verifique se o MySQL está rodando.
- Confira se as credenciais/host/porta estão corretos em `.env` ou em `server.js`.
- Garanta que o banco `meu_sistema` e a tabela `contatos` existem (rode `schema.sql`).
