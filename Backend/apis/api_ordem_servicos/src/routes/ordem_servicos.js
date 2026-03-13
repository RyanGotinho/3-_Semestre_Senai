import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// CRIANDO O ENDPOINT PARA LISTAR TODOS OS usuarios
router.get('/ordem_servicos', async (req, res) => {
    try {
        // CRIA UMA VARIAVEL PARA ENVIAR O COMANDO SQL
        const query = `SELECT * FROM ordem_servicos ORDER BY id_ordem_servico`;

        // CRIA UMA VARIAVEL PARA RECEBER O RETORNO DO SQL
        const ordem_servicos = await BD.query(query);

        // RETORNO PARA A PAGINA O JSON COM OS DADOS
        // BUSCADOS DO SQL
        res.status(200).json(ordem_servicos.rows);
    } catch (error) {
        console.log('Erro ao listar ordem_servicos', error.message);
        res.status(500).json({ error: 'Erro ao listar ordem_servicos' });
    }
});


// ENDPOINT PARA CRIAR UM NOVO USUÁRIO
router.post('/ordem_servicos', async (req, res) => {
    const { numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento } = req.body;
    if (!numero_ordem || !titulo || !descricao || !descricao_prioridade || !status || !data || !id_usuario || !id_departamento) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }
    const comando = `INSERT INTO ordem_servicos (numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
    try {
        await BD.query(comando, [numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento]);
        return res.status(201).json({ message: 'Ordem de serviço criada com sucesso' });
    } catch (error) {
        console.log('Erro ao criar ordem de serviço', error.message);
        return res.status(500).json({ error: 'Erro ao criar ordem de serviço', details: error.message });
    }
});

router.put('/ordem_servicos/:id_ordem_servico', async (req, res) => {
    const id_ordem_servico = req.params.id_ordem_servico;
    const { numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento } = req.body;
    try {
        const verificarOrdemServico = await BD.query(`SELECT * FROM ordem_servicos WHERE id_ordem_servico = $1`, [id_ordem_servico]);
        if (verificarOrdemServico.rowCount === 0) {
            return res.status(404).json({ error: 'Ordem de serviço não encontrada' });
        }
        const comando = `UPDATE ordem_servicos SET numero_ordem = $1, titulo = $2, descricao = $3, descricao_prioridade = $4, status = $5, data = $6, id_usuario = $7, id_departamento = $8 WHERE id_ordem_servico = $9`;
        const valores = [numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento, id_ordem_servico];
        await BD.query(comando, valores);
        return res.status(200).json({ message: 'Ordem de serviço atualizada com sucesso' });
    } catch (error) {
        console.log('Erro ao atualizar ordem de serviço', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar ordem de serviço' });
    }
});



export default router;


// import { Router } from "express";
// import { BD } from "../../db.js";

// const router = Router();

// // CRIANDO O ENDPOINT PARA LISTAR TODOS OS usuarios
// router.get('/ordem_servicos', async (req, res) => {
//     try {
//         // CRIA UMA VARIAVEL PARA ENVIAR O COMANDO SQL
//         const query = `SELECT * FROM ordem_servicos ORDER BY id_ordem_servico`;

//         // CRIA UMA VARIAVEL PARA RECEBER O RETORNO DO SQL
//         const ordem_servicos = await BD.query(query);

//         // RETORNO PARA A PAGINA O JSON COM OS DADOS
//         // BUSCADOS DO SQL
//         res.status(200).json(ordem_servicos.rows);
//     } catch (error) {
//         console.log('Erro ao listar ordem_servicos', error.message);
//         res.status(500).json({ error: 'Erro ao listar ordem_servicos' });
//     }
// });

// // BUSCAR ORDEM DE SERVIÇO POR ID
// router.post('/ordem_servicos', async (req, res) => {
//     const { nome, email, senha } = req.body;
//     const comando = `INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)`;
//     try {
//         await BD.query(comando, [nome, email, senha]);
//         return res.status(201).json({ message: 'Usuário criado com sucesso' });
//     } catch (error) {
//         console.log('Erro ao criar usuário', error.message);
//         return res.status(500).json({ error: 'Erro ao criar usuário' });
//     }
// });

// // ATUALIZAR ORDEM DE SERVIÇO
// router.put('/ordem_servicos/:id_ordem_servico', async (req, res) => {
//     const id_ordem_servico = req.params.id_ordem_servico;
//     const { numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento } = req.body;

//     try {
//         const verificar = await BD.query(`SELECT * FROM ordem_servicos WHERE id_ordem_servico = $1`, [id_ordem_servico]);
//         if (verificar.rowCount === 0) {
//             return res.status(404).json({ error: 'Ordem de serviço não encontrada' });
//         }

//         const comando = `UPDATE ordem_servicos SET numero_ordem = $1, titulo = $2, descricao = $3, descricao_prioridade = $4, status = $5, data = $6, id_usuario = $7, id_departamento = $8 WHERE id_ordem_servico = $9`;
//         const valores = [numero_ordem, titulo, descricao, descricao_prioridade, status, data, id_usuario, id_departamento, id_ordem_servico];
//         await BD.query(comando, valores);

//         res.status(200).json({ message: 'Ordem de serviço atualizada com sucesso' });
//     } catch (error) {
//         console.log('Erro ao atualizar ordem de serviço', error.message);
//         res.status(500).json({ error: 'Erro ao atualizar ordem de serviço' });
//     }
// });

// // ENDPOINT PARA CRIAR UM NOVO USUÁRIO
// export default router;