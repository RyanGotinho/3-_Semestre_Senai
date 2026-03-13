import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// CRIANDO O ENDPOINT PARA LISTAR TODOS OS departamentos
router.get('/departamentos', async (req, res) => {
    try {
        // CRIA UMA VARIAVEL PARA ENVIAR O COMANDO SQL
        const query = `SELECT * FROM departamentos ORDER BY id_departamento`;

        // CRIA UMA VARIAVEL PARA RECEBER O RETORNO DO SQL
        const departamentos = await BD.query(query);

        // RETORNO PARA A PAGINA O JSON COM OS DADOS
        // BUSCADOS DO SQL
        res.status(200).json(departamentos.rows);
    } catch (error) {
        console.log('Erro ao listar departamentos', error.message);
        res.status(500).json({ error: 'Erro ao listar departamentos' });
    }
});


// ENDPOINT PARA CRIAR UM NOVO DEPARTAMENTO
router.post('/departamentos', async (req, res) => {
    const { nome, descricao } = req.body;
    if (!nome || !descricao) {
        return res.status(400).json({ error: 'Nome e descrição são obrigatórios.' });
    }
    const comando = `INSERT INTO departamentos (nome, descricao) VALUES ($1, $2)`;
    try {
        await BD.query(comando, [nome, descricao]);
        return res.status(201).json({ message: 'Departamento criado com sucesso' });
    } catch (error) {
        console.log('Erro ao criar departamento', error.message);
        return res.status(500).json({ error: 'Erro ao criar departamento', details: error.message });
    }
});

router.put('/departamentos/:id_departamento', async (req, res) => {
    const id_departamento = req.params.id_departamento;
    const { nome, descricao } = req.body;
    try {
        const verificarDepartamento = await BD.query(`SELECT * FROM departamentos WHERE id_departamento = $1`, [id_departamento]);
        if (verificarDepartamento.rowCount === 0) {
            return res.status(404).json({ error: 'Departamento não encontrado' });
        }
        const comando = `UPDATE departamentos SET nome = $1, descricao = $2 WHERE id_departamento = $3`;
        const valores = [nome, descricao, id_departamento];
        await BD.query(comando, valores);
        return res.status(200).json({ message: 'Departamento atualizado com sucesso' });
    } catch (error) {
        console.log('Erro ao atualizar departamento', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar departamento' });
    }
});



export default router;



// import { Router } from "express";
// import { BD } from "../../db.js";

// const router = Router();

// // CRIANDO O ENDPOINT PARA LISTAR TODOS OS usuarios
// router.get('/departamentos', async (req, res) => {
//     try {
//         // CRIA UMA VARIAVEL PARA ENVIAR O COMANDO SQL
//         const query = `SELECT * FROM departamentos ORDER BY id_departamento`;

//         // CRIA UMA VARIAVEL PARA RECEBER O RETORNO DO SQL
//         const departamentos = await BD.query(query);

//         // RETORNO PARA A PAGINA O JSON COM OS DADOS
//         // BUSCADOS DO SQL
//         res.status(200).json(departamentos.rows);
//     } catch (error) {
//         console.log('Erro ao listar departamentos', error.message);
//         res.status(500).json({ error: 'Erro ao listar departamentos' });
//     }
// });

// // BUSCAR DEPARTAMENTO POR ID
// router.get('/departamentos/:id_departamento', async (req, res) => {
//     const id_departamento = req.params.id_departamento;
//     try {
//         const query = `SELECT * FROM departamentos WHERE id_departamento = $1`;
//         const resultado = await BD.query(query, [id_departamento]);

//         if (resultado.rowCount === 0) {
//             return res.status(404).json({ error: 'Departamento não encontrado' });
//         }

//         res.status(200).json(resultado.rows[0]);
//     } catch (error) {
//         console.log('Erro ao buscar departamento', error.message);
//         res.status(500).json({ error: 'Erro ao buscar departamento' });
//     }
// });

// // ATUALIZAR DEPARTAMENTO
// router.put('/departamentos/:id_departamento', async (req, res) => {
//     const id_departamento = req.params.id_departamento;
//     const { nome, descricao } = req.body;

//     try {
//         const verificar = await BD.query(`SELECT * FROM departamentos WHERE id_departamento = $1`, [id_departamento]);
//         if (verificar.rowCount === 0) {
//             return res.status(404).json({ error: 'Departamento não encontrado' });
//         }

//         const comando = `UPDATE departamentos SET nome = $1, descricao = $2 WHERE id_departamento = $3`;
//         const valores = [nome, descricao, id_departamento];
//         await BD.query(comando, valores);

//         res.status(200).json({ message: 'Departamento atualizado com sucesso' });
//     } catch (error) {
//         console.log('Erro ao atualizar departamento', error.message);
//         res.status(500).json({ error: 'Erro ao atualizar departamento' });
//     }
// });

// router.put('/usuarios/:id_usuario', async (req, res) => {
//     const id_usuario = req.params.id_usuario;
//     const { nome, email, senha } = req.body;
//     try {
//         const verificarUsuario = await BD.query(`SELECT * FROM usuarios WHERE id_usuario = $1`, [id_usuario]);
//         if (verificarUsuario.rowCount === 0) {
//             return res.status(404).json({ error: 'Usuário não encontrado' });
//         }
//         const comando = `UPDATE usuarios SET nome = $1, email = $2, senha = $3 WHERE id_usuario = $4`;
//         const valores = [nome, email, senha, id_usuario];
//         await BD.query(comando, valores);
//         return res.status(200).json({ message: 'Usuário atualizado com sucesso' });
//     } catch (error) {
//         console.log('Erro ao atualizar usuário', error.message);
//         return res.status(500).json({ error: 'Erro ao atualizar usuário' });
//     }
// });



// export default router;