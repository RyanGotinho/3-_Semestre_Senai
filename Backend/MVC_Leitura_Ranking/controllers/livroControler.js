import Livro from "../models/Livro.js";
import Ranking from "../models/Ranking.js";

// Vetor inicial de livros
let listaLivros = [
	new Livro(1, "O Preço de ser Campeão", "Ryanzin", 200),
	new Livro(2, "O Poder do Hábito", "Charles Duhigg", 400),
	new Livro(3, "A Arte da Guerra", "Sun Tzu", 150)
]

// Vetor inicial de rankings (pontuação de leitores)
let listaRankings = [
	new Ranking(1, 'Alice', 50),
	new Ranking(2, 'Bob', 120),
	new Ranking(3, 'Carol', 220)
]

const livroControler = {
	listarLivros: (req, res) => {
		const sortedRankings = [...listaRankings].sort((a,b)=> b.pontuacao - a.pontuacao);
		res.render("livros.ejs", { livros: listaLivros, rankings: sortedRankings });
	},
	criarLivro: (req, res) => {
		try {
			const novoLivro = new Livro(
				listaLivros.length + 1,
				req.body.titulo,
				req.body.autor,
				Number(req.body.paginas)
			);
			listaLivros.push(novoLivro);
			res.redirect("/livros");
		} catch (e) {
			res.status(400).render('livro.ejs', { lista: listaLivros, error: e.message });
		}
	},

	marcarComoLido: (req, res) => {
		const {id} = req.body;
		const livro = listaLivros.find(l => l.id === Number(id));
		if (!livro) return res.redirect('/livros');
		if (!livro.lido) {
			livro.marcarComoLido();
			// Atribui pontos ao primeiro leitor da lista por padrão
			// Se quiser passar um leitor específico, enviar `playerId` no form
			const playerId = req.body.playerId ? Number(req.body.playerId) : listaRankings[0].id;
			const player = listaRankings.find(p => p.id === Number(playerId)) || listaRankings[0];
			player.ganhodepontos();
		}
		res.redirect("/livros");
	}
}

export default livroControler;
