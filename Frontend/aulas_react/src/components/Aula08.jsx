import { estilos } from '../style/Estilos.jsx';

const localEstilos = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textDecoration: 'none',
        color: '#000'
    },
    imagem: {
        width: '40px',
        height: '40px',
        objectFit: 'cover'
    }
};

const Aula08 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 08 — Revisão</h2>
            <h3>Revisão de conteúdo com o jogo Número Secreto</h3>
            <a style={localEstilos.container} href="https://jogo-numero-secreto-zeta-mocha.vercel.app/">
                jogo
                <img style={localEstilos.imagem} src="https://i.pinimg.com/736x/cd/89/4c/cd894c2f563d5529fa58e91c12fa468d.jpg" />
            </a>
        </div>
    );
};

export default Aula08;