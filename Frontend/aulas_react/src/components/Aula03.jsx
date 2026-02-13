
// Importando um arquivo CSS tradicional
import '../style/Aula03.css';
import { estilos } from '../style/Estilos.jsx';


const Aula03 = () => {
  return (
    <div style={estilos.cardAula}>
        <h2 className='titulo'>Aula 03 - Componentes e estilização</h2>
        <h3 className="descricao">Criação de componentes reutilizáveis e suas estilizações</h3>
        <p>Aprendendo a criar e reutilizar componentes e estilização para melhorar a UI</p>
        

        <hr />

        <p className='texto'>CSS externo</p>
        <p className='descricao'>A forma mais simples e classica de estilização css</p>

        <hr />

        <p style={ { color: 'darkorchild', fontWeight: 'bold' } }>Estilização Inline</p>
        <p style={ { fontStyle: 'italic' } }>Estilos aplicados diretamente nos elementos como objeto</p>

        <hr />
        <p style={ estilos.tituloModulo }>CSS Modules</p>
        <p style={ estilos.descricaoModulo }>CSS modularização é a forma mais comum para mobile</p>

        <hr />
      

    </div>
  )
}



export default Aula03;