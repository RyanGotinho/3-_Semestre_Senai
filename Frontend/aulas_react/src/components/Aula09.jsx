import { estilos } from '../style/Estilos.jsx';

import { useState } from "react";
import Aula07_perfil from './Aula07_perfil';
import Aula09_Numero from './Aula09_Numero';
import Aula09_ListaNomes from './Aula09_ListaNomes.jsx';

const Aula09 = () => {

    const [numerosSorteados, setNumerosSorteados] = useState([10, 43, 28, 2]);

    const [listaPerfil] = useState([
        {
            nome: "João",
            foto: "https://static.wikia.nocookie.net/roblox-findthememes/images/b/bc/Tyler.png/revision/latest?cb=20240401214940"
        },
        {
            nome: "Maria",
            foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRadtVy7uMdNsj4xbexQFWZqAeWcMch6-SZyg&s"
        },
        {
            nome: "Pedro",
            foto: "https://i.pinimg.com/736x/3b/03/7d/3b037da388dd9c88f6f5dcbe050a94cb.jpg"
        }
    ]);

    function botaoSortear() {
        const novoNumero = Math.floor(Math.random() * 60) + 1;
        setNumerosSorteados([...numerosSorteados, novoNumero]);
    }
    function botaoExcluir(nr){
        const novosnumeros = numerosSorteados.filter((numero) => numero != nr)
        setNumerosSorteados(novosnumeros)
    }
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 09 - Listas em React</h2>
            <h3>Exibindo conteúdos dinamicamente com listas</h3>
            <hr />

            <button onClick={botaoSortear}>
                Sortear um novo número
            </button>

            <h3>Lista de números sorteados</h3>

            {numerosSorteados.map((numero, index) => (
                <Aula09_Numero key={index} numero={numero} />
            ))}

            <hr />

            <h3>Lista de Perfis</h3>

            {listaPerfil.map((perfil, index) => (
                <Aula07_perfil
                    key={index}
                    nome={perfil.nome}
                    foto={perfil.foto}
                />
            ))}

            <hr />

            <Aula09_ListaNomes />
        </div>
    );
}

export default Aula09;