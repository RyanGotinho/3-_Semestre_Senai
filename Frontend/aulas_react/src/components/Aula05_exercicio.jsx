import { useState } from 'react';
import { estilos } from '../style/Estilos.jsx';

const estilo = {
	container: { marginTop: 20 },
	buttons: { marginBottom: 10 },
	square: { width: 100, height: 100 },
	info: { fontSize: 12, color: '#666' },
	fieldInfo: { marginTop: 8, fontSize: 12 }
}

const Aula05_exercicio = () => {
	const [valor, setValor] = useState('');
	const [corQuadrado, setCorQuadrado] = useState('#ff0000');
	const [corCampo, setCorCampo] = useState('#000000');
	const [tamanhoCampo, setTamanhoCampo] = useState(16);

	const clicar1 = () => alert('Você clicou no botão 1');
	const clicar2 = () => alert('Você clicou no botão 2');

	const onInputChange = (e) => {
		setValor(e.target.value);
		console.log('Input:', e.target.value);
	}

	const entrarQuadrado = () => setCorQuadrado('#4c00ff');
	const sairQuadrado = () => setCorQuadrado('#ff0000');

	const onKeyDownGeral = (e) => console.log('Tecla (geral):', e.key);

	// campo com todos os eventos
	const onCampoClick = () => console.log('Campo: onClick');
	const onCampoChange = (e) => console.log('Campo: onChange', e.target.value);
	const onCampoEnter = () => console.log('Campo: onMouseEnter');
	const onCampoLeave = () => console.log('Campo: onMouseLeave');
	const onCampoKeyDown = (e) => {
		console.log('Campo: onKeyDown', e.key);
		const k = e.key.toLowerCase();
		if (k === 'a') setCorCampo('blue');
		if (k === 'p') setCorCampo('black');
		if (k === 'v') setCorCampo('red');
		if (k === 'y') setCorCampo('yellow');
		if (k === 'g') setCorCampo('green');
		if (k === '+') setTamanhoCampo(s => Math.min(200, s + 2));
		if (k === '-') setTamanhoCampo(s => Math.max(8, s - 2));
	}

	return (
		<div style={{ ...estilo.container, ...estilos.cardAula }}>
			<h3>Exercício Aula 05</h3>

			<div style={estilo.buttons}>
				<button onClick={clicar1}>Botão 1</button>
				<button onClick={clicar2} style={{ marginLeft: 8 }}>Botão 2</button>
			</div>

			<div style={{ marginBottom: 10 }}>
				<label>Input que registra no console: </label>
				<input type="text" value={valor} onChange={onInputChange} placeholder="Digite..." />
			</div>

			<div style={{ marginBottom: 10 }}>
				<div
					style={{ ...estilo.square, backgroundColor: corQuadrado }}
					onMouseEnter={entrarQuadrado}
					onMouseLeave={sairQuadrado}
				/>
				<div style={estilo.info}>Passe o mouse sobre o quadrado</div>
			</div>

			<div style={{ marginBottom: 10 }} tabIndex={0} onKeyDown={onKeyDownGeral}>
				<small>Foque aqui e pressione teclas para ver no console (onKeyDown geral).</small>
			</div>

			<hr />

			<div>
				<h4>Campo com todos os eventos</h4>
				<input
					type="text"
					onClick={onCampoClick}
					onChange={onCampoChange}
					onMouseEnter={onCampoEnter}
					onMouseLeave={onCampoLeave}
					onKeyDown={onCampoKeyDown}
					style={{ color: corCampo, fontSize: tamanhoCampo }}
					placeholder="Use eventos aqui (a,p,v,y,g,+/-)"
				/>
				<div style={estilo.fieldInfo}>Cor: {corCampo} — Tamanho: {tamanhoCampo}px</div>
			</div>
		</div>
	)
}

export default Aula05_exercicio;

