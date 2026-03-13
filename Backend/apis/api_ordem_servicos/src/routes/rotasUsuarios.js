import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// CRIANDO O ENDPOINT PARA LISTAR TODOS OS usuarios
router.get('/usuarios', async (req, res) => {
    try {
        // CRIA UMA VARIAVEL PARA ENVIAR O COMANDO SQL
        const query = `SELECT * FROM usuarios ORDER BY id_usuario`;

        // CRIA UMA VARIAVEL PARA RECEBER O RETORNO DO SQL
        const usuarios = await BD.query(query);

        // RETORNO PARA A PAGINA O JSON COM OS DADOS
        // BUSCADOS DO SQL
        res.status(200).json(usuarios.rows);
    } catch (error) {
        console.log('Erro ao listar usuarios', error.message);
        res.status(500).json({ error: 'Erro ao listar usuarios' });
    }
});


// ENDPOINT PARA CRIAR UM NOVO USUÁRIO
router.post('/usuarios', async (req, res) => {
    const { nome, email, senha } = req.body;
    const comando = `INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)`;
    try {
        await BD.query(comando, [nome, email, senha]);
        return res.status(201).json({ message: 'Usuário criado com sucesso' });
    } catch (error) {
        console.log('Erro ao criar usuário', error.message);
        return res.status(500).json({ error: 'Erro ao criar usuário' });
    }
});

router.put('/usuarios/:id_usuario', async (req, res) => {
    const id_usuario = req.params.id_usuario;
    const { nome, email, senha } = req.body;
    try {
        const verificarUsuario = await BD.query(`SELECT * FROM usuarios WHERE id_usuario = $1`, [id_usuario]);
        if (verificarUsuario.rowCount === 0) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }
        const comando = `UPDATE usuarios SET nome = $1, email = $2, senha = $3 WHERE id_usuario = $4`;
        const valores = [nome, email, senha, id_usuario];
        await BD.query(comando, valores);
        return res.status(200).json({ message: 'Usuário atualizado com sucesso' });
    } catch (error) {
        console.log('Erro ao atualizar usuário', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar usuário' });
    }
});



export default router;