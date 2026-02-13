import {estilos} from '../style/Estilos.jsx'
import Aula04_IMC from './Aula04_IMC.jsx'
import Aula04_Filmes from './Aula04_Filmes.jsx'

const estilo_filmes = {
    container: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '20px',
        marginTop: '20px',
    }
}

const Aula04 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 04 - Props</h2>
            <h3>Criação de componentes reutilizáveis e suas estilizações</h3>
            <hr />
            <Aula04_IMC nome="Helena" peso={60} altura={1.65} cor="#7d3b7a" />
            <Aula04_IMC nome="João" peso={80} altura={1.80} cor="#25f6c1" />
            <Aula04_IMC nome="Maria" peso={55} altura={1.60} cor="#4169e1" />
            <h2>Filmes</h2>
            <h3>Aula sobre filmes</h3>
            <div style={estilo_filmes.container}>
                <Aula04_Filmes img="https://i.pinimg.com/736x/70/a1/f2/70a1f25402606cc283e27b11119a01bb.jpg" nome="KABRINHA" genero="FATOS REAIS 🎭"/>
                <Aula04_Filmes img="https://i.pinimg.com/736x/04/df/d2/04dfd280f8ad73e0088c7d1200ce77fd.jpg" nome="VIDA DE JOVEM" genero="FATOS REAIS"/>
                <Aula04_Filmes img="https://i.pinimg.com/736x/a6/08/29/a60829626e9f5d8463923a62cf959dc1.jpg" nome="SE LEU É GAY" genero="BISONHO"/>
                <Aula04_Filmes img="https://i.pinimg.com/736x/ce/3b/51/ce3b51f985b8ca024d6cd6202e5f4d5e.jpg" nome="nao grita" genero="CHUMBO"/>
            </div>
        </div>
    )
}

export default Aula04;                                                      