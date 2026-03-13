import React, { useState } from 'react';

const styles = {
	container: {
		padding: 16,
		maxWidth: 640,
		background: '#fff',
		borderRadius: 12,
		boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
		margin: '16px auto'
	},
	header: { margin: '0 0 12px 0', fontSize: 22, color: '#222' },
	form: { display: 'flex', gap: 8, marginBottom: 14 },
	input: { flex: 1, padding: '10px 12px', fontSize: 16, borderRadius: 8, border: '1px solid #ddd' },
	addButton: { padding: '10px 14px', borderRadius: 8, border: 'none', background: '#28a745', color: '#fff', cursor: 'pointer' },
	clearButton: { padding: '10px 12px', borderRadius: 8, border: 'none', background: '#dc3545', color: '#fff', cursor: 'pointer' },
	list: { listStyle: 'none', padding: 0, margin: 0, maxHeight: 300, overflowY: 'auto' },
	item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 8, background: '#fafafa', marginBottom: 8, border: '1px solid #f0f0f0' },
	itemText: { marginLeft: 8, color: '#333' },
	itemIndex: { fontWeight: 700, color: '#666' },
	removeBtn: { background: 'transparent', border: 'none', color: '#b00020', cursor: 'pointer' },
	empty: { color: '#666', fontStyle: 'italic' }
};

const PessoaItem = ({ nome, index, onRemove }) => (
	<li style={styles.item}>
		<div style={{ display: 'flex', alignItems: 'center' }}>
			<div style={styles.itemIndex}>{index + 1}</div>
			<div style={styles.itemText}>{nome}</div>
		</div>
		<button aria-label={`Remover ${nome}`} style={styles.removeBtn} onClick={onRemove}>✕</button>
	</li>
);

const Aula09_ListaNomes = () => {
	const [listaPresenca, SetListaPresenca] = useState([]);
	const [nome, setNome] = useState('');

	const adicionar = () => {
		const valor = nome.trim();
		if (!valor) return;
		SetListaPresenca(prev => [...prev, { id: Date.now(), nome: valor }]);
		setNome('');
	};

	const limpar = () => SetListaPresenca([]);

	const remover = (id) => {
		SetListaPresenca(prev => prev.filter(p => p.id !== id));
	};

	return (
		<div style={styles.container}>
			<h1 style={styles.header}>Lista de Presença do Churrasco</h1>

			<div style={styles.form}>
				<input
					placeholder="Digite o nome"
					value={nome}
					onChange={(e) => setNome(e.target.value)}
					style={styles.input}
				/>
				<button onClick={adicionar} style={styles.addButton}>Adicionar</button>
				<button onClick={limpar} style={styles.clearButton}>Limpar lista</button>
			</div>

			{listaPresenca.length === 0 ? (
				<div style={styles.empty}>Nenhuma pessoa adicionada ainda.</div>
			) : (
				<ul style={styles.list}>
					{listaPresenca.map((p, i) => (
						<PessoaItem key={p.id} nome={p.nome} index={i} onRemove={() => remover(p.id)} />
					))}
				</ul>
			)}
		</div>
	);
};

export default Aula09_ListaNomes;

