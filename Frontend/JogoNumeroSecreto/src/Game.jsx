import { useState } from "react";
import { estilos } from "./GameEstilos";

function sortearNumero() {
    return Math.floor(Math.random() * 100) + 1;
}

const Game = () => {
  console.log('Game component rendering');
  const [numeroSecreto, setNumeroSecreto] = useState(() => {
    const num = sortearNumero();
    console.log('initial secret', num);
    return num;
  });
  const [chute, setChute] = useState('');

  // debug marker
  const debugStyle = { backgroundColor: 'yellow', color: 'black', padding: 10 };
  const [mensagem, setMensagem] = useState('Adivinhe o número secreto entre 1 e 100!');
  const [tentativas, setTentativas] = useState(1);
  const [jogoFinalizado, setJogoFinalizado] = useState(false);

  const botaoChutar = () => {
    if (numeroSecreto == chute) {
      setMensagem(`Acertou! Você descobriu em ${tentativas} tentativas! 🥵🔥`);
      setJogoFinalizado(true);
    } else if (numeroSecreto < chute) {
      setMensagem(`Você chutou ${chute} O nº secreto é menor`);
      setChute('');
      setTentativas(tentativas + 1);
    } else {
      setMensagem(`Você chutou ${chute} O nº secreto é maior`);
      setChute('');
      setTentativas(tentativas + 1);
    }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#000000', padding: '2rem' }}>
      {/* debug view to ensure component is visible */}
      <h1>App (debug)</h1>
      <h2>Segredo: {numeroSecreto}</h2>
      <section style={estilos.container}>
        <div style={estilos.conteudo}>
          <div style={estilos.informacoes}>
            <div style={estilos.texto}>
              <h1 style={estilos.h1}>Jogo do Número Secreto</h1>
              <p style={estilos.mensagem}> {mensagem} </p>
            </div>
            <input onChange={(event) => setChute(event.target.value)} type="number" style={estilos.chute} />
            <div style={estilos.botoes}>
              <button style={estilos.botao} onClick={() => {
                if (chute === '') {
                  setMensagem('Por favor, digite um número!');
                } else if (parseInt(chute) === numeroSecreto) {
                  setMensagem(`Parabéns! Você acertou o número secreto em ${tentativas} tentativas!`);
                  setJogoFinalizado(true);
                } else if (parseInt(chute) > 100 || parseInt(chute) < 1) {
                  setMensagem('Por favor, digite um número entre 1 e 100!');
                } else {
                  setTentativas(tentativas + 1);
                  setMensagem(`Você errou! O número secreto é ${parseInt(chute) > numeroSecreto ? 'menor' : 'maior'} que ${chute}`);
                }
              }}>Chutar</button>
              <button style={estilos.botao} onClick={() => {
                setNumeroSecreto(sortearNumero());
                setChute('');
                setMensagem('Adivinhe o número secreto entre 1 e 100!');
                setTentativas(1);
                setJogoFinalizado(false);
              }}>Novo jogo</button>
            </div>
          </div>
          <img src="/img/ia.png" style={estilos.imagem} alt="IA" />
        </div>
      </section>
    </div>
  )
}

export default Game;