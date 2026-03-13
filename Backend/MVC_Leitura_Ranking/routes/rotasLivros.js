import express from 'express';
import livroControler from '../controllers/livroControler.js';

const router = express.Router();

// rota para listar os livros (e mostrar ranking)
router.get('/livros', livroControler.listarLivros);

// rota para adicionar livros
router.post('/livros', livroControler.criarLivro);

// rota para marcar como lido (atribui pontos ao ranking)
router.post('/livros/marcar-lido', livroControler.marcarComoLido);

export default router;
